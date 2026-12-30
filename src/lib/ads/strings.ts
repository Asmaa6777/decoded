/* ============================================================
   String structures: tries, suffix trees, suffix arrays, prefix
   doubling and the Burrows-Wheeler transform, the way this
   course builds them. "$" ends every text and sorts before every
   letter.
   ============================================================ */

/** Character order with "$" smallest. */
export const charCmp = (a: string, b: string) => (a === b ? 0 : a === "$" ? -1 : b === "$" ? 1 : a < b ? -1 : 1);
/** String order with "$" smallest; a prefix comes first. */
export function strCmp(a: string, b: string) {
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    const c = charCmp(a[i], b[i]);
    if (c) return c;
  }
  return a.length - b.length;
}
export const withSentinel = (s: string) => (s.endsWith("$") ? s : s + "$");

/* ---------------- tries and suffix trees ---------------- */

/** A tree node. `label` is the text on the edge into it; `leaf` is the suffix start (or word index) at a leaf. */
export type STNode = { label: string; depth: number; kids: STNode[]; leaf?: number; start?: number };

/** A plain trie of words, one character per edge, children in alphabetical order. */
export function trie(words: string[]): STNode {
  const root: STNode = { label: "", depth: 0, kids: [] };
  words.forEach((w, id) => {
    let n = root;
    for (const c of w) {
      let k = n.kids.find((x) => x.label === c);
      if (!k) {
        k = { label: c, depth: n.depth + 1, kids: [] };
        n.kids.push(k);
        n.kids.sort((a, b) => charCmp(a.label, b.label));
      }
      n = k;
    }
    n.leaf = id;
  });
  return root;
}

/** The suffix trie: every suffix of s inserted into a trie. */
export function suffixTrie(s: string): STNode {
  s = withSentinel(s);
  const words = [...s].map((_, i) => s.slice(i));
  return trie(words);
}

export type SuffixTreeStats = {
  nodes: number;
  leaves: number;
  internal: number;
  /** internal nodes with exactly two children (the root counts) */
  two: number;
  /** internal nodes with three or more children */
  three: number;
  /** depth (edges from the root) of the leaf for each suffix start */
  depth: Record<number, number>;
};

/** The suffix tree: a suffix trie with every chain of single-child nodes squeezed into one edge. */
export function suffixTree(input: string): { s: string; root: STNode; stats: SuffixTreeStats } {
  const s = withSentinel(input);
  const t = suffixTrie(s);
  const squeeze = (n: STNode, depth: number, label: string): STNode => {
    const out: STNode = { label, depth, kids: [] };
    if (n.leaf !== undefined) {
      out.leaf = n.leaf;
      return out;
    }
    for (const k of n.kids) {
      let lab = k.label;
      let m = k;
      while (m.leaf === undefined && m.kids.length === 1) {
        m = m.kids[0];
        lab += m.label;
      }
      out.kids.push(squeeze(m, depth + 1, lab));
    }
    return out;
  };
  const root = squeeze(t, 0, "");
  const stats: SuffixTreeStats = { nodes: 0, leaves: 0, internal: 0, two: 0, three: 0, depth: {} };
  const walk = (n: STNode) => {
    stats.nodes++;
    if (!n.kids.length) {
      stats.leaves++;
      stats.depth[n.leaf!] = n.depth;
    } else {
      stats.internal++;
      if (n.kids.length === 2) stats.two++;
      if (n.kids.length >= 3) stats.three++;
    }
    n.kids.forEach(walk);
  };
  walk(root);
  // where each edge label starts in s: a leaf below it starts its suffix at leaf, so add the characters above
  const firstLeaf = (n: STNode): STNode => (n.kids.length ? firstLeaf(n.kids[0]) : n);
  const label = (n: STNode, above: number) =>
    n.kids.forEach((k) => {
      k.start = firstLeaf(k).leaf! + above;
      label(k, above + k.label.length);
    });
  label(root, 0);
  return { s, root, stats };
}

/* ---------------- suffix arrays ---------------- */

/** Suffix start positions in sorted order. */
export function suffixArray(input: string): number[] {
  const s = withSentinel(input);
  return [...s].map((_, i) => i).sort((a, b) => strCmp(s.slice(a), s.slice(b)));
}

export type DoublingIteration = {
  /** iteration number: 0 compares 1 character, then 2, 4, 8 ... */
  it: number;
  /** characters compared in this iteration */
  len: number;
  /** rank of each suffix, by start position */
  rank: number[];
  /** the pair (rank of i, rank of i + h) each rank was sorted by, from iteration 1 on; -1 past the end */
  pairs?: [number, number][];
};

/**
 * Prefix doubling. Iteration 0 ranks each suffix by its first character ($ = 0).
 * Iteration t sorts by the pair (rank[i], rank[i + 2^(t−1)]) from iteration t − 1,
 * with −1 past the end, and stops once every rank is different.
 */
export function prefixDoubling(input: string): { s: string; alphabet: string[]; iterations: DoublingIteration[]; sa: number[] } {
  const s = withSentinel(input);
  const n = s.length;
  const alphabet = [...new Set(s)].sort(charCmp);
  let rank = [...s].map((c) => alphabet.indexOf(c));
  const iterations: DoublingIteration[] = [{ it: 0, len: 1, rank: [...rank] }];
  let it = 0;
  while (new Set(rank).size < n) {
    it++;
    const h = 1 << (it - 1);
    const key = (i: number): [number, number] => [rank[i], i + h < n ? rank[i + h] : -1];
    const order = [...Array(n).keys()].sort((a, b) => {
      const A = key(a);
      const B = key(b);
      return A[0] - B[0] || A[1] - B[1];
    });
    const next = new Array<number>(n);
    let r = -1;
    let prev: [number, number] | null = null;
    for (const i of order) {
      const k = key(i);
      if (!prev || k[0] !== prev[0] || k[1] !== prev[1]) r++;
      next[i] = r;
      prev = k;
    }
    iterations.push({ it, len: 1 << it, rank: [...next], pairs: [...Array(n).keys()].map(key) });
    rank = next;
  }
  const sa = new Array<number>(n);
  rank.forEach((r, i) => (sa[r] = i));
  return { s, alphabet, iterations, sa };
}

/** Binary search for a pattern in the suffix array: the first suffix not smaller than it, then the run that starts with it. */
export function saSearch(input: string, pattern: string) {
  const s = withSentinel(input);
  const sa = suffixArray(s);
  const suf = (i: number) => s.slice(sa[i]);
  const trace: { lo: number; hi: number; mid: number; suffix: string; goRight: boolean }[] = [];
  let lo = 0;
  let hi = sa.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const su = suf(mid);
    const goRight = strCmp(su, pattern) < 0;
    trace.push({ lo, hi, mid, suffix: su, goRight });
    if (goRight) lo = mid + 1;
    else hi = mid;
  }
  const hits: number[] = [];
  let i = lo;
  while (i < sa.length && suf(i).startsWith(pattern)) hits.push(sa[i++]);
  return { sa, trace, first: lo, hits };
}

/* ---------------- Burrows-Wheeler transform ---------------- */

/** B[j] = the character just before the j-th smallest suffix ($ for the suffix that starts at 0). */
export function bwtB(input: string): string {
  const s = withSentinel(input);
  return suffixArray(s)
    .map((i) => (i ? s[i - 1] : "$"))
    .join("");
}

/** L[r]: where the row (B[r], r) lands when the pairs are sorted by character, ties by row. It is the row of the suffix one character longer. */
export function bwtL(B: string): number[] {
  const order = [...B].map((c, r) => [c, r] as const).sort((a, b) => charCmp(a[0], b[0]) || a[1] - b[1]);
  const L = new Array<number>(B.length);
  order.forEach(([, r], x) => (L[r] = x));
  return L;
}

/** Get the text back from B: start at the row where B is "$", write B[j] from the end, and jump to L[j]. */
export function bwtDecode(B: string): { text: string; steps: { i: number; row: number; ch: string; next: number; text: string }[] } {
  const L = bwtL(B);
  const n = B.length;
  let j = B.indexOf("$");
  let text = "";
  const steps = [];
  for (let i = n - 1; i >= 0; i--) {
    text = B[j] + text;
    steps.push({ i, row: j, ch: B[j], next: L[j], text });
    j = L[j];
  }
  return { text, steps };
}

/** C[c]: how many characters of B are smaller than c. */
export function bwtC(B: string): Record<string, number> {
  const C: Record<string, number> = {};
  for (const c of new Set(B)) C[c] = [...B].filter((x) => charCmp(x, c) < 0).length;
  return C;
}

/** Occ(c, i): how many times c appears in B[0..i]. */
export const bwtOcc = (B: string, c: string, i: number) => (i < 0 ? 0 : [...B.slice(0, i + 1)].filter((x) => x === c).length);

/** Backward search: the rows first..last of the sorted suffixes that start with P, read from P's last character to its first. */
export function bwtSearch(B: string, P: string) {
  const C = bwtC(B);
  const alphabet = Object.keys(C).sort(charCmp);
  const end = (c: string) => {
    const i = alphabet.indexOf(c);
    return i + 1 < alphabet.length ? C[alphabet[i + 1]] : B.length;
  };
  const steps: { suffix: string; ch: string; first: number; last: number; occFirst?: number; occLast?: number }[] = [];
  let j = P.length - 1;
  if (!(P[j] in C)) return { C, steps, first: 0, last: -1, count: 0 };
  let first = C[P[j]];
  let last = end(P[j]) - 1;
  steps.push({ suffix: P[j], ch: P[j], first, last });
  while (first <= last && j > 0) {
    const c = P[j - 1];
    if (!(c in C)) return { C, steps, first: 0, last: -1, count: 0 };
    const o1 = bwtOcc(B, c, first - 1);
    const o2 = bwtOcc(B, c, last);
    first = C[c] + o1;
    last = C[c] + o2 - 1;
    j--;
    steps.push({ suffix: P.slice(j), ch: c, first, last, occFirst: o1, occLast: o2 });
  }
  return { C, steps, first, last, count: Math.max(0, last - first + 1) };
}
