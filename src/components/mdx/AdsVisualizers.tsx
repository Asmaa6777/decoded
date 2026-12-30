import { ReactNode, useMemo, useState } from "react";
import { Stepper, Panel, Toggle, btn, inputCls } from "./vizKit";
import { RB_PSEUDO, fmtKey, parseRBOps, rbRun, type RBTreeSnap } from "@/lib/ads/redBlack";
import { BTREE_PSEUDO, bRun, parseBOps, type BSnap } from "@/lib/ads/bTree";
import { bwtB, bwtC, bwtSearch, charCmp, prefixDoubling, suffixTree, suffixTrie, trie, withSentinel, type STNode } from "@/lib/ads/strings";
import { canonical, fmtIv, intervalSearches, intervalTree, rangeQueryTree, segmentTree, type Interval, type RangeOp, type RQNode, type SegNode } from "@/lib/ads/intervals";
import { fmtPt, inRect, kdTree, type KdNode, type Point, type Rect } from "@/lib/ads/geometry";
import { DisjointSets, bloomFalsePositive, bloomPositions, ehRun } from "@/lib/ads/sets";
import type { Frame } from "@/lib/algorithms";

/* ============================================================
   Visualizers for Advanced Data Structures. All the logic lives
   in src/lib/ads/ and is tested against past exam answers; these
   components only draw what those functions return.
   ============================================================ */

/* ---------------- shared tree layout ---------------- */

type Placed<T> = { node: T; x: number; y: number; depth: number; parent?: Placed<T> };

/** Leaves get consecutive slots left to right; a parent sits over the middle of its children. */
function layout<T>(root: T, kids: (t: T) => T[], slot: number, rowH: number, pad = 30) {
  const out: Placed<T>[] = [];
  let next = 0;
  let maxDepth = 0;
  const go = (t: T, depth: number, parent?: Placed<T>): Placed<T> => {
    const me: Placed<T> = { node: t, x: 0, y: pad + depth * rowH, depth, parent };
    out.push(me);
    maxDepth = Math.max(maxDepth, depth);
    const ks = kids(t);
    if (!ks.length) me.x = pad + next++ * slot;
    else {
      const placed = ks.map((k) => go(k, depth + 1, me));
      me.x = (placed[0].x + placed[placed.length - 1].x) / 2;
    }
    return me;
  };
  go(root, 0);
  return { nodes: out, w: pad * 2 + Math.max(0, next - 1) * slot, h: pad * 2 + maxDepth * rowH };
}

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} className="mx-auto block h-auto max-w-full" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

const edgeCls = "stroke-border";
const nodeText = "font-mono fill-current";

/* ---------------- red-black tree ---------------- */

type RBN = { id: number; key: string; red: boolean; kids: RBN[]; nil?: "left" | "right"; dbl?: boolean };

function rbNested(s: RBTreeSnap): RBN | null {
  const by = new Map(s.nodes.map((n) => [n.id, n]));
  const go = (id: number | null, parent?: number, side?: "left" | "right"): RBN => {
    if (id === null) {
      const dbl = !!s.dblNil && s.dblNil.parent === parent && s.dblNil.side === side;
      return { id: -1, key: "", red: false, kids: [], nil: side, dbl };
    }
    const n = by.get(id)!;
    const kids = n.left === null && n.right === null && !(s.dblNil?.parent === id) ? [] : [go(n.left, id, "left"), go(n.right, id, "right")];
    return { id, key: fmtKey(n.key), red: n.red, kids, dbl: s.dbl === id };
  };
  return s.root === null ? null : go(s.root);
}

export function RBTreeView({ snap }: { snap: RBTreeSnap }) {
  const root = rbNested(snap);
  if (!root) return <div className="py-6 font-mono text-sm text-muted-foreground">(empty tree)</div>;
  const { nodes, w, h } = layout(root, (n) => n.kids, 44, 62);
  const focus = new Set(snap.focus ?? []);
  return (
    <Svg w={w} h={h} label="Red-black tree">
      {nodes.map((p, i) => p.parent && <line key={`e${i}`} x1={p.parent.x} y1={p.parent.y} x2={p.x} y2={p.y} className={edgeCls} strokeWidth={p.node.nil ? 1 : 2} />)}
      {nodes.map((p, i) =>
        p.node.nil ? (
          <g key={i} transform={`translate(${p.x},${p.y})`}>
            {p.node.dbl && <circle r={15} fill="none" className="stroke-neon" strokeWidth={2.5} strokeDasharray="4 3" />}
            <rect x={-7} y={-5} width={14} height={10} className="fill-zinc-800 stroke-zinc-600" />
          </g>
        ) : (
          <g key={i} transform={`translate(${p.x},${p.y})`}>
            {focus.has(p.node.id) && <circle r={25} className="fill-neon/10 stroke-neon" strokeWidth={2} />}
            {p.node.dbl && <circle r={22} fill="none" className="stroke-foreground" strokeWidth={3} />}
            <circle r={18} strokeWidth={2} className={p.node.red ? "fill-orange stroke-orange" : "fill-zinc-800 stroke-zinc-600"} />
            <text textAnchor="middle" dominantBaseline="central" fontSize={p.node.key.length > 3 ? 9 : 13} className="fill-white font-mono font-medium">
              {p.node.key}
            </text>
          </g>
        ),
      )}
    </Svg>
  );
}

/** Step through red-black inserts and deletes with the course's case numbers. Ops: "Insert(M) Delete(F)" or "+M -F"; start: keys already inserted, "M T F". */
export function RBTreeSteps({ ops: ops0 = "", start = "" }: { ops?: string; start?: string }) {
  const [text, setText] = useState(ops0);
  const [ops, setOps] = useState(ops0);
  const frames = useMemo(() => {
    const st = start.split(/[\s,]+/).filter(Boolean).map((k) => (/^-?\d+$/.test(k) ? Number(k) : k));
    return rbRun(parseRBOps(ops), st).frames;
  }, [ops, start]);
  return (
    <Stepper
      title="Red-black tree"
      frames={frames}
      code={RB_PSEUDO}
      codeLabel="Outline"
      legend={[
        ["bg-orange", "red"],
        ["bg-zinc-800", "black"],
        ["bg-neon", "this step"],
        ["border-2 border-foreground bg-transparent", "extra black"],
      ]}
      render={(s) => (
        <div className="flex flex-col gap-2">
          {s.caseLabel && <span className="self-start rounded-lg border border-violet px-2 py-0.5 font-mono text-xs text-violet">{s.caseLabel}</span>}
          <RBTreeView snap={s} />
        </div>
      )}
      inputs={
        <OpsInput value={text} onChange={setText} onRun={() => setOps(text)} onReset={() => { setText(ops0); setOps(ops0); }} hint="Insert(5) Delete(3), or +5 -3" />
      }
    />
  );
}

function OpsInput({ value, onChange, onRun, onReset, hint }: { value: string; onChange: (v: string) => void; onRun: () => void; onReset: () => void; hint: string }) {
  return (
    <div className="flex w-full flex-wrap items-center gap-2">
      <input aria-label="operations" className={`${inputCls} min-w-0 flex-1`} value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => e.key === "Enter" && onRun()} placeholder={hint} />
      <button type="button" className={btn} onClick={onRun}>
        Run
      </button>
      <button type="button" className={btn} onClick={onReset}>
        Reset
      </button>
    </div>
  );
}

/* ---------------- B-tree ---------------- */

export function BTreeView({ tree }: { tree: BSnap }) {
  const box = (b: BSnap) => Math.max(1, b.keys.length) * 26 + 8;
  const widest = useMemo(() => {
    let m = 0;
    const go = (b: BSnap) => {
      m = Math.max(m, box(b));
      b.kids.forEach(go);
    };
    go(tree);
    return m;
  }, [tree]);
  const { nodes, w, h } = layout(tree, (b) => b.kids, widest + 10, 64, widest / 2 + 8);
  return (
    <Svg w={w} h={h} label="B-tree">
      {nodes.map((p, i) => p.parent && <line key={`e${i}`} x1={p.parent.x} y1={p.parent.y + 12} x2={p.x} y2={p.y - 12} className={edgeCls} strokeWidth={1.5} />)}
      {nodes.map((p, i) => {
        const bw = box(p.node);
        return (
          <g key={i} transform={`translate(${p.x - bw / 2},${p.y - 13})`}>
            <rect width={bw} height={26} rx={5} strokeWidth={p.node.hl ? 2.5 : 1.5} className={p.node.hl ? "fill-neon/15 stroke-neon" : "fill-card stroke-muted-foreground"} />
            {p.node.keys.map((k, j) => (
              <g key={j}>
                {j > 0 && <line x1={4 + j * 26} y1={4} x2={4 + j * 26} y2={22} className="stroke-border" />}
                <text x={4 + j * 26 + 13} y={13} textAnchor="middle" dominantBaseline="central" fontSize={12} className={nodeText}>
                  {k}
                </text>
              </g>
            ))}
          </g>
        );
      })}
    </Svg>
  );
}

/** Step through B-tree inserts and deletes for order m. Ops: "Insert(5) Delete(3)" or "+5 -3". */
export function BTreeSteps({ m = 5, ops: ops0 = "", start = "" }: { m?: number; ops?: string; start?: string }) {
  const [order, setOrder] = useState(m);
  const [text, setText] = useState(ops0);
  const [ops, setOps] = useState(ops0);
  const frames = useMemo(() => bRun(order, parseBOps(ops), (start.match(/-?\d+/g) ?? []).map(Number)).frames, [order, ops, start]);
  return (
    <Stepper
      title={`B-tree of order ${order}`}
      frames={frames}
      code={BTREE_PSEUDO}
      codeLabel="Outline"
      legend={[["bg-neon", "node changed in this step"]]}
      render={(s) => <BTreeView tree={s.tree} />}
      inputs={
        <div className="flex w-full flex-col gap-2">
          <Toggle value={String(order)} options={[["3", "order 3"], ["4", "order 4"], ["5", "order 5"]]} onChange={(v) => setOrder(Number(v))} />
          <OpsInput value={text} onChange={setText} onRun={() => setOps(text)} onReset={() => { setText(ops0); setOps(ops0); setOrder(m); }} hint="Insert(5) Delete(3), or +5 -3" />
        </div>
      }
    />
  );
}

/* ---------------- suffix trees ---------------- */

function TreeOfStrings({ root, labels }: { root: STNode; labels: (n: STNode) => string }) {
  const { nodes, w, h } = layout<STNode>(root, (n) => n.kids, 34, 70);
  return (
    <Svg w={w} h={h} label="Tree">
      {nodes.map(
        (p, i) =>
          p.parent && (
            <g key={`e${i}`}>
              <line x1={p.parent.x} y1={p.parent.y} x2={p.x} y2={p.y} className={edgeCls} strokeWidth={1.5} />
              <text x={(p.parent.x + p.x) / 2 + 3} y={(p.parent.y + p.y) / 2} fontSize={10} className="fill-sky font-mono">
                {labels(p.node)}
              </text>
            </g>
          ),
      )}
      {nodes.map((p, i) =>
        p.node.leaf !== undefined ? (
          <g key={i} transform={`translate(${p.x},${p.y})`}>
            <rect x={-10} y={-9} width={20} height={18} rx={3} className="fill-mint/25 stroke-mint" />
            <text textAnchor="middle" dominantBaseline="central" fontSize={10} className={nodeText}>
              {p.node.leaf}
            </text>
          </g>
        ) : (
          <circle key={i} cx={p.x} cy={p.y} r={6} className="fill-violet/30 stroke-violet" strokeWidth={1.5} />
        ),
      )}
    </Svg>
  );
}

/** A trie of words: one character per edge, the word's number where its spelling ends. */
export function TrieView({ words }: { words: string[] }) {
  const root = useMemo(() => trie(words), [words]);
  return (
    <Panel title="Trie" legend={[["bg-violet", "node"], ["bg-mint", "word number"]]}>
      <p className="mb-3 font-mono text-xs text-muted-foreground">{words.map((w, i) => `${i}) ${w}`).join("   ")}</p>
      <div className="overflow-x-auto">
        <TreeOfStrings root={root} labels={(n) => n.label} />
      </div>
    </Panel>
  );
}

/** The suffix trie or the suffix tree of a string, with the counts the exams ask for. */
export function SuffixTreeView({ text: text0 = "banana", mode: mode0 = "tree" }: { text?: string; mode?: "tree" | "trie" }) {
  const [text, setText] = useState(text0);
  const [mode, setMode] = useState<"tree" | "trie">(mode0);
  const [pairs, setPairs] = useState(false);
  const s = withSentinel(text.replace(/\$/g, "").slice(0, 16) || "a");
  const { root, stats } = useMemo(() => suffixTree(s), [s]);
  const tr = useMemo(() => suffixTrie(s), [s]);
  return (
    <Panel title={`${mode === "tree" ? "Suffix tree" : "Suffix trie"} of ${s}`} legend={[["bg-violet", "internal node"], ["bg-mint", "leaf: where the suffix starts"]]}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input aria-label="string" className={`${inputCls} w-48`} value={text} onChange={(e) => setText(e.target.value)} />
        <Toggle<"tree" | "trie"> value={mode} options={[["trie", "suffix trie"], ["tree", "suffix tree"]]} onChange={setMode} />
        {mode === "tree" && (
          <button type="button" className={btn} aria-pressed={pairs} onClick={() => setPairs((v) => !v)}>
            {pairs ? "show letters" : "show [start, length]"}
          </button>
        )}
      </div>
      <div className="overflow-x-auto">
        <TreeOfStrings root={mode === "tree" ? root : tr} labels={(n) => (mode === "tree" && pairs ? `[${n.start},${n.label.length}]` : n.label)} />
      </div>
      {mode === "tree" ? (
        <p className="mt-3 font-mono text-xs text-muted-foreground">
          {stats.nodes} nodes: the root, {stats.internal - 1} other internal nodes and {stats.leaves} leaves. {stats.two} with exactly 2 children, {stats.three} with 3 or more (the root counts).
        </p>
      ) : (
        <p className="mt-3 font-mono text-xs text-muted-foreground">One character per edge: about n²/2 nodes. The suffix tree squeezes every chain of one-child nodes into one edge.</p>
      )}
    </Panel>
  );
}

/* ---------------- prefix doubling ---------------- */

/** The rank table of prefix doubling, one iteration per row, revealed one row at a time. */
export function PrefixDoublingTable({ text: text0 = "ACGACTACGATAAC" }: { text?: string }) {
  const [text, setText] = useState(text0);
  const pd = useMemo(() => prefixDoubling(text.replace(/\$/g, "").slice(0, 20) || "a"), [text]);
  const [shown, setShown] = useState(1);
  const its = pd.iterations.slice(0, shown);
  const cell = "border border-border px-1.5 py-0.5 text-center";
  return (
    <Panel title="Prefix doubling" legend={[["bg-orange", "rank changed from the row above"]]}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input aria-label="string" className={`${inputCls} w-56`} value={text} onChange={(e) => { setText(e.target.value); setShown(1); }} />
        <button type="button" className={btn} disabled={shown >= pd.iterations.length} onClick={() => setShown((n) => n + 1)}>
          Next iteration
        </button>
        <button type="button" className={btn} onClick={() => setShown(1)}>
          Reset
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="font-mono text-xs">
          <thead>
            <tr>
              <th className={cell}>i</th>
              {[...pd.s].map((_, i) => (
                <th key={i} className={cell}>{i}</th>
              ))}
              <th className={cell}>max</th>
              <th className={cell}>sum</th>
            </tr>
            <tr>
              <th className={cell}>char</th>
              {[...pd.s].map((c, i) => (
                <th key={i} className={`${cell} text-sky`}>{c}</th>
              ))}
              <th className={cell} />
              <th className={cell} />
            </tr>
          </thead>
          <tbody>
            {its.map((row, r) => (
              <tr key={row.it}>
                <td className={cell}>it {row.it}</td>
                {row.rank.map((v, i) => (
                  <td key={i} className={`${cell} ${r > 0 && its[r - 1].rank[i] !== v ? "bg-orange/20" : ""}`} title={row.pairs ? `(${row.pairs[i][0]}, ${row.pairs[i][1]})` : undefined}>
                    {v}
                  </td>
                ))}
                <td className={cell}>{Math.max(...row.rank)}</td>
                <td className={cell}>{row.rank.reduce((a, b) => a + b, 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        {shown < pd.iterations.length
          ? `Iteration ${shown} sorts each suffix by the pair (its rank, the rank ${1 << (shown - 1)} places later), with −1 past the end. Hover a cell to see its pair once it is shown.`
          : `Every rank is different, so this row is the inverse of the suffix array. Suffix array: ${pd.sa.join(" ")}.`}
      </p>
    </Panel>
  );
}

/* ---------------- Burrows-Wheeler ---------------- */

/** Sorted suffixes with the B column, and backward search for a pattern, one character at a time. */
export function BWTExplorer({ text: text0 = "mississippi", pattern: p0 = "ssi" }: { text?: string; pattern?: string }) {
  const [text, setText] = useState(text0);
  const [pattern, setPattern] = useState(p0);
  const s = withSentinel(text.replace(/\$/g, "").slice(0, 18) || "a");
  const B = useMemo(() => bwtB(s), [s]);
  const sorted = useMemo(() => [...s].map((_, i) => i).sort((a, b) => cmpSuf(s, a, b)), [s]);
  const search = useMemo(() => bwtSearch(B, pattern), [B, pattern]);
  const [step, setStep] = useState(0);
  const st = search.steps[Math.min(step, search.steps.length - 1)];
  const C = bwtC(B);
  return (
    <Panel title="Burrows-Wheeler transform" legend={[["bg-neon", "rows that start with the part read so far"]]}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input aria-label="text" className={`${inputCls} w-40`} value={text} onChange={(e) => { setText(e.target.value); setStep(0); }} />
        <input aria-label="pattern" className={`${inputCls} w-24`} value={pattern} onChange={(e) => { setPattern(e.target.value); setStep(0); }} />
        <button type="button" className={btn} disabled={step >= search.steps.length - 1} onClick={() => setStep((x) => x + 1)}>
          Read next character
        </button>
        <button type="button" className={btn} onClick={() => setStep(0)}>
          Reset
        </button>
      </div>
      <div className="flex flex-wrap gap-6">
        <table className="font-mono text-xs">
          <thead>
            <tr className="text-muted-foreground">
              <th className="px-2 text-right">row</th>
              <th className="px-2 text-left">sorted suffix</th>
              <th className="px-2">B</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((start, r) => {
              const on = st && r >= st.first && r <= st.last;
              return (
                <tr key={r} className={on ? "bg-neon/15" : ""}>
                  <td className="px-2 text-right text-muted-foreground">{r}</td>
                  <td className="px-2">{s.slice(start)}</td>
                  <td className="px-2 text-center text-sky">{B[r]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="min-w-[12rem] text-sm">
          <div className="mb-2 font-mono text-xs text-muted-foreground">
            C: {Object.keys(C).sort(charCmp).map((c) => `${c}=${C[c]}`).join("  ")}
          </div>
          {search.steps.length === 0 ? (
            <p>The last character of the pattern is not in the text, so there are no matches.</p>
          ) : (
            search.steps.slice(0, step + 1).map((x, i) => (
              <p key={i} className="mb-1.5 font-mono text-xs">
                {i === 0
                  ? `"${x.suffix}": rows ${x.first} to ${x.last}, where C says ${x.ch} starts.`
                  : `"${x.suffix}": first = C[${x.ch}] + Occ(${x.ch}, ${search.steps[i - 1].first - 1}) = ${C[x.ch]} + ${x.occFirst} = ${x.first}; last = C[${x.ch}] + Occ(${x.ch}, ${search.steps[i - 1].last}) − 1 = ${x.last}.`}
              </p>
            ))
          )}
          {step >= search.steps.length - 1 && search.steps.length > 0 && (
            <p className="mt-2 text-sm">
              {search.count > 0 ? `${search.count} occurrence${search.count > 1 ? "s" : ""}: rows ${search.first} to ${search.last}.` : "first is past last: no occurrences."}
            </p>
          )}
        </div>
      </div>
    </Panel>
  );
}

function cmpSuf(s: string, a: number, b: number) {
  const x = s.slice(a);
  const y = s.slice(b);
  for (let i = 0; i < Math.min(x.length, y.length); i++) {
    const c = charCmp(x[i], y[i]);
    if (c) return c;
  }
  return x.length - y.length;
}

/* ---------------- interval tree ---------------- */

type ITN = { id: number; label: string; max: number; red: boolean; kids: ITN[]; hollow?: boolean };

/** An interval tree (a red-black tree on low ends, each node keeping the largest high end below it) and its two searches. */
export function IntervalTreeSearch({ intervals, query: q0 }: { intervals: [number, number][]; query: [number, number] }) {
  const t = useMemo(() => intervalTree(intervals as Interval[]), [intervals]);
  const [lo, setLo] = useState(String(q0[0]));
  const [hi, setHi] = useState(String(q0[1]));
  const [mode, setMode] = useState<"one" | "all">("one");
  const q: Interval = [Number(lo) || 0, Number(hi) || 0];
  const run = useMemo(() => {
    const s = intervalSearches(t.snap);
    return mode === "one" ? s.searchOne(q) : s.searchAll(q);
  }, [t, mode, q[0], q[1]]); // eslint-disable-line react-hooks/exhaustive-deps
  const [step, setStep] = useState(0);
  const steps = run.steps;
  const cur = steps[Math.min(step, steps.length - 1)];
  const seen = new Set(steps.slice(0, step + 1).map((s) => s.id));
  const by = new Map(t.snap.nodes.map((n) => [n.id, n]));
  const nest = (id: number | null): ITN | null => {
    if (id === null) return null;
    const n = by.get(id)!;
    const kids = [nest(n.left), nest(n.right)];
    const real = kids.some(Boolean) ? kids.map((k) => k ?? { id: -1, label: "", max: 0, red: false, kids: [], hollow: true }) : [];
    return { id, label: fmtIv(n.iv), max: n.max, red: n.red, kids: real };
  };
  const root = nest(t.snap.root)!;
  const { nodes, w, h } = layout<ITN>(root, (n) => n.kids, 62, 64, 40);
  return (
    <Panel title="Interval tree search" legend={[["bg-orange", "red"], ["bg-zinc-800", "black"], ["bg-neon", "visited"]]}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Toggle value={mode} options={[["one", "find one"], ["all", "find all"]]} onChange={(v) => { setMode(v); setStep(0); }} />
        <span className="font-mono text-xs">query [</span>
        <input aria-label="query low" className={`${inputCls} w-16`} value={lo} onChange={(e) => { setLo(e.target.value); setStep(0); }} />
        <input aria-label="query high" className={`${inputCls} w-16`} value={hi} onChange={(e) => { setHi(e.target.value); setStep(0); }} />
        <span className="font-mono text-xs">]</span>
        <button type="button" className={btn} disabled={step >= steps.length - 1} onClick={() => setStep((x) => x + 1)}>
          Next step
        </button>
      </div>
      <div className="overflow-x-auto">
        <Svg w={w} h={h} label="Interval tree">
          {nodes.map((p, i) => p.parent && !p.node.hollow && <line key={`e${i}`} x1={p.parent.x} y1={p.parent.y} x2={p.x} y2={p.y} className={edgeCls} strokeWidth={1.5} />)}
          {nodes.map(
            (p, i) =>
              !p.node.hollow && (
                <g key={i} transform={`translate(${p.x},${p.y})`}>
                  <rect x={-30} y={-13} width={60} height={26} rx={13} strokeWidth={seen.has(p.node.id) ? 3 : 1.5} className={`${p.node.red ? "fill-orange" : "fill-zinc-800"} ${cur?.id === p.node.id ? "stroke-neon" : seen.has(p.node.id) ? "stroke-neon/60" : "stroke-transparent"}`} />
                  <text textAnchor="middle" dominantBaseline="central" fontSize={10} className="fill-white font-mono">
                    {p.node.label}
                  </text>
                  <text y={22} textAnchor="middle" fontSize={9} className="fill-muted-foreground font-mono">
                    max {p.node.max}
                  </text>
                </g>
              ),
          )}
        </Svg>
      </div>
      <p className="mt-3 min-h-[3em] text-sm">{cur ? cur.why : "The tree is empty."}</p>
      {step >= steps.length - 1 && mode === "all" && "found" in run && Array.isArray(run.found) && (
        <p className="font-mono text-xs text-muted-foreground">Found: {(run.found as Interval[]).map(fmtIv).join(" ") || "none"}</p>
      )}
    </Panel>
  );
}

/* ---------------- segment tree ---------------- */

/** A segment tree of elementary half-open pieces; a query interval breaks into its canonical nodes. */
export function SegmentTreeView({ intervals, query: q0 }: { intervals: [number, number][]; query: [number, number] }) {
  const { root } = useMemo(() => segmentTree(intervals as Interval[]), [intervals]);
  const [lo, setLo] = useState(String(q0[0]));
  const [hi, setHi] = useState(String(q0[1]));
  const res = useMemo(() => canonical(root, Number(lo), Number(hi)), [root, lo, hi]);
  const verdict = new Map(res.visits.map((v) => [v.node.id, v.verdict]));
  const { nodes, w, h } = layout<SegNode>(root, (n) => (n.leaf ? [] : [n.left!, n.right!]), 64, 62, 36);
  const fill = (id: number) => (verdict.get(id) === "contained" ? "fill-neon/25 stroke-neon" : verdict.get(id) === "partial" ? "fill-sky/15 stroke-sky" : verdict.get(id) === "disjoint" ? "fill-card stroke-muted-foreground/40" : "fill-card stroke-border");
  return (
    <Panel title="Segment tree" legend={[["bg-neon", "canonical node: fully inside"], ["bg-sky", "partly inside: go down"], ["bg-muted", "outside or not visited"], ["bg-orange", "input intervals stored at a node"]]}>
      <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-xs">
        query [
        <input aria-label="query low" className={`${inputCls} w-16`} value={lo} onChange={(e) => setLo(e.target.value)} />,
        <input aria-label="query high" className={`${inputCls} w-16`} value={hi} onChange={(e) => setHi(e.target.value)} />[
      </div>
      <div className="overflow-x-auto">
        <Svg w={w} h={h} label="Segment tree">
          {nodes.map((p, i) => p.parent && <line key={`e${i}`} x1={p.parent.x} y1={p.parent.y} x2={p.x} y2={p.y} className={edgeCls} strokeWidth={1.5} />)}
          {nodes.map((p, i) => (
            <g key={i} transform={`translate(${p.x},${p.y})`}>
              <rect x={-25} y={-11} width={50} height={22} rx={4} strokeWidth={1.5} className={fill(p.node.id)} />
              <text textAnchor="middle" dominantBaseline="central" fontSize={10} className={nodeText}>
                [{p.node.lo},{p.node.hi}[
              </text>
              {p.node.att.length > 0 && (
                <text y={20} textAnchor="middle" fontSize={8} className="fill-orange font-mono">
                  {p.node.att.map((iv) => `[${iv[0]},${iv[1]}[`).join(" ")}
                </text>
              )}
            </g>
          ))}
        </Svg>
      </div>
      <p className="mt-3 font-mono text-xs">
        Canonical pieces: {res.nodes.map((n) => `[${n.lo},${n.hi}[`).join(" ") || "none"}
      </p>
    </Panel>
  );
}

/** An array in the leaves, and the sum (or minimum) of each part in the nodes above. A range is answered from its canonical nodes. */
export function RangeQueryTree({ values: v0 = [0, 1, 0, 0, 1, 0, 0, 1], range = [2, 7] }: { values?: number[]; range?: [number, number] }) {
  const [values, setValues] = useState(v0);
  const [op, setOp] = useState<RangeOp>("sum");
  const [i, setI] = useState(String(range[0]));
  const [j, setJ] = useState(String(range[1]));
  const [pos, setPos] = useState("2");
  const [val, setVal] = useState("1");
  const [changed, setChanged] = useState<RQNode[]>([]);
  const t = useMemo(() => rangeQueryTree(values, op), [values, op]);
  const lo = Math.max(0, Math.min(Number(i) || 0, values.length - 1));
  const hi = Math.max(lo, Math.min(Number(j) || 0, values.length - 1));
  const q = t.query(lo, hi);
  const used = new Set(q.used.map((n) => `${n.lo}-${n.hi}`));
  const touched = new Set(changed.map((n) => `${n.lo}-${n.hi}`));
  const { nodes, w, h } = layout<RQNode>(t.root, (n) => (n.left ? [n.left, n.right!] : []), 48, 56, 30);
  const update = () => {
    const p = Number(pos);
    if (!Number.isInteger(p) || p < 0 || p >= values.length) return;
    const next = [...values];
    next[p] = Number(val) || 0;
    const path = rangeQueryTree(values, op).update(p, Number(val) || 0);
    setChanged(path);
    setValues(next);
  };
  return (
    <Panel title={`Range ${op} with a segment tree`} legend={[["bg-neon", "canonical nodes of the range"], ["bg-orange", "recomputed by the last change"]]}>
      <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-xs">
        <Toggle<RangeOp> value={op} options={[["sum", "sum"], ["min", "min"]]} onChange={(o) => { setOp(o); setChanged([]); }} />
        range
        <input aria-label="from" className={`${inputCls} w-14`} value={i} onChange={(e) => setI(e.target.value)} />…
        <input aria-label="to" className={`${inputCls} w-14`} value={j} onChange={(e) => setJ(e.target.value)} />
        <span className="ml-2">A[</span>
        <input aria-label="position" className={`${inputCls} w-12`} value={pos} onChange={(e) => setPos(e.target.value)} />
        ] =
        <input aria-label="new value" className={`${inputCls} w-14`} value={val} onChange={(e) => setVal(e.target.value)} />
        <button type="button" className={btn} onClick={update}>
          Change
        </button>
        <button type="button" className={btn} onClick={() => { setValues(v0); setChanged([]); }}>
          Reset
        </button>
      </div>
      <div className="overflow-x-auto">
        <Svg w={w} h={h} label="Range query tree">
          {nodes.map((p, k) => p.parent && <line key={`e${k}`} x1={p.parent.x} y1={p.parent.y} x2={p.x} y2={p.y} className={edgeCls} strokeWidth={1.5} />)}
          {nodes.map((p, k) => {
            const id = `${p.node.lo}-${p.node.hi}`;
            return (
              <g key={k} transform={`translate(${p.x},${p.y})`}>
                <rect x={-21} y={-12} width={42} height={24} rx={4} strokeWidth={used.has(id) ? 2.5 : 1.5} className={used.has(id) ? "fill-neon/20 stroke-neon" : touched.has(id) ? "fill-orange/15 stroke-orange" : "fill-card stroke-border"} />
                <text y={-2} textAnchor="middle" fontSize={11} className={nodeText}>
                  {p.node.value}
                </text>
                <text y={8} textAnchor="middle" fontSize={7} className="fill-muted-foreground font-mono">
                  {p.node.lo === p.node.hi ? `i=${p.node.lo}` : `${p.node.lo}…${p.node.hi}`}
                </text>
              </g>
            );
          })}
        </Svg>
      </div>
      <p className="mt-3 font-mono text-xs">
        {op} of {lo}…{hi} = {q.used.map((n) => (n.lo === n.hi ? `A[${n.lo}]` : `[${n.lo}…${n.hi}]`)).join(op === "sum" ? " + " : ", ")} = {q.value}
      </p>
    </Panel>
  );
}

/* ---------------- kd tree ---------------- */

/** Points, the kd tree's split lines and a query rectangle. Tested points are the leaves the query reaches. */
export function KdTreePlane({ points, rect: r0 }: { points: [number, number][]; rect: [number, number, number, number] }) {
  const pts = points as Point[];
  const t = useMemo(() => kdTree(pts), [pts]);
  const [r, setR] = useState(r0.map(String));
  const rect: Rect = { x1: Number(r[0]), x2: Number(r[1]), y1: Number(r[2]), y2: Number(r[3]) };
  const q = t.query(rect);
  const tested = new Set(q.tested.map(fmtPt));
  const X = Math.max(...pts.map((p) => p[0])) + 1;
  const Y = Math.max(...pts.map((p) => p[1])) + 1;
  const S = 300 / Math.max(X, Y);
  const W = X * S + 20;
  const H = Y * S + 20;
  const sx = (x: number) => 10 + x * S;
  const sy = (y: number) => H - 10 - y * S;
  const lines: ReactNode[] = [];
  const walk = (n: KdNode, b: Rect) => {
    if (n.pt) return;
    if (n.c === 0) {
      lines.push(<line key={n.id} x1={sx(n.sep!)} x2={sx(n.sep!)} y1={sy(b.y1)} y2={sy(b.y2)} className={n.depth === 0 ? "stroke-violet" : "stroke-violet/50"} strokeWidth={n.depth === 0 ? 2 : 1} />);
      walk(n.left!, { ...b, x2: n.sep! });
      walk(n.right!, { ...b, x1: n.sep! });
    } else {
      lines.push(<line key={n.id} y1={sy(n.sep!)} y2={sy(n.sep!)} x1={sx(b.x1)} x2={sx(b.x2)} className="stroke-sky/70" strokeWidth={1} />);
      walk(n.left!, { ...b, y2: n.sep! });
      walk(n.right!, { ...b, y1: n.sep! });
    }
  };
  walk(t.root, { x1: 0, x2: X, y1: 0, y2: Y });
  return (
    <Panel title="Kd tree query" legend={[["bg-violet", "split on x"], ["bg-sky", "split on y"], ["bg-orange", "tested"], ["bg-neon", "tested and inside"]]}>
      <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-xs">
        {["x1", "x2", "y1", "y2"].map((name, i) => (
          <label key={name} className="flex items-center gap-1">
            {name}
            <input aria-label={name} className={`${inputCls} w-16`} value={r[i]} onChange={(e) => setR((old) => old.map((v, j) => (j === i ? e.target.value : v)))} />
          </label>
        ))}
      </div>
      <Svg w={W} h={H} label="Kd tree plane">
        <rect x={10} y={10} width={X * S} height={Y * S} className="fill-transparent stroke-border" />
        {lines}
        <rect x={sx(rect.x1)} y={sy(rect.y2)} width={Math.max(0, (rect.x2 - rect.x1) * S)} height={Math.max(0, (rect.y2 - rect.y1) * S)} className="fill-neon/10 stroke-neon" strokeDasharray="5 3" strokeWidth={1.5} />
        {pts.map((p) => {
          const k = fmtPt(p);
          const inside = inRect(p, rect);
          return (
            <g key={k}>
              <circle cx={sx(p[0])} cy={sy(p[1])} r={tested.has(k) ? 6 : 4} className={tested.has(k) ? (inside ? "fill-neon stroke-neon" : "fill-orange stroke-orange") : "fill-muted-foreground stroke-none"} />
              <text x={sx(p[0]) + 7} y={sy(p[1]) - 6} fontSize={9} className="fill-muted-foreground font-mono">
                {p[0]},{p[1]}
              </text>
            </g>
          );
        })}
      </Svg>
      <p className="mt-3 font-mono text-xs">
        Tested: {q.tested.map(fmtPt).join(" ") || "none"} · inside: {q.inside.map(fmtPt).join(" ") || "none"}
      </p>
    </Panel>
  );
}

/* ---------------- disjoint sets ---------------- */

type UFN = { id: number; kids: UFN[] };

/** A forest of disjoint sets with union by weight. Click two elements to join their sets, one to find its root. */
export function UnionFindForest({ n = 8, finds }: { n?: number; finds?: number[] }) {
  const fresh = () => (finds ? DisjointSets.fromFinds(finds) : new DisjointSets(n));
  const [ds, setDs] = useState(fresh);
  const [, bump] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [msg, setMsg] = useState("Click an element, then another, to Union their sets.");
  const [path, setPath] = useState<number[]>([]);
  const size = ds.p.length;
  const forest: UFN = { id: -1, kids: [] };
  const nodes = new Map<number, UFN>();
  for (let i = 0; i < size; i++) nodes.set(i, { id: i, kids: [] });
  for (let i = 0; i < size; i++) (ds.p[i] === i ? forest : nodes.get(ds.p[i])!).kids.push(nodes.get(i)!);
  const { nodes: placed, w, h } = layout<UFN>(forest, (x) => x.kids, 40, 52, 24);
  const click = (i: number) => {
    if (pick === null) {
      const f = ds.find(i);
      setPath(f.path);
      setPick(i);
      setMsg(`Find(${i}) = ${f.root}, following ${f.path.join(" → ")}. Click another element to Union(${i}, ·).`);
      return;
    }
    if (pick === i) {
      setPick(null);
      setPath([]);
      return;
    }
    const a = pick;
    const r = ds.union(a, i);
    setPick(null);
    setPath([]);
    setMsg(r.joined ? `Union(${a}, ${i}): the trees have ${r.sizes[0]} and ${r.sizes[1]} elements, so root ${r.child} goes under root ${r.parent}.${r.sizes[0] === r.sizes[1] ? " A tie: the root of the second argument's tree becomes the parent." : ""}` : `${a} and ${i} are already in the same set.`);
    bump((x) => x + 1);
  };
  return (
    <Panel title="Disjoint sets" legend={[["bg-neon", "Find path"], ["bg-violet", "picked"]]}>
      <div className="overflow-x-auto">
        <Svg w={w} h={h} label="Disjoint set forest">
          {placed.map((p, i) => p.parent && p.parent.node.id >= 0 && <line key={`e${i}`} x1={p.parent.x} y1={p.parent.y} x2={p.x} y2={p.y} className={edgeCls} strokeWidth={1.5} />)}
          {placed.map(
            (p) =>
              p.node.id >= 0 && (
                <g key={p.node.id} transform={`translate(${p.x},${p.y - 30})`} onClick={() => click(p.node.id)} className="cursor-pointer" role="button" aria-label={`element ${p.node.id}`}>
                  <circle r={15} strokeWidth={2} className={pick === p.node.id ? "fill-violet/30 stroke-violet" : path.includes(p.node.id) ? "fill-neon/20 stroke-neon" : "fill-card stroke-muted-foreground"} />
                  <text textAnchor="middle" dominantBaseline="central" fontSize={12} className={nodeText}>
                    {p.node.id}
                  </text>
                </g>
              ),
          )}
        </Svg>
      </div>
      <p className="mt-3 min-h-[3em] text-sm">{msg}</p>
      <div className="flex items-center gap-3">
        <button type="button" className={btn} onClick={() => { setDs(fresh()); setPick(null); setPath([]); setMsg("Click an element, then another, to Union their sets."); }}>
          Reset
        </button>
        <span className="font-mono text-xs text-muted-foreground">height {ds.height()}</span>
      </div>
    </Panel>
  );
}

/* ---------------- Bloom filter ---------------- */

/** Add words to a Bloom filter of m bits with k hash functions, then ask whether a word is in it. */
export function BloomFilterPlay({ m = 20, k = 3 }: { m?: number; k?: number }) {
  const [bits, setBits] = useState<number[]>(() => Array(m).fill(0));
  const [added, setAdded] = useState<string[]>([]);
  const [word, setWord] = useState("cat");
  const pos = bloomPositions(word, k, m);
  const all = pos.every((p) => bits[p]);
  const add = () => {
    if (!word || added.includes(word)) return;
    setBits((b) => b.map((v, i) => (pos.includes(i) ? 1 : v)));
    setAdded((a) => [...a, word]);
  };
  const verdict = !word ? "" : added.includes(word) ? `"${word}" was added, and all its bits are 1.` : all ? `All ${k} bits are 1, so the filter says "maybe", but "${word}" was never added: a false positive.` : `At least one bit is 0, so "${word}" is certainly not in the set.`;
  return (
    <Panel title={`Bloom filter, m = ${m}, k = ${k}`} legend={[["bg-violet", "bit set to 1"], ["bg-neon", "this word's bits"]]}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input aria-label="word" className={`${inputCls} w-36`} value={word} onChange={(e) => setWord(e.target.value.trim())} onKeyDown={(e) => e.key === "Enter" && add()} />
        <button type="button" className={btn} onClick={add}>
          Add
        </button>
        <button type="button" className={btn} onClick={() => { setBits(Array(m).fill(0)); setAdded([]); }}>
          Clear
        </button>
      </div>
      <div className="flex flex-wrap gap-1 font-mono text-[11px]">
        {bits.map((b, i) => (
          <div key={i} className={`flex h-9 w-7 flex-col items-center justify-center rounded border ${pos.includes(i) ? "border-neon" : "border-border"} ${b ? "bg-violet/25" : ""}`}>
            <span>{b}</span>
            <span className="text-[9px] text-muted-foreground">{i}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 min-h-[3em] text-sm">
        h(“{word}”) = {pos.join(", ")}. {verdict}
      </p>
      <p className="font-mono text-xs text-muted-foreground">
        Added: {added.join(", ") || "nothing yet"} · expected false-positive rate now {(bloomFalsePositive(m, added.length, k) * 100).toFixed(1)}%
      </p>
    </Panel>
  );
}

/* ---------------- extendible hashing ---------------- */

type EHState = ReturnType<typeof ehRun>["frames"][number]["snap"];

/** Step through extendible hashing on the last bits of each key. */
export function ExtendibleHashSteps({ cap = 3, keys: k0 = "6 7 11 5 9", bits = 4 }: { cap?: number; keys?: string; bits?: number }) {
  const [text, setText] = useState(k0);
  const [keys, setKeys] = useState(k0);
  const run = useMemo(() => ehRun(cap, (keys.match(/\d+/g) ?? []).map(Number), bits), [cap, keys, bits]);
  const frames: Frame<EHState>[] = run.frames.map((f) => ({ state: f.snap, line: -1, message: f.message, stats: { "global depth": f.snap.global } }));
  const bin = (k: number) => (k % (1 << bits)).toString(2).padStart(bits, "0");
  return (
    <Stepper
      title={`Extendible hashing, buckets of ${cap}`}
      frames={frames}
      code={["insert(k):", "  follow entry (last d bits of k)", "  bucket full? split it on its next bit", "    local depth = global depth? double the directory first", "  put k in its bucket"]}
      codeLabel="Outline"
      legend={[["bg-neon", "bucket changed"]]}
      render={(s) => (
        <div className="flex items-start gap-8 font-mono text-xs">
          <div>
            <div className="mb-1 text-muted-foreground">directory (d = {s.global})</div>
            {s.dir.map((b, j) => (
              <div key={j} className="mb-1 flex items-center gap-2">
                <span className="w-10 rounded border border-border px-1 text-center">{s.global ? j.toString(2).padStart(s.global, "0") : "·"}</span>
                <span className="text-muted-foreground">→ B{b}</span>
              </div>
            ))}
          </div>
          <div>
            <div className="mb-1 text-muted-foreground">buckets</div>
            {s.buckets.map((b, i) => (
              <div key={i} className={`mb-1 rounded border px-2 py-1 ${s.hl === i ? "border-neon bg-neon/10" : "border-border"}`}>
                B{i} <span className="text-muted-foreground">(local {b.depth})</span>: {b.keys.map((k) => `${k} = ${bin(k)}`).join(", ") || "empty"}
              </div>
            ))}
          </div>
        </div>
      )}
      inputs={<OpsInput value={text} onChange={setText} onRun={() => setKeys(text)} onReset={() => { setText(k0); setKeys(k0); }} hint="keys to insert, e.g. 6 7 11 5 9" />}
    />
  );
}
