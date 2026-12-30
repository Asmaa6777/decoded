/* ============================================================
   Range trees and Kd trees: which points fall inside a rectangle.
   ============================================================ */

export type Point = readonly [number, number];
export const fmtPt = (p: Point) => `(${p[0]}, ${p[1]})`;
export type Rect = { x1: number; x2: number; y1: number; y2: number };
export const inRect = (p: Point, r: Rect) => p[0] >= r.x1 && p[0] <= r.x2 && p[1] >= r.y1 && p[1] <= r.y2;

/* ---------------- 1D: a balanced tree with the points in its leaves ---------------- */

export type RNode = { id: number; key: number; lo: number; hi: number; pt?: Point; left?: RNode; right?: RNode; assoc?: RNode };

let rid = 0;
/** A static balanced tree over points sorted by coordinate c, points in the leaves. Each node knows the range [lo, hi] of its leaves. */
function build1(sorted: Point[], c: 0 | 1): RNode {
  const go = (a: number, b: number): RNode => {
    if (b - a === 1) return { id: rid++, key: sorted[a][c], lo: sorted[a][c], hi: sorted[a][c], pt: sorted[a] };
    const m = Math.floor((a + b) / 2);
    return { id: rid++, key: sorted[m][c], lo: sorted[a][c], hi: sorted[b - 1][c], left: go(a, m), right: go(m, b) };
  };
  return go(0, sorted.length);
}

/** The fewest nodes whose leaves are exactly the points with coordinate in [lo, hi]. */
export function decompose(n: RNode, lo: number, hi: number, out: RNode[] = []): RNode[] {
  if (n.hi < lo || n.lo > hi) return out;
  if (lo <= n.lo && n.hi <= hi) {
    out.push(n);
    return out;
  }
  if (n.pt) return out;
  decompose(n.left!, lo, hi, out);
  decompose(n.right!, lo, hi, out);
  return out;
}
export const leaves = (n: RNode, out: Point[] = []): Point[] => {
  if (n.pt) out.push(n.pt);
  else {
    leaves(n.left!, out);
    leaves(n.right!, out);
  }
  return out;
};

/** A 1D range query on sorted numbers: find the first value ≥ lo, then walk to the next one until passing hi. */
export function range1D(values: number[], lo: number, hi: number) {
  const v = [...values].sort((a, b) => a - b);
  let i = 0;
  while (i < v.length && v[i] < lo) i++;
  const start = i;
  const found: number[] = [];
  while (i < v.length && v[i] <= hi) found.push(v[i++]);
  return { sorted: v, start, found };
}

/* ---------------- 2D range tree ---------------- */

/** The x-tree is a balanced tree on x; every node also points to a y-tree of the same points sorted by y. */
export function rangeTree(points: Point[]) {
  rid = 0;
  const P = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const go = (a: number, b: number): RNode => {
    const sub = P.slice(a, b);
    const assoc = build1([...sub].sort((p, q) => p[1] - q[1] || p[0] - q[0]), 1);
    if (b - a === 1) return { id: rid++, key: P[a][0], lo: P[a][0], hi: P[a][0], pt: P[a], assoc };
    const m = Math.floor((a + b) / 2);
    return { id: rid++, key: P[m][0], lo: P[a][0], hi: P[b - 1][0], left: go(a, m), right: go(m, b), assoc };
  };
  const root = go(0, P.length);
  const query = (r: Rect) => {
    const xNodes = decompose(root, r.x1, r.x2);
    const parts = xNodes.map((xn) => {
      const yNodes = decompose(xn.assoc!, r.y1, r.y2);
      return { xNode: xn, yNodes, points: yNodes.flatMap((y) => leaves(y)) };
    });
    return { xNodes, parts, found: parts.flatMap((p) => p.points) };
  };
  return { root, query };
}

/* ---------------- Kd tree ---------------- */

/** An internal node splits on x (c = 0) or y (c = 1) at `sep`; points ≤ sep go left. Levels alternate x, y, x … */
export type KdNode = { id: number; depth: number; c?: 0 | 1; sep?: number; pt?: Point; left?: KdNode; right?: KdNode };

/**
 * Build: sort by the level's coordinate, put the first half (rounded down) on the left
 * and the rest on the right, and split halfway between the two middle points.
 */
export function kdTree(points: Point[]) {
  let id = 0;
  const build = (pts: Point[], c: 0 | 1, depth: number): KdNode => {
    if (pts.length === 1) return { id: id++, depth, pt: pts[0] };
    const s = [...pts].sort((a, b) => a[c] - b[c] || a[1 - c] - b[1 - c]);
    const m = Math.floor(s.length / 2);
    const L = s.slice(0, m);
    const R = s.slice(m);
    const sep = (L[L.length - 1][c] + R[0][c]) / 2;
    const node: KdNode = { id: id++, depth, c, sep };
    node.left = build(L, (1 - c) as 0 | 1, depth + 1);
    node.right = build(R, (1 - c) as 0 | 1, depth + 1);
    return node;
  };
  const root = build([...points], 0, 0);
  /**
   * Query: at a node, go left only if the rectangle reaches below the split, right only if it
   * reaches at or above it. Every leaf reached is "tested": compared with the rectangle.
   */
  const query = (r: Rect) => {
    const lo = [r.x1, r.y1];
    const hi = [r.x2, r.y2];
    const visited: KdNode[] = [];
    const tested: Point[] = [];
    const go = (n: KdNode) => {
      visited.push(n);
      if (n.pt) {
        tested.push(n.pt);
        return;
      }
      const c = n.c!;
      if (hi[c] < n.sep!) go(n.left!);
      else if (lo[c] >= n.sep!) go(n.right!);
      else {
        go(n.left!);
        go(n.right!);
      }
    };
    go(root);
    return { visited, tested, inside: tested.filter((p) => inRect(p, r)) };
  };
  /** Pairs of leaves that share a parent. */
  const siblingLeaves = () => {
    const out: [Point, Point][] = [];
    const walk = (n: KdNode) => {
      if (n.pt) return;
      if (n.left!.pt && n.right!.pt) out.push([n.left!.pt, n.right!.pt]);
      walk(n.left!);
      walk(n.right!);
    };
    walk(root);
    return out;
  };
  return { root, query, siblingLeaves };
}
