import type { Frame } from "@/lib/algorithms";

/* ============================================================
   Red-black trees, with the case numbers this course uses.

   Insertion (the new node is red; fix two reds in a row):
     uncle red   → Case 1 (new node is an inner grandchild) or
                   Case 2 (outer grandchild): recolor, move up.
     uncle black → Case 3 (inner, zig-zag): double rotation, done.
                   Case 4 (outer, straight line): single rotation, done.
   Deletion (a removed black node leaves a "double black"):
     sibling red                          → Case 1: rotate, continue.
     sibling black, both children black   → Case 2: recolor, move up.
     sibling black, inner child red       → Case 3: double rotation, done.
     sibling black, only outer child red  → Case 4: single rotation, done.
   Case 3 is checked before Case 4, so when both of the sibling's
   children are red the double rotation is used. A key with two
   children is replaced by its predecessor (largest key on its left).
   Textbooks such as CLRS number these cases differently.
   ============================================================ */

export type Key = number | string | readonly number[];
export type RBNodeSnap = { id: number; key: Key; red: boolean; left: number | null; right: number | null };
/** `dbl` marks the node carrying the extra black; `dblNil` marks an empty spot (a sentinel) carrying it. */
export type RBTreeSnap = {
  nodes: RBNodeSnap[];
  root: number | null;
  dbl?: number;
  dblNil?: { parent: number; side: "left" | "right" };
  focus?: number[];
  caseLabel?: string;
};
export type RBOp = { op: "insert" | "delete"; key: Key };

type N = { id: number; key: Key; red: boolean; l: N | null; r: N | null; p: N | null };

export const RB_PSEUDO = [
  "insert(k):",
  "  add k as in a BST, color it red",
  "  while parent is red:",
  "    uncle red → Case 1 / 2: parent, uncle black; grandparent red; move up",
  "    uncle black, zig-zag → Case 3: double rotation; done",
  "    uncle black, straight → Case 4: single rotation; done",
  "  color the root black",
  "delete(k):",
  "  two children? copy in the predecessor, delete that node",
  "  removed node red → done; child red → color it black",
  "  otherwise the child is double black:",
  "    sibling red → Case 1: rotate at parent, swap colors",
  "    sibling + its children black → Case 2: sibling red, move up",
  "    sibling black, inner child red → Case 3: double rotation; done",
  "    sibling black, outer child red → Case 4: single rotation; done",
];

const plainCmp = (a: Key, b: Key) => (a < b ? -1 : a > b ? 1 : 0);
/** Intervals [lo, hi] order by lo, then hi. */
export const intervalCmp = (a: Key, b: Key) => {
  const x = a as readonly number[];
  const y = b as readonly number[];
  return x[0] - y[0] || x[1] - y[1];
};
export const fmtKey = (k: Key) => (Array.isArray(k) ? `[${k.join(", ")}]` : String(k));

export class RedBlackTree {
  root: N | null = null;
  private nextId = 1;
  frames: Frame<RBTreeSnap>[] | null = null;
  rotations = 0;
  constructor(private cmp: (a: Key, b: Key) => number = plainCmp) {}

  /* ---------- helpers ---------- */
  private red(n: N | null) {
    return !!n && n.red;
  }
  private height(n: N | null = this.root): number {
    return n ? 1 + Math.max(this.height(n.l), this.height(n.r)) : 0;
  }
  private count(n: N | null = this.root): number {
    return n ? 1 + this.count(n.l) + this.count(n.r) : 0;
  }
  snap(extra: Partial<RBTreeSnap> = {}): RBTreeSnap {
    const nodes: RBNodeSnap[] = [];
    const go = (n: N | null) => {
      if (!n) return;
      nodes.push({ id: n.id, key: n.key, red: n.red, left: n.l?.id ?? null, right: n.r?.id ?? null });
      go(n.l);
      go(n.r);
    };
    go(this.root);
    return { nodes, root: this.root?.id ?? null, ...extra };
  }
  private log(line: number, message: string, extra: Partial<RBTreeSnap> = {}) {
    if (!this.frames) return;
    this.frames.push({
      state: this.snap(extra),
      line,
      message,
      stats: { nodes: this.count(), height: Math.max(0, this.height() - 1), rotations: this.rotations },
    });
  }
  private rotL(x: N) {
    const y = x.r!;
    x.r = y.l;
    if (y.l) y.l.p = x;
    y.p = x.p;
    if (!x.p) this.root = y;
    else if (x === x.p.l) x.p.l = y;
    else x.p.r = y;
    y.l = x;
    x.p = y;
    this.rotations++;
  }
  private rotR(x: N) {
    const y = x.l!;
    x.l = y.r;
    if (y.r) y.r.p = x;
    y.p = x.p;
    if (!x.p) this.root = y;
    else if (x === x.p.r) x.p.r = y;
    else x.p.l = y;
    y.r = x;
    x.p = y;
    this.rotations++;
  }
  find(k: Key) {
    let n = this.root;
    while (n) {
      const c = this.cmp(k, n.key);
      if (!c) return n;
      n = c < 0 ? n.l : n.r;
    }
    return null;
  }

  /* ---------- insertion ---------- */
  insert(k: Key): boolean {
    let y: N | null = null;
    let x = this.root;
    while (x) {
      y = x;
      const c = this.cmp(k, x.key);
      if (!c) {
        this.log(0, `${fmtKey(k)} is already in the tree. Nothing to insert.`);
        return false;
      }
      x = c < 0 ? x.l : x.r;
    }
    let z: N = { id: this.nextId++, key: k, red: true, l: null, r: null, p: y };
    if (!y) this.root = z;
    else if (this.cmp(k, y.key) < 0) y.l = z;
    else y.r = z;
    this.log(1, `Insert ${fmtKey(k)} where a BST search ends, and color it red. Every path keeps the same number of black nodes.`, { focus: [z.id] });
    while (z.p && z.p.red) {
      const p = z.p;
      const g = p.p!;
      const pLeft = p === g.l;
      const u = pLeft ? g.r : g.l;
      const inner = pLeft ? z === p.r : z === p.l;
      if (this.red(u)) {
        p.red = false;
        u!.red = false;
        g.red = true;
        const label = inner ? "Case 1" : "Case 2";
        this.log(3, `${label}: ${fmtKey(z.key)} and its parent ${fmtKey(p.key)} are both red, and the uncle ${fmtKey(u!.key)} is red too. Color the parent and uncle black and the grandparent ${fmtKey(g.key)} red, then check again from ${fmtKey(g.key)}.`, { focus: [p.id, u!.id, g.id], caseLabel: label });
        z = g;
        continue;
      }
      if (inner) {
        if (pLeft) {
          this.rotL(p);
          this.rotR(g);
        } else {
          this.rotR(p);
          this.rotL(g);
        }
        z.red = false;
        g.red = true;
        this.log(4, `Case 3: the uncle is black and ${fmtKey(z.key)} is an inner grandchild (a zig-zag). Double rotation: ${fmtKey(z.key)} moves up to the top of this subtree and becomes black; ${fmtKey(p.key)} and ${fmtKey(g.key)} become its red children.`, { focus: [z.id, p.id, g.id], caseLabel: "Case 3" });
      } else {
        if (pLeft) this.rotR(g);
        else this.rotL(g);
        p.red = false;
        g.red = true;
        this.log(5, `Case 4: the uncle is black and ${fmtKey(z.key)} is an outer grandchild (a straight line). Single rotation at ${fmtKey(g.key)}: the parent ${fmtKey(p.key)} moves up and becomes black, and ${fmtKey(g.key)} becomes red.`, { focus: [p.id, g.id], caseLabel: "Case 4" });
      }
      break;
    }
    if (this.root && this.root.red) {
      this.root.red = false;
      this.log(6, `The root ${fmtKey(this.root.key)} is red. Color it black: that adds one black node to every path, so property 4 still holds.`, { focus: [this.root.id] });
    }
    return true;
  }

  /* ---------- deletion ---------- */
  private maxOf(n: N) {
    while (n.r) n = n.r;
    return n;
  }
  private transplant(u: N, v: N | null) {
    if (!u.p) this.root = v;
    else if (u === u.p.l) u.p.l = v;
    else u.p.r = v;
    if (v) v.p = u.p;
  }
  private dblMark(n: N | null, parent: N | null, side: "left" | "right"): Partial<RBTreeSnap> {
    if (n) return { dbl: n.id };
    if (parent) return { dblNil: { parent: parent.id, side } };
    return {};
  }

  remove(k: Key): boolean {
    let z = this.find(k);
    if (!z) {
      this.log(7, `${fmtKey(k)} is not in the tree. Nothing to delete.`);
      return false;
    }
    if (z.l && z.r) {
      const s = this.maxOf(z.l);
      this.log(8, `${fmtKey(k)} has two children. Copy its predecessor ${fmtKey(s.key)} (the largest key on its left) into it, then remove the node that held ${fmtKey(s.key)}.`, { focus: [z.id, s.id] });
      z.key = s.key;
      z = s;
    }
    const x = z.l ?? z.r;
    const wasRed = z.red;
    const par = z.p;
    let side: "left" | "right" = par && par.l === z ? "left" : "right";
    this.transplant(z, x);
    if (wasRed) {
      this.log(9, `The removed node was red. Black counts are unchanged, so nothing else to do.`);
      return true;
    }
    if (x && x.red) {
      x.red = false;
      this.log(9, `A black node was removed. Its child ${fmtKey(x.key)} takes the extra black, and since ${fmtKey(x.key)} is red, just color it black.`, { focus: [x.id] });
      return true;
    }
    if (!this.root) {
      this.log(9, `The tree is empty now.`);
      return true;
    }
    let n: N | null = x;
    let np: N | null = x ? x.p : par;
    this.log(10, `A black node was removed. The spot below ${np ? fmtKey(np.key) : "the root"} gets an extra black to keep property 4: it is now "double black" (drawn with a double ring).`, this.dblMark(n, np, side));
    while (n !== this.root && !this.red(n)) {
      const left = n ? n === np!.l : side === "left";
      let w = left ? np!.r! : np!.l!;
      if (w.red) {
        w.red = false;
        np!.red = true;
        if (left) this.rotL(np!);
        else this.rotR(np!);
        this.log(11, `Case 1: the sibling ${fmtKey(w.key)} is red. Rotate at the parent ${fmtKey(np!.key)} and swap their colors. The double black now has a black sibling, so look again.`, { ...this.dblMark(n, np, side), focus: [w.id, np!.id], caseLabel: "Case 1" });
        w = left ? np!.r! : np!.l!;
        continue;
      }
      const near = left ? w.l : w.r;
      const far = left ? w.r : w.l;
      if (!this.red(near) && !this.red(far)) {
        w.red = true;
        const parent: N = np!;
        n = parent;
        np = parent.p;
        side = np && np.l === parent ? "left" : "right";
        if (parent.red) {
          parent.red = false;
          this.log(12, `Case 2: the sibling ${fmtKey(w.key)} and both its children are black. Color ${fmtKey(w.key)} red and pass the extra black up to the parent ${fmtKey(parent.key)}. ${fmtKey(parent.key)} was red, so it simply becomes black. Done.`, { focus: [w.id, parent.id], caseLabel: "Case 2" });
          return true;
        }
        this.log(12, `Case 2: the sibling ${fmtKey(w.key)} and both its children are black. Color ${fmtKey(w.key)} red and pass the extra black up: now ${fmtKey(parent.key)} is double black.`, { ...this.dblMark(n, np, side), focus: [w.id, parent.id], caseLabel: "Case 2" });
        continue;
      }
      if (this.red(near)) {
        near!.red = np!.red;
        np!.red = false;
        if (left) {
          this.rotR(w);
          this.rotL(np!);
        } else {
          this.rotL(w);
          this.rotR(np!);
        }
        this.log(13, `Case 3: the sibling ${fmtKey(w.key)} is black and its inner child ${fmtKey(near!.key)} is red. Double rotation: ${fmtKey(near!.key)} moves up into the parent's place and takes the parent's color; the old parent ${fmtKey(np!.key)} becomes black. The extra black is gone.`, { focus: [near!.id, w.id, np!.id], caseLabel: "Case 3" });
      } else {
        w.red = np!.red;
        np!.red = false;
        far!.red = false;
        if (left) this.rotL(np!);
        else this.rotR(np!);
        this.log(14, `Case 4: the sibling ${fmtKey(w.key)} is black and only its outer child ${fmtKey(far!.key)} is red. Single rotation at ${fmtKey(np!.key)}: ${fmtKey(w.key)} takes the parent's color, and ${fmtKey(np!.key)} and ${fmtKey(far!.key)} become black. The extra black is gone.`, { focus: [w.id, np!.id, far!.id], caseLabel: "Case 4" });
      }
      n = this.root;
      break;
    }
    if (n && n.red) {
      n.red = false;
      this.log(9, `The node holding the extra black, ${fmtKey(n.key)}, is red (or the root). Color it black.`, { focus: [n.id] });
    }
    if (this.root && this.root.red) this.root.red = false;
    return true;
  }

  /** Red nodes as (key, distance from the root), in key order: the form the exam asks for. */
  redPairs(): [Key, number][] {
    const out: [Key, number][] = [];
    const go = (n: N | null, d: number) => {
      if (!n) return;
      go(n.l, d + 1);
      if (n.red) out.push([n.key, d]);
      go(n.r, d + 1);
    };
    go(this.root, 0);
    return out;
  }

  /** Throws if any of the four properties is broken. */
  check() {
    if (this.red(this.root)) throw new Error("red root");
    const go = (n: N | null): number => {
      if (!n) return 1;
      if (n.red && (this.red(n.l) || this.red(n.r))) throw new Error(`two reds at ${fmtKey(n.key)}`);
      if (n.l && this.cmp(n.l.key, n.key) >= 0) throw new Error(`order at ${fmtKey(n.key)}`);
      if (n.r && this.cmp(n.r.key, n.key) <= 0) throw new Error(`order at ${fmtKey(n.key)}`);
      const a = go(n.l);
      const b = go(n.r);
      if (a !== b) throw new Error(`black height at ${fmtKey(n.key)}`);
      return a + (n.red ? 0 : 1);
    };
    go(this.root);
  }
}

/** Run a list of operations, recording a frame for every recolor and rotation. */
export function rbRun(ops: RBOp[], start: Key[] = []): { tree: RedBlackTree; frames: Frame<RBTreeSnap>[] } {
  const tree = new RedBlackTree();
  start.forEach((k) => tree.insert(k));
  tree.frames = [];
  tree.rotations = 0;
  tree.frames.push({ state: tree.snap(), line: 0, message: start.length ? `Start: ${start.join(", ")} already inserted.` : "Start with an empty tree.", stats: { nodes: start.length, height: 0, rotations: 0 } });
  for (const o of ops) {
    if (o.op === "insert") tree.insert(o.key);
    else tree.remove(o.key);
  }
  return { tree, frames: tree.frames };
}

/** Parse "Insert(5), Delete(3)" or "i5 d3" or "+5 -3" into operations. */
export function parseRBOps(text: string): RBOp[] {
  const out: RBOp[] = [];
  for (const m of text.matchAll(/(insert|delete|ins|del|i|d|\+|-)\s*\(?\s*([A-Za-z0-9]+)\s*\)?/gi)) {
    const word = m[1].toLowerCase();
    const raw = m[2];
    const key: Key = /^-?\d+$/.test(raw) ? Number(raw) : raw;
    out.push({ op: word.startsWith("d") || word === "-" ? "delete" : "insert", key });
  }
  return out;
}
