import { useState } from "react";

/* A yes/no flowchart for case analyses. Each question has a "yes" and a "no" branch; each leaf says what to do.
   A question with one leaf answer is drawn as a flowchart step: the leaf to the side, the other branch going on down.
   A question whose two answers are both questions splits into two columns.
   Readers can click Yes or No to follow one path; the branches not taken fade. */

export type DecisionLeaf = {
  /** What to do, in a few words. */
  do: string;
  /** A short label above the action, such as "Case 3". */
  tag?: string;
  /** One more line of detail. */
  note?: string;
  /** "done" (green), "repeat" (orange, the problem moves on) or "info" (blue, the default). */
  end?: "done" | "repeat" | "info";
};
export type DecisionQuestion = { q: string; yes: DecisionNode; no: DecisionNode; yesLabel?: string; noLabel?: string };
export type DecisionNode = DecisionQuestion | DecisionLeaf;

type Side = "yes" | "no";
type Choices = Record<string, Side>;

const isQ = (n: DecisionNode): n is DecisionQuestion => "q" in n;
/** The side whose answer is a leaf when the other side is a question, so the step can be drawn as a chain. */
const sideLeaf = (n: DecisionQuestion): Side | null =>
  !isQ(n.yes) && isQ(n.no) ? "yes" : isQ(n.yes) && !isQ(n.no) ? "no" : null;
/** Width in units of about one leaf box. */
const width = (n: DecisionNode): number => {
  if (!isQ(n)) return 1;
  const s = sideLeaf(n);
  if (s) return Math.max(width(n[s === "yes" ? "no" : "yes"]), 4.2);
  return width(n.yes) + width(n.no);
};

const endStyle = {
  done: { box: "border-mint/50 bg-mint/10", tag: "text-mint", badge: "bg-mint/20 text-mint", word: "done" },
  repeat: { box: "border-orange/50 bg-orange/10", tag: "text-orange", badge: "bg-orange/20 text-orange", word: "not done yet" },
  info: { box: "border-sky/40 bg-sky/10", tag: "text-sky", badge: "", word: "" },
};

function Leaf({ node, dim }: { node: DecisionLeaf; dim: boolean }) {
  const s = endStyle[node.end ?? "info"];
  return (
    <div className={`w-full max-w-[14rem] rounded-lg border px-3 py-2 text-center transition-opacity ${s.box} ${dim ? "opacity-30" : ""}`}>
      {node.tag && <div className={`font-mono text-[10px] uppercase tracking-widest ${s.tag}`}>{node.tag}</div>}
      <div className="text-sm font-medium leading-snug text-foreground">{node.do}</div>
      {node.note && <div className="mt-1 text-xs leading-snug text-muted-foreground">{node.note}</div>}
      {s.word && <div className={`mt-1.5 inline-block rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${s.badge}`}>{s.word}</div>}
    </div>
  );
}

function Pill({ label, on, off, onClick }: { label: string; on: boolean; off: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
        on ? "border-violet bg-violet text-background" : off ? "border-border text-muted-foreground/60" : "border-foreground/30 bg-background text-foreground hover:border-violet hover:text-violet"
      }`}
    >
      {label}
    </button>
  );
}

const Line = ({ dim, className = "h-3 w-px" }: { dim: boolean; className?: string }) => (
  <div className={`${className} ${dim ? "bg-border" : "bg-foreground/40"}`} />
);

function Node({ node, path, choices, choose, dim }: { node: DecisionNode; path: string; choices: Choices; choose: (p: string, c: Side) => void; dim: boolean }) {
  if (!isQ(node)) return <div className="flex justify-center px-1.5"><Leaf node={node} dim={dim} /></div>;
  const chosen = choices[path];
  const off = (side: Side) => dim || (chosen !== undefined && chosen !== side);
  const on = (side: Side) => !dim && chosen === side;
  const label = (side: Side) => (side === "yes" ? node.yesLabel ?? "Yes" : node.noLabel ?? "No");
  const question = (
    <div className={`w-full max-w-[15rem] rounded-lg border border-foreground/25 bg-card px-3 py-2 text-center text-sm font-medium leading-snug transition-opacity ${dim ? "opacity-30" : ""}`}>
      {node.q}
    </div>
  );

  const side = sideLeaf(node);
  if (side) {
    const down: Side = side === "yes" ? "no" : "yes";
    return (
      <div className="flex w-full flex-col items-center">
        <div className="grid w-full grid-cols-[1fr_minmax(0,15rem)_1fr] items-center">
          <div />
          <div className="flex justify-center">{question}</div>
          <div className="flex min-w-0 items-center">
            <div className="flex w-11 shrink-0 flex-col items-center gap-1">
              <Pill label={label(side)} on={on(side)} off={off(side)} onClick={() => choose(path, side)} />
              <Line dim={off(side)} className="h-px w-full" />
            </div>
            <Leaf node={node[side] as DecisionLeaf} dim={off(side)} />
          </div>
        </div>
        <Line dim={off(down)} />
        <Pill label={label(down)} on={on(down)} off={off(down)} onClick={() => choose(path, down)} />
        <Line dim={off(down)} />
        <Node node={node[down]} path={path + down[0]} choices={choices} choose={choose} dim={off(down)} />
      </div>
    );
  }

  const wy = width(node.yes);
  const wn = width(node.no);
  const total = wy + wn;
  const branch = (s: Side) => (
    <div className="flex min-w-0 flex-col items-center">
      <Line dim={off(s)} />
      <Pill label={label(s)} on={on(s)} off={off(s)} onClick={() => choose(path, s)} />
      <Line dim={off(s)} />
      <Node node={node[s]} path={path + s[0]} choices={choices} choose={choose} dim={off(s)} />
    </div>
  );
  return (
    <div className="flex w-full flex-col items-center">
      <div className="flex w-full justify-center px-1.5">{question}</div>
      <Line dim={dim} />
      <div className="relative grid w-full" style={{ gridTemplateColumns: `${wy}fr ${wn}fr` }}>
        <div className={`absolute top-0 h-px ${dim ? "bg-border" : "bg-foreground/40"}`} style={{ left: `${(wy / total) * 50}%`, right: `${(wn / total) * 50}%` }} />
        {branch("yes")}
        {branch("no")}
      </div>
    </div>
  );
}

export function DecisionTree({ title, tree, caption }: { title?: string; tree: DecisionNode; caption?: string }) {
  const [choices, setChoices] = useState<Choices>({});
  const choose = (p: string, c: Side) =>
    setChoices((old) => {
      // A new answer at p clears every answer below it; clicking the same answer again clears it.
      const next: Choices = {};
      for (const [k, v] of Object.entries(old)) if (!k.startsWith(p)) next[k] = v;
      if (old[p] !== c) next[p] = c;
      return next;
    });
  return (
    <figure className="not-prose my-8 rounded-xl border border-border bg-muted/20 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <figcaption className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet">{title ?? "Decide step by step"}</figcaption>
        <button
          type="button"
          onClick={() => setChoices({})}
          disabled={Object.keys(choices).length === 0}
          className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground hover:text-foreground disabled:opacity-40"
        >
          Show all
        </button>
      </div>
      <div className="overflow-x-auto pb-1">
        <div style={{ minWidth: `${width(tree) * 9}rem` }}>
          <Node node={tree} path="" choices={choices} choose={choose} dim={false} />
        </div>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">{caption ?? "Start at the top. Click Yes or No to follow one path; the other branches fade."}</p>
    </figure>
  );
}
