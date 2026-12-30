import { describe, expect, it } from "vitest";
import { parseRBOps, rbRun, RedBlackTree, type Key } from "@/lib/ads/redBlack";
import { bRun, parseBOps } from "@/lib/ads/bTree";
import { bwtB, bwtC, bwtDecode, bwtL, bwtSearch, prefixDoubling, saSearch, suffixArray, suffixTree } from "@/lib/ads/strings";
import { canonical, intervalTree, rangeQueryTree, segmentTree, stab, type Interval } from "@/lib/ads/intervals";
import { kdTree, rangeTree, type Point } from "@/lib/ads/geometry";
import { bloomBestK, bloomBitsFor, bloomFalsePositive, DisjointSets, ehRun, hashInsertAll, sigOr, sigTest } from "@/lib/ads/sets";

/* Logic behind the Advanced Data Structures course. Expected answers are the
   past-paper answers, worked again by hand. */

const pairs = (seq: string) => rbRun(parseRBOps(seq)).tree.redPairs();

describe("red-black trees (case numbers as in the course)", () => {
  it("parses operation lists", () => {
    expect(parseRBOps("Insert(5), Delete(M)")).toEqual([
      { op: "insert", key: 5 },
      { op: "delete", key: "M" },
    ]);
  });

  it("reproduces the notes' example M T F Q P, then deletes F, Q, T", () => {
    const steps: [string, [Key, number][]][] = [
      ["i M", []],
      ["i M i T", [["T", 1]]],
      ["i M i T i F", [["F", 1], ["T", 1]]],
      ["i M i T i F i Q", [["Q", 2]]],
      ["i M i T i F i Q i P", [["P", 2], ["T", 2]]],
      ["i M i T i F i Q i P d F", [["T", 2]]],
      ["i M i T i F i Q i P d F d Q", []],
      ["i M i T i F i Q i P d F d Q d T", [["M", 1]]],
    ];
    for (const [seq, want] of steps) expect(pairs(seq), seq).toEqual(want);
  });

  it("answers the past midterm block 5, 1, 6, 2, 3, 4 then deletes", () => {
    const base = "Insert(5), Insert(1), Insert(6)";
    const more = ["", ",Insert(2)", ",Insert(3)", ",Insert(4)", ",Delete(6)", ",Delete(3)", ",Delete(1)"];
    const want: [Key, number][][] = [
      [[1, 1], [6, 1]],
      [[2, 2]],
      [[1, 2], [3, 2]],
      [[2, 1], [4, 3]],
      [[4, 1]],
      [[5, 2]],
      [],
    ];
    let seq = base;
    more.forEach((m, i) => {
      seq += m;
      expect(pairs(seq), seq).toEqual(want[i]);
    });
  });

  it("labels each repair with the course's case numbers", () => {
    const labels = (seq: string) => rbRun(parseRBOps(seq)).frames.map((f) => f.state.caseLabel).filter(Boolean);
    expect(labels("i 10 i 5 i 15 i 3")).toEqual(["Case 2"]); // red uncle, outer grandchild
    expect(labels("i 10 i 5 i 15 i 7")).toEqual(["Case 1"]); // red uncle, inner grandchild
    expect(labels("i 10 i 5 i 7")).toEqual(["Case 3"]); // black uncle, zig-zag
    expect(labels("i 10 i 5 i 3")).toEqual(["Case 4"]); // black uncle, straight line
  });

  it("uses the double rotation (Case 3) when both of the sibling's children are red", () => {
    const { frames } = rbRun(parseRBOps("i M i T i F i Q i P d F"));
    expect(frames.map((f) => f.state.caseLabel).filter(Boolean).at(-1)).toBe("Case 3");
  });

  it("keeps all four properties through random inserts and deletes", () => {
    let seed = 7;
    const rand = () => (seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31;
    for (let round = 0; round < 40; round++) {
      const t = new RedBlackTree();
      const keys = new Set<number>();
      for (let i = 0; i < 60; i++) {
        const k = Math.floor(rand() * 40);
        if (rand() < 0.6) {
          t.insert(k);
          keys.add(k);
        } else {
          t.remove(k);
          keys.delete(k);
        }
        t.check();
      }
      const inorder: number[] = [];
      const snap = t.snap();
      const byId = new Map(snap.nodes.map((n) => [n.id, n]));
      const go = (id: number | null) => {
        if (id === null) return;
        go(byId.get(id)!.left);
        inorder.push(byId.get(id)!.key as number);
        go(byId.get(id)!.right);
      };
      go(snap.root);
      expect(inorder).toEqual([...keys].sort((a, b) => a - b));
    }
  });
});


describe("B-trees (split at m keys, predecessor, right sibling first)", () => {
  const nodes = (m: number, seq: string) => bRun(m, parseBOps(seq)).tree.nodes().join(" | ");

  it("answers the past order-5 block 8 3 2 1 7 9 ...", () => {
    let seq = "i8 i3 i2 i1 i7 i9";
    const steps: [string, string][] = [
      ["", "3 | 1-2 | 7-8-9"],
      [" i5", "3 | 1-2 | 5-7-8-9"],
      [" i6 i4", "3-7 | 1-2 | 4-5-6 | 8-9"],
      [" d2", "4-7 | 1-3 | 5-6 | 8-9"],
      [" i0", "4-7 | 0-1-3 | 5-6 | 8-9"],
      [" d9", "4 | 0-1-3 | 5-6-7-8"],
      [" d8", "4 | 0-1-3 | 5-6-7"],
    ];
    for (const [more, want] of steps) {
      seq += more;
      expect(nodes(5, seq), seq).toBe(want);
    }
  });

  it("answers the past order-5 final block 1 6 7 8 2 0 4 ...", () => {
    let seq = "i1 i6 i7 i8 i2 i0 i4";
    const steps: [string, string][] = [
      ["", "6 | 0-1-2-4 | 7-8"],
      [" i3 i5", "2-6 | 0-1 | 3-4-5 | 7-8"],
      [" d7", "2-5 | 0-1 | 3-4 | 6-8"],
      [" i9", "2-5 | 0-1 | 3-4 | 6-8-9"],
      [" d0", "5 | 1-2-3-4 | 6-8-9"],
      [" d1", "5 | 2-3-4 | 6-8-9"],
    ];
    for (const [more, want] of steps) {
      seq += more;
      expect(nodes(5, seq), seq).toBe(want);
    }
  });

  it("handles order 3 (2-3 trees), including a root that disappears", () => {
    let seq = "i8 i3 i2 i1 i7 i9 i5 i6 i4";
    const steps: [string, string][] = [
      ["", "6 | 3 | 1-2 | 4-5 | 8 | 7 | 9"],
      [" d9", "3-6 | 1-2 | 4-5 | 7-8"],
      [" i0", "3 | 1 | 0 | 2 | 6 | 4-5 | 7-8"],
      [" d8", "3 | 1 | 0 | 2 | 6 | 4-5 | 7"],
      [" d2", "3-6 | 0-1 | 4-5 | 7"],
    ];
    for (const [more, want] of steps) {
      seq += more;
      expect(nodes(3, seq), seq).toBe(want);
    }
  });

  it("keeps every node within its key limits", () => {
    for (const m of [3, 4, 5, 6]) {
      const ops = parseBOps(Array.from({ length: 80 }, (_, i) => (i % 3 === 2 ? `d${(i * 7) % 40}` : `i${(i * 13) % 40}`)).join(" "));
      const { tree } = bRun(m, ops);
      const go = (n: { keys: unknown[]; kids: unknown[] }, isRoot: boolean) => {
        expect(n.keys.length).toBeLessThanOrEqual(m - 1);
        if (!isRoot) expect(n.keys.length).toBeGreaterThanOrEqual(Math.ceil(m / 2) - 1);
        if (n.kids.length) expect(n.kids.length).toBe(n.keys.length + 1);
        (n.kids as typeof n[]).forEach((c) => go(c, false));
      };
      go(tree.root, true);
    }
  });
});

describe("suffix trees", () => {
  const cases: [string, number, number, number, Record<number, number>][] = [
    ["papatpaptpa$", 19, 4, 3, { 2: 3, 4: 2, 5: 4 }],
    ["papatpappa$", 17, 3, 3, { 3: 2, 4: 1, 6: 3 }],
    ["bananababa$", 17, 3, 3, { 2: 2, 3: 3, 6: 2 }],
    ["abtababtbtabt$", 22, 4, 4, { 3: 2, 6: 3, 9: 3 }],
    ["banana$", 11, 3, 1, { 0: 1, 1: 3, 6: 1 }],
  ];
  for (const [s, nodes, two, three, depths] of cases)
    it(`counts the nodes of ${s}`, () => {
      const { stats } = suffixTree(s);
      expect([stats.nodes, stats.two, stats.three]).toEqual([nodes, two, three]);
      for (const [i, d] of Object.entries(depths)) expect(stats.depth[Number(i)], `leaf ${i}`).toBe(d);
      expect(stats.leaves).toBe(s.length);
      expect(stats.internal).toBeLessThanOrEqual(s.length - 1);
    });
});

describe("suffix arrays and prefix doubling", () => {
  it("sorts the suffixes of banana$", () => {
    expect(suffixArray("banana")).toEqual([6, 5, 3, 1, 0, 4, 2]);
  });
  const ranks = (s: string) => prefixDoubling(s).iterations.map((x) => x.rank.join(" "));
  it("matches the board's ranks for ACGACTACGATAAC$", () => {
    expect(ranks("ACGACTACGATAAC$")).toEqual([
      "1 2 3 1 2 4 1 2 3 1 4 1 1 2 0",
      "2 5 7 2 6 8 2 5 7 3 8 1 2 4 0",
      "3 7 10 4 9 13 3 8 11 5 12 1 2 6 0",
      "3 8 11 5 10 14 4 9 12 6 13 1 2 7 0",
    ]);
  });
  it("gives the past finals' max and sum of the ranks", () => {
    const ms = (s: string) => prefixDoubling(s).iterations.slice(1).map((x) => [Math.max(...x.rank), x.rank.reduce((a, b) => a + b, 0)]);
    expect(ms("bananabana$")).toEqual([[5, 35], [9, 51], [10, 55]]);
    expect(ms("abtababtabt$")).toEqual([[5, 29], [9, 54], [11, 66]]);
  });
  it("ends with the suffix array", () => {
    for (const s of ["bananabana$", "mississippi$", "ACGACTACGATAAC$"]) expect(prefixDoubling(s).sa).toEqual(suffixArray(s));
  });
  it("finds every occurrence with binary search", () => {
    const r = saSearch("bananabana", "ana");
    expect(r.hits.sort((a, b) => a - b)).toEqual([1, 3, 7]);
  });
});

describe("Burrows-Wheeler transform", () => {
  it("builds B, L and C for mississippi$", () => {
    const B = bwtB("mississippi");
    expect(B).toBe("ipssm$pissii");
    expect(bwtL(B)).toEqual([1, 6, 8, 9, 5, 0, 7, 2, 10, 11, 3, 4]);
    expect(bwtC(B)).toEqual({ $: 0, i: 1, m: 5, p: 6, s: 8 });
  });
  it("gets the text back from B", () => {
    for (const s of ["mississippi$", "papatpa$", "abracadabra$", "banana$", "aaaa$"]) expect(bwtDecode(bwtB(s)).text).toBe(s);
  });
  it("finds the board's patterns with backward search", () => {
    const B = bwtB("mississippi");
    const rows = (p: string) => {
      const r = bwtSearch(B, p);
      return [r.first, r.last];
    };
    expect(rows("si")).toEqual([8, 9]);
    expect(rows("iss")).toEqual([3, 4]);
    expect(rows("ssi")).toEqual([10, 11]);
    expect(bwtSearch(B, "pis").count).toBe(0);
  });
  it("counts every substring correctly", () => {
    for (const s of ["mississippi$", "abracadabra$", "banana$"]) {
      const B = bwtB(s);
      for (let i = 0; i < s.length - 1; i++)
        for (let k = i + 1; k < s.length; k++) {
          const p = s.slice(i, k);
          let c = 0;
          for (let j = 0; j < s.length; j++) if (s.startsWith(p, j)) c++;
          expect(bwtSearch(B, p).count, `${s} ${p}`).toBe(c);
        }
    }
  });
});

describe("segment trees", () => {
  const show = (ivs: Interval[], q: Interval) =>
    canonical(segmentTree(ivs).root, q[0], q[1])
      .nodes.map((n) => `[${n.lo},${n.hi}[`)
      .join(" ");
  it("gives the canonical pieces from the past finals", () => {
    const f21: Interval[] = [[2, 7], [4, 5], [4, 15], [7, 12], [9, 13], [11, 13], [11, 15]];
    expect(show(f21, [9, 13])).toBe("[9,12[ [12,13[");
    expect(show(f21, [2, 15])).toBe("[2,15[");
    expect(show(f21, [4, 11])).toBe("[4,5[ [5,9[ [9,11[");
    const f22: Interval[] = [[2, 9], [3, 6], [3, 8], [4, 12], [8, 12], [9, 15], [10, 12], [10, 15]];
    expect(show(f22, [6, 15])).toBe("[6,8[ [8,15[");
    expect(show(f22, [4, 10])).toBe("[4,8[ [8,10[");
  });
  it("reports the intervals that contain a point", () => {
    const ivs: Interval[] = [[2, 7], [4, 5], [4, 15], [7, 12]];
    const found = stab(segmentTree(ivs).root, 4).found.map((iv) => iv.join(",")).sort();
    expect(found).toEqual(["2,7", "4,15", "4,5"]);
  });
  it("answers range sums and minimums after updates", () => {
    const a = [5, 2, 8, 1, 9, 3, 7, 4];
    for (const op of ["sum", "min"] as const) {
      const t = rangeQueryTree(a, op);
      const b = [...a];
      t.update(3, 6);
      b[3] = 6;
      for (let i = 0; i < b.length; i++)
        for (let j = i; j < b.length; j++) {
          const part = b.slice(i, j + 1);
          expect(t.query(i, j).value).toBe(op === "sum" ? part.reduce((x, y) => x + y, 0) : Math.min(...part));
        }
    }
  });
});

describe("interval trees", () => {
  const ivs: Interval[] = [[16, 21], [8, 9], [25, 30], [5, 8], [15, 23], [17, 19], [26, 26], [0, 3], [6, 10], [19, 20]];
  it("stores the largest high end below every node", () => {
    const { snap } = intervalTree(ivs);
    const byId = new Map(snap.nodes.map((n) => [n.id, n]));
    const check = (id: number | null): number => {
      if (id === null) return -Infinity;
      const n = byId.get(id)!;
      expect(n.max).toBe(Math.max(n.iv[1], check(n.left), check(n.right)));
      return n.max;
    };
    check(snap.root);
  });
  it("finds one overlapping interval, or none when there is none", () => {
    const t = intervalTree(ivs);
    expect(t.searchOne([22, 25]).found).not.toBeNull();
    expect(t.searchOne([11, 14]).found).toBeNull();
  });
  it("finds all overlapping intervals", () => {
    const t = intervalTree(ivs);
    for (const q of [[22, 25], [8, 16], [11, 14], [0, 30]] as Interval[]) {
      const want = ivs.filter((iv) => iv[0] <= q[1] && q[0] <= iv[1]).map(String).sort();
      expect(t.searchAll(q).found.map(String).sort()).toEqual(want);
    }
  });
});

describe("range trees and Kd trees", () => {
  const pts21: Point[] = [[1, 4], [2, 7], [3, 6], [4, 8], [5, 2], [6, 3], [7, 1], [8, 5]];
  const tested = (pts: Point[], r: [number, number, number, number]) =>
    kdTree(pts)
      .query({ x1: r[0], x2: r[1], y1: r[2], y2: r[3] })
      .tested.map((p) => `(${p})`)
      .join("");
  it("tests the same points as the past finals' answers", () => {
    expect(tested(pts21, [2.5, 4, 5, 7.5])).toBe("(3,6)(2,7)(4,8)");
    expect(tested(pts21, [4.8, 6.5, 1.5, 3.5])).toBe("(5,2)(7,1)(6,3)");
    expect(tested(pts21, [2.5, 6.5, 2.8, 5.2])).toBe("(3,6)(6,3)");
  });
  it("pairs sibling leaves like the 2024 final", () => {
    const pts: Point[] = [[1, 8], [2, 11], [3, 2], [4, 6], [5, 15], [6, 13], [7, 10], [8, 12], [9, 16], [10, 3], [11, 14], [12, 5], [13, 4], [14, 1], [15, 7], [16, 9]];
    expect(kdTree(pts).siblingLeaves()[0]).toEqual([[3, 2], [1, 8]]);
    expect(kdTree(pts).siblingLeaves()).toHaveLength(8);
  });
  it("finds exactly the points inside a rectangle with a range tree", () => {
    const t = rangeTree(pts21);
    for (const r of [{ x1: 2, x2: 6, y1: 2, y2: 7 }, { x1: 0, x2: 9, y1: 0, y2: 9 }, { x1: 3, x2: 3, y1: 0, y2: 9 }]) {
      const want = pts21.filter((p) => p[0] >= r.x1 && p[0] <= r.x2 && p[1] >= r.y1 && p[1] <= r.y2).map(String).sort();
      expect(t.query(r).found.map(String).sort()).toEqual(want);
    }
  });
});

describe("disjoint sets, Bloom filters, signatures and hashing", () => {
  const after = (finds: number[], a: number, b: number, x: number) => {
    const d = DisjointSets.fromFinds(finds);
    d.union(a, b);
    return d.find(x).root;
  };
  it("answers the past Union then Find questions", () => {
    expect([after([2, 2, 2, 4, 4], 0, 3, 4), after([2, 2, 2, 4, 4], 0, 3, 1), after([0, 2, 2, 4, 4], 1, 3, 0)]).toEqual([2, 2, 0]);
    expect([after([0, 0, 2, 4, 4], 1, 3, 2), after([0, 0, 4, 4, 4], 1, 2, 4), after([0, 0, 4, 4, 4], 1, 2, 0)]).toEqual([2, 4, 4]);
  });
  it("keeps trees no taller than log2 n with the weight rule", () => {
    const d = new DisjointSets(64);
    for (let step = 1; step < 64; step *= 2) for (let i = 0; i + step < 64; i += 2 * step) d.union(i, i + step);
    expect(d.height()).toBeLessThanOrEqual(6);
  });
  it("computes the Bloom filter formulas", () => {
    expect(bloomFalsePositive(1000, 100, 7)).toBeCloseTo(0.0082, 3);
    expect(bloomBestK(1000, 100)).toBeCloseTo(6.93, 2);
    expect(bloomBitsFor(100, 0.01)).toBeCloseTo(958.5, 0);
  });
  it("ORs and tests signatures like the board", () => {
    expect(sigOr(["010000100110", "100010010100", "010100011000"])).toBe("110110111110");
    expect(sigTest("11001011", "01100010").missing).toEqual([2]);
    expect(sigTest("110110111110", "100100100010").maybe).toBe(true);
    expect(sigTest("110110111110", "001010000101").maybe).toBe(false);
  });
  it("probes like each collision method", () => {
    expect(hashInsertAll([10, 20, 30], 10, "linear").slots.slice(0, 3)).toEqual([10, 20, 30]);
    expect(hashInsertAll([10, 20, 30], 10, "quadratic").log.map((l) => l.slot)).toEqual([0, 1, 4]);
    expect(hashInsertAll([10, 20], 10, "chaining").chains[0]).toEqual([10, 20]);
  });
  it("matches the board's extendible hashing example (last bits, buckets of 3)", () => {
    const { table } = ehRun(3, [6, 7, 11, 5, 9], 4);
    expect(table.global).toBe(2);
    expect(table.dir.map((b) => [...b.keys].sort((a, c) => a - c))).toEqual([[6], [5, 9], [6], [7, 11]]);
  });
});

describe("B-trees with letter keys", () => {
  it("builds the notes' order-5 example and deletes E, F, G, K", () => {
    const { tree } = bRun(5, parseBOps("Insert(G) Insert(I) Insert(B) Insert(J) Insert(C) Insert(A) Insert(K) Insert(E) Insert(D) Insert(S) Insert(T) Insert(R) Insert(L) Insert(F) Insert(H) Insert(M) Insert(N) Insert(P) Insert(Q)"));
    expect(tree.levels().length).toBe(3);
    const after = bRun(5, parseBOps("+G +I +B +J +C +A +K +E +D +S +T +R +L +F +H +M +N +P +Q -E -F -G -K")).tree;
    expect(after.levels()[0]).toEqual([["C", "J", "N", "R"]]);
  });
  it("runs the notes' 2-3 tree example", () => {
    const lv = (s: string) => bRun(3, parseBOps(s)).tree.levels().map((l) => l.map((n) => n.join("")).join(" ")).join(" / ");
    expect(lv("Insert(M) Insert(T) Insert(F) Insert(Q) Insert(P)")).toBe("MQ / F P T");
    expect(lv("+M +T +F +Q +P -F -Q -T")).toBe("MP");
  });
});
