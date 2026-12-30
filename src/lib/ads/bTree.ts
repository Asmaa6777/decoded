import type { Frame } from "@/lib/algorithms";

/* ============================================================
   B-trees of order m, with the course's rules.

   - A node holds at most m − 1 keys and has at most m children.
     Every node except the root holds at least ⌈m/2⌉ − 1 keys.
   - Insert into a leaf. A node that reaches m keys splits: the
     middle key moves up to the parent (for an even count, the left
     one of the two middle keys), the rest become two nodes.
   - Delete a key in an internal node by replacing it with its
     predecessor (the largest key in the left subtree, always in a
     leaf), then deleting that from the leaf.
   - A node below the minimum looks at its right sibling first, then
     its left. If that sibling has a spare key, put the two nodes and
     the separator between them in one row, move the middle key up
     and split the rest back into two. If not, merge the node, the
     separator and the sibling into one node (the parent loses a key,
     and may underflow in turn).
   ============================================================ */

/** Keys are numbers or single letters, as in the lecture notes; both compare with < and >. */
export type BKey = number | string;
export type BNode = { keys: BKey[]; kids: BNode[] };
export type BSnap = { keys: BKey[]; kids: BSnap[]; hl?: boolean };
export type BState = { tree: BSnap };
export type BOp = { op: "insert" | "delete"; key: BKey };

export const BTREE_PSEUDO = [
  "insert(k):",
  "  put k into its leaf, in sorted order",
  "  while a node has m keys:",
  "    split it; the middle key moves up to the parent",
  "    (a full root splits into a new root)",
  "delete(k):",
  "  k in an internal node? replace it with its predecessor",
  "  remove the key from its leaf",
  "  while a node has fewer than ⌈m/2⌉ − 1 keys:",
  "    sibling (right first) has a spare key →",
  "      line up node + separator + sibling, middle up, split",
  "    otherwise merge node + separator + sibling into one node",
  "  an empty root disappears; the tree gets shorter",
];

export class BTree {
  root: BNode = { keys: [], kids: [] };
  frames: Frame<BState>[] | null = null;
  constructor(public m: number) {
    if (m < 3) throw new Error("order must be at least 3");
  }
  get minKeys() {
    return Math.ceil(this.m / 2) - 1;
  }
  snap(hl?: BNode): BSnap {
    const go = (n: BNode): BSnap => ({ keys: [...n.keys], kids: n.kids.map(go), ...(n === hl ? { hl: true } : {}) });
    return go(this.root);
  }
  height() {
    let h = 0;
    let n = this.root;
    while (n.kids.length) {
      n = n.kids[0];
      h++;
    }
    return h;
  }
  private log(line: number, message: string, hl?: BNode) {
    if (!this.frames) return;
    this.frames.push({ state: { tree: this.snap(hl) }, line, message, stats: { keys: this.keyCount(), height: this.height() } });
  }
  keyCount(n: BNode = this.root): number {
    return n.keys.length + n.kids.reduce((s, c) => s + this.keyCount(c), 0);
  }
  /** Nodes level by level, left to right, as lists of keys. */
  levels(): BKey[][][] {
    const out: BKey[][][] = [];
    let row = [this.root];
    while (row.length && (row[0].keys.length || row.length > 1 || out.length === 0)) {
      out.push(row.map((n) => [...n.keys]));
      row = row.flatMap((n) => n.kids);
    }
    return out;
  }
  /** Every node, in preorder, as "1-2-3" strings. */
  nodes(): string[] {
    const out: string[] = [];
    const go = (n: BNode) => {
      out.push(n.keys.join("-"));
      n.kids.forEach(go);
    };
    go(this.root);
    return out;
  }
  private path(k: BKey): [BNode, number][] {
    const path: [BNode, number][] = [];
    let n = this.root;
    for (;;) {
      let i = 0;
      while (i < n.keys.length && k > n.keys[i]) i++;
      path.push([n, i]);
      if (n.keys[i] === k || !n.kids.length) return path;
      n = n.kids[i];
    }
  }

  insert(k: BKey): boolean {
    const path = this.path(k);
    const last = path[path.length - 1];
    let n = last[0];
    const i = last[1];
    if (n.keys[i] === k) {
      this.log(0, `${k} is already in the tree.`);
      return false;
    }
    n.keys.splice(i, 0, k);
    this.log(1, `Insert ${k} into its leaf, keeping the keys sorted: [${n.keys.join(" ")}].`, n);
    let lvl = path.length - 1;
    while (n.keys.length >= this.m) {
      const mid = Math.floor((n.keys.length - 1) / 2);
      const up = n.keys[mid];
      const full = n.keys.join(" ");
      const L: BNode = { keys: n.keys.slice(0, mid), kids: n.kids.slice(0, mid + 1) };
      const R: BNode = { keys: n.keys.slice(mid + 1), kids: n.kids.slice(mid + 1) };
      if (lvl === 0) {
        this.root = { keys: [up], kids: [L, R] };
        this.log(4, `[${full}] has ${this.m} keys, one too many. Split it: the middle key ${up} moves up into a new root, with [${L.keys.join(" ")}] and [${R.keys.join(" ")}] below it. The tree grows one level taller.`, this.root);
        break;
      }
      const [p, pi] = path[lvl - 1];
      p.keys.splice(pi, 0, up);
      p.kids.splice(pi, 1, L, R);
      this.log(3, `[${full}] has ${this.m} keys, one too many. Split it into [${L.keys.join(" ")}] and [${R.keys.join(" ")}], and move the middle key ${up} up into the parent.`, p);
      n = p;
      lvl--;
    }
    return true;
  }

  remove(k: BKey): boolean {
    let path = this.path(k);
    const last = path[path.length - 1];
    let n = last[0];
    const i = last[1];
    if (n.keys[i] !== k) {
      this.log(5, `${k} is not in the tree.`);
      return false;
    }
    if (n.kids.length) {
      let c = n.kids[i];
      while (c.kids.length) c = c.kids[c.kids.length - 1];
      const pred = c.keys[c.keys.length - 1];
      n.keys[i] = pred;
      c.keys.pop();
      this.log(6, `${k} is in an internal node. Replace it with its predecessor ${pred} (the largest key in its left subtree, always in a leaf), and remove ${pred} from that leaf.`, c);
      path = [];
      let x = this.root;
      while (x !== c) {
        let j = 0;
        while (j < x.keys.length && pred > x.keys[j]) j++;
        path.push([x, j]);
        x = x.kids[j];
      }
      path.push([c, 0]);
      n = c;
    } else {
      n.keys.splice(i, 1);
      this.log(7, `Remove ${k} from its leaf: [${n.keys.join(" ") || "empty"}].`, n);
    }
    let lvl = path.length - 1;
    const min = this.minKeys;
    while (lvl > 0 && n.keys.length < min) {
      const [p, pi] = path[lvl - 1];
      const Ls = pi > 0 ? p.kids[pi - 1] : null;
      const Rs = pi < p.kids.length - 1 ? p.kids[pi + 1] : null;
      const order = [Rs, Ls];
      const rich = order.find((s) => s && s.keys.length > min);
      if (rich) {
        const left = rich === Ls;
        const si = left ? pi - 1 : pi;
        const A = left ? rich : n;
        const B = left ? n : rich;
        const sep = p.keys[si];
        const keys = [...A.keys, sep, ...B.keys];
        const kids = [...A.kids, ...B.kids];
        const mid = Math.floor((keys.length - 1) / 2);
        A.keys = keys.slice(0, mid);
        B.keys = keys.slice(mid + 1);
        A.kids = kids.slice(0, mid + 1);
        B.kids = kids.slice(mid + 1);
        p.keys[si] = keys[mid];
        this.log(10, `The node has fewer than ${min} key${min === 1 ? "" : "s"}. Its ${left ? "left" : "right"} sibling has a spare key, so line up both nodes with the separator ${sep} between them (${keys.join(" ")}), move the middle key ${keys[mid]} up, and split the rest into [${A.keys.join(" ")}] and [${B.keys.join(" ")}].`, p);
        return true;
      }
      const s = order.find((x) => x)!;
      const left = s === Ls;
      const si = left ? pi - 1 : pi;
      const A = left ? s : n;
      const B = left ? n : s;
      const sep = p.keys[si];
      A.keys = [...A.keys, sep, ...B.keys];
      A.kids = [...A.kids, ...B.kids];
      p.keys.splice(si, 1);
      p.kids.splice(si + 1, 1);
      this.log(11, `The node has fewer than ${min} key${min === 1 ? "" : "s"}, and its ${left ? "left" : "right"} sibling has none to spare. Merge them with the separator ${sep} into one node [${A.keys.join(" ")}]. The parent loses ${sep}.`, A);
      n = p;
      lvl--;
    }
    if (!this.root.keys.length && this.root.kids.length) {
      this.root = this.root.kids[0];
      this.log(12, `The root is empty now, so remove it. Its only child becomes the root and the tree is one level shorter.`, this.root);
    }
    return true;
  }
}

export function bRun(m: number, ops: BOp[], start: BKey[] = []): { tree: BTree; frames: Frame<BState>[] } {
  const tree = new BTree(m);
  start.forEach((k) => tree.insert(k));
  tree.frames = [{ state: { tree: tree.snap() }, line: 0, message: start.length ? `Start: ${start.join(", ")} already inserted (order ${m}).` : `An empty B-tree of order ${m}: at most ${m - 1} keys per node.`, stats: { keys: tree.keyCount(), height: tree.height() } }];
  for (const o of ops) {
    if (o.op === "insert") tree.insert(o.key);
    else tree.remove(o.key);
  }
  return { tree, frames: tree.frames };
}

export function parseBOps(text: string): BOp[] {
  return [...text.matchAll(/(insert|delete|ins|del|i|d|\+|-)\s*\(?\s*(-?\d+|[A-Za-z](?![A-Za-z]))\s*\)?/gi)].map((m) => ({
    op: m[1].toLowerCase().startsWith("d") || m[1] === "-" ? "delete" : "insert",
    key: /\d/.test(m[2]) ? Number(m[2]) : m[2].toUpperCase(),
  }));
}
