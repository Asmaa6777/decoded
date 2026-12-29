# Advanced Algorithms & Analysis: iteration rounds

Tracked on GitHub as [STACK-42/decoded#65](https://github.com/STACK-42/decoded/issues/65). Tracks the Advanced Algorithms & Analysis course through the rounds in [Build in iterations](../building-a-course.md#build-in-iterations). Each round is committed on its own, ticks its box here, and adds its report below.

Modules: **M0** Foundations of Analysis · **M1** Divide and Conquer · **M2** Hashing and Search Trees · **M3** Design Strategies · **M4** P and NP · **M5** Security and Cryptography (added 2026-12-28 from lecture 21; the software security and RSA lectures added 2026-12-29 as "M5 additions": m5-00 and m5-04)

- [x] 1. Skeleton (whole course; M5 and the M5 additions added later, see their reports)
- [x] 2. Source fidelity
  - [x] M0
  - [x] M1
  - [x] M2
  - [x] M3
  - [x] M4
  - [x] M5
  - [x] M5 additions
- [x] 3. Depth
  - [x] M0
  - [x] M1
  - [x] M2
  - [x] M3
  - [x] M4
  - [x] M5
  - [x] M5 additions
- [x] 4. Plain language
  - [x] M0
  - [x] M1
  - [x] M2
  - [x] M3
  - [x] M4
  - [x] M5
  - [x] M5 additions
- [x] 5. Visualizations
  - [x] M0
  - [x] M1
  - [x] M2
  - [x] M3
  - [x] M4
  - [x] M5
  - [x] M5 additions
- [x] 6. Practice
  - [x] M0
  - [x] M1
  - [x] M2
  - [x] M3
  - [x] M4
  - [x] M5
  - [x] M5 additions
- [x] 7. Connections (whole course)
- [x] 8. Student read-through
  - [x] M0
  - [x] M1
  - [x] M2
  - [x] M3
  - [x] M4
  - [x] M5
  - [x] M5 additions
- [ ] 9. Real readers (whole course)

**Done before this checklist, informally (not to the round's full bar):** the course was linked to Algorithm Design and Analysis, Discrete Mathematics and Logic Design (round 7, partly).

## Reports

Newest last.

### Round 2, source fidelity: M0 Foundations

Commit 08c1597. Checked lectures 1 to 3 and labs 1 to 3 against lessons m0-01 to m0-06.

**Already covered:** insertion sort and its cases, merge and the recursion tree, the five small algorithms and their every-case counts, worst/average/best for sequential search, the Fibonacci call counts and timing table, "applying the theory", order and Θ; the maths revision and three proof templates, algorithm criteria, problem vs. instance, the term-contribution experiments, O/Ω/Θ with the notes' examples and rules; all four recurrence methods and all five master-method examples; every bit operator, rotation, exercise and binary-file function; FastPower, both sorts' recurrences, the extra problems and the min-max task.

**Changed:**
- m0-06: the growth-rate problem lists n^(log n), not n log n, so the lesson's answer was wrong. Fixed, with the reason for each step and a callout on the slip. Added Algorithm 2's min-max trace on the lab's 16 numbers (22 comparisons = 1.5n − 2, checked in Python). Said why Algorithm 1's two scans are n/2 − 1.
- m0-01: the row-by-row insertion sort trace on 8 2 4 9 3 6; relative vs. absolute speed.
- m0-02: the full average case when the key may be missing, p(n+1)/2 + n(1 − p) (the old line left out the factor p), checked at p = 0, ½, 1.
- m0-03: a table for the `add` example's count (2n + 2 by assignments; the notes' 2n + 3; 2n if `+` is the operation); the F₀ = 1 vs F₀ = 0 numbering; 2ⁿ at 1000 and 10000 is 10³⁰¹ and 10³⁰¹⁰.
- m0-05: a callout listing the lab code's slips.

**Source errors:**
- Lab 3: the min-max sheet's last row restarts from a stale row; Algorithm 1 rounds n/2 − 1 up to n/2.
- Lab 1: right shift "appends 0 at the end" (it fills on the left); `rightRotate`/`leftRotate` have an extra `(` and use signed `int`; `count_one` never initialises `count`; `check(int N)` uses an undeclared `i`; `fopen("junk", "w")` is text mode.
- Lecture 1: `for (i=1; j<=n; j++)` in `matrixmult`; `j=i+l` in exchange sort.
- Lecture 2: Experiment 2's percentages are slightly off (92.34% at n = 100; correct is 92.51%); 2¹⁰⁰⁰ is given as 10³⁰⁰.

**Found but not fixed:** the binary-search substitution proof needs n₀ = 2, since lg 1 = 0 (round 3).

**Not checked:** no browser check; no visualizers changed.

### Round 2, source fidelity: M1 Divide and Conquer

Checked lectures 4 to 7 and lab 4 against lessons m1-01 to m1-05.

**Already covered:** the three D&C steps; the master theorem with the lg^k n case; merge sort, binary search (find 9 in 3 5 7 8 9 12 15), powering, the four Fibonacci methods and the matrix theorem with its proof; standard, 8-multiplication and Strassen matrix multiplication with the r check; VLSI and the H-tree. Lab 4's four recursion trees, the geometric-sum derivation, Gauss multiplication and its recurrence, the lab task and all three exercises. Quicksort's PARTITION, invariant, worst/best/1:9/alternating cases, randomized quicksort and the full expectation proof. Decision trees (9, 4, 6), the n lg n lower bound with Stirling, counting sort, stability, radix sort, its correctness proof, choosing r, and the punched-card appendix. RAND-SELECT, its expected-time proof, and median of medians with the n ≥ 50 simplification.

**Changed:**
- m1-02: gave both names, Gauss method and Karatsuba's algorithm; said the lab's "two real numbers" means integers, with how to scale decimals.
- m1-03: the partition of 6 10 13 5 8 3 2 11 written out row by row (it was only in the visualizer); named the scheme (Lomuto's) and linked Hoare's two-pointer version in Algorithm Design and Analysis.
- m1-04: counting sort's C after each loop and loop 4 step by step; radix sort's three passes as a table, with the stable tie pointed out. Both checked in Python.
- m1-05: why the naive method sorts with merge sort or heapsort and not quicksort; finished the select example (answer 11).
- m1-01: noted the slide frame with t and u swapped.

**Source errors:**
- Lecture 4: one animation frame shows t = ce + dh and u = cf + dg (should be ce + dg and cf + dh).
- Lab 4: the task says "two real numbers"; the method works on integers.
- Lecture 5 credits quicksort to Hoare, but its PARTITION is Lomuto's scheme (not an error, but the two get confused).

**Found but not fixed:** m1-04 says Hollerith's most-significant-digit-first idea was bad but not why (round 3). m1-05's example uses the first element as pivot although RAND-SELECT picks at random; the slides do the same.

**Not checked:** no browser check; no visualizers changed.

### Round 2, source fidelity: M2 Hashing and Search Trees

Checked lectures 8 to 13 and labs 5.1 and 5.2 against lessons m2-01 to m2-07.

**Already covered:** direct hashing; the division (with the mod 4 vs mod 7 example), multiplication (k = 123 and 150), mid-square and folding methods; amortized analysis by the aggregate, accounting and potential methods; separate chaining with its load-factor analysis, the BST-per-slot extension and AVL; open addressing with HASH-INSERT/SEARCH, "deleted" markers, linear (7, 36, 18, 62, 51), quadratic (including the stuck 2 … 62 mod 10 example) and double hashing (37, 90, 45, 22, 17, 49, 55); the 1/(1 − α) theorem. Lab 5: direct-address tables, the Mia/Ada/Ted example, double hashing of 14 and the 22/27 task, good hash functions, and all three extra exercises (final tables rechecked in Python). Red-black properties, the height proof, rotations, the three insertion cases with the insert-15 example and the 47 … 93 build, deletion with the black token. OS-SELECT/OS-RANK, maintenance under rotations, the methodology, interval trees with both searches and the correctness proof. Skip lists: perfect and randomized, search rule, insert/delete 87, backwards analysis.

**Changed:**
- m2-02: the stuck quadratic example said 3 free slots; there are 4 (0, 4, 5, 9), now with the reason. Added rehashing an open-addressed table (next prime near 2m, and when), the lecture's separate chaining vs. open addressing table, and its "which to use" advice.
- m2-03: the callout claimed double hashing needs fewer probes on the extra exercise and pointed at a probe counter that doesn't exist. The real totals are 16, 23 and 16; the callout now says that, and that the difference is the layout.
- m2-05: the lecture's three deletion examples (delete 87; delete 71 with 51 added; delete 32 through cases 2, 3 and 1), each with a visualizer, read from the slide images. A new test checks the visualizer's code ends with the lecture's exact trees.
- m2-04: a callout on the root update in `leftRotate`.

**Source errors:**
- Lecture 11: the Java `leftRotate` runs `root = z;` on every call, not only when x was the root.
- Lecture 8: quadratic probing is described as "f is a linear function of i"; mid-square says "r = 1 bit" for digits.
- Lecture 13: the Find 71 and Find 96 figures mix in keys (76, 87, 91) from another slide.
- Lab 5.2: the printed answer tables drop the empty slots, so keys look shifted.

**Found but not fixed:** the mid-square method has no worked example in the notes or the lesson (round 3 could add one). The hash visualizer has no running probe total, which the comparison exercise would use (round 5).

**Not checked:** no browser check of the new visualizer instances.

### Round 2, source fidelity: M3 Design Strategies

Checked lectures 14 to 19 against lessons m3-01 to m3-05 (lecture 19 is only a Dijkstra table on A to G).

**Already covered:** DP's main idea and Bellman; Fibonacci bottom-up; coin-row (5 1 2 10 6 2, answer 17, coins, time and space); binomial coefficients; the robot board; LCS (president/providence → priden, algorithm/alignment → algm); 0-1 knapsack with the pseudocode and backtracking. Greedy: the algorithm categories, counting money ($6.39, krons), the three scheduling answers (35, 40, 34), Huffman's 2.42 bits/char, MST, the travelling salesman, the analysis and other greedy algorithms. Graph representations and the handshaking lemma, optimal substructure and the greedy-choice theorem with cut-and-paste proofs, Prim with its heap table, safe and light edges, cuts, Kruskal with its O(E lg E) analysis, greedy vs. DP, the design steps, prefix codes, full binary trees, HUFFMAN with both proofs, activity selection. Dijkstra's properties, the A to E example, the A to G table, the three-part correctness proof, the analysis, and BFS as Dijkstra with a FIFO queue.

**Changed:**
- m3-01: the C(6, 3) table (answer 20) and the full knapsack table, with the slide's "?" at V[4, 2] worked out (15). Both checked in Python.
- m3-02: the lecture's two open exercises, connecting wires and collecting coins with the fewest robots, with answers. A brute-force search found the counterexample to "nearest free dot" (B B W W W B: 7 vs 5) and confirmed the row-by-row robot rule on 300 random boards.
- m3-03: both MST visualizers now run the lecture's Prim graph (a to h, total 53; read from the slide image) instead of a made-up one, with Prim's and Kruskal's edge orders written out. A test checks the total and both orders.
- m3-05: the lecture's directed BFS example (a to i), dequeued step by step to `a b d c e g i f h`. A test runs the library's directed BFS on it.

**Source errors:** none new in the content. Lecture 15's travelling-salesman costs (16 vs 14) and the scheduling answers were rechecked and are right.

**Found but not fixed (round 5):** `GraphTraversal` can't draw directed graphs or letter labels in its queue, so the BFS example has a table but no visualizer. The robot DP visualizer's board wasn't compared with the slide images (slides 17 to 19 are pictures).

**Not checked:** no browser check of the new MST graph layout.

### Round 2, source fidelity: M4 P and NP

Checked lecture 20 against lesson m4-01.

**Already covered:** problem, search space and brute force; O, Ω and Θ; the complexity-vs-input-length table; P with its examples; NP with the verification definition the slides lack; TSP and its search-space table; clique; P vs. NP and the prize; NP-hard and NP-complete; reduction with the LCM/GCD and linear/quadratic examples; SAT with the 11-clause formula and both small formulas; 3-CNF SAT to CLIQUE, decision vs. optimization, and the lecture's three-clause example.

**Changed:**
- the 2-clause, 3-variable SAT formula now has its answer (five satisfying rows), and a note that the slide's table is filled in for (a ∨ ¬c), not the printed (b ∨ ¬c). Both tables checked in Python.
- the TSP table counts orderings (N!); added that there are (N − 1)!/2 different tours, and that the growth is the same.
- answered the lecture's question about the clique of size 3 (x₃, x₂, x₃ → x₂ = x₃ = TRUE), and said why two-literal clauses still count as 3-CNF.

**Source errors:**
- the 3-variable SAT slide prints one formula and tabulates another.
- the NP slide says there is "no way" to find the optimum other than searching; that's unknown, not proven, and NP is really about verifying. (The lesson already said so.)
- the NP-hard slide lists NP-complete properties under NP-hard. (The lesson already moved them.)

**Found but not fixed:** none.

**Not checked:** no browser check.

Round 2 is complete for all modules. Next: round 3, depth, starting with M0.

### Round 3, depth: M0 Foundations

Read m0-01 to m0-06 as someone meeting the subject for the first time, looking for terms used before they're defined, skipped steps, claims with no reason, and ideas with no common mistake.

**Changed:**
- m0-01: Θ(n²) was used in the first section before any explanation; it now says how to read it. Insertion sort had no best case; added Θ(n) with the reason (one comparison per pass). The worst case's "arithmetic series" now shows the sum and its value at n = 1000. A callout on simplifying Θ (keep only the fastest-growing term, drop its constant; 5000n + 0.001n² is Θ(n²)).
- m0-02: where the binary search counts 8, 11, 21, 33 come from (lg n + 1). Why fib's call count more than doubles: T(n) = 1 + T(n−1) + T(n−2), checked against the table. A callout on counting the basic operation, not swaps, for exchange sort.
- m0-03: a callout that Big-O is only an upper bound (3n + 2 is also O(n²)).
- m0-04: the binary search substitution proof now has its base case (n₀ = 2, c = 2), which was the gap round 2 found. Why the iteration method assumes n = 2ᵏ. A callout with three master-method slips (mixing up a and b, shown on 4T(n/2) + n; skipping regularity; treating a log factor as polynomial).
- m0-05: a callout on C's precedence trap (`x & 1 == 0` is always false) and on shifting past bit 31.
- m0-06: the two-call FastPower bug that turns Θ(log b) into Θ(b), and the min-max task for odd n (3(n − 1)/2 comparisons), with the skipped-last-element bug.

**Checked and left as is:** the master method's cases, the substitution examples other than binary search, the recursion-tree level argument, the term-contribution experiments, the 1.5n − 2 derivations, and the binary-file functions already give their reasons.

**Found but not fixed:** m0-03 is long (maths revision plus all of asymptotic notation); round 4 should check it reads in order.

**Not checked:** no browser check; no visualizers changed.

### Round 3, depth: M1 Divide and Conquer

Read m1-01 to m1-05 as a first-time reader. Only m1-04 had a common-mistake callout.

**Changed:**
- m1-01: the two-call power bug (Θ(n) instead of Θ(lg n)); what 2.81 vs 3 means in numbers (8¹⁰ ≈ 1.07 billion vs 7¹⁰ ≈ 282 million multiplications at n = 1024).
- m1-02: the Gauss method worked by hand on 1234 × 5678 (672, 2652, 6164, middle 2840, product 7,006,652, checked in Python), with two coding slips: sums one digit longer, and shifts when n is odd.
- m1-03: why equal keys are a worst case for this PARTITION (5 5 5 5 5 splits 4 : 0), and the three-way partition libraries use.
- m1-04: why most-significant-digit-first radix sort is bad (piles that must be kept apart), which round 2 left open.
- m1-05: the forgotten "− k" when going right, shown on the lesson's example.

**Checked and left as is:** the master theorem uses, the Fibonacci matrix proof, Strassen's r check, the H-tree recurrence, the recursion-tree problems, the quicksort expectation proof, the decision-tree bound and median of medians already give their reasons step by step.

**Found but not fixed:** m1-02's problem 2 shows O(n log n) but not the matching lower bound (the shortest branch has log₃ n full levels); round 6 could ask for it. m1-03 is long; round 4 should check it.

**Not checked:** no browser check; no visualizers changed.

### Round 3, depth: M2 Hashing and Search Trees

Read m2-01 to m2-07 as a first-time reader. Only m2-04 had a common-mistake callout (added in round 2).

**Changed:**
- m2-01: a worked mid-square example (4567² = 20857489 → 57), which round 2 found missing. The potential method's "comes out to 3" now shows the arithmetic for both a cheap and an expensive insertion, and why Φ ≥ 0. A callout on growing by a fixed amount instead of doubling (Θ(n²) total).
- m2-02: a callout on wrapping round with mod m.
- m2-03: why h₂ has "1 +" (h₂(22) = 0 would probe one slot forever) and why m should be prime.
- m2-04: the induction step of the 2^bh − 1 bound, which was stated but not shown. A callout that "balanced" allows one path twice as long as another, shown on the lecture's tree.
- m2-05: a callout on coloring the new node black, and on using x's sibling instead of the uncle.
- m2-06: a callout on the order of size updates after a rotation.
- m2-07: a callout that O(log n) is expected, not worst case, and why no input can force the bad case.

**Checked and left as is:** the aggregate and accounting methods, chaining's 1 + α, open addressing's 1/(1 − α), the deletion marker, the insertion cases, the black-token deletion table, OS-SELECT/OS-RANK, interval-search correctness and the backwards analysis of skip lists already give their reasons.

**Found but not fixed:** none.

**Not checked:** no browser check; no visualizers changed.

### Round 3, depth: M3 Design Strategies

Read m3-01 to m3-05 as a first-time reader. Only m3-02 had a common-mistake callout (greedy coin change).

**Changed:**
- m3-01: why greedy fails on the coin row (2 10 11 10: greedy 13, DP 20), and subsequence vs. substring ("president"/"providence" share at most "iden" as a substring but "priden" as a subsequence).
- m3-03: Prim's "cheapest edge anywhere" and Kruskal's missing cycle check, both on the lecture's graph; what happens with equal weights (the MST may not be unique).
- m3-04: the two greedy rules that look right for activity selection and fail (shortest first, earliest start), each with a three-activity counterexample.
- m3-05: Dijkstra on a negative edge, a four-vertex example where it reports 2 for a distance of 1.

All counterexamples were checked by brute force in Python. While checking, I caught two wrong claims in my own draft (that the longest common substring was "den", and that "pred" is a substring of "president") and fixed them before committing.

**Checked and left as is:** the DP recurrences each give the "with or without the last item" reason; the MST cut-and-paste proofs, the Huffman exchange and substructure proofs, the activity-selection exchange proof and Dijkstra's three-part correctness proof are complete.

**Found but not fixed:** Bellman–Ford is named in the new m3-05 callout but no lesson teaches it; round 7 could link it to another course if one covers it.

**Not checked:** no browser check; no visualizers changed.

### Round 3, depth: M4 P and NP

Read m4-01 as a first-time reader. It had no common-mistake callout.

**Changed:**
- why "input length" means digits, not value: trial division up to √N is about 10^(d/2) steps for a d-digit number, which is why primality was only placed in P in 2002.
- a callout that NP doesn't mean "not polynomial" (sorting is in NP).
- a callout on the direction of a reduction: reduce the known hard problem to the new one, as SAT → CLIQUE does.

**Checked and left as is:** the verification meaning of NP, P ⊆ NP, the NP-hard/NP-complete definitions, the LCM and linear-equation reductions, the 2ⁿ rows argument for SAT and the clique construction's "why it works" already give their reasons. The SAT and clique answers were added in round 2.

**Found but not fixed:** none.

**Not checked:** no browser check.

Round 3 is complete for all modules. Next: round 4, plain language, starting with M0.

### Round 4, plain language: M0 Foundations

Scanned m0-01 to m0-06 with a script for sentences over 28 words and for stock hard words (utilize, thereby, in terms of, i.e., hence, simply and so on), skipping code, maths and tables, then read the flagged lines and rewrote them by hand.

**Changed (16 edits):**
- split the long sentences: the merge example, the basic-operation opening, the lecture-typo callout, the missing-key probability, the easy/hard/unsolvable problems, the Big-O promise, the log-factor slip, the `1 << 31` slip, the XOR identity and the odd-n min-max step.
- replaced "in terms of" (an idiom non-native readers trip on) with "using" in the recurrence definitions.
- explained two terms on first use: "subroutine" (a helper step) and "nondecreasing" (ascending, with equal keys allowed).
- dropped a filler "simply".

**Checked and left as is:** the lessons were already mostly short sentences. Technical terms that stay (asymptotic, recurrence, regularity condition, polynomial factor) are the right names and are explained where they first appear.

**Couldn't do:** the round's guide says to run the text through the humanizer skill; that skill isn't installed here, so the rewriting was done by hand.

**Not checked:** no browser check.

### Round 4, plain language: M1 Divide and Conquer

Same method as M0: a script flagged sentences over 28 words and stock hard words in m1-01 to m1-05, then I rewrote the flagged lines by hand.

**Changed (16 edits):** split the long sentences in the Strassen slide note and the 8-vs-7 count (m1-01), the H-tree side length (m1-01), the recursion-tree pattern, the odd-n shift slip, the lab hint and the local-minimum exercise (m1-02), the divide step, the PARTITION result and the `std::sort` note (m1-03), the radix-sort history (m1-04, also dropping "simply"), and the "− k" slip and the median-of-medians argument (m1-05).

**Checked and left as is:** pivot, partition, recurrence, decision tree, stable, order statistic and the other technical terms are explained where they first appear; the proofs are already broken into short steps.

**Couldn't do:** the humanizer skill isn't installed here.

**Not checked:** no browser check.

### Round 4, plain language: M2 Hashing and Search Trees

Same method: a script flagged sentences over 28 words and stock hard words in m2-01 to m2-07, then I rewrote the flagged lines by hand.

**Changed (20 edits):** split the long sentences in the potential-method note (m2-01); the AVL definition, rehashing, the wrap-round slip, the stuck quadratic example and open-addressing rehashing (m2-02); simple uniform hashing and the probe totals (m2-03); the black-height count, the minimum black-height, the "twice as long" promise and the root-update slip (m2-04); the black-new-node slip and the deletion examples' starting tree (m2-05); the rotation-order slip (m2-06). Dropped four filler "simply"s. Added "like express lanes" to the skip-list name (m2-07).

**Checked and left as is:** load factor, probe sequence, black-height, rotation, augmenting and the other technical terms are explained where they first appear. The red-black case tables are already short.

**Couldn't do:** the humanizer skill isn't installed here.

**Not checked:** no browser check.

### Round 4, plain language: M3 Design Strategies

Same method: a script flagged sentences over 28 words and stock hard words in m3-01 to m3-05, then I rewrote the flagged lines by hand.

**Changed (19 edits):** split the long sentences in the coin-row rule (m3-01); the scheduling setup, the MST step and the robot exercise (m3-02); the Kruskal safety argument and the Prim slip (m3-03); the design steps, the full-binary-tree induction step and the optimal-substructure statement (m3-04); the lesson opening, the paper table, the correctness proof and the BFS result (m3-05). Replaced "clearly", "arbitrary", "in terms of" and "thus".

In m3-02 the "clearly optimal" bullets had their reasons repeated after a "Why?"; they now say each point once. My first draft of the "other optimal solutions" example (swap the 10 and the 11) was wrong (33 and 35), so it now uses 20 + 14, 18 + 10 + 6, 15 + 11 + 5 + 3, checked in Python.

**Checked and left as is:** recurrence, optimal substructure, greedy choice, cut, light edge, prefix code, relaxation and the other technical terms are explained where they first appear.

**Couldn't do:** the humanizer skill isn't installed here.

**Not checked:** no browser check.

### Round 4, plain language: M4 P and NP

Same method: a script flagged sentences over 28 words and stock hard words in m4-01, then I rewrote the flagged lines by hand.

**Changed (5 edits):** split the 2ⁿ-rows sentence and the clique-construction rule; simplified the definition of a reduction ("solving that instance of Q also solves the instance of R"); replaced "in terms of" in the primality note.

**Checked and left as is:** P, NP, NP-hard, NP-complete, certificate, reduction, CNF and clique are explained where they first appear.

**Couldn't do:** the humanizer skill isn't installed here.

**Not checked:** no browser check.

Round 4 is complete for all modules. Next: round 5, visualizations, starting with M0.

### Round 5, visualizations: M0 Foundations

Listed every idea in m0-01 to m0-06 that is still only text and judged whether a reader needs something to step through.

**Built:** the min-max **Algorithm 2** (merge the pairs) as a second mode of `MinMaxVisualizer`, with its own C++ and a toggle between the two algorithms. Each merge highlights the piece being merged and compares only its two fronts and two backs. Logic in `minMaxMergeFrames` (`src/lib/advancedAlgorithms.ts`); a test checks it ends on the corrected row from round 2 with 22 comparisons, and gives the true min and max in exactly 1.5n − 2 comparisons for every power of 2 up to 64. It's in m0-06 under the static table.

**Judged and left as text:** the substitution proofs (a proof, read line by line), the add-count table, the missing-key average case (three worked values are enough), the odd-n min-max case, and the binary-file `fseek` example (students run the lab code). Insertion and merge sort, binary and linear search, the Fibonacci calls, term contributions, Big-O witnesses, growth, recursion trees, the bit operators, popcount and fast power already have visualizers.

**Phone width, dark theme, reduced motion (code audit, not a browser check):**
- every Stepper draws inside an `overflow-x-auto` panel, so the 16-cell arrays and the 420–480px tables scroll inside their box instead of widening the page;
- no hard-coded colours in the visualizer files; everything uses the theme tokens, so dark mode follows;
- animated moves already had `motion-reduce:transition-none`; the array cells' colour fade didn't, and now does (this affects every array visualizer on the site).

**Couldn't check:** no browser automation is installed (no Playwright or Puppeteer), so nothing was looked at in a real browser at phone width or in dark mode. Installing Playwright would add a dev dependency and browser downloads, so I left that for you to decide.

### Round 5, visualizations: M1 Divide and Conquer

Listed every idea in m1-01 to m1-05 that is still only text and judged whether a reader needs something to step through.

**Built:**
- `VlsiLayouts` (m1-01): the obvious layout and the H-tree side by side on a grid, for 4, 16 or 64 leaves, with their areas (21 vs 9, 155 vs 49, 889 vs 225). The section had only recurrences before. Logic in `hTreeLayout` and `plainTreeLayout`; a test checks the side lengths follow L(n) = 2L(n/4) + 1 and W(n) = 2n − 1, every leaf gets its own grid point, and the H-tree is smaller for k = 1 to 4.
- m1-03: the existing quicksort stepper now also runs on eight equal keys, under the round 3 callout, so the 7 : 0 splits can be stepped through instead of only described.

**Judged and left as text:** the master theorem's lg^k n case (the recurrence explorer covers it), the Fibonacci matrix proof, the expected-time proofs, the Ω(n lg n) decision-tree argument and the median-of-medians recurrence. Merge sort, binary search, fast power, Strassen, Gauss multiplication, recursion trees, partition, decision trees, counting and radix sort, select and median of medians already have visualizers.

**Phone width, dark theme, reduced motion (code audit):** the new SVGs scale with `w-full h-auto` and stack into one column below the `md` breakpoint; they use theme classes only (`stroke-violet`, `fill-mint`, `stroke-border`) and have no animation.

**Couldn't check:** no browser automation is installed, so nothing was looked at in a real browser.

### Round 5, visualizations: M2 Hashing and Search Trees

Listed every idea in m2-01 to m2-07 that is still only text and judged whether a reader needs something to step through.

**Built:** `LoadFactorChart` (m2-02), a slider for the load factor α with both curves, 1/(1 − α) for open addressing and 1 + α for chaining, and the probe counts at the chosen α. The lesson had only the 0.5 and 0.9 values in text. Logic in `expectedProbes`; tested at 0.5 and 0.9.

**Correction to round 2:** round 2 said the hash-table visualizer had no probe counter and rewrote an m2-03 callout around that. It does: the frames carry a running `probes` stat, which the stepper shows. Round 2 had only searched the component file, not the library. The callout points at the counter again, and a new test checks the counter gives the lesson's 16, 23 and 16 on the extra exercise.

**Judged and left as text:** the BST-per-slot extension (the cases are best read as a list), the potential method's arithmetic, the red-black height proof, OS-RANK's walk up the tree (OS-SELECT has a stepper and RANK is its mirror), and the skip-list backwards analysis. Hash functions, doubling cost, every probing scheme, red-black insert and delete (including the lecture's three deletions), rotations, OS-SELECT, interval search and skip lists already have visualizers.

**Phone width, dark theme, reduced motion (code audit):** the new chart scales with `w-full h-auto`, uses theme classes only, and doesn't animate.

**Couldn't check:** no browser automation is installed, so nothing was looked at in a real browser.

### Round 5, visualizations: M3 Design Strategies

Listed every idea in m3-01 to m3-05 that is still only text and judged whether a reader needs something to step through.

**Built:** directed graphs for `GraphTraversal`, the gap round 2 logged. `GraphSvg` takes a `directed` flag and draws an arrowhead on each edge in the edge's own colour; `traversalFrames` takes node names, so the step messages, the queue and the visit order show letters instead of numbers. m3-05 now steps through the lecture's directed a to i graph (positions from the slide), and the generic undirected BFS that sat next to it was removed as redundant. A test checks the order `a b d c e g i f h` and that the messages use the letters. Algorithm Design and Analysis uses the same component with the defaults (undirected, no labels) and is unchanged.

**Judged and left as text:** the DP recurrences' derivations, the greedy-choice and optimal-substructure proofs, the Huffman exchange argument, the scheduling example (it has its own visualizer), and Dijkstra's correctness proof. Coin-row, binomial, robot, LCS and knapsack tables, Huffman, both MST algorithms on the lecture graph, activity selection, and Dijkstra already have visualizers.

**Phone width, dark theme, reduced motion (code audit):** the arrowheads use the same theme classes as their edges (`fill-` for `stroke-`) and the graph SVG already scales to its container; nothing new animates beyond the existing colour transition.

**Couldn't check:** no browser automation is installed, so the arrow placement wasn't looked at in a real browser.

### Round 5, visualizations: M4 P and NP

Listed every idea in m4-01 that is still only text and judged whether a reader needs something to see or play with.

**Built:** `PvsNpDiagram`, the lecture's "two possible worlds" picture, with a toggle between P ≠ NP and P = NP and example problems in each region (sorting, shortest paths, MST and primality in P; SAT, CLIQUE and decision TSP in NP-complete; shortest-tour TSP and the halting problem in NP-hard only). NP-hard is drawn as its own region reaching outside NP, the point students most often draw wrong. A geometry check confirmed the NP-complete region lies inside both NP and NP-hard. It's a static picture with no algorithm, so there's no library logic to test; the lesson render test covers it.

**Checked:** the SAT explorer's second preset is (a ∨ b) ∧ (b ∨ ¬c), as the lesson tells readers.

**Judged and left as text:** the reduction definition and the LCM/GCD and linear/quadratic examples (one line each), the TSP table (the growth table covers the shape), and the input-length argument for primality. The growth table, SAT explorer and SAT-to-CLIQUE builder already cover the rest.

**Phone width, dark theme, reduced motion (code audit):** the SVG scales with `w-full h-auto`, uses theme classes only, and doesn't animate.

**Couldn't check:** no browser automation is installed, so the label placement wasn't looked at in a real browser.

Round 5 is complete for all modules. Next: round 6, practice, starting with M0. Check upstream PR #63 (an 80-question Advanced Algorithms question bank) first, so the work isn't duplicated.

### Round 6, practice: M0 Foundations

**How this round works (your instructions, 2026-11-06):** every lesson ends with a **Practice from past exams** section built from the past midterms and finals. **Part 1** holds midterm questions and **Part 2** final-exam questions. Multiple-choice questions use the quiz style; written questions show the question with a **Show model answer** button. A question asked in several years appears once, labelled with every year. Questions are labelled only by exam and year, with no names. Upstream PR #63 (an 80-question bank in `questions.ts`) is a separate format and isn't touched.

**Built for this:**
- `ModelAnswer` (`MdxComponents.tsx`): a button that shows and hides a written question's model answer.
- `Quiz` got a `practice` flag. A practice quiz doesn't save a score or mark the lesson complete (otherwise two quizzes in one lesson would overwrite each other's score and silently complete the lesson). It shows "x/y correct" and a "Try again" button.
- `src/test/practice-questions.test.tsx` tests both, and that a normal quiz still saves its score. CLAUDE.md documents them.

**Added (from 8 midterms, 6 finals and an exam-examples sheet):**
- m0-01: insertion vs. merge crossover (2 ≤ n ≤ 43); merge sort's every case by recursion tree; 6 final MCQs (merge sort cases, merging m + n and m + n + p, efficiency measures, worst case, n¹⁰⁰ vs 10ⁿ).
- m0-02: F(n − 1) + F(n − 3) is exponential (about 1.466ⁿ) and becomes O(n) with an array; the Fibonacci version; 5 final MCQs (the x = N(N − 1)/2 loop, search cases, binary search).
- m0-03: growth-rate orders (increasing and decreasing); the nested-loop question asked in five papers, with every variant (÷2, ÷3, ÷4, j = n²); sum 1..n two ways; n^2.1 vs n² log n; 6 final MCQs (including the halving loop that is O(n), not O(n log n)).
- m0-04: the master-method trio asked in four papers; five more recurrences in a table; 2T(n/4) + √n; T(64) = 992 and T(512) = 4096 computed step by step; recursion tree and iteration; two true/false; 3 final MCQs.
- m0-05: no exam has asked about this lab; the section says so.
- m0-06: fast power, k-way merge (Θ(nk²)), unimodal maximum and A[i] = i by binary search, a^b with the master method, min and max in 1.5n − 2, 3-way merge sort, 1 MCQ.

All numeric answers were checked in Python (crossover, 1.466 root, both recurrence values, the halving loop, 9! > 4⁹, the x loop).

**Source errors:** the 2018 midterm prints "n > 32" for the Fibonacci case; one final's "T(1) = 5, T(n) = 5T(n/4) + n, n = 32" isn't solvable (32 isn't a power of 4), so it was left out; the 2019 answer sheet's counting-sort table has slips (for round 6 M1).

**Not checked:** no browser check of the new button and quiz layout.

### Round 6, practice: M1 Divide and Conquer

Same format as M0: every lesson ends with past-exam practice, Part 1 midterms and Part 2 finals.

**Added:**
- m1-01: Fibonacci three ways with F(5) (asked in three midterms), Fibonacci of 16 in four squarings (F₁₆ = 987, two midterms), the maximum-subarray functions from 2025 (Θ(n lg n)), counting inversions with merge sort traced on [5, 7, 2, 1, 4, 3, 6, 8] (11 inversions, in the order found), Strassen true/false; 5 final MCQs (the three steps, recursion, Strassen, binary search on sorted data, where merge sort's work is).
- m1-02: levels of a binary tree by divide and conquer (Θ(n)); algorithms A, B and C from two finals (choose C, O(n² log n)).
- m1-03: the full quicksort trace of (5, 2, 4, 8, 0, 3, 1, 7) with this course's PARTITION; best case by recursion tree; worst case, 1/10 : 9/10 and lucky/unlucky; 4 final MCQs (T(n − 1) + Θ(n), divide and conquer, lowest worst case, not in place).
- m1-04: both counting sorts with their C tables, and the worst-case table asked in three midterms. No final asked about this lesson; the section says so.
- m1-05: median of two sorted arrays, naive and O(log n). No final asked about selection; the section says so.

Every trace and count was checked in Python.

**Source errors:** the 2019 counting-sort answer sheet gives the output as "1 2 3 5 6 1 8" (should be 1 2 3 5 6 7 8); its recursive-squaring code declares `int x[2][3]` for a 2 × 2 matrix.

**Left out:** the 2024 retake's top-down min-heap question and the 2024 build-heap proof, because heaps aren't taught in this course. One final's "purpose of randomized quicksort" MCQ was left out because its options are ambiguous (randomizing doesn't lower the worst case; it makes the expected time Θ(n lg n) on every input).

**Not checked:** no browser check.

### Round 6, practice: M2 Hashing and Search Trees

Same format: every lesson ends with past-exam practice, Part 1 midterms and Part 2 finals.

**Added:**
- m2-01: amortized doubling by the aggregate method (< 3n); 9 final MCQs (what a hash table is, collision, division method and a good m, 172 mod 157 = 15, multiplication method's m = 2⁷, direct addressing and its O(1), what hashing is for).
- m2-02: the 2021 table (size 10, all four methods, including why 55 can't be inserted with h₂ = 5 − k mod 5: gcd(5, 10) = 5) and the 2022 table (size 11); 9 final MCQs on chaining's worst case, load factor, probing and clustering.
- m2-03: the 2023 table {4371, …, 1989}, linear probing (with the wrap round) and chaining.
- m2-04: red-black properties with TREE-MAXIMUM and PREDECESSOR (both cases), the 2 lg(n + 1) height proof; 10 final MCQs.
- m2-05: insert 5 then 9 into 2(1, 4) from the 2023 midterm (figure read from the scan: 1 and 4 red), Case 1 then Case 3, with a visualizer and a new test that checks the final tree; 2 final MCQs.
- m2-06: OS-RANK fill-in-the-blanks from 2025.
- m2-07: skip list vs. binary search tree, asked in three midterms.

All tables were recomputed in Python and match the 2021 and 2022 answer sheets. Lessons with no final questions say so.

**Source errors:** the 2019 answer sheet's PREDECESSOR handles only the case with a left subtree.

**Left out:** the undated final's "which is not a technique to avoid a collision" (its options are arguable) and its universal-hashing true/false (universal hashing isn't taught here). Final 2026 questions whose options were too garbled in the scan to rebuild with confidence were skipped.

**Not checked:** no browser check.

### Round 6, practice: M3 Design Strategies

Same format: every lesson ends with past-exam practice, Part 1 midterms and Part 2 finals.

**Added:**
- m3-01: the coin row 5 1 2 10 6 2 (17) and the 5 × 6 robot board from two finals, with the full DP table (5 coins); 6 final MCQs (knapsack's goal, 0/1 knapsack by DP, LCS O(MN), storing computed values, bottom-up DP, exponential to polynomial).
- m3-02: 3 final MCQs, including the 2022 knapsack {60,20}, {50,25}, {20,5}, W = 40 (110 divisible, 80 not).
- m3-03: **all 8 Prim MCQs from the 2023 midterm**, rebuilt from the scanned graph, each explanation giving the state after that step; Prim and Kruskal on the 2018 finals' 8-node graph (total 25, with the weight-3 tie explained); 4 final MCQs.
- m3-04: Huffman for "aabcaaadbcddaa" with the greedy algorithm, trace and correctness proof (2024 retake); Huffman for A = 20 … F = 22 (2018, 241 bits); 2 final MCQs.
- m3-05: **all 8 Dijkstra MCQs from the 2023 midterm**, rebuilt from the scan; Dijkstra on the 2018 final's s-to-t graph (t = 50, step table); 5 final MCQs.
- m2-05 (from the 2018 final, found while reading it): insert 5, 1, 4, 10, 9, 20, 6, 7 into a red-black tree, with each step's case, the final colours and black-heights, and a visualizer; a test pins the final tree.

Every answer was recomputed in Python: both 2023 traces, the 2018 MST, Dijkstra, Huffman and robot board, and the red-black sequence through the course's own code.

**Source errors:** the pen marks on the scanned 2023 midterm are a student's answers, not a key, and some are wrong (for example Q5 is 7, option A, not 9).

**Left out:** "match the following pairs" (the pairs aren't in the scan), "DP is used to find: all optimal solutions / one solution …" (ambiguous options), and the Kruskal edge-order MCQ in an undated final whose graph isn't in the text.

**Not checked:** no browser check.

### Round 6, practice: M4 P and NP

**Added:** m4-01 now ends with past-exam practice. No midterm asked about P and NP (the topic comes after them), and the section says so. Part 2 has 10 final MCQs: tractable, closure of polynomials, NP as non-deterministic polynomial, the verification stage, SAT is NP-complete, "assuming P ≠ NP" (NP-complete ∩ P = ∅, rebuilt from a garbled option), Hamiltonian path, the TSP definition, the 6-city search space (720 orderings, 60 tours), and the size-5 clique {a, b, c, d, g}, read from the figure with all 10 edges listed.

**Also added while reading these finals:** 3 coin-change MCQs to m3-02 (greedy 1, 3, 4 fails at 6; coin change needs DP; O(S · N)) and 5 Dijkstra MCQs to m3-05 (Final 2022: the b-to-f cost of 6 rebuilt from the figure and checked in Python; one insert and EXTRACT-MIN per vertex; at most E DECREASE-KEYs; O(E log V) with a binary heap; Dijkstra is greedy).

**Left out:** Final 2022's minimum-tour question, whose hand-drawn figure has an edge weight that could read as 4 or 1 (giving 13 or 10).

**Not checked:** no browser check.

Round 6 is complete for all modules. Next: round 7, connections (whole course).

### Round 7, connections: whole course

Counted links out of every lesson: 10 of the 24 linked nowhere outside the course.

**Added 18 links** to the lesson that teaches each idea, at its first use:
- Algorithm Design and Analysis: insertion sort (m0-01), binary search (m0-06), Euclid's algorithm (m4-01).
- Discrete Mathematics: expected value (m0-02), strong induction (m0-04), indicator random variables (m1-03, m1-05), Pascal's triangle (m3-01), storing a graph (m3-03), what a graph is (m4-01).
- Data Structures: binary trees (m1-02), the call stack (m1-03), linked lists (m2-03, m2-07), BST search (m2-05), heaps and priority queues (m3-04, m3-05).
- Within the course: SELECT from the augmenting lesson (m2-06).

**Checked and already in place:** 21 links back from Data Structures and Discrete Mathematics to this course, 7 from Algorithm Design and Analysis, and more from Computational Mathematics, Computer Networks, Operating Systems and Theory of Computation. The learning path and the prerequisites (Algorithm Design and Analysis, Discrete Mathematics, Data Structures) are set.

**Tools page:** the course was linked from only four tools. Added it to five more (Python lists and vector → amortized doubling, Encryption → fast exponentiation and RSA, Machine learning and GPUs → radix sort on GPUs, Task Manager and top → the red-black scheduler, Package managers → SAT solvers), plus two new tools: "Maps apps and internet routing" (shortest paths, and Computer Networks' routing lesson) and "diff and Git" (LCS). The tools test checks each lesson mentions what its entry claims.

**Found but not fixed:** no course teaches Bellman–Ford, so its two mentions stay unlinked. Heaps and heapsort are used but taught only in Data Structures; the links point there.

**Not checked:** the 4 failing tests in `lesson-preview.test.ts` fail on a clean checkout too; no new failures.

### Round 8, student read-through: whole course (M0–M4)

Fresh read-through subagents reviewed every lesson in order across **M0** Foundations of Analysis, **M1** Divide and Conquer, **M2** Hashing and Search Trees, **M3** Design Strategies, and **M4** Hard Problems, plus `questions.ts`. Key fixes made:

- **M0 (`m0-01` to `m0-06`, `questions.ts`):** Added Knuth's sourced `<Epigraph>` and a problem-first opening to `m0-01`; replaced `robust`, unnamed textbook/lecture/lab-sheet references, and forward `O(...)` notation uses before `m0-03`; aligned `n log n` rounding (`12` at `n = 5`) and `n_0` symbols; guarded `rightRotate`/`leftRotate` against `d = 0` UB, fixed `isPowerOfTwo` for `INT_MIN`, initialized `struct rec r = {0, 0, 0}`, and fixed `n^(log n)` (quasipolynomial, not exponential); added `<ModelAnswer>` solutions for `m0-03` and `m0-06` Exercise 3; aligned `questions.ts` (`insertion-worst`, `sequential-worst`).
- **M1 (`m1-01` to `m1-05`, `questions.ts`):** Rewrote `m1-01` to open with a problem, added base cases to powering, explained Binet's formula and the H-tree $2 \times 2$ grid geometry, and moved the matrix-multiplication link to its first use; avoided overloading `n` in `m1-02` and added the 2D local-minimum solution to Exercise 3; unified `PARTITION(A, p, r)` parameters and fixed the trace table and loop-invariant bound (`> x`) in `m1-03`; added stability exercise answers and radix-sort pass arithmetic in `m1-04`; fixed $\le$ in `RAND-SELECT` upper bounds, added `SELECT` base case and $7n/10$ vs $3n/4$ reconciliation in `m1-05` and `questions.ts`.
- **M2 (`m2-01` to `m2-07`, `questions.ts`):** Standardized `$m$` (table size) and `$k$` (key), defined **hash table** before use, added power-of-2 modulo bit-dropping and $A \approx (\sqrt{5}-1)/2$ explanations, and fixed `n = 1` / $\Phi_0$ edge cases in `m2-01`; updated `HASH-INSERT` for `DELETED` slots and explained both curves in `m2-02`; fixed `std::string` and universe examples in `m2-03`; fixed the BST-buckets link and defined rotation labels $A, B, \alpha, \beta, \gamma$ in `m2-04`; removed orphaned diagram references, added a concrete starting tree, and spelled out Deletion Case (4) in `m2-05`; added an `OS-RANK` trace and fixed the **Interval Tree `DELETE`** maintenance error (must recompute $m$ bottom-up, not top-down like `INSERT`) in `m2-06`; fixed the Search `≥` vs `=` contradiction and C++ array out-of-bounds snippet in `m2-07`, and aligned high-probability phrasing with `questions.ts`.
- **M3 (`m3-01` to `m3-05`):** Explained $\varphi$ in $\Theta(\varphi^n)$ and right-to-left space optimization, fixed the LCS visualizer caption mismatch (`president`/`providence` vs `algorithm`/`alignment`), and documented backtracing table $P$ in `m3-01`; fixed the **Dijkstra-described-as-Prim factual error** and MST complexity in `m3-02`; resolved the vertex-set vs edge-set `$A$` collision in `m3-03`; simplified greedy proof steps and fixed strict `"after"` vs `"at or after"` in `m3-04`; added the no-negative-cycles precondition and fixed the `#optimal-substructure` link target in `m3-05`.
- **M4 (`m4-01`, `questions.ts`):** Rewrote the opening around polynomial vs exponential algorithms instead of bare definitions; fixed the **Search space** definition, removed the **Class NP contradiction** (defining NP via polynomial-time verification of decision problems), clarified TSP optimization (NP-hard) vs decision (NP-complete), defined *tractable*, *intractable*, *literal*, *undecidable*, *approximation*, and $R \le_p Q$, removed duplicate clauses and slide leaks, and verified the polynomial-time graph size check in `3-CNF SAT → CLIQUE`.

Updated `rounds: 8` (**Refined**) in `src/content/registry.ts`. Round 5 visualizations were previously completed; Round 9 awaits real student feedback.

### Round 1, skeleton: M5 Cryptography

Lecture 21 (Cryptography, conventional cipher systems) wasn't in the course. Lecture 19's file is only a worked Dijkstra table, already covered in m3-05. No past midterm or final asks about cryptography.

**Added:**
- **A new module, M5 Cryptography**, with three lessons: m5-01 security threats and the cipher model, m5-02 substitution ciphers and how to break them, and m5-03 polyalphabetic, one-time key and transposition ciphers.
- **The course description now mentions classical ciphers.**
- **Two new visualizers in `CipherVisualizers.tsx`:**
  - `PolyalphabeticVisualizer` steps through the repeating-key shift letter by letter.
  - `TranspositionVisualizer` draws each block's permutation, with encrypt and decrypt modes and a padding field.
- **Their helpers in `src/lib/ciphers.ts`:** `polyShift`, `transposeBlocks`, `inversePermutation`, `isPermutation`, `lettersOnly` and `groupsOfFive`.
- **Reused from Computational Mathematics:** `SecretKeyFlow`, `CipherWheel`, `ShiftBruteForce` and `FrequencyAnalysisVisualizer`.

**Checked in Python against the slides:**
- the Caesar sentence;
- both guesses of the known-plaintext attack (k = 21 gives nonsense, k = 3 gives THIS IS A BOOK);
- the frequency-attack ciphertext: I is the most common letter (7 times), which gives a shift of 4 and the plaintext "graduation project should reflect the practical skills of engineers", plus one padding letter;
- the SURE polyalphabetic ciphertext, including its XXX padding;
- all six transposition blocks;
- the inverse key 3 4 2 1 7 6 5.

**Thin on purpose:** each lesson has the core idea of each section only. Round 2 fills in the slides' details: the six attack examples, the services-and-tools table, the classification tree, the terms list and every worked example.

**Not checked:** no browser check.

### Round 2, source fidelity: M5 Cryptography

Checked lecture 21's 32 slides against m5-01 to m5-03.

**Added:**
- **m5-01:**
  - computer, network and internet security;
  - the passive and active attack lists, and all six Alice-to-Bob examples: interception, modification, fabrication or replay, interruption, and the two kinds of denial;
  - the services-and-tools table, with each service tied to the threat it answers;
  - the full basic-terms table, giving both names (encryption and enciphering, cryptanalysis and codebreaking);
  - the classification table: conventional (substitution, mono- and polyalphabetic; transposition) and modern (private key, stream and block; public key).
- **m5-02:**
  - the Caesar table and sentence;
  - the "adder mod 26" model with $i$ and $L$;
  - the letter-number table and both worked encryptions;
  - a random-alphabet table, key diversity (25 and $26!$, and why shift 0 doesn't count);
  - the known-plaintext attack with both guesses worked out;
  - exhaustive search, and the statistical attack on the lecture's ciphertext with its count, shift and plaintext.
- **m5-03:**
  - the four SURE alphabets and the period, with the grouping, padding and five-letter convention;
  - the full ciphertext, and the first group worked out by hand;
  - the one-time key: the formula, the key-stream example, the secure-channel diagram as text, and the advantages and disadvantages;
  - the pseudo-random generator as the root of stream ciphers;
  - the transposition example worked block by block, the padding warning and the better random padding;
  - the inverse key, the key diversity $N!$, the P-box, and transposition as the root of block ciphers;
  - the lecture's assignment topics (rotor machines and steganography) in one line each.

**Source errors:**
- The basic-terms slide defines decryption as "recovering ciphertext from plaintext". It's the other way round; the lesson gives the correct direction.
- The frequency slide's letter counts are wrong for B, G, K, L, M, N, W and X (for example, X appears 5 times, not 4). The count that matters, I = 7 as the most common letter, is right, so the attack still works. Checked in Python.
- The transposition slide's five-letter ciphertext stops at NOSOX and drops the final XX.
- The sections are numbered 1, 2, 4 and 5; there is no 3. Rotor machines, the assignment topic, probably filled that gap.

**Changed from the slides:**
- The second shift example encrypts an institution's initials, so the lesson uses "sun" (HJC with K = 15).
- The passive-attack example names a building, so it was dropped.
- The random-alphabet slide's table is garbled in the PDF, so the lesson uses a permutation that was checked to contain all 26 letters.

**Not checked:** no browser check.

### Round 3, depth: M5 Cryptography

Read m5-01 to m5-03 as a first-time reader, looking for terms used before they're explained, steps skipped in examples, and missing common-mistake callouts.

**Changed:**
- **m5-01:**
  - plain definitions of checksum and parity, digital signature (and why it appears under three services), firewall, intrusion detection and trusted third party;
  - a worked example, a bank transfer that needs four services;
  - what private-key, public-key, stream and block mean;
  - the common-mistake callout now also covers replay ("pay 500" paid twice) and "passive means harmless".
- **m5-02:**
  - what mod 26 means, with a wrap-round example and a link to modular arithmetic;
  - a worked decryption of HJC showing the negative remainders;
  - how to use the random-alphabet table;
  - the negative-key step in the known-plaintext guess (3 − 8 = −5, + 26 = 21);
  - the first three brute-force tries spelled out;
  - brute force tied to the search-space idea in P and NP, with a 13-billion-year figure for $26!$ keys;
  - why frequency analysis still works on the random alphabet, and how much text it needs;
  - a callout on getting the sign wrong when decrypting.
- **m5-03:**
  - a worked polyalphabetic decryption;
  - why it flattens the counts, and its weakness: once the period is known, it splits into P shift ciphers;
  - a two-letter example showing why the one-time key can't be broken (FI decrypts to "hi" or "no" depending on the key);
  - the key-pair count worked for 10 and 1,000 users;
  - a worked transposition decryption of the first block;
  - $N!$ = 5,040 for the 7-letter key;
  - why transposition keeps English letter counts;
  - a callout on decrypting with the encryption key instead of its inverse;
  - the key-reuse callout now says why reuse breaks it.

**Checked in Python:** the brute-force lines, MGS, the 13-billion-year figure (12.8) and the FI/"no" example.

**Found but not fixed:** none.

**Not checked:** no browser check. The preview test's baseline on a clean tree is now 8 failures, not 4. Upstream added tests, and these failures aren't from this work.

### Round 4, plain language: M5 Cryptography

Same method as the other modules: a script flagged em-dashes, stock hard words and AI tells, and sentences over 28 words in m5-01 to m5-03, then I rewrote the flagged lines by hand.

**Found:** no em-dashes and no words from the banned list. 13 long sentences, all in m5-02 and m5-03.

**Changed (9 edits):**
- the polyalphabetic encryption of "this" is now a table instead of one long chain of sums;
- so is the inverse-permutation working;
- split the position-index sentence, the brute-force tries, the decryption chain, the period-attack sentence, the rotor-machine and steganography sentence, the transposition letter-count sentence and the key-reuse sentence.

**Left as is:** the one-time key's "hi"/"no" arithmetic. It's long by word count but is a list of sums, each one short.

**Checked and left as is:** plaintext, ciphertext, cipher, key, key diversity, monoalphabetic, polyalphabetic, period, one-time key, transposition, permutation, P-box, stream and block cipher are each explained where they first appear.

**Couldn't do:** the humanizer skill isn't installed here.

**Not checked:** no browser check.

### Round 5, visualizations: M5 Cryptography

Listed every idea in m5-01 to m5-03 that was still only text and judged whether a reader needs something to see or play with.

**Built:**
- **`AttackScenarios`** (m5-01) shows the six Alice-to-Bob cases, one picture each. It shows what's sent, what arrives (changed, faked or nothing), where the attacker sits, or who denies, plus the service that defends against it.
- **`OneTimeKeyVisualizer`** (m5-03) fixes the ciphertext XMCKL. Whatever 5-letter message the reader types, it shows the key that produces it, which is the reason the one-time key can't be broken. The preset words were checked in Python.

**Added:**
- the classification of cipher systems as a tree (`BoxDiagram`), with the dashed "root of" link to block ciphers;
- the frequency visualizer in m5-02 now starts on the lecture's own ciphertext instead of the Computational Mathematics example;
- three unit tests in `advanced-algorithms.test.tsx`, pinned to the lecture's examples: the SURE ciphertext and its decryption, all six transposition blocks and the inverse key, and the frequency attack's shift of 4 and plaintext.

**Judged and left as text or tables:** the Caesar and random-alphabet tables, the letter-number table, key diversity (two numbers), the known-plaintext guesses (two short worked lines, with the brute-force visualizer next to them), and the one-time key's advantages and disadvantages.

**Phone width, dark theme, reduced motion (code audit):**
- the new SVGs scale with `w-full h-auto`, and the letter grids wrap with `flex-wrap`;
- every colour is a theme class;
- the only transitions are colour changes, and the polyalphabetic grid turns them off under `motion-reduce`.

**Couldn't check:** no browser automation, so label placement wasn't looked at in a real browser.

### Round 6, practice: M5 Cryptography

No past midterm or final asks about cryptography, so the lessons can't have past-exam sections. Each lesson now ends with a **Practice** section that says so, written in the style the course's exams use elsewhere: multiple choice, then hand calculations with model answers.

**Added:**
- **m5-01:**
  - 4 MCQs: passive attack, non-repudiation, a checksum for integrity, and where transposition sits;
  - a written question naming the attack and the defending service for replay, flooding and a changed invoice.
- **m5-02:**
  - 4 MCQs: encrypting "dog" with K = 7, the key diversity of 25, the key from a lone Q, and why frequency analysis breaks the random alphabet;
  - two written questions: "hello" with K = 10 both ways, and a full statistical attack on a fresh 50-letter ciphertext (peak O, K = 10).
- **m5-03:**
  - 4 MCQs: the period of KEY, the one-time key's disadvantages, the inverse of 3 1 2, and which modern family each classical cipher leads to;
  - three written questions: "attack" with KEY and decrypting RIJVS; "attack at dawn" with 2 4 1 3, its inverse 3 1 4 2 and 4! = 24; and 190 key pairs for 20 people, plus the keys that make KOV read "yes" (MKD) and "not" (XAC).
- **The scored bank (`questions.ts`):** 12 new questions, 4 per lesson, under a new Cryptography heading. They use different numbers from the lessons' examples (zoo, CDE, H as the peak, bee with ab, crypto with 2 3 1). A script checked that every `section` matches a real heading, because the bank's own heading test fails on Windows for every lesson.

**Checked in Python:** every hand calculation and every MCQ with a computed answer.

**Not checked:** no browser check.

### Round 7, connections: M5 Cryptography

Computational Mathematics already teaches cryptography from the number-theory side, so the links run both ways. Each one is placed at the first mention of the shared idea.

**From M5:**
- **m5-01:** private-key systems → [secret-key systems](/courses/computational-mathematics/what-is-cryptography#secret-key-systems), the same model written in symbols.
- **m5-02:**
  - the Caesar cipher → [the Caesar cipher](/courses/computational-mathematics/caesar-and-shift-ciphers#the-caesar-cipher);
  - a new short paragraph under key diversity: the affine cipher sits between the shift and random-alphabet ciphers, with 311 useful keys. It links to [the cipher](/courses/computational-mathematics/affine-ciphers#the-cipher) and [how strong is it](/courses/computational-mathematics/affine-ciphers#how-strong-is-it).
- **m5-03:** the one-time key → the [one-time pad](/courses/computational-mathematics/stream-ciphers#how-it-works), the bit version with XOR in place of mod 26.

**Back to M5:**
- **what-is-cryptography:** → the cipher system model, with the attacker added.
- **stream-ciphers:** one-time pad → the one-time key cipher, and its key-pair count.
- **caesar-and-shift-ciphers:** the frequency count → method 3, statistical cryptanalysis, on a full sentence and on the random alphabet.

**Kept as they are:**
- **The modular arithmetic link** in m5-02 was already there from round 2.
- **Paths:** `paths.ts` already lists the course, and its prerequisites still fit.
- **Tools:** the Encryption entry in `tools.ts` is about number theory (RSA, Diffie-Hellman, TLS), and M5's classical ciphers don't claim any of it. So no tool entry was added.

**Checked:**
- lesson-links passes, and so do the course and computational-math tests;
- the lesson-preview test that every link has a preview passes. The 8 failures in that file are the fixture tests that fail on a clean tree too.

### Round 8, student read-through: M5 Cryptography

I read all three lessons top to bottom as someone meeting the topic for the first time, and checked each worked number again. The build guide prefers a fresh session for this round. This pass was done in the same session that wrote the module, and no subagent was used, so round 9 (real readers) matters more than usual here.

**Fixed:**
- **"The lecture" (about 20 uses):** the lessons pointed to a lecture the site reader has never seen, and no lesson in M0 to M4 does that. Every reference was rewritten ("There are six ways it can go wrong", "Tools", "Two related topics are worth reading about", "Transposition is often drawn as a P-box"), including in two practice questions and one bank question.
- **Mixed notation (m5-03):** the one-time key formula uses $P_i$ and $K_i$, but the sentence under it named the letters $L_0, L_1, \ldots$ and $k_0, k_1, \ldots$. It now uses $P_i$ and $K_i$ throughout.
- **One letter, two meanings (m5-03):** in the polyalphabetic formula $P$ is the period and $P_i$ the plain letter. A sentence now says so.
- **The cipher model demo (m5-01):** it showed a shift of 3 before any cipher was explained. A sentence now introduces it and links ahead to the simple shift cipher.
- **Small slips:** the authentication row had two parentheticals in a row (m5-01), and the shift formula ended on a comma (m5-02).

**Checked and kept:**
- **The statistical attack:** I (7 times) leads V and X (5 each) in the 60-letter example, so K = 4.
- **Brute-force time:** $26!$ at a billion keys a second is about 12.8 billion years, so "about 13 billion" stands.
- **The transposition examples:** "soonfvh" → NOSOHVF, PYCRTOT → CRYPTOT and the inverse key 3 4 2 1 7 6 5 all still hold.

**Tests:**
- The course test passes, including its banned-word check. lesson-links passes, and so does every link-preview check. Lint is clean.
- The 10 known baseline failures remain: 8 lesson-preview fixture tests and 2 question-bank Windows path tests.

### Round 1, skeleton: M5 additions (software security, RSA)

Two more lectures arrived: a software security introduction (an older `.ppt`) and public-key cryptography with RSA (`.pptx`). Neither file converts with the tools on this machine, so the text was read straight out of the files. About half of the software security lecture repeats lecture 21 (the attacks, services and cipher model, and the classical ciphers), which m5-01 to m5-03 already teach. The rest is new.

**Added:**
- **m5-00 Software Security: Assets, Threats and Goals,** first in the module: assets and risk, stakeholders, threats and attackers, countermeasures, the CIA goals, the four A's, each threat and the goal it breaks, and common software weaknesses. A `BoxDiagram` shows how owners, countermeasures, attackers and vulnerabilities relate to risk.
- **m5-04 Public-Key Cryptography and RSA,** last in the module: private-key against public-key systems, why public-key cryptography exists, RSA key setup, encryption and decryption, the lecture's worked example, why RSA works, and its security.
- **`RsaVisualizer` in `CipherVisualizers.tsx`:**
  - you enter p, q, e and M, and it shows n, φ(n), the gcd check, d with its proof $ed = k\varphi(n) + 1$, both keys, and the encryption and decryption;
  - it explains any rule the numbers break;
  - it has presets for the lecture's example and two of its exercises.
- **Its helpers:** `rsaSetup` and `rsaRoundTrip` in `src/lib/ciphers.ts`, built on `modPow`, `inverseMod` and `isPrime` from `numberTheory.ts`.
- **Tests:** three new ones covering the lecture's key pair, all three exercises, and the rejected inputs.
- **The module:** it is now "Security and Cryptography". Its blurb and the course description mention software security and RSA.

**Checked in Python:**
- the RSA example: n = 187, φ = 160, d = 23, $88^7 \bmod 187 = 11$ and back;
- the three exercises: d = 3 and C = 14; d = 27 and C = 14; and from C = 10 with n = 35, d = 5 gives M = 5;
- Euler's examples: $3^4 \bmod 10 = 1$ and $2^{10} \bmod 11 = 1$;
- gcd(18, 300) = 6, and 3600 = 2⁴·3²·5²;
- every cell of the brute-force table: 2³¹ µs = 35.8 minutes, 2⁵⁵ µs = 1142 years, and so on.

**Source errors found (fixed in round 2):**
- "1 is prime";
- "0 ≤ d ≤ N" (d lies between 1 and φ(N));
- RSA described as working "modulo a prime" (it works modulo the composite N);
- keys "over 512 bits" called large (2048 bits is today's minimum);
- the definitions slide repeats lecture 21's reversed decryption definition.

**Left for round 2:**
- **m5-00:** the trade-offs, security policy and mechanisms, the extra goals (non-repudiation, privacy, traceability), prevention, detection and reaction, and the ten weaknesses one by one.
- **m5-01:** what an attacker is assumed to know.
- **m5-02:** the brute-force time table.
- **m5-04:** primes, factorization, gcd, Fermat's and Euler's theorems, the totient, and key generation.

**Checks:**
- **Passing:** the course test, lesson-links and the build.
- **Still failing:** the 10 known baseline failures (8 lesson-preview fixtures and 2 Windows question-bank tests).
- **Not checked:** no browser check.

### Round 2, source fidelity: M5 additions (software security, RSA)

Checked both new lectures slide by slide against m5-00 and m5-04. Where a slide repeats lecture 21, I checked it against m5-01 to m5-03 instead.

**Added:**
- **m5-00:**
  - the trade-off between security, functionality and convenience;
  - why security is hard to measure;
  - why the four lists come first;
  - security policy against security mechanism, with the results-page example;
  - non-repudiation, privacy and anonymity;
  - the concrete goals (traceability and auditing, monitoring, multi-level security);
  - the four A's in full, with prevention, detection and reaction;
  - all ten common weaknesses from the CWE list, each in one line, plus what CWE and OWASP are.
- **m5-01:** what the attacker is assumed to know (Kerckhoffs's principle) and what makes a cipher strong.
- **m5-02:** the brute-force time table, from 32-bit keys to the random alphabet, at one and at a million decryptions per microsecond.
- **m5-04:**
  - the two directions keys are used in (secrecy and authentication);
  - the key distribution centre;
  - the three groups of uses;
  - the easy and hard problems, and why public-key schemes are slower;
  - the number theory RSA needs, with the lecture's examples: primes, factorization, gcd by least powers, Fermat, the totient (n = 10, 37, 21) and Euler's theorem (3⁴ mod 10, 2¹⁰ mod 11);
  - KU and KR;
  - splitting long messages into blocks;
  - the full worked example in steps;
  - the proof of why RSA works;
  - key generation in practice;
  - the two attacks.

**Source errors fixed:**
- **"1 is prime":** the lesson says 1 isn't prime.
- **"0 ≤ d ≤ N":** the lesson gives $0 < d < \varphi(N)$.
- **"exponentiation in a finite (Galois) field over integers modulo a prime":** RSA works modulo the composite N, so the lesson says "powers of whole numbers modulo a large number N".
- **Key sizes:** "over 512 bits" and "1024 bits" are now described as past sizes; 2048 bits is today's minimum for RSA.

**Left out on purpose:**
- the course's topic list (it would promise lessons that don't exist);
- the textbook list;
- the vocabulary slide translating terms into Arabic;
- the slide listing the primes below 200.

**Checked in Python:** the key counts in the brute-force table ($2^{32} \approx 4.3 \times 10^9$, and so on); all other numbers were checked in round 1.

**Tests:** the course test and lesson-links pass. No browser check.

### Round 3, depth: M5 additions (software security, RSA)

Added the steps a student would get stuck on, and the reason behind each rule.

**m5-00:**
- **A worked threat table for the results page:** five threats, each with its goal and a concrete mechanism. It also explains why naming threats turns "make it secure" into requirements you can test.
- **SQL injection step by step:** the glued-together query, the `' OR '1'='1` input and the query it produces, why it returns every row, and the parameterized fix.
- **Integer overflow step by step:** 2,147,483,647 + 1 wraps to −2,147,483,648, with the near-free order example and the fix.
- **A second Common mistake callout:** "fixing" SQL injection by stripping quote marks.

**m5-04:**
- **Finding d with the extended Euclidean algorithm,** instead of guessing: 160 = 22 × 7 + 6, then 7 = 6 + 1, so 1 = 23 × 7 − 160.
- **88⁷ mod 187 by repeated squaring,** as a table: 77, 132, 66, 11. It says why the numbers stay small.
- **Why gcd(e, φ(N)) must be 1,** shown with e = 4 and φ = 160.
- **A new "Signing with RSA" section:** S = M^d mod N, checked with S^e. With M = 42, S = 168 and 168⁷ mod 187 = 42. I chose M = 42 because with M = 88 the signature equals the ciphertext, 11, which would confuse a reader.
- **The proof's gcd(M, N) = 1 condition:** RSA still works for every M below N. Python checked all 187 messages.
- **The factoring attack:**
  - done by hand on 187 (trial division up to 13 finds 11);
  - why it fails at 2048 bits ($N$ has 617 digits, $\sqrt N$ about 309);
  - the RSA-250 factorization of 2020, about 2,700 core-years.
- **Textbook RSA is deterministic,** and real systems add random padding.
- **A second Common mistake callout:** a message of N or more. With N = 187, 200 comes back as 13.

**Checked in Python:**
- every step of the squaring table and the Euclid steps;
- the signature: 42²³ mod 187 = 168, and 168⁷ mod 187 = 42;
- the round trip for all M below 187;
- 200 → 13;
- the digit counts of a 2048-bit number and of its square root.

**Tests:** the course test and lesson-links pass. No browser check.

### Round 4, plain language: M5 additions (software security, RSA)

Reread m5-00 and m5-04 in full, and ran a scan for em-dashes, the guide's banned words and sentences over 32 words. The scan found no em-dashes and no banned words.

**Changed:**
- **Idioms replaced:**
  - "a security discussion has nothing to stand on" became "you can't judge any defense, because you don't know what it protects or from whom";
  - "the whole private key falls out" became "the attacker now has the whole private key";
  - "in transit" became "on its way to the browser".
- **Defined in place:** **forensics** (collecting evidence after an attack) and **textbook RSA**.
- **"In order to" dropped,** and the semicolons in m5-00's opening were split into sentences.
- **Three long sentences split:** the RSA key sizes, the messages that share a factor with N, and RSA-250.
- **The undefined $k$:** "4d − 160k" now says it holds for any whole numbers $d$ and $k$.
- **The square-and-multiply cost is now a concrete comparison:** about 2048 squarings against $2^{2048}$ multiplications.
- **The buffer overflow row** now says what the extra data overwrites.
- **Spelling:** American spellings in the new text (defense, center, catalog, wraps around).

**Not run:** the writing guide asks for a humanizer pass, but that skill isn't installed in this environment. The scan and the full reread stood in for it.

**Tests:** the course test and lesson-links pass.

### Round 5, visualizations: M5 additions (software security, RSA)

**New in m5-00:**
- **`SqlInjectionDemo`** (new `SecurityVisualizers.tsx`). The typed ID is pasted into the query and run on a four-student table, by a small WHERE-clause evaluator in the new `src/lib/security.ts`. That evaluator handles strings with `''`, numbers, the columns, `=` and `<>`, AND, OR, brackets and `--` comments.
  - The four presets show the honest lookup, `' OR '1'='1` and `' OR 1=1 --` (both return every row), and `O'Brien`, an honest name that causes a syntax error.
  - A toggle switches to the parameterized query, where the same inputs match nothing.
  - The table lights up the rows the page would show.
- **`IntegerOverflowCalculator`:** price × quantity, the true total against what a 32-bit signed integer holds. For example, 50 × 100,000,000 is stored as 705,032,704, and 1 × 2,147,483,648 as −2,147,483,648.

**New in m5-04:**
- **`DiagramTabs` "Two keys, two directions":** a Secrecy tab (encrypt with Bob's public key, decrypt with his private key) and a Signature tab (sign with Alice's private key, verify with her public key), each with what an outsider can and can't do.
- **`RsaFactorAttack`:** given an intercepted public key, it shows every trial division until a factor appears, then rebuilds φ(N) and d. Presets: {7, 187}, the exercises' keys, and {17, 3233}.

**Kept:** `RsaVisualizer` from round 1 sits after the worked example. m5-00's owners-and-attackers `BoxDiagram` stays.

**Tests:**
- **New:** the injection model (each preset, a two-row OR, the parameterized mode, and `wrapInt32` at the boundary), and the factor attack (187 → 11 × 17, φ = 160, d = 23 after 10 divisions; a prime N returns nothing).
- **Checked in Python:** every attack preset.
- **Lessons render:** the course test renders every lesson, so the new components render without throwing.

**Not checked:** no browser check.

### Round 6, practice: M5 additions (software security, RSA)

No past midterm or final asks about these topics, so each lesson's Practice section says so and gives exam-style questions, as the other M5 lessons do.

**m5-00, software security:**
- **4 practice MCQs:** the broken goal in a flooding attack, a mechanism against a policy, the right fix for SQL injection, and detection against prevention.
- **2 written questions:** four threats to a banking app, each with its goal and a mechanism; and the query that `' OR 1=1 --` produces, why it returns every row, and the fix.

**m5-04, RSA:**
- **4 practice MCQs:** which key encrypts a secret for Bob, φ(N) for p = 5 and q = 7, d for e = 5 (d = e = 5), and why security depends on factoring.
- **3 written questions,** which are the lecture's three exercises worked in full:
  - p = 3, q = 11, e = 7, M = 5: d = 3, C = 14, back to 5;
  - p = 5, q = 11, e = 3, M = 9: d = 27, C = 14, with 14²⁷ mod 55 computed by repeated squaring;
  - the interception (C = 10, e = 5, N = 35): factor, d = 5, M = 5, checked back.

**The scored bank (`questions.ts`):** 8 new questions under a "Software security and RSA" heading, 4 per lesson.
- **Fresh numbers and cases:**
  - m5-00: a tampered invoice, a denied order, restoring from a backup, a password in the source code;
  - m5-04: p = 7 and q = 13, d = 29 for e = 5 mod 72, which key signs, and an attack on N = 143.
- **Option lengths:** kept close within each question.
- **Sections:** a script checked every `section` against the lessons' real headings. The bank's own heading test fails on Windows for every lesson.

**Checked in Python:** every hand calculation and every computed MCQ answer, including the wrong options' remainders.

**Tests:** the course test, lesson-links, generated-questions and lint pass. question-bank shows only its 2 known Windows failures, and neither message names the new lessons.

### Round 7, connections: M5 additions (software security, RSA)

Linked the new lessons to what the site already teaches, at the first use of each idea, and linked back from those lessons.

**From m5-04 (RSA):**
- **Computational Mathematics, for each piece of number theory** (with a line saying the proofs are there):
  - primes;
  - the greatest common divisor;
  - Fermat's little theorem;
  - Euler's totient function;
  - the Euler-Fermat theorem;
  - the extended Euclidean algorithm (for d);
  - square and multiply (for 88⁷);
  - Miller-Rabin (the probabilistic primality test);
  - why trial division stops at √N;
  - Diffie-Hellman (the "key exchange only" example).
- **Computer Networks:** HTTPS and TLS, with a new sentence saying RSA signatures check site certificates.
- **Within this course:** P and NP (factoring is believed hard, not proven hard), and m5-01's kinds of cipher systems ("the earlier lessons").

**From m5-00 (software security):**
- the RSA lesson's signing section (for non-repudiation);
- the rest of this module (encryption as the tool for confidentiality);
- HTTPS (in the worked threat table);
- Logic Design's signed overflow (for integer overflow).

**m5-01 corrected and linked:** "Every cipher in this module is private-key" and the diagram caption ("this module covers the left half") stopped being true once RSA joined the module. Both now mention public-key ciphers and RSA, and link to it. The lesson also links back to m5-00's goals, and its digital signature bullet links to signing with RSA.

**Back-links:**
- **Computational Mathematics:**
  - primality-and-the-totient, "How RSA decrypts", links to the full RSA example;
  - modular-inverses, "Building an RSA private key", links to finding d by hand;
  - discrete-logarithms, "Integer factorization", links to breaking a small RSA key.
- **Advanced Algorithms p-and-np:** "Cryptography relies on hardness" links to the RSA attack.

**Tools:**
- **Encryption** now lists public-key-and-rsa.
- **New entry, "Prepared statements and SQL injection":** points to software-security. Its badges are OWASP, PostgreSQL and SQLite.

**Paths:** `paths.ts` already lists the course, and nothing there changed.

**Tests:**
- lesson-links, the tools tests (badges and mentions), the course test and computational-math pass;
- every link-preview check passes. The 8 failures in that file are the known fixture tests.

### Round 8, student read-through: M5 additions (software security, RSA)

I read m5-00 and m5-04 top to bottom as someone meeting the topics for the first time. As with M5, this was done in the session that wrote the lessons and without a subagent, so round 9 (real readers) matters more than usual.

**Fixed in m5-04:**
- **Undefined terms:** "session key" is now defined where it first appears, and the first ≡ says how to read it ("congruent to … mod 10: both leave the same remainder").
- **A gap in the examples:** Fermat's theorem had no example; it now has 2⁶ mod 7 = 1. φ(21) now shows the 3 × 7.
- **Unexplained choices:**
  - the key setup now explains the names KU and KR, and why the private key keeps p and q (faster decryption, and they would give away d);
  - the e = 4 argument now says first that finding d means solving 4d − 160k = 1, so "always even" follows.
- **The signing section** didn't say the message travels with its signature. It now does, so it's clear what the check compares.

**Fixed in m5-00:**
- **Undefined terms:** SQL itself, and what the example query asks for (`*`, the matching `student_id`). Rate limits are now defined in the threat table.
- **Code:** `price × quantity` in code font became `price * quantity`, as real code would write it.
- **A sentence fragment:** "Four A's:" now reads "The goals are reached with four A's:".

**Checked and kept:** the order of sections, the visualizers' placement after the step-by-step text they demonstrate, and every worked number (Python again: 2⁶ mod 7).

**Full checks:**
- **Test suite:** 12 failures, all known ones:
  - 8 lesson-preview fixtures;
  - 2 question-bank Windows path tests;
  - the home-page quotes test (Windows line endings);
  - exam-page, which passes when run alone and times out only under the full load.
- **Production build:** succeeds.
- **Not checked:** no browser check.
