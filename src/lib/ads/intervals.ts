import { intervalCmp, RedBlackTree, type Key, type RBTreeSnap } from "@/lib/ads/redBlack";

/* ============================================================
   Interval trees and segment trees.
   ============================================================ */

export type Interval = readonly [number, number];
export const fmtIv = (iv: Interval) => `[${iv[0]}, ${iv[1]}]`;
/** Closed intervals overlap when each starts before the other ends. */
export const overlaps = (a: Interval, b: Interval) => a[0] <= b[1] && b[0] <= a[1];

/* ---------------- interval tree ---------------- */

export type ITNode = { id: number; iv: Interval; red: boolean; max: number; left: number | null; right: number | null };
export type ITSnap = { nodes: ITNode[]; root: number | null };

/** A red-black tree of intervals ordered by their low end, where every node also stores the largest high end in its subtree. */
export function intervalTree(ivs: Interval[]) {
  const t = new RedBlackTree(intervalCmp);
  ivs.forEach((iv) => t.insert(iv as Key));
  const base: RBTreeSnap = t.snap();
  const byId = new Map(base.nodes.map((n) => [n.id, n]));
  const max = new Map<number, number>();
  const fill = (id: number | null): number => {
    if (id === null) return -Infinity;
    const n = byId.get(id)!;
    const m = Math.max((n.key as Interval)[1], fill(n.left), fill(n.right));
    max.set(id, m);
    return m;
  };
  fill(base.root);
  const snap: ITSnap = {
    root: base.root,
    nodes: base.nodes.map((n) => ({ id: n.id, iv: n.key as Interval, red: n.red, max: max.get(n.id)!, left: n.left, right: n.right })),
  };
  return { snap, ...intervalSearches(snap) };
}

export type ITStep = { id: number; verdict: "overlap" | "left" | "right" | "skip"; why: string };

export function intervalSearches(snap: ITSnap) {
  const byId = new Map(snap.nodes.map((n) => [n.id, n]));
  const maxOf = (id: number | null) => (id === null ? -Infinity : byId.get(id)!.max);
  /** Find one interval that overlaps q: go left whenever the left subtree's max reaches q's low end. */
  const searchOne = (q: Interval) => {
    const steps: ITStep[] = [];
    let id = snap.root;
    while (id !== null) {
      const n = byId.get(id)!;
      if (overlaps(q, n.iv)) {
        steps.push({ id, verdict: "overlap", why: `${fmtIv(n.iv)} overlaps ${fmtIv(q)}. Found one.` });
        return { steps, found: n.iv };
      }
      const lm = maxOf(n.left);
      if (n.left !== null && lm >= q[0]) {
        steps.push({ id, verdict: "left", why: `No overlap with ${fmtIv(n.iv)}. The left subtree reaches up to ${lm} ≥ ${q[0]}, so if any interval overlaps, one is on the left. Go left.` });
        id = n.left;
      } else {
        steps.push({ id, verdict: "right", why: `No overlap with ${fmtIv(n.iv)}. ${n.left === null ? "There is no left subtree" : `The left subtree only reaches ${lm} < ${q[0]}`}, so nothing on the left can overlap. Go right.` });
        id = n.right;
      }
    }
    return { steps, found: null as Interval | null };
  };
  /** Report every interval that overlaps q, skipping a subtree when its max is below q's low end, or when the node starts after q's high end (then its right subtree starts later still). */
  const searchAll = (q: Interval) => {
    const steps: ITStep[] = [];
    const found: Interval[] = [];
    const go = (id: number | null) => {
      if (id === null) return;
      const n = byId.get(id)!;
      if (n.max < q[0]) {
        steps.push({ id, verdict: "skip", why: `Everything below ${fmtIv(n.iv)} ends by ${n.max} < ${q[0]}. Skip this whole subtree.` });
        return;
      }
      go(n.left);
      if (overlaps(q, n.iv)) {
        found.push(n.iv);
        steps.push({ id, verdict: "overlap", why: `${fmtIv(n.iv)} overlaps ${fmtIv(q)}. Report it.` });
      }
      if (n.iv[0] > q[1]) {
        steps.push({ id, verdict: "skip", why: `${fmtIv(n.iv)} starts at ${n.iv[0]} > ${q[1]}, and everything to its right starts later. Skip the right subtree.` });
        return;
      }
      go(n.right);
    };
    go(snap.root);
    return { steps, found };
  };
  return { searchOne, searchAll };
}

/* ---------------- segment tree ---------------- */

/** A node covers the half-open range [lo, hi[. Leaves cover one elementary piece. `att` holds the intervals stored here. */
export type SegNode = { id: number; lo: number; hi: number; leaf: boolean; left?: SegNode; right?: SegNode; att: Interval[] };

/**
 * Build a segment tree over the endpoints of half-open intervals [a, b[.
 * Sort the distinct endpoints p0 < p1 < … < pk; the leaves are [p0,p1[, [p1,p2[ …
 * A node over leaves a..b−1 splits them so the left half gets the extra leaf.
 * Each interval is then stored at its canonical nodes.
 */
export function segmentTree(intervals: Interval[]) {
  const pts = [...new Set(intervals.flat())].sort((a, b) => a - b);
  const max = pts[pts.length - 1];
  const starts = pts.slice(0, -1);
  let nextId = 0;
  const build = (a: number, b: number): SegNode => {
    const hi = b < starts.length ? starts[b] : max;
    if (b - a === 1) return { id: nextId++, lo: starts[a], hi, leaf: true, att: [] };
    const m = a + Math.ceil((b - a) / 2);
    const left = build(a, m);
    const right = build(m, b);
    return { id: nextId++, lo: starts[a], hi, leaf: false, left, right, att: [] };
  };
  const root = build(0, starts.length);
  for (const iv of intervals) canonical(root, iv[0], iv[1]).nodes.forEach((n) => n.att.push(iv));
  return { root, points: pts };
}

export type SegVisit = { node: SegNode; verdict: "disjoint" | "contained" | "partial" };

/** The canonical nodes of [lo, hi[: the fewest tree nodes whose ranges exactly tile it. */
export function canonical(root: SegNode, lo: number, hi: number) {
  const nodes: SegNode[] = [];
  const visits: SegVisit[] = [];
  const go = (n: SegNode) => {
    if (n.hi <= lo || n.lo >= hi) {
      visits.push({ node: n, verdict: "disjoint" });
      return;
    }
    if (lo <= n.lo && n.hi <= hi) {
      nodes.push(n);
      visits.push({ node: n, verdict: "contained" });
      return;
    }
    visits.push({ node: n, verdict: "partial" });
    if (n.left) go(n.left);
    if (n.right) go(n.right);
  };
  go(root);
  return { nodes, visits };
}

/** Stabbing query: every stored interval that contains point x is on the path from the root to x's leaf. */
export function stab(root: SegNode, x: number) {
  const path: SegNode[] = [];
  const found: Interval[] = [];
  let n: SegNode | undefined = root;
  while (n && n.lo <= x && x < n.hi) {
    path.push(n);
    found.push(...n.att);
    n = n.leaf ? undefined : x < n.left!.hi ? n.left : n.right;
  }
  return { path, found };
}

/* ---------------- dynamic range queries over an array ---------------- */

export type RangeOp = "sum" | "min";
export type RQNode = { lo: number; hi: number; value: number; left?: RQNode; right?: RQNode };

/** A segment tree over array positions lo..hi (inclusive) that keeps the sum or min of each range. */
export function rangeQueryTree(values: number[], op: RangeOp) {
  const f = (a: number, b: number) => (op === "sum" ? a + b : Math.min(a, b));
  const none = op === "sum" ? 0 : Infinity;
  const build = (lo: number, hi: number): RQNode => {
    if (lo === hi) return { lo, hi, value: values[lo] };
    const m = Math.floor((lo + hi) / 2);
    const left = build(lo, m);
    const right = build(m + 1, hi);
    return { lo, hi, value: f(left.value, right.value), left, right };
  };
  const root = build(0, values.length - 1);
  const query = (i: number, j: number) => {
    const used: RQNode[] = [];
    const go = (n: RQNode): number => {
      if (n.hi < i || n.lo > j) return none;
      if (i <= n.lo && n.hi <= j) {
        used.push(n);
        return n.value;
      }
      return f(go(n.left!), go(n.right!));
    };
    return { value: go(root), used };
  };
  const update = (pos: number, value: number) => {
    const path: RQNode[] = [];
    const go = (n: RQNode) => {
      path.push(n);
      if (n.lo === n.hi) {
        n.value = value;
        return;
      }
      go(pos <= n.left!.hi ? n.left! : n.right!);
      n.value = f(n.left!.value, n.right!.value);
    };
    go(root);
    return path;
  };
  return { root, query, update };
}
