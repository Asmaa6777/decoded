import { beforeAll, describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ActivityRules, CoinChangeDP, CutExplorer, FibCallTree, GreedyTour, KnapsackGreedy, PrefixDecoder } from "@/components/mdx/DesignVisualizers";
import { huffmanFrames, huffmanCodes, type WEdge } from "@/lib/advancedAlgorithms";
import {
  bestWhole,
  coinChangeFrames,
  cutInfo,
  decodeFrames,
  fibCallTree,
  fibTreeFrames,
  fractionalKnapsack,
  greedyWhole,
  kruskalEdges,
  routeCost,
  selectByRule,
} from "@/lib/designStrategies";

describe("design strategies visuals", () => {
  it("counts Fibonacci calls with and without a memo table", () => {
    // plain recursion: 1, 1, 3, 5, 9, 15, 25 calls for n = 0..6
    expect([0, 1, 2, 3, 4, 5, 6].map((n) => fibCallTree(n, false).length)).toEqual([1, 1, 3, 5, 9, 15, 25]);
    // memoized: 2n − 1 calls, and only n − 2 of them are lookups for n ≥ 2
    for (const n of [2, 3, 6, 7]) {
      const t = fibCallTree(n, true);
      expect(t.length).toBe(2 * n - 1);
      expect(t.filter((c) => c.lookup).length).toBe(n - 2);
    }
    expect(fibTreeFrames(6, false).at(-1)!.message).toContain("f(6) = 8 in 25 calls");
  });

  it("makes change with DP where greedy fails", () => {
    const end = coinChangeFrames(15, [1, 7, 10]).at(-1)!.state;
    expect(end.best).toEqual([0, 1, 2, 3, 4, 5, 6, 1, 2, 3, 1, 2, 3, 4, 2, 3]);
    expect(end.answer).toBe("3 coins: 1 + 7 + 7");
    expect(coinChangeFrames(6, [1, 3, 4]).at(-1)!.state.answer).toBe("2 coins: 3 + 3");
  });

  it("fractional knapsack beats whole items, and greedy whole items can lose", () => {
    const items = [{ name: "1", v: 60, w: 10 }, { name: "2", v: 100, w: 20 }, { name: "3", v: 120, w: 30 }];
    expect(fractionalKnapsack(items, 50).value).toBe(240);
    expect(greedyWhole(items, 50).value).toBe(160);
    expect(bestWhole(items, 50).value).toBe(220);
    const exam = [{ name: "a", v: 60, w: 20 }, { name: "b", v: 50, w: 25 }, { name: "c", v: 20, w: 5 }];
    expect(fractionalKnapsack(exam, 40).value).toBe(110);
    expect(bestWhole(exam, 40).value).toBe(80);
  });

  it("prices the greedy and the best tour", () => {
    const edges: WEdge[] = [{ from: 0, to: 1, w: 2 }, { from: 0, to: 3, w: 3 }, { from: 1, to: 3, w: 3 }, { from: 1, to: 2, w: 4 }, { from: 1, to: 4, w: 4 }, { from: 2, to: 4, w: 4 }];
    expect(routeCost([0, 1, 3, 1, 2, 4], edges)).toBe(16); // A B D B C E
    expect(routeCost([0, 3, 1, 2, 4], edges)).toBe(14); // A D B C E
    expect(routeCost([0, 2], edges)).toBe(Infinity);
  });

  it("finds the MST and the light edge of a cut", () => {
    // the lesson's graph: f a b c d e g h = 0..7
    const edges: WEdge[] = [
      { from: 1, to: 2, w: 6 }, { from: 1, to: 3, w: 12 }, { from: 2, to: 3, w: 5 }, { from: 3, to: 4, w: 9 }, { from: 2, to: 5, w: 14 },
      { from: 2, to: 7, w: 8 }, { from: 5, to: 7, w: 3 }, { from: 3, to: 0, w: 7 }, { from: 0, to: 6, w: 15 }, { from: 0, to: 7, w: 10 },
    ];
    const mst = kruskalEdges(8, edges);
    expect(mst.reduce((s, i) => s + edges[i].w, 0)).toBe(53);
    const inS = [true, false, false, false, false, false, false, false]; // S = {f}
    const { crossing, light } = cutInfo(edges, inS);
    expect(crossing.map((i) => edges[i].w).sort((a, b) => a - b)).toEqual([7, 10, 15]);
    expect(edges[light!].w).toBe(7);
    // the cut property: whatever S is, its light edge is in the MST (weights are distinct)
    for (let mask = 1; mask < 255; mask++) {
      const S = Array.from({ length: 8 }, (_, i) => !!(mask & (1 << i)));
      expect(mst).toContain(cutInfo(edges, S).light);
    }
  });

  it("decodes a prefix code bit by bit", () => {
    const root = huffmanFrames(["A", "B", "C", "D", "E", "F"], [45, 13, 12, 16, 9, 5]).at(-1)!.state.forest[0];
    const codes = huffmanCodes(root);
    // codeword lengths of the textbook example: 1, 3, 3, 3, 4, 4, so 224 bits per 100 characters
    expect(Object.values(codes).map((c) => c.length).sort()).toEqual([1, 3, 3, 3, 4, 4]);
    const freq: Record<string, number> = { A: 45, B: 13, C: 12, D: 16, E: 9, F: 5 };
    expect(Object.entries(codes).reduce((s, [ch, c]) => s + freq[ch] * c.length, 0)).toBe(224);
    const word = "FACADE";
    const bits = [...word].map((ch) => codes[ch]).join("");
    expect(decodeFrames(root, bits).at(-1)!.state.out).toBe(word);
    expect(decodeFrames(root, bits.slice(0, -1)).at(-1)!.state.error).toBe(true);
  });

  it("only earliest finish time wins on the counterexample", () => {
    const acts = [{ s: 0, f: 10 }, { s: 1, f: 5 }, { s: 4, f: 7 }, { s: 6, f: 10 }];
    expect(selectByRule(acts, "finish").length).toBe(2);
    expect(selectByRule(acts, "start").length).toBe(1);
    expect(selectByRule(acts, "shortest").length).toBe(1);
  });
});

describe("design strategies widgets", () => {
  beforeAll(() => {
    globalThis.ResizeObserver ??= class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;
  });

  it("render and react", () => {
    render(<FibCallTree n={4} />);
    expect(screen.getByText(/Fibonacci by plain recursion/)).toBeDefined();
    render(<CoinChangeDP />);
    expect(screen.getByText(/Fewest coins/)).toBeDefined();
    render(<KnapsackGreedy />);
    expect(screen.getByText("$240")).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "0/1: true best" }));
    expect(screen.getByText("$220")).toBeDefined();
    render(<GreedyTour />);
    expect(screen.getByText((_, el) => el?.textContent === "A → B → D → B → C → E = 2 + 3 + 3 + 4 + 4 = 16")).toBeDefined();
    render(<CutExplorer />);
    expect(screen.getByText(/The lightest is c–f \(7\)/)).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: /vertex c, not in S/ }));
    expect(screen.getByText(/The lightest is b–c \(5\)/)).toBeDefined();
    render(<PrefixDecoder />);
    expect(screen.getByText(/Decoding a prefix code/)).toBeDefined();
    render(<ActivityRules />);
    expect(screen.getByText(/earliest start: 1 activity\. The most possible is 2\./)).toBeDefined();
  });
});
