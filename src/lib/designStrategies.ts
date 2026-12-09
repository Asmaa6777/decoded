/* ============================================================
   Logic for the Design Strategies visualizers (dynamic
   programming, greedy algorithms, MSTs, Huffman codes, activity
   selection). Plain functions and frame generators; the
   components in DesignVisualizers.tsx only draw them.
   ============================================================ */

import type { Frame } from "@/lib/algorithms";
import type { Activity, HuffNode, WEdge } from "@/lib/advancedAlgorithms";

/* ----------------------- Fibonacci call tree ----------------------- */

/** One call in the recursion tree of f(n). `lookup` means the answer came from the memo table. */
export type FibCall = { id: number; n: number; depth: number; x: number; parent: number | null; lookup: boolean };

const fibValue = (k: number) => {
  let a = 0;
  let b = 1;
  for (let i = 0; i < k; i++) [a, b] = [b, a + b];
  return a;
};

/** Every call f(n) makes, in the order they happen. x is a leaf counter for drawing. */
export function fibCallTree(n: number, memo: boolean): FibCall[] {
  const calls: FibCall[] = [];
  const known = new Set<number>();
  let leaf = 0;
  const go = (k: number, depth: number, parent: number | null): number => {
    const node: FibCall = { id: calls.length, n: k, depth, x: 0, parent, lookup: false };
    calls.push(node);
    if (memo && known.has(k)) {
      node.lookup = true;
      node.x = leaf++;
      return node.x;
    }
    if (k < 2) node.x = leaf++;
    else node.x = (go(k - 1, depth + 1, node.id) + go(k - 2, depth + 1, node.id)) / 2;
    known.add(k);
    return node.x;
  };
  go(n, 0, null);
  return calls;
}

export type FibTreeState = { shown: number; done: number[] };

export const FIB_CODE: Record<"plain" | "memo", string[]> = {
  plain: [
    "long long f(int n) {",
    "    if (n < 2) return n;            // f(0) = 0, f(1) = 1",
    "    return f(n - 1) + f(n - 2);     // two calls, every time",
    "}",
  ],
  memo: [
    "long long memo[100];  bool known[100];",
    "long long f(int n) {",
    "    if (known[n]) return memo[n];   // seen before: look it up",
    "    long long r = (n < 2) ? n : f(n - 1) + f(n - 2);",
    "    known[n] = true;  memo[n] = r;  // write it down for next time",
    "    return r;",
    "}",
  ],
};

/** One frame per call, then one per return, so the tree grows and fills in like the real run. */
export function fibTreeFrames(n: number, memo: boolean): Frame<FibTreeState>[] {
  const calls = fibCallTree(n, memo);
  const children = (id: number) => calls.filter((c) => c.parent === id);
  const frames: Frame<FibTreeState>[] = [];
  const done: number[] = [];
  let shown = 0;
  let lookups = 0;
  const visit = (c: FibCall) => {
    shown++;
    if (c.lookup) {
      lookups++;
      done.push(c.id);
      frames.push({
        state: { shown, done: [...done] },
        line: 2,
        message: `f(${c.n}) was already worked out, so the answer ${fibValue(c.n)} comes straight from the table. No new calls.`,
        stats: { calls: shown, "table lookups": lookups },
      });
      return;
    }
    frames.push({
      state: { shown, done: [...done] },
      line: memo ? 3 : c.n < 2 ? 1 : 2,
      message: c.n < 2 ? `f(${c.n}) is a base case: it returns ${c.n} at once.` : `f(${c.n}) needs f(${c.n - 1}) and f(${c.n - 2}), so it calls f(${c.n - 1}) first.`,
      stats: { calls: shown, ...(memo ? { "table lookups": lookups } : {}) },
    });
    children(c.id).forEach(visit);
    done.push(c.id);
    if (c.n >= 2)
      frames.push({
        state: { shown, done: [...done] },
        line: memo ? 4 : 2,
        message: `f(${c.n}) = f(${c.n - 1}) + f(${c.n - 2}) = ${fibValue(c.n - 1)} + ${fibValue(c.n - 2)} = ${fibValue(c.n)}.${memo ? ` Stored in the table.` : ""}`,
        stats: { calls: shown, ...(memo ? { "table lookups": lookups } : {}) },
      });
  };
  visit(calls[0]);
  const repeats = calls.length - new Set(calls.map((c) => c.n)).size;
  frames.push({
    state: { shown, done: [...done] },
    line: 0,
    message: memo
      ? `Done: f(${n}) = ${fibValue(n)} in ${calls.length} calls. Each value was computed once; the other ${lookups} calls were lookups.`
      : `Done: f(${n}) = ${fibValue(n)} in ${calls.length} calls, ${repeats} of them repeating work already done somewhere else in the tree.`,
    stats: { calls: shown, ...(memo ? { "table lookups": lookups } : {}) },
  });
  return frames;
}

/* --------------------------- coin change --------------------------- */

export type ChangeState = { best: (number | null)[]; last: (number | null)[]; at?: number; tried?: number[]; trace?: number[]; answer?: string };

export const CHANGE_CODE = [
  "best[0] = 0;                               // 0 coins make 0",
  "for (a = 1; a <= S; a++) {",
  "    best[a] = INF;",
  "    for (int c : coins)",
  "        if (c <= a && best[a - c] + 1 < best[a]) {",
  "            best[a] = best[a - c] + 1;  last[a] = c;   // use coin c last",
  "        }",
  "}",
  "for (a = S; a > 0; a -= last[a]) take(last[a]);   // walk back",
];

/** Fewest coins for every amount 0..S: best[a] = 1 + min over coins c ≤ a of best[a - c]. */
export function coinChangeFrames(S: number, coins: number[]): Frame<ChangeState>[] {
  const best: (number | null)[] = Array(S + 1).fill(null);
  const last: (number | null)[] = Array(S + 1).fill(null);
  best[0] = 0;
  const frames: Frame<ChangeState>[] = [];
  const snap = (extra: Partial<ChangeState>) => ({ best: [...best], last: [...last], ...extra });
  frames.push({ state: snap({ at: 0 }), line: 0, message: "Start with best[0] = 0: no coins are needed to make 0.", stats: { amount: 0 } });
  for (let a = 1; a <= S; a++) {
    const usable = coins.filter((c) => c <= a && best[a - c] !== null);
    const parts = usable.map((c) => `${a} − ${c} = ${a - c} needs ${best[a - c]}, so ${best[a - c]! + 1}`);
    let b: number | null = null;
    let lc: number | null = null;
    for (const c of usable)
      if (b === null || best[a - c]! + 1 < b) {
        b = best[a - c]! + 1;
        lc = c;
      }
    best[a] = b;
    last[a] = lc;
    frames.push({
      state: snap({ at: a, tried: usable.map((c) => a - c) }),
      line: 5,
      message: b === null ? `${a} can't be made with these coins.` : `Amount ${a}: ${parts.join("; ")}. Best: ${b} coin${b === 1 ? "" : "s"}, the last one a ${lc}.`,
      stats: { amount: a },
    });
  }
  const trace: number[] = [];
  const used: number[] = [];
  for (let a = S; a > 0 && last[a] !== null; a -= last[a]!) {
    trace.push(a);
    used.push(last[a]!);
    frames.push({
      state: snap({ trace: [...trace] }),
      line: 8,
      message: `Walk back: the best way to make ${a} ends with a ${last[a]}, which leaves ${a - last[a]!}.`,
      stats: { amount: S },
    });
  }
  frames.push({
    state: snap({ trace: [...trace], answer: best[S] === null ? "impossible" : `${best[S]} coins: ${used.join(" + ")}` }),
    line: 8,
    message: best[S] === null ? `${S} can't be made.` : `So ${S} = ${used.join(" + ")}, ${best[S]} coins. This is guaranteed to be the fewest, because every amount below it was solved first.`,
    stats: { amount: S },
  });
  return frames;
}

/* ------------------- fractional vs 0/1 knapsack ------------------- */

export type KItem = { name: string; v: number; w: number };

/** Greedy by value per kilo, splitting the last item if needed. take[i] is the fraction taken. */
export function fractionalKnapsack(items: KItem[], W: number) {
  const order = items.map((_, i) => i).sort((a, b) => items[b].v / items[b].w - items[a].v / items[a].w);
  const take = items.map(() => 0);
  let room = W;
  let value = 0;
  for (const i of order) {
    if (room <= 0) break;
    const part = Math.min(1, room / items[i].w);
    take[i] = part;
    room -= part * items[i].w;
    value += part * items[i].v;
  }
  return { order, take, value };
}

/** The same greedy order, but an item that doesn't fit whole is skipped. */
export function greedyWhole(items: KItem[], W: number) {
  const order = items.map((_, i) => i).sort((a, b) => items[b].v / items[b].w - items[a].v / items[a].w);
  const take = items.map(() => 0);
  let room = W;
  let value = 0;
  for (const i of order)
    if (items[i].w <= room) {
      take[i] = 1;
      room -= items[i].w;
      value += items[i].v;
    }
  return { order, take, value };
}

/** Best 0/1 choice by trying every subset (fine for the handful of items shown). */
export function bestWhole(items: KItem[], W: number) {
  let best = { take: items.map(() => 0), value: 0 };
  for (let mask = 0; mask < 1 << items.length; mask++) {
    let w = 0;
    let v = 0;
    items.forEach((it, i) => {
      if (mask & (1 << i)) {
        w += it.w;
        v += it.v;
      }
    });
    if (w <= W && v > best.value) best = { take: items.map((_, i) => ((mask >> i) & 1 ? 1 : 0)), value: v };
  }
  return best;
}

/* -------------------------- greedy tours -------------------------- */

/** Cost of walking a route along existing edges (undirected). Infinity if a step has no edge. */
export function routeCost(route: number[], edges: WEdge[]) {
  let total = 0;
  for (let i = 1; i < route.length; i++) {
    const e = edges.find((x) => (x.from === route[i - 1] && x.to === route[i]) || (x.to === route[i - 1] && x.from === route[i]));
    if (!e) return Infinity;
    total += e.w;
  }
  return total;
}

/* ------------------------ MSTs and cuts ------------------------ */

/** Kruskal with a tiny union-find: the indices of the edges in the minimum spanning tree. */
export function kruskalEdges(n: number, edges: WEdge[]): number[] {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const out: number[] = [];
  edges
    .map((e, i) => ({ e, i }))
    .sort((a, b) => a.e.w - b.e.w)
    .forEach(({ e, i }) => {
      const a = find(e.from);
      const b = find(e.to);
      if (a !== b) {
        parent[a] = b;
        out.push(i);
      }
    });
  return out.sort((a, b) => a - b);
}

/** For a cut (S, V − S): the edges crossing it and the lightest of them. */
export function cutInfo(edges: WEdge[], inS: boolean[]) {
  const crossing = edges.map((e, i) => ({ e, i })).filter(({ e }) => inS[e.from] !== inS[e.to]).map(({ i }) => i);
  let light: number | null = null;
  for (const i of crossing) if (light === null || edges[i].w < edges[light].w) light = i;
  return { crossing, light };
}

/* ------------------------ prefix decoding ------------------------ */

export type DecodeState = { path: number[]; out: string; pos: number; error?: boolean };

export const DECODE_CODE = [
  "node = root;",
  "for each bit b in the input:",
  "    node = (b == 0) ? node.left : node.right;",
  "    if node is a leaf:",
  "        output node.character;  node = root;   // start the next codeword",
];

/** Read bits one at a time, walking down the code tree and restarting at the root after each leaf. */
export function decodeFrames(root: HuffNode, bits: string): Frame<DecodeState>[] {
  const frames: Frame<DecodeState>[] = [{ state: { path: [root.id], out: "", pos: 0 }, line: 0, message: "Start at the root. Each 0 goes left, each 1 goes right.", stats: { "bits read": 0, letters: 0 } }];
  let node = root;
  let path = [root.id];
  let out = "";
  for (let i = 0; i < bits.length; i++) {
    const b = bits[i];
    const next = b === "0" ? node.left : node.right;
    if (!next) {
      frames.push({ state: { path, out, pos: i, error: true }, line: 2, message: `"${b}" isn't a valid bit here. Only 0 and 1 are allowed.`, stats: { "bits read": i, letters: out.length } });
      return frames;
    }
    node = next;
    path = [...path, node.id];
    if (!node.left) {
      out += node.label;
      frames.push({
        state: { path, out, pos: i + 1 },
        line: 4,
        message: `Bit ${b} reaches the leaf ${node.label}. Output ${node.label} and jump back to the root: the next bit starts a new codeword.`,
        stats: { "bits read": i + 1, letters: out.length },
      });
      node = root;
      path = [root.id];
    } else
      frames.push({ state: { path, out, pos: i + 1 }, line: 2, message: `Bit ${b}: go ${b === "0" ? "left" : "right"}. Not a leaf yet, so keep reading.`, stats: { "bits read": i + 1, letters: out.length } });
  }
  frames.push({
    state: { path, out, pos: bits.length, error: node !== root },
    line: 1,
    message: node === root ? `All ${bits.length} bits read: "${out}". No separators were needed, because no codeword is the start of another.` : `The bits ran out in the middle of a codeword, so the input was cut short.`,
    stats: { "bits read": bits.length, letters: out.length },
  });
  return frames;
}

/* ------------------- greedy rules for activities ------------------- */

export type ActivityRule = "finish" | "start" | "shortest";

/** Sort by the rule's key, then take each activity that doesn't clash with any already taken. */
export function selectByRule(acts: Activity[], rule: ActivityRule): number[] {
  const key = (a: Activity) => (rule === "finish" ? a.f : rule === "start" ? a.s : a.f - a.s);
  const order = acts.map((_, i) => i).sort((x, y) => key(acts[x]) - key(acts[y]) || acts[x].f - acts[y].f);
  const chosen: number[] = [];
  for (const i of order) if (chosen.every((j) => acts[i].f <= acts[j].s || acts[j].f <= acts[i].s)) chosen.push(i);
  return chosen;
}
