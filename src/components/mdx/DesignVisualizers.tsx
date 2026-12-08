import { useMemo, useState } from "react";
import { FocusPanel, btn, inputCls, Stepper, Toggle, vizCard, vizHeader } from "@/components/mdx/vizKit";
import { HuffTree } from "@/components/mdx/AdvancedVisualizers";
import { huffmanFrames, CLRS_ACTIVITIES, type Activity, type WEdge } from "@/lib/advancedAlgorithms";
import {
  bestWhole,
  CHANGE_CODE,
  coinChangeFrames,
  cutInfo,
  DECODE_CODE,
  decodeFrames,
  FIB_CODE,
  fibCallTree,
  fibTreeFrames,
  fractionalKnapsack,
  greedyWhole,
  kruskalEdges,
  routeCost,
  selectByRule,
  type ActivityRule,
  type KItem,
} from "@/lib/designStrategies";

/* ============================================================
   Visualizers for the Design Strategies module of Advanced
   Algorithms: DP, greedy choices, cuts, prefix codes. Logic in
   src/lib/designStrategies.ts. Colours follow AlgoVisualizers:
   neon = now, sky = read / in progress, mint = done / good,
   orange = wrong / wasted, violet = the set being built.
   ============================================================ */

function Panel({ title, legend, children }: { title: string; legend?: [string, string][]; children: React.ReactNode }) {
  return (
    <FocusPanel title={title} eyebrowTone="text-violet" legend={legend} cardClass={vizCard} headerClass={vizHeader} bodyClass="p-5 flex flex-col gap-5">
      {children}
    </FocusPanel>
  );
}

/* ----------------------- Fibonacci call tree ----------------------- */

export function FibCallTree({ n: n0 = 5, memo: memo0 = false }: { n?: number; memo?: boolean }) {
  const [n, setN] = useState(n0);
  const [memo, setMemo] = useState(memo0);
  const calls = useMemo(() => fibCallTree(n, memo), [n, memo]);
  const frames = useMemo(() => fibTreeFrames(n, memo), [n, memo]);
  const leaves = Math.max(...calls.map((c) => c.x)) + 1;
  const depth = Math.max(...calls.map((c) => c.depth));
  const X = (x: number) => 30 + x * 46;
  const Y = (d: number) => 24 + d * 56;
  const W = X(leaves - 1) + 30;
  const H = Y(depth) + 30;
  const firstSeen = new Map<number, number>();
  calls.forEach((c) => !firstSeen.has(c.n) && firstSeen.set(c.n, c.id));
  return (
    <Stepper
      title={memo ? "Fibonacci with a memo table" : "Fibonacci by plain recursion"}
      frames={frames}
      code={FIB_CODE[memo ? "memo" : "plain"]}
      codeLabel="C++"
      legend={memo ? [["bg-neon", "running now"], ["bg-sky", "finished"], ["bg-mint", "looked up in the table"]] : [["bg-neon", "running now"], ["bg-sky", "finished"], ["bg-orange", "repeats earlier work"]]}
      render={(s) => (
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="block mx-auto max-w-none" role="img" aria-label={`Call tree of f(${n})`}>
          {calls.slice(0, s.shown).map((c) =>
            c.parent === null ? null : <line key={`e${c.id}`} x1={X(calls[c.parent].x)} y1={Y(calls[c.parent].depth)} x2={X(c.x)} y2={Y(c.depth)} className="stroke-border" strokeWidth={1.5} />,
          )}
          {calls.slice(0, s.shown).map((c) => {
            const done = s.done.includes(c.id);
            const repeat = !memo && firstSeen.get(c.n) !== c.id;
            const cls = c.lookup ? "fill-mint/25 stroke-mint" : !done ? "fill-neon/25 stroke-neon" : repeat ? "fill-orange/15 stroke-orange" : "fill-sky/15 stroke-sky";
            return (
              <g key={c.id} transform={`translate(${X(c.x)},${Y(c.depth)})`}>
                <circle r={18} strokeWidth={2} className={`transition-colors duration-300 ${cls}`} />
                <text textAnchor="middle" dominantBaseline="central" fontSize={12} className="font-mono fill-current">
                  f({c.n})
                </text>
              </g>
            );
          })}
        </svg>
      )}
      inputs={
        <div className="flex flex-wrap items-center gap-3">
          <Toggle<"plain" | "memo"> value={memo ? "memo" : "plain"} onChange={(v) => setMemo(v === "memo")} options={[["plain", "plain recursion"], ["memo", "with a memo table"]]} />
          <label className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            n
            <select value={n} onChange={(e) => setN(Number(e.target.value))} className="bg-transparent border border-border rounded-full px-3 py-1.5 text-foreground">
              {[3, 4, 5, 6, 7].map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </label>
        </div>
      }
    />
  );
}

/* --------------------------- coin change --------------------------- */

const CHANGE_SYSTEMS: Record<string, { coins: number[]; amount: number; label: string }> = {
  kron: { coins: [1, 7, 10], amount: 15, label: "Krons: 1, 7, 10" },
  small: { coins: [1, 3, 4], amount: 6, label: "1, 3, 4" },
  us: { coins: [1, 5, 10, 25], amount: 30, label: "US cents: 1, 5, 10, 25" },
};

export function CoinChangeDP({ system: sys0 = "kron" }: { system?: keyof typeof CHANGE_SYSTEMS }) {
  const [sys, setSys] = useState(sys0);
  const [amount, setAmount] = useState(CHANGE_SYSTEMS[sys0].amount);
  const coins = CHANGE_SYSTEMS[sys].coins;
  const frames = useMemo(() => coinChangeFrames(amount, coins), [amount, coins]);
  return (
    <Stepper
      title="Fewest coins, by dynamic programming"
      frames={frames}
      code={CHANGE_CODE}
      codeLabel="C++"
      legend={[["bg-neon", "amount being solved"], ["bg-sky", "amounts it reads"], ["bg-violet", "walking back"]]}
      render={(s) => (
        <div className="flex flex-col gap-3 min-w-fit">
          <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${amount + 1}, minmax(2.6rem, 1fr))` }}>
            {s.best.map((_, a) => (
              <div key={`i${a}`} className="text-center font-mono text-[11px] text-muted-foreground">
                {a}
              </div>
            ))}
            {s.best.map((v, a) => {
              const cls =
                a === s.at
                  ? "bg-neon/15 ring-2 ring-neon/50 motion-safe:scale-[1.06]"
                  : s.trace?.includes(a)
                    ? "bg-violet/15 ring-2 ring-violet/45"
                    : s.tried?.includes(a)
                      ? "bg-sky/15 ring-2 ring-sky/45"
                      : v === null
                        ? "border border-dashed border-border text-muted-foreground"
                        : "bg-secondary";
              return (
                <div key={a} className={`h-12 flex items-center justify-center rounded-xl font-mono text-base transition-all duration-300 motion-reduce:transition-none ${cls}`}>
                  {v ?? "·"}
                </div>
              );
            })}
            {s.last.map((c, a) => (
              <div key={`l${a}`} className="text-center font-mono text-[11px] text-sky min-h-[1em]">
                {c !== null ? `+${c}` : ""}
              </div>
            ))}
          </div>
          <div className="font-mono text-xs text-muted-foreground">top: amount · middle: fewest coins · bottom: the last coin used</div>
          {s.answer && (
            <div className="font-display text-lg font-semibold">
              answer: <span className="text-mint">{s.answer}</span>
            </div>
          )}
        </div>
      )}
      inputs={
        <div className="flex flex-wrap items-center gap-3">
          <Toggle
            value={sys}
            onChange={(v) => {
              setSys(v);
              setAmount(CHANGE_SYSTEMS[v].amount);
            }}
            options={Object.entries(CHANGE_SYSTEMS).map(([k, v]) => [k, v.label])}
          />
          <label className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            amount
            <select value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="bg-transparent border border-border rounded-full px-3 py-1.5 text-foreground">
              {Array.from({ length: 30 }, (_, i) => i + 1).map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
        </div>
      }
    />
  );
}

/* ------------------- fractional vs 0/1 knapsack ------------------- */

const KNAP_ITEMS: KItem[] = [
  { name: "1", v: 60, w: 10 },
  { name: "2", v: 100, w: 20 },
  { name: "3", v: 120, w: 30 },
];
const KNAP_TONES = ["bg-sky/40", "bg-violet/40", "bg-orange/40"];

export function KnapsackGreedy({ items = KNAP_ITEMS, capacity = 50 }: { items?: KItem[]; capacity?: number }) {
  const [mode, setMode] = useState<"fraction" | "greedy" | "best">("fraction");
  const res = mode === "fraction" ? fractionalKnapsack(items, capacity) : mode === "greedy" ? greedyWhole(items, capacity) : bestWhole(items, capacity);
  const used = items.reduce((s, it, i) => s + res.take[i] * it.w, 0);
  const note = {
    fraction: "Sorted by value per kilo, take each item whole while it fits, then cut a piece of the next one to fill the bag exactly. This is optimal when items can be split.",
    greedy: "The same order, but an item that doesn't fit whole is skipped. The bag has room left over and the value is lower than the best possible.",
    best: "Trying every subset finds the true best for whole items. Notice it leaves out item 1, the best value per kilo. Dynamic programming finds this without trying every subset.",
  }[mode];
  return (
    <Panel title="Knapsack: split items or whole items" legend={items.map((it, i) => [KNAP_TONES[i % 3], `item ${it.name}`])}>
      <Toggle<"fraction" | "greedy" | "best">
        value={mode}
        onChange={setMode}
        options={[
          ["fraction", "fractional: greedy"],
          ["greedy", "0/1: same greedy"],
          ["best", "0/1: true best"],
        ]}
      />
      <div className="grid gap-2 font-mono text-sm">
        {items.map((it, i) => (
          <div key={i} className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className={`inline-block w-3 h-3 rounded-full ${KNAP_TONES[i % 3]}`} />
            <span className="w-16">item {it.name}</span>
            <span className="w-28 text-muted-foreground">
              ${it.v}, {it.w} kg
            </span>
            <span className="w-28 text-muted-foreground">${(it.v / it.w).toFixed(0)} per kg</span>
            <span className={res.take[i] === 0 ? "text-muted-foreground" : "text-mint"}>
              {res.take[i] === 0 ? "left out" : res.take[i] === 1 ? "taken whole" : `${Math.round(res.take[i] * it.w)} of ${it.w} kg taken`}
            </span>
          </div>
        ))}
      </div>
      <div>
        <div className="flex h-10 w-full overflow-hidden rounded-xl border border-border bg-secondary/40">
          {items.map((it, i) =>
            res.take[i] > 0 ? (
              <div key={i} className={`h-full flex items-center justify-center font-mono text-xs border-r border-card transition-all duration-300 ${KNAP_TONES[i % 3]}`} style={{ width: `${((res.take[i] * it.w) / capacity) * 100}%` }}>
                {Math.round(res.take[i] * it.w)} kg
              </div>
            ) : null,
          )}
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-xs text-muted-foreground">
          <span>
            bag: {used} of {capacity} kg used
          </span>
          <span>
            value: <span className="text-foreground font-medium">${res.value}</span>
          </span>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{note}</p>
    </Panel>
  );
}

/* -------------------------- greedy tours -------------------------- */

const TOUR_NAMES = ["A", "B", "C", "D", "E"];
const TOUR_POS: [number, number][] = [[40, 110], [170, 40], [310, 40], [170, 180], [310, 180]];
const TOUR_EDGES: WEdge[] = [
  { from: 0, to: 1, w: 2 },
  { from: 0, to: 3, w: 3 },
  { from: 1, to: 3, w: 3 },
  { from: 1, to: 2, w: 4 },
  { from: 1, to: 4, w: 4 },
  { from: 2, to: 4, w: 4 },
];
const TOURS = { greedy: [0, 1, 3, 1, 2, 4], best: [0, 3, 1, 2, 4] };

export function GreedyTour() {
  const [which, setWhich] = useState<"greedy" | "best">("greedy");
  const route = TOURS[which];
  const onRoute = (e: WEdge) => route.some((v, i) => i > 0 && ((route[i - 1] === e.from && v === e.to) || (route[i - 1] === e.to && v === e.from)));
  const steps = route.slice(1).map((v, i) => routeCost([route[i], v], TOUR_EDGES));
  const tone = which === "greedy" ? "orange" : "mint";
  return (
    <Panel title="Visit every city, starting from A" legend={[[which === "greedy" ? "bg-orange" : "bg-mint", which === "greedy" ? "nearest-city route" : "cheapest route"]]}>
      <Toggle<"greedy" | "best"> value={which} onChange={setWhich} options={[["greedy", "greedy: nearest city"], ["best", "best route"]]} />
      <svg viewBox="0 0 350 220" width={350} height={220} className="block mx-auto max-w-full h-auto" role="img" aria-label="Map of five cities">
        {TOUR_EDGES.map((e, i) => {
          const [x1, y1] = TOUR_POS[e.from];
          const [x2, y2] = TOUR_POS[e.to];
          const on = onRoute(e);
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} strokeLinecap="round" strokeWidth={on ? 5 : 2} className={`transition-all duration-300 ${on ? (tone === "orange" ? "stroke-orange/70" : "stroke-mint/70") : "stroke-border"}`} />
              <rect x={(x1 + x2) / 2 - 11} y={(y1 + y2) / 2 - 9} width={22} height={18} rx={9} className="fill-card stroke-border" strokeWidth={1} />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2} textAnchor="middle" dominantBaseline="central" fontSize={11} className="font-mono fill-current">
                {e.w}
              </text>
            </g>
          );
        })}
        {TOUR_POS.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={19} strokeWidth={2} className={i === 0 ? "fill-violet/20 stroke-violet" : "fill-card stroke-foreground/40"} />
            <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={14} className="font-mono fill-current font-medium">
              {TOUR_NAMES[i]}
            </text>
          </g>
        ))}
      </svg>
      <div className="font-mono text-sm text-center">
        {route.map((v) => TOUR_NAMES[v]).join(" → ")} = {steps.join(" + ")} = <span className={tone === "orange" ? "text-orange" : "text-mint"}>{routeCost(route, TOUR_EDGES)}</span>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {which === "greedy"
          ? "From A the nearest city is B (2), and from B it is D (3). But D is a dead end: its only other road leads back to B, so the salesman pays 3 again to return."
          : "Going to D first costs 1 more at the start (3 instead of 2), but it avoids the trip back. The cheap first step was the expensive choice."}
      </p>
    </Panel>
  );
}

/* ---------------------------- cuts ---------------------------- */

const CUT_NAMES = ["f", "a", "b", "c", "d", "e", "g", "h"];
const CUT_POS: [number, number][] = [[296, 152], [173, 30], [50, 91], [296, 91], [420, 91], [50, 152], [420, 152], [173, 210]];
const CUT_EDGES: WEdge[] = [
  { from: 1, to: 2, w: 6 }, { from: 1, to: 3, w: 12 }, { from: 2, to: 3, w: 5 }, { from: 3, to: 4, w: 9 }, { from: 2, to: 5, w: 14 },
  { from: 2, to: 7, w: 8 }, { from: 5, to: 7, w: 3 }, { from: 3, to: 0, w: 7 }, { from: 0, to: 6, w: 15 }, { from: 0, to: 7, w: 10 },
];

export function CutExplorer() {
  const [inS, setInS] = useState<boolean[]>(() => CUT_NAMES.map((_, i) => i === 0));
  const [showMst, setShowMst] = useState(false);
  const mst = useMemo(() => kruskalEdges(CUT_NAMES.length, CUT_EDGES), []);
  const { crossing, light } = cutInfo(CUT_EDGES, inS);
  const toggle = (i: number) => setInS((s) => s.map((v, j) => (j === i ? !v : v)));
  const S = CUT_NAMES.filter((_, i) => inS[i]);
  const edgeName = (i: number) => `${CUT_NAMES[CUT_EDGES[i].from]}–${CUT_NAMES[CUT_EDGES[i].to]} (${CUT_EDGES[i].w})`;
  return (
    <Panel title="Cuts and light edges" legend={[["bg-violet", "in S"], ["bg-orange", "crosses the cut"], ["bg-mint", "light edge"], ...(showMst ? ([["bg-sky", "the MST"]] as [string, string][]) : [])]}>
      <p className="text-sm text-muted-foreground">Click vertices to move them in or out of S. The rest of the vertices are V − S.</p>
      <svg viewBox="0 0 470 240" width={470} height={240} className="block mx-auto max-w-full h-auto" role="group" aria-label="Graph: click a vertex to move it across the cut">
        {CUT_EDGES.map((e, i) => {
          const [x1, y1] = CUT_POS[e.from];
          const [x2, y2] = CUT_POS[e.to];
          const isLight = i === light;
          const isCross = crossing.includes(i);
          return (
            <g key={i}>
              {showMst && mst.includes(i) && <line x1={x1} y1={y1} x2={x2} y2={y2} strokeLinecap="round" strokeWidth={11} className="stroke-sky/25" />}
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                strokeLinecap="round"
                strokeWidth={isLight ? 5 : isCross ? 2.5 : 1.5}
                strokeDasharray={isCross && !isLight ? "6 5" : undefined}
                className={`transition-all duration-300 ${isLight ? "stroke-mint" : isCross ? "stroke-orange" : "stroke-border"}`}
              />
              <rect x={(x1 + x2) / 2 - 11} y={(y1 + y2) / 2 - 9} width={22} height={18} rx={9} className="fill-card stroke-border" strokeWidth={1} />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2} textAnchor="middle" dominantBaseline="central" fontSize={11} className="font-mono fill-current">
                {e.w}
              </text>
            </g>
          );
        })}
        {CUT_POS.map(([x, y], i) => (
          <g
            key={i}
            role="button"
            tabIndex={0}
            aria-pressed={inS[i]}
            aria-label={`vertex ${CUT_NAMES[i]}, ${inS[i] ? "in S" : "not in S"}`}
            onClick={() => toggle(i)}
            onKeyDown={(ev) => {
              if (ev.key === "Enter" || ev.key === " ") {
                ev.preventDefault();
                toggle(i);
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <circle cx={x} cy={y} r={19} strokeWidth={2} className={`transition-colors duration-300 ${inS[i] ? "fill-violet/25 stroke-violet" : "fill-card stroke-foreground/40"}`} />
            <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={14} className="font-mono fill-current font-medium pointer-events-none">
              {CUT_NAMES[i]}
            </text>
          </g>
        ))}
      </svg>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={btn} onClick={() => setInS(CUT_NAMES.map((_, i) => i === 0))}>
          ⟲ Reset to S = {"{f}"}
        </button>
        <button type="button" className={btn} aria-pressed={showMst} onClick={() => setShowMst((v) => !v)}>
          {showMst ? "Hide the MST" : "Show the MST"}
        </button>
      </div>
      <p className="text-sm leading-relaxed" aria-live="polite">
        {light === null
          ? S.length === 0
            ? "S is empty, so this isn't a cut yet. Put at least one vertex in S."
            : "Every vertex is in S, so no edge crosses. Leave at least one vertex out."
          : `S = {${S.join(", ")}}. ${crossing.length} edge${crossing.length === 1 ? "" : "s"} cross${crossing.length === 1 ? "es" : ""} the cut: ${crossing.map(edgeName).join(", ")}. The lightest is ${edgeName(light)}, and it is ${mst.includes(light) ? "in the minimum spanning tree" : "NOT in the MST"}. Try any S you like: the light edge is always in it.`}
      </p>
    </Panel>
  );
}

/* ------------------------ prefix decoding ------------------------ */

export function PrefixDecoder({ chars = ["A", "B", "C", "D", "E", "F"], freqs = [45, 13, 12, 16, 9, 5], bits: bits0 = "1100010001111101" }: { chars?: string[]; freqs?: number[]; bits?: string }) {
  const root = useMemo(() => huffmanFrames(chars, freqs).at(-1)!.state.forest[0], [chars, freqs]);
  const [bits, setBits] = useState(bits0);
  const frames = useMemo(() => decodeFrames(root, bits), [root, bits]);
  return (
    <Stepper
      title="Decoding a prefix code, one bit at a time"
      frames={frames}
      code={DECODE_CODE}
      codeLabel="Pseudocode"
      legend={[["bg-neon", "path so far"], ["bg-sky", "leaf (a character)"]]}
      render={(s) => (
        <div className="flex flex-col items-center gap-4">
          <div className="font-mono text-lg tracking-wider break-all text-center">
            <span className="text-mint">{bits.slice(0, s.pos)}</span>
            <span className="text-muted-foreground">{bits.slice(s.pos)}</span>
          </div>
          <HuffTree root={root} highlight={s.path} />
          <div className="font-mono text-base">
            output: <span className="text-mint font-medium">{s.out || "·"}</span>
            {s.error && <span className="ml-3 text-orange">(incomplete or invalid input)</span>}
          </div>
        </div>
      )}
      inputs={
        <label className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
          bits
          <input aria-label="bits to decode" className={`${inputCls} w-56`} defaultValue={bits0} onBlur={(e) => setBits(e.target.value.replace(/\s/g, "").slice(0, 40) || bits0)} />
          <span>edit, then click away</span>
        </label>
      }
    />
  );
}

/* ------------------- greedy rules for activities ------------------- */

const RULE_SETS: Record<string, { acts: Activity[]; label: string }> = {
  trap: { acts: [{ s: 0, f: 10 }, { s: 1, f: 5 }, { s: 4, f: 7 }, { s: 6, f: 10 }], label: "4 activities" },
  textbook: { acts: CLRS_ACTIVITIES, label: "textbook's 11" },
};
const RULE_TEXT: Record<ActivityRule, string> = {
  finish: "earliest finish",
  start: "earliest start",
  shortest: "shortest first",
};

export function ActivityRules() {
  const [rule, setRule] = useState<ActivityRule>("start");
  const [set, setSet] = useState("trap");
  const acts = RULE_SETS[set].acts;
  const chosen = selectByRule(acts, rule);
  const best = selectByRule(acts, "finish").length;
  const end = Math.max(...acts.map((a) => a.f));
  return (
    <Panel title="Three greedy rules, one problem" legend={[["bg-mint", "chosen (number = pick order)"], ["bg-foreground/20", "skipped"]]}>
      <div className="flex flex-wrap items-center gap-3">
        <Toggle<ActivityRule> value={rule} onChange={setRule} options={(Object.keys(RULE_TEXT) as ActivityRule[]).map((r) => [r, RULE_TEXT[r]])} />
        <Toggle value={set} onChange={setSet} options={Object.entries(RULE_SETS).map(([k, v]) => [k, v.label])} />
      </div>
      <div className="overflow-x-auto">
        <div className="flex flex-col gap-1.5 font-mono text-[11px] min-w-[420px]">
          {acts.map((a, i) => {
            const k = chosen.indexOf(i);
            return (
              <div key={i} className="flex items-center gap-2">
                <span className="w-8 text-right text-muted-foreground">a{i + 1}</span>
                <div className="relative flex-1 h-6">
                  <div
                    className={`absolute h-full rounded-lg border flex items-center gap-1.5 px-1.5 transition-colors duration-300 ${k >= 0 ? "bg-mint/30 border-mint/60" : "bg-foreground/10 border-border text-muted-foreground"}`}
                    style={{ left: `${(a.s / end) * 100}%`, width: `${((a.f - a.s) / end) * 100}%` }}
                  >
                    {k >= 0 && <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-mint text-white text-[10px]">{k + 1}</span>}
                    <span>
                      [{a.s},{a.f})
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <p className={`text-sm font-medium ${chosen.length === best ? "text-mint" : "text-orange"}`} aria-live="polite">
        {RULE_TEXT[rule]}: {chosen.length} activit{chosen.length === 1 ? "y" : "ies"}. The most possible is {best}.
        {chosen.length === best ? (rule === "finish" ? " Earliest finish always reaches it." : " This rule happens to work on this input, but not on every input.") : " This rule lost."}
      </p>
    </Panel>
  );
}
