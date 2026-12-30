# Advanced Data Structures: iteration rounds

Tracks the Advanced Data Structures course through the rounds in [Build in iterations](../building-a-course.md#build-in-iterations). Each round is committed on its own, ticks its box here, and adds its report below. There is no tracking issue yet; when one is opened, commits should say `Part of #N`.

The course follows the lectures one by one. The source is a study site built from the lecture recordings, the notes and the past finals (2021, 2022, 2024) and midterms (2021, 2022). The lecturer's spoken notes appear in the lessons as Arabic and English pairs (`<DoctorNote>`, data in `src/content/advanced-data-structures/doctorNotes.ts`), and the boards are typed into `<Board>` panels. The board photos are not published, because they show a person.

Modules: **M1** Red-Black Trees (lecture 1) · **M2** B-Trees and Disk Indexes (2) · **M3** Suffix Trees (3) · **M4** Suffix Arrays (4) · **M5** Interval and Segment Trees (5) · **M6** Range Trees and Kd Trees (6) · **M7** Disjoint Sets (7) · **M8** Bloom Filters and Signature Files (8)

- [x] 1. Skeleton (whole course)
- [ ] 2. Source fidelity
  - [ ] M1
  - [ ] M2
  - [ ] M3
  - [ ] M4
  - [ ] M5
  - [ ] M6
  - [ ] M7
  - [ ] M8
- [ ] 3. Depth
  - [ ] M1
  - [ ] M2
  - [ ] M3
  - [ ] M4
  - [ ] M5
  - [ ] M6
  - [ ] M7
  - [ ] M8
- [ ] 4. Plain language
  - [ ] M1
  - [ ] M2
  - [ ] M3
  - [ ] M4
  - [ ] M5
  - [ ] M6
  - [ ] M7
  - [ ] M8
- [ ] 5. Visualizations
  - [ ] M1
  - [ ] M2
  - [ ] M3
  - [ ] M4
  - [ ] M5
  - [ ] M6
  - [ ] M7
  - [ ] M8
- [ ] 6. Practice
  - [ ] M1
  - [ ] M2
  - [ ] M3
  - [ ] M4
  - [ ] M5
  - [ ] M6
  - [ ] M7
  - [ ] M8
- [ ] 7. Connections (whole course)
- [ ] 8. Student read-through
  - [ ] M1
  - [ ] M2
  - [ ] M3
  - [ ] M4
  - [ ] M5
  - [ ] M6
  - [ ] M7
  - [ ] M8
- [ ] 9. Real readers (whole course)

## Reports

Newest last.

### Round 1, skeleton

Commits 7052b61 to a7bd793 on the `advanced-data-structures` branch.

**Built:** 26 lessons in 8 modules, each module ending with a quiz drawn from `questions.ts` (60 bank questions). Engines in `src/lib/ads/` (red-black, B-tree with letter keys, strings, intervals, geometry, sets) checked against the past papers' answers in `src/test/ads-structures.test.ts`. Visualizers in `AdsVisualizers.tsx`: red-black and B-tree steppers, trie and suffix tree, prefix doubling, the Burrows-Wheeler explorer, interval tree search, segment tree with attached inputs, range sum/min tree, Kd plane, union-find forest, Bloom filter, extendible hashing. All 76 doctor's notes are placed, each once, and a course test checks that. Every past-paper question on file appears as practice in its lesson (multiple choice as `<Quiz practice>`, written ones as `<ModelAnswer>`). Registered in paths (algorithms path and track, prerequisites Data Structures and Advanced Algorithms), tools (database indexes, autocomplete), a glyph and the README.

**Removed from the source:** the 8-day study plan, the "where are you now" checks, flashcards and mastery checks (their good examples were folded into the lessons and quizzes), and every name of the lecturer, the university and the course code.

**Found but not fixed:**
- The range tree's GetSuccessor example (the values 1 to 17) is described in words and a board panel; it has no visualizer yet (round 5). The same for the range tree's x-tree and associated trees.
- Some scanned exam answers differ from what the engines compute (midterm 2021 Q7 to Q9, midterm 2022 Q2 and Q3, midterm 2022 Q7 "B (6-7-8)"). The lessons follow the engines; round 2 should recheck each against the lecture rules.
- No past paper asks about the Burrows-Wheeler transform or signature files, so their questions are practice in the style of the others, and say so.
- The source has no material on external sorting or treaps, which appear in the course's topic list photo; nothing was written for them.

**Not checked:** no browser check at phone width or in dark mode (round 5). Lint has 0 errors; the Windows-only baseline failures (8 preview fixtures, 2 line-ending question-bank checks, external-images) are unchanged.
