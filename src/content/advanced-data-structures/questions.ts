/* Question bank for this course. Ids are permanent: review history is keyed by them.
   Format and rules: docs/exams.md. Calculation answers were worked by the engines in
   src/lib/ads/, which src/test/ads-structures.test.ts checks against past exam answers. */

import type { Question } from "@/lib/questions";

const L = "advanced-data-structures";

export const questions: Question[] = [
  /* ---------------- Red-Black Trees ---------------- */
  {
    id: `${L}/red-black-rules-and-height/why-red`,
    quiz: "red-black-quiz",
    lesson: "red-black-rules-and-height",
    section: "why-red-nodes-are-allowed",
    prompt: "Why does a red-black tree allow red nodes at all?",
    options: [
      { id: "a", text: "With only black nodes, rule 4 would force a perfectly full tree, which exists only for 1, 3, 7, 15, … nodes" },
      { id: "b", text: "Red nodes mark keys that have been deleted" },
      { id: "c", text: "Red nodes make search faster than in a plain binary search tree" },
      { id: "d", text: "Red nodes are needed so that the root can be black" },
    ],
    correctOptionId: "a",
    explanation: "If every node were black, every path from the root would have the same length, so only full trees with 2^k − 1 nodes would qualify. Red nodes don't count toward black height, which relaxes that, and rule 3 keeps the relaxation small. Deleted keys are simply removed, and search is a plain BST search.",
  },
  {
    id: `${L}/red-black-rules-and-height/height-bound`,
    quiz: "red-black-quiz",
    lesson: "red-black-rules-and-height",
    section: "proving-the-height-is-logarithmic",
    prompt: "A red-black tree holds n = 63 keys. What is the largest height the lemma allows?",
    options: [
      { id: "a", text: "6" },
      { id: "b", text: "12" },
      { id: "c", text: "63" },
      { id: "d", text: "7" },
    ],
    correctOptionId: "b",
    explanation: "H ≤ 2 log₂(n + 1) = 2 log₂ 64 = 2 · 6 = 12. 6 is the height of a perfectly balanced tree, which is the best case, not the bound; the factor 2 comes from red nodes that can sit between the black ones.",
  },
  {
    id: `${L}/red-black-rules-and-height/proposition`,
    quiz: "red-black-quiz",
    lesson: "red-black-rules-and-height",
    section: "proving-the-height-is-logarithmic",
    prompt: "In the induction proof that N(x) ≥ 2^B(x) − 1, why is each child's black height at least B(x) − 1?",
    options: [
      { id: "a", text: "Because a child has the same height as its parent" },
      { id: "b", text: "Because a child is B(x) if it is red and B(x) − 1 if it is black" },
      { id: "c", text: "Because every child is black" },
      { id: "d", text: "Because sentinels have black height 1" },
    ],
    correctOptionId: "b",
    explanation: "A red child adds no black node on the way down, so its black height equals its parent's; a black child accounts for one of the parent's black nodes. Children are strictly shorter than the parent, which is what lets the induction on H(x) apply.",
  },
  {
    id: `${L}/red-black-insertion/uncle-first`,
    quiz: "red-black-quiz",
    lesson: "red-black-insertion",
    section: "the-four-cases",
    prompt: "A new red node's parent is red and its uncle is red. What does the repair do?",
    options: [
      { id: "a", text: "A single rotation at the grandparent" },
      { id: "b", text: "A double rotation, then stop" },
      { id: "c", text: "Recolor the parent and uncle black and the grandparent red, then check again from the grandparent" },
      { id: "d", text: "Color the new node black" },
    ],
    correctOptionId: "c",
    explanation: "A red uncle is Case 1 or Case 2: recoloring only. It can create two reds one level higher, so the check continues from the grandparent. Rotations are for a black uncle, and coloring the new node black would break rule 4.",
  },
  {
    id: `${L}/red-black-insertion/m22-block`,
    quiz: "red-black-quiz",
    lesson: "red-black-insertion",
    section: "past-exam-practice",
    prompt: "Insert 3, 2, 1, 4, 5 into an empty red-black tree. Which nodes are red, as (key, distance from the root)?",
    options: [
      { id: "a", text: "(1,1), (5,2)" },
      { id: "b", text: "(5,2)" },
      { id: "c", text: "(3,1), (5,2)" },
      { id: "d", text: "(3,2), (5,2)" },
    ],
    correctOptionId: "d",
    explanation: "3, 2, 1 is a straight line, so Case 4 makes 2 the black root with red 1 and 3. Inserting 4 under red 3 with red uncle 1 is Case 2: 1 and 3 black, 2 red then black as the root. Inserting 5 under red 4 with a black sentinel uncle, in a straight line: Case 4 rotates at 3, so 4 is black with red children 3 and 5, both at distance 2.",
    difficulty: 2,
  },
  {
    id: `${L}/red-black-deletion/removed-node`,
    quiz: "red-black-quiz",
    lesson: "red-black-deletion",
    section: "which-node-is-really-removed",
    prompt: "You delete a key whose node has two children. Whose color decides whether the tree needs repair?",
    options: [
      { id: "a", text: "The node that held the key" },
      { id: "b", text: "The node that held the immediate predecessor, which is physically removed" },
      { id: "c", text: "The root" },
      { id: "d", text: "The sibling of the deleted node" },
    ],
    correctOptionId: "b",
    explanation: "The key is overwritten by its predecessor, and the predecessor's node is the one that leaves the tree. If that node was red, no black count changes. The sibling matters later, to choose a case, but only once there is a double black.",
  },
  {
    id: `${L}/red-black-deletion/case-order`,
    quiz: "red-black-quiz",
    lesson: "red-black-deletion",
    section: "the-four-cases",
    prompt: "The double-black node's sibling is black and both of the sibling's children are red. Which case does the course use?",
    options: [
      { id: "a", text: "Case 2: color the sibling red and move up" },
      { id: "b", text: "Case 3: double rotation, the inner child moves up" },
      { id: "c", text: "Case 4: single rotation, the sibling moves up" },
      { id: "d", text: "Case 1: rotate at the parent" },
    ],
    correctOptionId: "b",
    explanation: "Case 3 only needs the inner child to be red; the other child's color doesn't matter, so it is checked first. Case 4 is for when only the outer child is red. Case 2 needs both children black and Case 1 a red sibling.",
  },
  {
    id: `${L}/red-black-deletion/case-2-stops`,
    quiz: "red-black-quiz",
    lesson: "red-black-deletion",
    section: "the-four-cases",
    prompt: "In Case 2 the extra black moves up to the parent. When does the repair stop there?",
    options: [
      { id: "a", text: "Never; Case 2 always reaches the root" },
      { id: "b", text: "When the parent is red: it becomes black and absorbs the extra black" },
      { id: "c", text: "When the parent is black" },
      { id: "d", text: "When the sibling was red" },
    ],
    correctOptionId: "b",
    explanation: "A red parent turned black uses up the extra black. A black parent becomes double black and the cases continue one level up, at most to the root, which is O(log n) steps. A red sibling is Case 1, not Case 2.",
  },
];
