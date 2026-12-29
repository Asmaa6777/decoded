/* Question bank for this course. Ids are permanent: review history is keyed by them.
   Format and rules: docs/exams.md. */

import type { Question } from "@/lib/questions";

export const questions: Question[] = [
  {
    id: "algorithm-design-and-analysis/sorting-quiz/q1",
    quiz: "sorting-quiz",
    lesson: "selection-and-bubble-sort",
    section: "selection-sort-find-the-smallest-put-it-first",
    prompt: "You run Selection Sort on [4, 1, 3, 2]. What does the array look like after the first pass completes?",
    options: [
      { id: "a", text: "[1, 3, 2, 4]" },
      { id: "b", text: "[1, 4, 3, 2]" },
      { id: "c", text: "[1, 2, 3, 4]" },
      { id: "d", text: "[4, 1, 2, 3]" },
    ],
    correctOptionId: "b",
    explanation:
      "Pass 1 scans indices 1 through 3 to find the minimum element (1 at index 1) and swaps it with index 0, producing [1, 4, 3, 2]. Option A is the state after pass 1 of bubble sort, which moves 4 to the end. Option C is the completely sorted array. Option D swaps 3 and 2 at the end while leaving 4 at index 0.",
  },
  {
    id: "algorithm-design-and-analysis/sorting-quiz/q2",
    quiz: "sorting-quiz",
    lesson: "selection-and-bubble-sort",
    section: "analysis-1",
    prompt: "What is the best-case time complexity of Bubble Sort when implemented with an early-exit 'swapped' flag?",
    options: [
      { id: "a", text: "O(1)" },
      { id: "b", text: "O(n log n)" },
      { id: "c", text: "O(n)" },
      { id: "d", text: "O(n²)" },
    ],
    correctOptionId: "c",
    explanation:
      "On already sorted input, pass 0 runs n − 1 adjacent comparisons and zero swaps. The swapped flag stays false, stopping after one linear pass in O(n) time. Option A is impossible because confirming sorted order takes at least n − 1 checks. Option B confuses bubble sort with divide-and-conquer sorts. Option D applies to the basic version without the early-exit flag.",
  },
  {
    id: "algorithm-design-and-analysis/sorting-quiz/q3",
    quiz: "sorting-quiz",
    lesson: "insertion-sort",
    section: "why-its-the-best-of-the-simple-sorts",
    prompt: "Your data is almost sorted: each element is at most a few positions away from its sorted spot. Which simple quadratic sort completes in nearly O(n) linear time?",
    options: [
      { id: "a", text: "Selection sort, because it makes at most n − 1 swaps" },
      { id: "b", text: "Quick sort using the first element as its pivot" },
      { id: "c", text: "Bubble sort written without an early-exit flag" },
      { id: "d", text: "Insertion sort, because keys shift only a few spots" },
    ],
    correctOptionId: "d",
    explanation:
      "Insertion sort does work proportional to the number of inversions: O(n + k). When elements sit only a few spots away from their targets, each key shifts only a few times, giving nearly O(n) time. Option A is wrong because selection sort always runs n(n − 1)/2 comparisons. Option B is wrong because a first-element pivot degrades quick sort to O(n²) on nearly sorted data. Option C always runs all n − 1 passes in O(n²) time.",
  },
  {
    id: "algorithm-design-and-analysis/sorting-quiz/q4",
    quiz: "sorting-quiz",
    lesson: "selection-and-bubble-sort",
    section: "stability",
    prompt: "Which of the following sorting algorithms is NOT stable?",
    options: [
      { id: "a", text: "Selection sort" },
      { id: "b", text: "Bubble sort" },
      { id: "c", text: "Insertion sort" },
      { id: "d", text: "Merge sort" },
    ],
    correctOptionId: "a",
    explanation:
      "Selection sort makes long-range swaps across unexamined elements, which can move an earlier duplicate past a later equal key (for example, in [2a, 2b, 1], swapping 1 with 2a gives [1, 2b, 2a]). Options B, C, and D (bubble sort, insertion sort, and merge sort) only move items past strictly smaller/larger neighbors or pick the left half on ties, keeping equal keys in their original order.",
  },
  {
    id: "algorithm-design-and-analysis/sorting-quiz/q5",
    quiz: "sorting-quiz",
    lesson: "merge-sort",
    section: "divide-and-conquer",
    prompt: "Which two sorting algorithms use the divide and conquer paradigm?",
    options: [
      { id: "a", text: "Bubble sort and Insertion sort" },
      { id: "b", text: "Selection sort and Merge sort" },
      { id: "c", text: "Merge sort and Quick sort" },
      { id: "d", text: "Insertion sort and Quick sort" },
    ],
    correctOptionId: "c",
    explanation:
      "Both merge sort and quick sort split arrays recursively into smaller subproblems. Option A pairs two iterative quadratic sorts. Option B pairs selection sort (iterative) with merge sort. Option D pairs insertion sort (iterative) with quick sort.",
  },
  {
    id: "algorithm-design-and-analysis/sorting-quiz/q6",
    quiz: "sorting-quiz",
    lesson: "merge-sort",
    section: "analysis-where-n-log-n-comes-from",
    prompt: "Unlike Selection, Bubble, and Insertion sort, standard array-based Merge Sort is NOT in-place. What is its auxiliary space complexity?",
    options: [
      { id: "a", text: "O(1), for a few scalar index variables" },
      { id: "b", text: "O(log n), for recursive call stack frames" },
      { id: "c", text: "O(n²), for every subproblem combination" },
      { id: "d", text: "O(n), for the temporary merge arrays" },
    ],
    correctOptionId: "d",
    explanation:
      "Merging two sorted subarrays needs temporary memory to hold elements while comparing and copying them back, taking O(n) auxiliary space. Option A describes in-place sorts like selection, bubble, and insertion sort. Option B counts only recursion stack frames (which both merge sort and balanced quick sort use) and misses the O(n) merge buffer. Option C is false because merge sort never allocates a quadratic table.",
  },
  {
    id: "algorithm-design-and-analysis/sorting-quiz/q7",
    quiz: "sorting-quiz",
    lesson: "quick-sort",
    section: "analysis-it-depends-on-the-pivot",
    prompt: "Quick sort selects the first element as the pivot. Why does it degrade to O(n²) time on an array that is already sorted?",
    options: [
      { id: "a", text: "Partitioning a sorted array takes O(n²) comparisons per pass" },
      { id: "b", text: "Each pivot is extreme, leaving splits of size 0 and n − 1" },
      { id: "c", text: "Quick sort must scramble the array before partitioning starts" },
      { id: "d", text: "It doesn't; Quick sort runs in O(n log n) time on all inputs" },
    ],
    correctOptionId: "b",
    explanation:
      "On a sorted array, picking the first element chooses the minimum (or maximum) every time. Each partition peels off 1 item across n recursive levels, giving n + (n − 1) + ... + 1 = O(n²) comparisons. Option A is wrong because partitioning always takes O(n) time per level. Option C is false because partitioning runs directly on any order. Option D is false for a fixed first-element pivot.",
  },
  {
    id: "algorithm-design-and-analysis/sorting-quiz/q8",
    quiz: "sorting-quiz",
    lesson: "insertion-sort",
    section: "why-its-the-best-of-the-simple-sorts",
    prompt: "Which of the following sorting algorithms sorts entirely in place with O(1) auxiliary memory while also achieving O(n) best-case performance on already sorted input?",
    options: [
      { id: "a", text: "Insertion sort" },
      { id: "b", text: "Merge sort" },
      { id: "c", text: "Selection sort" },
      { id: "d", text: "Standard quick sort with first element pivot" },
    ],
    correctOptionId: "a",
    explanation:
      "Insertion sort uses O(1) auxiliary memory (in place) and finishes in O(n) time on sorted data with n − 1 comparisons and zero shifts. Option B (merge sort) has an O(n log n) best case and uses O(n) auxiliary space. Option C (selection sort) is in place, yet always runs Θ(n²) comparisons. Option D (first-element quick sort) degrades to O(n²) on sorted input.",
  },
  {
    id: "algorithm-design-and-analysis/final-quiz/q1",
    quiz: "final-quiz",
    lesson: "linear-and-binary-search",
    section: "binary-search-throw-away-half",
    prompt: "What does binary search require that linear search doesn't?",
    options: [
      { id: "a", text: "The array must have no duplicates" },
      { id: "b", text: "The array must be sorted" },
      { id: "c", text: "The array length must be a power of two" },
      { id: "d", text: "The target must be in the array" },
    ],
    correctOptionId: "b",
    explanation:
      "Discarding half the array works only when everything on one side of the midpoint is smaller and everything on the other side is larger, meaning the array is sorted. Option A is false because binary search works with duplicates. Option C is false because integer division handles any length. Option D is false because binary search returns -1 cleanly when a key is absent.",
  },
  {
    id: "algorithm-design-and-analysis/final-quiz/q2",
    quiz: "final-quiz",
    lesson: "linear-and-binary-search",
    section: "analysis-1",
    prompt: "Roughly how many comparisons does binary search need, in the worst case, on a sorted array of 1,000,000 elements?",
    options: [
      { id: "a", text: "About 1,000" },
      { id: "b", text: "About 500,000" },
      { id: "c", text: "About 1,000,000" },
      { id: "d", text: "About 20" },
    ],
    correctOptionId: "d",
    explanation:
      "Each comparison halves the window: ⌊log₂(1,000,000)⌋ + 1 = 20 comparisons at most. Option A (1,000) matches O(√n) block search. Option B (500,000) is linear search's average case (n/2). Option C (1,000,000) is linear search's worst case.",
  },
  {
    id: "algorithm-design-and-analysis/final-quiz/q3",
    quiz: "final-quiz",
    lesson: "euclid-gcd",
    section: "euclids-idea",
    prompt: "Using Euclid's algorithm, what is gcd(60, 24)?",
    options: [
      { id: "a", text: "6" },
      { id: "b", text: "24" },
      { id: "c", text: "12" },
      { id: "d", text: "4" },
    ],
    correctOptionId: "c",
    explanation:
      "60 mod 24 = 12 reduces the pair to gcd(24, 12), and 24 mod 12 = 0 gives gcd(12, 0) = 12. Options A and D (6 and 4) divide both 60 and 24, yet neither is the greatest divisor. Option B (24) does not divide 60 evenly (remainder 12).",
  },
  {
    id: "algorithm-design-and-analysis/final-quiz/q4",
    quiz: "final-quiz",
    lesson: "bfs-and-dfs",
    section: "breadth-first-search-ripples-in-a-pond",
    prompt: "Which data structure does breadth-first search (BFS) use to decide what to visit next?",
    options: [
      { id: "a", text: "A queue" },
      { id: "b", text: "A stack" },
      { id: "c", text: "A sorted array" },
      { id: "d", text: "A hash table" },
    ],
    correctOptionId: "a",
    explanation:
      "BFS uses a FIFO queue so vertices are explored layer by layer in discovery order. Option B (a stack) is used by DFS to explore deep paths first. Option C (a sorted array) supports binary search, not graph frontier order. Option D (a hash table) stores visited sets or key-value maps, not FIFO order.",
  },
  {
    id: "algorithm-design-and-analysis/final-quiz/q5",
    quiz: "final-quiz",
    lesson: "bfs-and-dfs",
    section: "analysis",
    prompt: "What is the time complexity of BFS and DFS on a graph stored as an adjacency list?",
    options: [
      { id: "a", text: "O(V)" },
      { id: "b", text: "O(V × E)" },
      { id: "c", text: "O(V + E)" },
      { id: "d", text: "O(V²) always" },
    ],
    correctOptionId: "c",
    explanation:
      "Each vertex is marked and processed once (O(V)), and each edge is scanned from its endpoints when walking neighbor lists (O(E)), giving O(V + E) total time. Option A misses the edge scans. Option B assumes every vertex scans all E edges instead of only its own neighbors. Option D is the time for an adjacency matrix.",
  },
  {
    id: "algorithm-design-and-analysis/final-quiz/q6",
    quiz: "final-quiz",
    lesson: "greedy-and-mst",
    section: "the-greedy-approach",
    prompt: "Each choice a greedy algorithm makes must be feasible, locally optimal, and…",
    options: [
      { id: "a", text: "Reversible" },
      { id: "b", text: "Irrevocable" },
      { id: "c", text: "Random" },
      { id: "d", text: "Recursive" },
    ],
    correctOptionId: "b",
    explanation:
      "Once a greedy choice is picked, it is irrevocable (never undone). Option A is wrong because greedy algorithms never backtrack. Option C is wrong because greedy follows a deterministic local rule. Option D is wrong because greedy algorithms are usually iterative loops.",
  },
  {
    id: "algorithm-design-and-analysis/final-quiz/q7",
    quiz: "final-quiz",
    lesson: "greedy-and-mst",
    section: "kruskals-algorithm-join-the-forest",
    prompt: "In Kruskal's algorithm, what happens to the next cheapest edge if both of its ends are already in the same tree?",
    options: [
      { id: "a", text: "It replaces the heaviest edge in the tree" },
      { id: "b", text: "It is added because it is the cheapest edge left" },
      { id: "c", text: "The algorithm restarts from that edge" },
      { id: "d", text: "It is rejected because adding it creates a cycle" },
    ],
    correctOptionId: "d",
    explanation:
      "A spanning tree cannot contain cycles. If both endpoints already share a tree component, a path already connects them, so Kruskal skips the edge. Option A describes dynamic edge replacement, not Kruskal's sorted scan. Option B creates a cycle. Option C is false because Kruskal keeps moving forward through sorted edges.",
  },
  {
    id: "algorithm-design-and-analysis/final-quiz/q8",
    quiz: "final-quiz",
    lesson: "dynamic-programming",
    section: "breaking-it-into-subproblems",
    prompt: "In the 0/1 knapsack table, item i (weight wᵢ, value vᵢ) fits in capacity w. What is V[i, w]?",
    options: [
      { id: "a", text: "max(V[i−1, w], vᵢ + V[i−1, w − wᵢ])" },
      { id: "b", text: "V[i−1, w] + vᵢ (without changing w)" },
      { id: "c", text: "max(V[i, w−1], V[i−1, w])" },
      { id: "d", text: "vᵢ / wᵢ (the item's value density)" },
    ],
    correctOptionId: "a",
    explanation:
      "When item i fits, take the larger of skipping it (V[i−1, w]) or taking it once (vᵢ + V[i−1, w − wᵢ]). Option B adds vᵢ without subtracting wᵢ from capacity. Option C ignores item i's value and weight. Option D computes greedy value density instead of optimal table value.",
  },
  // --- Module 0: Foundations (exam & review bank) ---
  {
    id: "algorithm-design-and-analysis/what-is-an-algorithm/problem-vs-instance",
    lesson: "what-is-an-algorithm",
    section: "problems-and-instances",
    prompt: "Which of the following is an instance of the sorting problem rather than the problem itself?",
    options: [
      { id: "a", text: "Sort any sequence of n numbers in non-decreasing order" },
      { id: "b", text: "Sort the concrete sequence ⟨8, 1, 4, 9, 3, 7⟩" },
      { id: "c", text: "Any algorithm that compares elements with ≤" },
      { id: "d", text: "A proof that a sorting loop terminates" },
    ],
    correctOptionId: "b",
    explanation:
      "An instance is one specific input with concrete values satisfying the problem's rules, such as ⟨8, 1, 4, 9, 3, 7⟩. Option A states the general problem across all inputs. Option C describes a class of algorithms. Option D describes a correctness proof.",
  },
  {
    id: "algorithm-design-and-analysis/what-is-an-algorithm/finiteness-vs-effectiveness",
    lesson: "what-is-an-algorithm",
    section: "what-well-defined-demands",
    prompt: "A step says: 'Write down every decimal digit of π, then return 1.' Which required algorithm property fails first?",
    options: [
      { id: "a", text: "Input, because π is a single constant" },
      { id: "b", text: "Output, because the step returns 1 at the end" },
      { id: "c", text: "Effectiveness, because that single step cannot finish in finite time" },
      { id: "d", text: "Generality, because it runs on only one constant" },
    ],
    correctOptionId: "c",
    explanation:
      "Effectiveness means every individual step is basic enough to carry out in finite time; writing infinitely many digits of π is not executable in finite time. Option A is wrong because zero inputs are allowed. Option B is wrong because returning 1 is an output. Option D is a quality goal, not the failing requirement here.",
  },
  {
    id: "algorithm-design-and-analysis/what-is-an-algorithm/design-feedback",
    lesson: "what-is-an-algorithm",
    section: "how-an-algorithm-gets-made",
    prompt: "In the algorithm design process, what should happen if complexity analysis shows your algorithm is too slow?",
    options: [
      { id: "a", text: "Code it right away and tune compiler flags later" },
      { id: "b", text: "Loop back to redesign the algorithm or pick another technique" },
      { id: "c", text: "Skip proving correctness so the pipeline finishes faster" },
      { id: "d", text: "Change the problem's input specification until it passes" },
    ],
    correctOptionId: "b",
    explanation:
      "If analysis shows the design is too slow, the feedback arrows send you back to redesign the steps or back to 'Decide on the approach' to pick a better technique or approximation. Option A wastes time coding an unviable design. Option C risks shipping wrong answers. Option D changes the problem instead of solving it.",
  },
  {
    id: "algorithm-design-and-analysis/what-is-an-algorithm/findmax-negative-trap",
    lesson: "what-is-an-algorithm",
    section: "a-first-algorithm-three-ways",
    prompt: "A findMax method initializes max = 0 instead of max = a[0]. On which input does it return the wrong answer?",
    options: [
      { id: "a", text: "[3, 1, 9, 2]" },
      { id: "b", text: "[0, 5, 4]" },
      { id: "c", text: "[10]" },
      { id: "d", text: "[-5, -2, -9]" },
    ],
    correctOptionId: "d",
    explanation:
      "On [-5, -2, -9], every array element is less than 0, so max stays 0 and returns a number not even in the array (correct max is -2). Options A, B, and C all contain values ≥ 0, masking the initialization bug.",
  },
  {
    id: "algorithm-design-and-analysis/counting-steps/average-linear-search",
    lesson: "counting-steps",
    section: "best-worst-and-average-case",
    prompt: "In linear search over n items where each position 1..n plus 'not found' are all equally likely (n + 1 cases), what is the expected number of comparisons?",
    options: [
      { id: "a", text: "n / 2 + n / (n + 1)" },
      { id: "b", text: "(n + 1) / 2" },
      { id: "c", text: "n" },
      { id: "d", text: "log₂ n" },
    ],
    correctOptionId: "a",
    explanation:
      "Summing 1 + 2 + ... + n = n(n + 1)/2 for found cases plus n for not-found, then dividing by n + 1 outcomes gives n/2 + n/(n + 1). Option B divides by n, forgetting the not-found outcome. Option C is the worst case. Option D is binary search.",
  },
  {
    id: "algorithm-design-and-analysis/counting-steps/asymptotic-notations",
    lesson: "counting-steps",
    section: "the-three-notations",
    prompt: "Linear search takes n comparisons in the worst case. Which asymptotic statement is true of its worst-case runtime T(n) = n?",
    options: [
      { id: "a", text: "Only T(n) = O(n) is true, because O is for worst case" },
      { id: "b", text: "T(n) = O(n), T(n) = Ω(n), and T(n) = Θ(n) are all true" },
      { id: "c", text: "T(n) = Θ(n) is false unless n is the average case" },
      { id: "d", text: "T(n) = Ω(n) applies only to best-case inputs" },
    ],
    correctOptionId: "b",
    explanation:
      "Notations describe mathematical bounds on a function, not input cases. Since 1·n ≤ n ≤ 1·n for all n ≥ 1, T(n) = n satisfies O(n), Ω(n), and Θ(n) simultaneously. Options A, C, and D confuse asymptotic bounds with best/average/worst cases.",
  },
  {
    id: "algorithm-design-and-analysis/counting-steps/nested-fixed-inner",
    lesson: "counting-steps",
    section: "a-loop-that-depends-on-the-outer-loop",
    prompt: "An outer loop runs n times and its inner loop always runs 10 times regardless of n. What is the simplified Big-O time complexity?",
    options: [
      { id: "a", text: "O(n²)" },
      { id: "b", text: "O(10n)" },
      { id: "c", text: "O(n)" },
      { id: "d", text: "O(log n)" },
    ],
    correctOptionId: "c",
    explanation:
      "Total operations equal 10n, and dropping constant factors gives O(n). Option A wrongly assumes every nested loop is quadratic. Option B leaves the constant factor 10 unsimplified. Option D applies to halving loops.",
  },
  {
    id: "algorithm-design-and-analysis/counting-steps/recursive-space",
    lesson: "counting-steps",
    section: "space-is-a-cost-too",
    prompt: "A recursive factorial function calls factorial(n - 1) down to 0 without allocating any arrays. What is its auxiliary space complexity?",
    options: [
      { id: "a", text: "O(1), because it allocates no arrays" },
      { id: "b", text: "O(log n), because n shrinks each call" },
      { id: "c", text: "O(n²), for multiplying intermediate values" },
      { id: "d", text: "O(n), because n stack frames stay active at once" },
    ],
    correctOptionId: "d",
    explanation:
      "Each active recursive call holds a frame on the call stack until base case 0 returns, using O(n) variable stack space S(I). Option A ignores the call stack. Option B applies when the argument halves each call, not decreases by 1. Option C overcounts stack depth.",
  },
  {
    id: "algorithm-design-and-analysis/java-lab-toolkit/array-aliasing",
    lesson: "java-lab-toolkit",
    section: "the-trap-copying-an-array",
    prompt: "After int[] copy = original; selectionSort(copy);, what happens to original?",
    options: [
      { id: "a", text: "original stays unsorted because copy is a new array" },
      { id: "b", text: "original is sorted too because both variables share one reference" },
      { id: "c", text: "Java throws an ArrayStoreException during sorting" },
      { id: "d", text: "Only original[0] changes while the rest stays unsorted" },
    ],
    correctOptionId: "b",
    explanation:
      "Assigning copy = original copies only the array reference, so both variables point to the same array in memory; use original.clone() to make a separate copy. Options A, C, and D misunderstand reference assignment in Java.",
  },
  {
    id: "algorithm-design-and-analysis/java-lab-toolkit/random-cast-trap",
    lesson: "java-lab-toolkit",
    section: "the-toolkit",
    prompt: "What does (int) Math.random() * 50 evaluate to in Java?",
    options: [
      { id: "a", text: "A random integer from 0 to 49" },
      { id: "b", text: "A random integer from 1 to 50" },
      { id: "c", text: "Always 0, because (int) casts Math.random() before multiplying" },
      { id: "d", text: "A compiler error due to missing parentheses" },
    ],
    correctOptionId: "c",
    explanation:
      "Cast (int) has higher precedence than *. Since Math.random() is in [0.0, 1.0), (int) Math.random() truncates to 0, and 0 * 50 = 0 every time. Options A and B require parentheses: (int) (Math.random() * 50). Option D is false because the expression compiles.",
  },
  {
    id: "algorithm-design-and-analysis/java-lab-toolkit/nano-vs-millis",
    lesson: "java-lab-toolkit",
    section: "the-stopwatch",
    prompt: "Why should benchmarking code compute (end - start) / 1_000_000.0 instead of dividing by 1_000_000?",
    options: [
      { id: "a", text: "Dividing by integer 1_000_000 truncates sub-millisecond durations to 0" },
      { id: "b", text: "Java refuses to divide a long by an integer literal without .0" },
      { id: "c", text: "1_000_000.0 automatically converts milliseconds into seconds" },
      { id: "d", text: "Integer division overflows 64-bit long values" },
    ],
    correctOptionId: "a",
    explanation:
      "With long / int, Java uses integer division and drops fractional milliseconds (e.g., 800,000 ns becomes 0 ms instead of 0.8 ms). Option B is false because long / int compiles. Option C is false because 10⁶ ns = 1 ms, not 1 s. Option D is false because dividing shrinks the magnitude.",
  },
  {
    id: "algorithm-design-and-analysis/java-lab-toolkit/int-sum-overflow",
    lesson: "java-lab-toolkit",
    section: "the-real-experiment",
    prompt: "Why should an array sum accumulator use long instead of int when summing 1,000,000 integers up to 10,000?",
    options: [
      { id: "a", text: "int arrays cannot hold positive integers above 10,000" },
      { id: "b", text: "long avoids 32-bit signed int overflow above 2³¹ − 1 ≈ 2.14 × 10⁹" },
      { id: "c", text: "long runs loops faster by skipping bounds checks" },
      { id: "d", text: "int throws an ArithmeticException whenever a sum exceeds 10⁹" },
    ],
    correctOptionId: "b",
    explanation:
      "The sum can reach 10¹⁰, exceeding 32-bit int's maximum of 2³¹ − 1 ≈ 2.14 × 10⁹ and silently wrapping modulo 2³²; a 64-bit long holds up to 2⁶³ − 1. Option A is false because each element fits in int. Option C is false because long does not skip bounds checks. Option D is false because Java wraps overflow without throwing an exception.",
  },
  // --- Remaining Modules 1 to 4 coverage to >= 4 questions per lesson ---
  {
    id: "algorithm-design-and-analysis/selection-and-bubble-sort/selection-swaps",
    lesson: "selection-and-bubble-sort",
    section: "analysis",
    prompt: "When memory writes are expensive, why is Selection Sort preferred over Bubble Sort on reverse-sorted data?",
    options: [
      { id: "a", text: "Selection sort makes at most n − 1 swaps, versus n(n − 1)/2 for bubble sort" },
      { id: "b", text: "Selection sort makes O(n log n) comparisons instead of O(n²)" },
      { id: "c", text: "Selection sort exits after 1 pass when data is reversed" },
      { id: "d", text: "Bubble sort allocates an O(n) temporary buffer for every pass" },
    ],
    correctOptionId: "a",
    explanation:
      "Selection sort swaps at most once per pass (at most n − 1 swaps total), while bubble sort swaps every inverted adjacent pair (n(n − 1)/2 swaps on reverse-sorted input). Option B is false because selection sort makes Θ(n²) comparisons. Option C is false because selection sort always runs n − 1 passes. Option D is false because bubble sort runs in place.",
  },
  {
    id: "algorithm-design-and-analysis/insertion-sort/guard-order",
    lesson: "insertion-sort",
    section: "the-lab-version",
    prompt: "In insertion sort's inner loop, what happens if you write while (array[j] > key && j >= 0) and insert a new minimum element?",
    options: [
      { id: "a", text: "The key lands at index 0 cleanly without errors" },
      { id: "b", text: "The loop stops one step early at index 1" },
      { id: "c", text: "It throws ArrayIndexOutOfBoundsException when j reaches -1" },
      { id: "d", text: "The sort still finishes yet loses stability" },
    ],
    correctOptionId: "c",
    explanation:
      "Java evaluates && left to right, so putting array[j] > key first reads array[-1] when j hits -1 and throws ArrayIndexOutOfBoundsException; putting j >= 0 first short-circuits safely. Options A, B, and D miss the fatal out-of-bounds read.",
  },
  {
    id: "algorithm-design-and-analysis/insertion-sort/strict-gt-stability",
    lesson: "insertion-sort",
    section: "why-its-the-best-of-the-simple-sorts",
    prompt: "What breaks if insertion sort's inner loop uses array[j] >= key instead of array[j] > key?",
    options: [
      { id: "a", text: "The output becomes unsorted on distinct integers" },
      { id: "b", text: "Stability breaks because equal keys shift past each other" },
      { id: "c", text: "The best-case complexity drops from O(n) to O(1)" },
      { id: "d", text: "The loop enters an infinite loop on duplicate keys" },
    ],
    correctOptionId: "b",
    explanation:
      "With >=, an earlier equal value shifts right so the later duplicate lands in front of it, breaking stability while still producing sorted values. Option A is false because values are still ordered. Option C is false because n − 1 comparisons still run. Option D is false because j still decrements.",
  },
  {
    id: "algorithm-design-and-analysis/merge-sort/max-merge-comparisons",
    lesson: "merge-sort",
    section: "the-merge-step",
    prompt: "At most how many comparisons are needed to merge two sorted arrays of sizes p and q?",
    options: [
      { id: "a", text: "p × q" },
      { id: "b", text: "p + q" },
      { id: "c", text: "p + q − 1" },
      { id: "d", text: "min(p, q)" },
    ],
    correctOptionId: "c",
    explanation:
      "Each comparison places at least one element into the output, and once one subarray empties the last remaining element needs no comparison, giving at most p + q − 1 comparisons. Option A counts nested pairs. Option B overcounts by 1. Option D undercounts when items alternate.",
  },
  {
    id: "algorithm-design-and-analysis/merge-sort/stability-tie-rule",
    lesson: "merge-sort",
    section: "analysis-where-n-log-n-comes-from",
    prompt: "Why does merge sort use left[i] <= right[j] rather than strict < when merging two halves?",
    options: [
      { id: "a", text: "To take from the left half on ties and preserve stability" },
      { id: "b", text: "To skip the cleanup while loops at the end" },
      { id: "c", text: "To lower auxiliary space from O(n) down to O(1)" },
      { id: "d", text: "To avoid dividing odd-length arrays unevenly" },
    ],
    correctOptionId: "a",
    explanation:
      "Elements in left appeared before elements in right originally, so choosing left[i] when left[i] == right[j] keeps equal keys in their input order (stability). Options B, C, and D are unaffected by <= vs <.",
  },
  {
    id: "algorithm-design-and-analysis/quick-sort/pointer-first-rule",
    lesson: "quick-sort",
    section: "why-right-has-to-move-first",
    prompt: "When partitioning with the first element as pivot, why must rightPointer move before leftPointer?",
    options: [
      { id: "a", text: "So the meeting slot swapped with index 0 holds a value ≤ pivot" },
      { id: "b", text: "So the left subarray ends up sorted after one pass" },
      { id: "c", text: "So quick sort uses O(1) stack frames in the worst case" },
      { id: "d", text: "So equal keys never move past each other (stability)" },
    ],
    correctOptionId: "a",
    explanation:
      "At the end, index 0 (the pivot) swaps with the meeting index. Moving rightPointer first ensures the meeting slot holds a value ≤ pivot, keeping larger values out of the left side. Option B is false because one partition does not sort subarrays internally. Options C and D are false.",
  },
  {
    id: "algorithm-design-and-analysis/quick-sort/stack-space",
    lesson: "quick-sort",
    section: "strengths-and-weaknesses",
    prompt: "What is the auxiliary call-stack space of Quick Sort in the average case vs. the worst case?",
    options: [
      { id: "a", text: "O(1) average and O(1) worst" },
      { id: "b", text: "O(log n) average and O(n) worst" },
      { id: "c", text: "O(n) average and O(n log n) worst" },
      { id: "d", text: "O(n log n) average and O(n²) worst" },
    ],
    correctOptionId: "b",
    explanation:
      "Balanced partitions produce a recursion depth of O(log n) active stack frames, while degenerate 0/(n−1) partitions create a chain of n frames (O(n) stack space). Option A forgets stack frames. Options C and D confuse total operations with active recursion depth.",
  },
  {
    id: "algorithm-design-and-analysis/quick-sort/pivot-choice",
    lesson: "quick-sort",
    section: "picking-a-better-pivot",
    prompt: "Which pivot strategy protects Quick Sort against adversarial pre-sorted inputs with O(n log n) expected time?",
    options: [
      { id: "a", text: "Always pick the first element A[low]" },
      { id: "b", text: "Always pick the last element A[high]" },
      { id: "c", text: "Pick a random element between low and high" },
      { id: "d", text: "Pick the minimum element of the subarray" },
    ],
    correctOptionId: "c",
    explanation:
      "Choosing a random pivot ensures no fixed input ordering (ascending, descending, or patterned) systematically creates 0/(n−1) splits, giving O(n log n) expected runtime. Options A and B fail on sorted data. Option D guarantees the worst-case O(n²) split.",
  },
  {
    id: "algorithm-design-and-analysis/linear-and-binary-search/overflow-midpoint",
    lesson: "linear-and-binary-search",
    section: "java-implementation",
    prompt: "Why does binary search compute mid = low + (high - low) / 2 instead of (low + high) / 2?",
    options: [
      { id: "a", text: "It avoids 32-bit int overflow when low + high exceeds 2³¹ − 1" },
      { id: "b", text: "It cuts comparisons per step from 2 down to 1" },
      { id: "c", text: "It lets binary search run on unsorted arrays" },
      { id: "d", text: "It rounds the midpoint up instead of down" },
    ],
    correctOptionId: "a",
    explanation:
      "On billion-element arrays, low + high can exceed Integer.MAX_VALUE (2³¹ − 1) and wrap negative, causing ArrayIndexOutOfBoundsException; high - low stays at most high and never overflows. Options B, C, and D are false.",
  },
  {
    id: "algorithm-design-and-analysis/linear-and-binary-search/loop-bound-trap",
    lesson: "linear-and-binary-search",
    section: "java-implementation",
    prompt: "In binary search on [10, 20] searching for 20, what happens if the loop uses while (low < high) instead of while (low <= high)?",
    options: [
      { id: "a", text: "It returns index 1 after one extra comparison" },
      { id: "b", text: "It enters an infinite loop at low = 0, high = 1" },
      { id: "c", text: "It exits when low == high == 1 and wrongly returns -1" },
      { id: "d", text: "It throws an ArrayIndexOutOfBoundsException on a[2]" },
    ],
    correctOptionId: "c",
    explanation:
      "At low = 0, high = 1, mid = 0 (10 < 20), so low becomes 1. With low < high, 1 < 1 is false, so the loop exits without checking a[1] = 20 and returns -1. Option A needs <=. Option B happens if low = mid. Option D never occurs.",
  },
  {
    id: "algorithm-design-and-analysis/euclid-gcd/smaller-first-swap",
    lesson: "euclid-gcd",
    section: "watch-it-run",
    prompt: "What happens on the first iteration when Euclid's algorithm is called as gcd(45, 210) with m < n?",
    options: [
      { id: "a", text: "It returns 45 immediately because m < n" },
      { id: "b", text: "45 mod 210 = 45, so the pair automatically swaps to (210, 45)" },
      { id: "c", text: "It enters an infinite loop unless an if (m < n) swap runs first" },
      { id: "d", text: "It divides 210 by 45 and discards 45" },
    ],
    correctOptionId: "b",
    explanation:
      "When m < n, ⌊m/n⌋ = 0 and m mod n = m, so m ← n and n ← r turn (45, 210) into (210, 45) on step 1 automatically. Option A is wrong because 45 does not divide 210. Option C is wrong because no extra swap guard is needed. Option D reverses dividend and divisor.",
  },
  {
    id: "algorithm-design-and-analysis/euclid-gcd/worst-case-fibonacci",
    lesson: "euclid-gcd",
    section: "watch-it-run",
    prompt: "Which pair of integers triggers the worst-case number of division steps in Euclid's algorithm for their size?",
    options: [
      { id: "a", text: "Two equal integers, such as (100, 100)" },
      { id: "b", text: "A power of two and 2, such as (128, 2)" },
      { id: "c", text: "Consecutive Fibonacci numbers, such as (89, 55)" },
      { id: "d", text: "A prime number and 0, such as (97, 0)" },
    ],
    correctOptionId: "c",
    explanation:
      "Consecutive Fibonacci numbers yield quotient q = 1 at every step, reducing as slowly as possible (Lamé's Theorem). Options A and B finish in 1 division; Option D finishes in 0 divisions.",
  },
  {
    id: "algorithm-design-and-analysis/euclid-gcd/time-complexity",
    lesson: "euclid-gcd",
    section: "analysis",
    prompt: "Why does Euclid's algorithm run in O(log n) time?",
    options: [
      { id: "a", text: "Every two steps reduce the arguments by at least half" },
      { id: "b", text: "It tests divisors downward from n to 1 by 2 each step" },
      { id: "c", text: "It splits an array of divisors with binary search" },
      { id: "d", text: "Modulo takes O(log n) steps only when n is prime" },
    ],
    correctOptionId: "a",
    explanation:
      "Every two division steps cut the inputs at least in half, finishing in at most 2 log₂ n steps (O(log n)). Option B takes O(n) time. Option C is false because no divisor array is built. Option D is false because the bound holds for all integers.",
  },
  {
    id: "algorithm-design-and-analysis/bfs-and-dfs/mark-on-enqueue",
    lesson: "bfs-and-dfs",
    section: "analysis",
    prompt: "In BFS, what happens if visited[w] = true is set only when w is polled from the queue instead of when w is enqueued?",
    options: [
      { id: "a", text: "Reachable vertices are skipped if they sit two hops away" },
      { id: "b", text: "The same unvisited vertex can be enqueued many times, growing queue size to O(E)" },
      { id: "c", text: "BFS visits vertices in DFS order instead of by distance" },
      { id: "d", text: "The algorithm fails to halt on acyclic trees" },
    ],
    correctOptionId: "b",
    explanation:
      "While w waits un-polled in the queue with visited[w] == false, other polled neighbors see w as unvisited and enqueue duplicate copies of it, blowing queue memory to O(E). Option A is false because nodes are still reached. Option C is false because FIFO order remains. Option D is false because trees have unique paths.",
  },
  {
    id: "algorithm-design-and-analysis/bfs-and-dfs/disconnected-components",
    lesson: "bfs-and-dfs",
    section: "disconnected-graphs-visiting-every-component",
    prompt: "A graph has two disconnected components: {0, 1, 2} and {3, 4, 5}. What happens if you run only bfs(adj, 0)?",
    options: [
      { id: "a", text: "It jumps to vertex 3 after finishing {0, 1, 2}" },
      { id: "b", text: "It visits only {0, 1, 2} and leaves {3, 4, 5} unvisited" },
      { id: "c", text: "It throws a NullPointerException when the queue empties" },
      { id: "d", text: "It loops infinitely waiting for an edge to vertex 3" },
    ],
    correctOptionId: "b",
    explanation:
      "A single BFS only reaches vertices connected by paths from vertex 0; reaching every component needs an outer loop over all vertices i = 0..n − 1 checking !visited[i]. Option A is false because BFS cannot cross missing edges. Options C and D are false because the loop exits cleanly when the queue empties.",
  },
  {
    id: "algorithm-design-and-analysis/greedy-and-mst/coin-counterexample",
    lesson: "greedy-and-mst",
    section: "when-greedy-fails",
    prompt: "Using coins {1, 3, 4} to make 6, how many coins does the greedy strategy use versus the optimal answer?",
    options: [
      { id: "a", text: "Greedy uses 2 coins (3 + 3); optimal uses 2 coins" },
      { id: "b", text: "Greedy uses 6 coins (1 × 6); optimal uses 3 coins" },
      { id: "c", text: "Greedy uses 3 coins (4 + 1 + 1); optimal uses 2 coins (3 + 3)" },
      { id: "d", text: "Greedy uses 4 coins (3 + 1 + 1 + 1); optimal uses 2 coins" },
    ],
    correctOptionId: "c",
    explanation:
      "Greedy picks the largest coin ≤ 6 (4), leaving 2, then 1 + 1 (3 coins total), while 3 + 3 uses only 2 coins. Option A gives greedy the optimal answer. Options B and D pick smaller coins than greedy chooses.",
  },
  {
    id: "algorithm-design-and-analysis/greedy-and-mst/prim-vs-kruskal-density",
    lesson: "greedy-and-mst",
    section: "analysis",
    prompt: "When is Prim's adjacency-matrix scan (Θ(V²)) faster asymptotically than Kruskal's algorithm (O(E log V))?",
    options: [
      { id: "a", text: "On sparse graphs where E = Θ(V)" },
      { id: "b", text: "On dense graphs where E = Θ(V²)" },
      { id: "c", text: "Only on trees where E = V − 1" },
      { id: "d", text: "Only when all edge weights are negative" },
    ],
    correctOptionId: "b",
    explanation:
      "On dense graphs (E = Θ(V²)), Kruskal's O(E log V) sort takes Θ(V² log V), slower by a log V factor than Prim's Θ(V²) matrix scan. On sparse graphs (Options A and C), E log V = O(V log V) beats Θ(V²). Option D affects neither complexity.",
  },
  {
    id: "algorithm-design-and-analysis/dynamic-programming/two-dp-properties",
    lesson: "dynamic-programming",
    section: "breaking-it-into-subproblems",
    prompt: "Which two properties make a problem a good fit for Dynamic Programming?",
    options: [
      { id: "a", text: "Disjoint subproblems and irrevocable choices" },
      { id: "b", text: "Overlapping subproblems and optimal substructure" },
      { id: "c", text: "Sorted input arrays and O(1) hashing" },
      { id: "d", text: "Negative weights and disconnected components" },
    ],
    correctOptionId: "b",
    explanation:
      "Dynamic programming speeds up recursion when subproblems repeat (overlapping subproblems) and an optimal solution builds from optimal subproblem solutions (optimal substructure). Option A mixes divide-and-conquer and greedy. Options C and D are unrelated.",
  },
  {
    id: "algorithm-design-and-analysis/dynamic-programming/1d-loop-direction",
    lesson: "dynamic-programming",
    section: "the-java",
    prompt: "In 1D-array 0/1 knapsack (`dp[w]`), what happens if the inner capacity loop runs forwards (`w = wt[i]` up to `W`) instead of backwards?",
    options: [
      { id: "a", text: "Item i can be picked multiple times, solving unbounded knapsack" },
      { id: "b", text: "The array throws ArrayIndexOutOfBoundsException at w = W" },
      { id: "c", text: "The runtime increases from O(nW) to O(2ⁿ)" },
      { id: "d", text: "Nothing changes; both directions compute the same answer" },
    ],
    correctOptionId: "a",
    explanation:
      "Going forwards overwrites smaller capacities dp[w - wt[i]] with item i before larger w reads them, allowing item i to be reused multiple times (unbounded knapsack). Option B is false because bounds stay in 0..W. Option C is false because loop work is still O(nW). Option D misses the overwrite bug.",
  },
  {
    id: "algorithm-design-and-analysis/dynamic-programming/pseudo-polynomial",
    lesson: "dynamic-programming",
    section: "analysis",
    prompt: "Why is O(nW) for 0/1 knapsack called pseudo-polynomial instead of truly polynomial?",
    options: [
      { id: "a", text: "It uses random sampling and is only probably correct" },
      { id: "b", text: "W grows exponentially in the number of bits k = ⌈log₂(W + 1)⌉ needed to write W" },
      { id: "c", text: "The algorithm ignores item weights above W/2" },
      { id: "d", text: "It only solves fractional knapsack instances" },
    ],
    correctOptionId: "b",
    explanation:
      "Input length for integer W is its bit count k = ⌈log₂(W + 1)⌉, so W ≈ 2ᵏ and O(nW) = O(n · 2ᵏ) is exponential in the input length. Option A is false because DP is exact. Options C and D are false.",
  },
];
