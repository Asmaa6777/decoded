/* Question bank for this course. Ids are permanent: review history is keyed by them.
   Format and rules: docs/exams.md. */

import type { Question } from "@/lib/questions";

const L = "the-exam-mind";

export const questions: Question[] = [
  /* ---------------- The Strategy ---------------- */
  {
    id: `${L}/the-problem-with-how-you-study/familiarity-vs-recall`,
    lesson: "the-problem-with-how-you-study",
    section: "studying-that-feels-productive",
    difficulty: 1,
    prompt: "Rereading notes and highlighting feel productive. What do they build, and what does an exam require?",
    options: [
      { id: "a", text: "They build recall; exams need familiarity" },
      { id: "b", text: "They build familiarity; exams need recall" },
      { id: "c", text: "They train both recall and recognition equally" },
      { id: "d", text: "They train recall on definitions, while problems need practice" },
    ],
    correctOptionId: "b",
    explanation:
      "Rereading makes material look familiar, so your brain recognizes it when the notes are open. An exam requires recall: pulling answers from memory onto a blank page without cues. Claiming rereading builds recall reverses the two ideas, saying it trains both equally misses that rereading skips the search step, and saying it builds recall on definitions confuses recognition with recall.",
  },
  {
    id: `${L}/the-problem-with-how-you-study/forgetting-curve`,
    lesson: "the-problem-with-how-you-study",
    section: "why-memory-fades",
    difficulty: 1,
    prompt: "What does Ebbinghaus's forgetting curve show about material you learn and never review?",
    options: [
      { id: "a", text: "Memory loss happens at a steady, linear pace over several weeks" },
      { id: "b", text: "You hold most details for a week before memory drops all at once" },
      { id: "c", text: "Loss is steepest right away, dropping roughly half in an hour" },
      { id: "d", text: "Loss stays slow on day one and speeds up mainly during exam week" },
    ],
    correctOptionId: "c",
    explanation:
      "The forgetting curve drops fastest right after learning: roughly half of new material fades within the first hour without review, and only about 30 percent remains the next day. A steady linear decline misses that sharp initial drop, holding everything for a week ignores how fast fragile traces fade, and slow day-one loss gets the timing backward.",
  },
  {
    id: `${L}/the-problem-with-how-you-study/retrieval`,
    lesson: "the-problem-with-how-you-study",
    section: "how-memory-builds-recall",
    difficulty: 1,
    prompt: "Which study activity is an example of retrieval practice?",
    options: [
      { id: "a", text: "Solving practice problems with the answer sheet open beside you" },
      { id: "b", text: "Copying lecture slides neatly into a color-coded summary book" },
      { id: "c", text: "Rereading highlighted definitions until every page looks clear" },
      { id: "d", text: "Closing your notes and writing out what you remember from scratch" },
    ],
    correctOptionId: "d",
    explanation:
      "Retrieval practice means pulling answers from memory without looking at notes or solutions, which strengthens the path back to that memory. Keeping the answer sheet open, copying slides, and rereading highlighted pages all keep the answers in front of your eyes, so your brain skips the search step.",
  },
  {
    id: `${L}/the-problem-with-how-you-study/spacing`,
    lesson: "the-problem-with-how-you-study",
    section: "how-memory-builds-recall",
    difficulty: 1,
    prompt: "You have six total hours to study a challenging topic. Which approach follows the spacing principle?",
    options: [
      { id: "a", text: "Two hours on each of three separate days" },
      { id: "b", text: "Six hours in one sitting the night before the exam" },
      { id: "c", text: "Six hours in one sitting a full week before the exam" },
      { id: "d", text: "One hour, six times across a single afternoon" },
    ],
    correctOptionId: "a",
    explanation:
      "Spaced repetition spreads study sessions across multiple days, allowing sleep cycles to consolidate memories between sessions. Putting all six hours on the night before, a week earlier in one block, or into six passes on a single afternoon skips sleep consolidation between study passes.",
  },
  {
    id: `${L}/the-problem-with-how-you-study/memory-consolidation`,
    lesson: "the-problem-with-how-you-study",
    section: "how-memory-builds-recall",
    difficulty: 2,
    prompt: "Why does spreading six hours of study over three days produce stronger recall than doing all six hours in one afternoon?",
    options: [
      { id: "a", text: "One long afternoon keeps ideas in short-term memory so sleep stores them faster" },
      { id: "b", text: "Sleep between sessions consolidates memory, and slight fading forces harder recall" },
      { id: "c", text: "Studying in one afternoon builds deeper focus than splitting across short days" },
      { id: "d", text: "Three short days feel easier because you recognize each page right away" },
    ],
    correctOptionId: "b",
    explanation:
      "Memory consolidation moves new memories into long-term storage mostly during sleep, and slight forgetting between days forces real retrieval effort that signals the material matters. Keeping ideas fresh in one long afternoon gives you fewer sleep cycles and leaves each pass too easy, one-afternoon focus still lacks repeated consolidation, and immediate recognition on the page is not spaced recall.",
  },
  {
    id: `${L}/the-problem-with-how-you-study/failed-retrieval`,
    lesson: "the-problem-with-how-you-study",
    section: "how-memory-builds-recall",
    difficulty: 2,
    prompt: "During self-testing, you try to recall a formula from memory, fail, and look up the answer right away. How does that failed attempt affect learning?",
    options: [
      { id: "a", text: "It adds no value because only successful recalls strengthen memory" },
      { id: "b", text: "It helps retention because searching primes related ideas for the fix" },
      { id: "c", text: "It harms retention by locking your wrong guess into long-term memory" },
      { id: "d", text: "It trains hesitation that makes you blank again on the same formula" },
    ],
    correctOptionId: "b",
    explanation:
      "Even a failed search activates related ideas and marks the exact missing piece, so checking the answer right away binds the correction to that cue. Saying failed recalls add no value misses that searching primes memory, and claiming it locks in a wrong guess or trains blanking ignores that immediate feedback overwrites the miss.",
  },
  {
    id: `${L}/the-problem-with-how-you-study/fluency-illusion`,
    lesson: "the-problem-with-how-you-study",
    section: "why-you-keep-studying-the-wrong-way",
    difficulty: 1,
    prompt: "After reading a clear chapter three times, a student feels confident they mastered it, then blanks on the exam. What explains that false confidence?",
    options: [
      { id: "a", text: "Negativity bias makes students forget familiar concepts once a test begins" },
      { id: "b", text: "Spaced repetition weakened the chapter because three passes were too slow" },
      { id: "c", text: "Retroactive interference erased earlier paragraphs while finishing the chapter" },
      { id: "d", text: "The fluency illusion makes smooth reading feel like recall without testing" },
    ],
    correctOptionId: "d",
    explanation:
      "The fluency illusion happens when easy, smooth reading tricks you into feeling confident without testing whether you can produce the answer on a blank page. Negativity bias describes post-exam worry over missed questions, spaced repetition strengthens recall across days instead of weakening it, and retroactive interference happens when fresh last-minute reading disrupts older memories.",
  },
  {
    id: `${L}/the-one-week-plan/map`,
    lesson: "the-one-week-plan",
    section: "build-a-subject-map",
    difficulty: 1,
    prompt: "Why should a student build a one-page subject map before opening lecture slides?",
    options: [
      { id: "a", text: "So you can jump straight to memorizing formulas on page one" },
      { id: "b", text: "To fit every equation and proof onto one sheet for quick reading" },
      { id: "c", text: "To see how topics connect and free working memory for details" },
      { id: "d", text: "To decide which topics to study based on how interesting they look" },
    ],
    correctOptionId: "c",
    explanation:
      "A subject map shows the main topic clusters and exam weights up front, freeing working memory to focus on details instead of guessing how topics fit together. Jumping straight to formulas on page one leads to blind sequential reading, packing every proof onto one page turns the map into a formula sheet, and picking topics by interest ignores past exam weight.",
  },
  {
    id: `${L}/the-one-week-plan/working-memory-dual-task`,
    lesson: "the-one-week-plan",
    section: "build-a-subject-map",
    difficulty: 2,
    prompt: "A student starts finals week on Slide 1 of Lecture 1 and reads sequentially for hours without mapping the course first. What goes wrong?",
    options: [
      { id: "a", text: "You spend too much time sorting past papers before opening any notes" },
      { id: "b", text: "Working memory burns space guessing how formulas fit an unseen syllabus" },
      { id: "c", text: "Early lectures reinforce later ones, so you finish faster than planned" },
      { id: "d", text: "You skip retrieval practice only if you also highlight slides while reading" },
    ],
    correctOptionId: "b",
    explanation:
      "Working memory holds only a few items at a time. Without a subject map, you burn mental energy guessing how isolated formulas connect to the rest of the course and how much work remains. Spending too long on past papers describes over-planning instead of reading from slide one, finishing faster gets unmapped reading backward, and passive slide reading already skips retrieval practice with or without a highlighter.",
  },
  {
    id: `${L}/the-one-week-plan/explain-out-loud`,
    lesson: "the-one-week-plan",
    section: "build-a-subject-map",
    difficulty: 1,
    prompt: "When trying the Feynman test on a topic, you keep repeating slide titles and technical terms without explaining what the idea does. What should you conclude?",
    options: [
      { id: "a", text: "You found a clear gap in understanding that needs targeted study" },
      { id: "b", text: "The topic is too mathematical to describe in plain language" },
      { id: "c", text: "You should memorize the textbook definition word for word first" },
      { id: "d", text: "You know the concept, and reading solved examples will bring it back" },
    ],
    correctOptionId: "a",
    explanation:
      "The Feynman test exposes gaps by forcing plain-language explanation: stumbling over technical words shows you recognize labels without grasping how the idea works. Claiming a topic cannot be explained plainly avoids testing understanding, memorizing word-for-word definitions swaps understanding for copying, and reading solved examples relies on recognition instead of recall.",
  },
  {
    id: `${L}/the-one-week-plan/exam-order`,
    lesson: "the-one-week-plan",
    section: "plan-the-seven-day-week",
    difficulty: 2,
    prompt: "Operating Systems is first on Monday, Computer Networks is second on Wednesday, and Discrete Mathematics is huge and scheduled last on Friday. How should you plan the weekend before?",
    options: [
      { id: "a", text: "Start with Networks if it is your favorite subject so you build momentum" },
      { id: "b", text: "Spend the entire weekend on Discrete Mathematics because it is largest" },
      { id: "c", text: "Give main blocks to Operating Systems, plus 60-90 min on Discrete Mathematics" },
      { id: "d", text: "Rotate all three subjects every thirty minutes in fixed order all weekend" },
    ],
    correctOptionId: "c",
    explanation:
      "Rule 2 plans backward from the calendar so the earliest exam (Operating Systems) gets primary focus, while Rule 3 slices 60 to 90 minutes a day for the large Friday exam so it gets multiple sleep cycles. Starting with a favorite subject ignores exam dates, spending the whole weekend on Friday's exam risks failing Monday's test, and 30-minute rotations split focus without building depth on Monday's exam.",
  },
  {
    id: `${L}/the-one-week-plan/prioritize`,
    lesson: "the-one-week-plan",
    section: "plan-the-seven-day-week",
    difficulty: 1,
    prompt: "You are short on time for an exam. Which topic belongs at the very top of your study checklist, and which belongs at the bottom?",
    options: [
      { id: "a", text: "Top: topics you find easiest; bottom: hard topics from past papers" },
      { id: "b", text: "Top: topics from Week 1 of class; bottom: topics from the final week" },
      { id: "c", text: "Top: frequent topics you know well; bottom: weak topics you find hard" },
      { id: "d", text: "Top: frequent topics where you are weak; bottom: rare solid topics" },
    ],
    correctOptionId: "d",
    explanation:
      "Rule 4 ranks topics by exam frequency and personal weakness so your hours go where most points are won or lost. Picking easiest topics or Week 1 lectures ignores past exam patterns and current gaps, and putting frequent topics you already know first wastes hours that should fix weak frequent ones.",
  },
  {
    id: `${L}/the-one-week-plan/exam-week-scheduling`,
    lesson: "the-one-week-plan",
    section: "plan-the-seven-day-week",
    difficulty: 2,
    prompt: "Why does the seven-day schedule give a huge Friday exam 60 to 90 minutes a day starting on Monday instead of waiting until Wednesday afternoon?",
    options: [
      { id: "a", text: "One long Monday session covers the Friday syllabus so Wednesday stays free" },
      { id: "b", text: "Daily slices give hard topics multiple nights of sleep consolidation" },
      { id: "c", text: "Waiting until Wednesday saves energy without hurting Friday's recall" },
      { id: "d", text: "Daily slices let you memorize Friday's formulas in one pass per topic" },
    ],
    correctOptionId: "b",
    explanation:
      "Large conceptual or proof-heavy courses need repeated retrieval across multiple sleep cycles to stick. Starting 60 to 90 minutes a day on Monday builds several nights of consolidation before Friday arrives. One long session cannot consolidate a large syllabus, waiting until Wednesday forces a late two-day cram, and memorizing formulas in one pass skips spaced review.",
  },
  {
    id: `${L}/the-one-week-plan/phone`,
    lesson: "the-one-week-plan",
    section: "protect-your-study-environment",
    difficulty: 1,
    prompt: "You put your phone face down on silent on your desk while solving practice problems. What happens to your focus?",
    options: [
      { id: "a", text: "Seeing the phone triggers an urge to check it, draining working memory" },
      { id: "b", text: "Your focus stays intact as long as you keep notifications silent" },
      { id: "c", text: "Only picking up the phone to reply to a message breaks concentration" },
      { id: "d", text: "A silenced phone only distracts you if the screen lights up with alerts" },
    ],
    correctOptionId: "a",
    explanation:
      "Research shows that a phone in your field of view draws on working memory to resist the urge to check it, shrinking your available mental space. Keeping notifications silent, leaving the phone untouched, and waiting for a lit screen all miss that visual presence alone drains focus.",
  },
  {
    id: `${L}/the-one-week-plan/attentional-residue`,
    lesson: "the-one-week-plan",
    section: "protect-your-study-environment",
    difficulty: 2,
    prompt: "You pause a hard derivation for ten seconds to read a message on your phone, then go right back to your notes. What happens over the next few minutes?",
    options: [
      { id: "a", text: "Your focus snaps back right away because you did not reply" },
      { id: "b", text: "You lose only the ten seconds you spent reading the notification" },
      { id: "c", text: "It gives working memory a short break so you spot errors faster" },
      { id: "d", text: "Part of your attention stays stuck on the message, dividing focus" },
    ],
    correctOptionId: "d",
    explanation:
      "Switching to a notification leaves attentional residue: part of your attention stays stuck on the message after you return to work, splitting working memory. Snapping back immediately or losing only ten seconds wrongly assumes attention switches with zero carryover cost, and breaking mid-derivation adds clutter instead of refreshing working memory.",
  },
  {
    id: `${L}/the-one-week-plan/night-before`,
    lesson: "the-one-week-plan",
    section: "what-to-do-the-night-before",
    difficulty: 1,
    prompt: "At 10:30 p.m. the night before an exam, you notice an unstudied topic on the syllabus. What is the best move?",
    options: [
      { id: "a", text: "Write the topic down, accept the gap, and sleep at your normal bedtime" },
      { id: "b", text: "Stay up two extra hours learning the missed chapter for partial credit" },
      { id: "c", text: "Set your alarm for 5:00 a.m. to cram the new chapter before breakfast" },
      { id: "d", text: "Spend 90 minutes skimming slides in bed so you see it before sleeping" },
    ],
    correctOptionId: "a",
    explanation:
      "Cramming a brand-new chapter late at night creates weak, tangled memories and steals the deep sleep needed to consolidate everything you already studied. Writing the topic down stops bedtime worrying and protects recall across the whole exam. Staying up late, waking at 5:00 a.m., or skimming slides in bed all trade essential sleep for fragile cramming that hurts performance on the rest of the paper.",
  },

  /* ---------------- The Execution ---------------- */
  {
    id: `${L}/stress-and-anxiety/blank-mind`,
    lesson: "stress-and-anxiety",
    section: "how-stress-blocks-recall",
    difficulty: 1,
    prompt: "Your mind suddenly goes blank on an exam problem you studied thoroughly yesterday. What is happening in your brain?",
    options: [
      { id: "a", text: "Acute stress has erased the memory from long-term storage" },
      { id: "b", text: "You only felt familiarity yesterday and never stored the steps" },
      { id: "c", text: "Stress hormones overloaded the prefrontal cortex, blocking recall" },
      { id: "d", text: "Working memory is permanently full from earlier exam questions" },
    ],
    correctOptionId: "c",
    explanation:
      "Blanking is a temporary block, not erased memory: heavy stress hormones overload the prefrontal cortex and shift control toward the amygdala, stopping you from pulling out what you know. Stored knowledge stays intact in long-term memory, sudden stress blanking still happens on well-practiced material, and working memory clears as soon as you shift attention.",
  },
  {
    id: `${L}/stress-and-anxiety/yerkes-dodson`,
    lesson: "stress-and-anxiety",
    section: "balancing-extremes-of-anxiety",
    difficulty: 1,
    prompt: "According to the Yerkes-Dodson curve, how does stress affect exam performance?",
    options: [
      { id: "a", text: "Higher stress keeps pushing performance up as long as you stay focused" },
      { id: "b", text: "Even slight nervousness lowers focus and reduces recall right away" },
      { id: "c", text: "Stress levels make little difference once you begin writing answers" },
      { id: "d", text: "Performance follows an inverted U, peaking at moderate alertness" },
    ],
    correctOptionId: "d",
    explanation:
      "The Yerkes-Dodson curve is an inverted U where moderate urgency sharpens focus without overwhelming the prefrontal cortex. Pushing stress higher forever ignores collapse under heavy panic, claiming any nervousness hurts recall misses that too little alertness leaves you tired, and saying stress makes no difference ignores how stress hormones affect working memory.",
  },
  {
    id: `${L}/stress-and-anxiety/task-complexity`,
    lesson: "stress-and-anxiety",
    section: "balancing-extremes-of-anxiety",
    difficulty: 2,
    prompt: "How does task difficulty change where your performance peaks on the Yerkes-Dodson curve?",
    options: [
      { id: "a", text: "Complex proofs need high adrenaline to sharpen analytical thinking" },
      { id: "b", text: "Multi-step reasoning tasks peak at lower stress before focus slips" },
      { id: "c", text: "Task difficulty has no effect; every task peaks at the same level" },
      { id: "d", text: "Simple physical tasks break down under stress faster than code tracing" },
    ],
    correctOptionId: "b",
    explanation:
      "Complex mental tasks depend heavily on working memory in the prefrontal cortex, which weakens early when stress hormones climb, so their peak sits at a lower stress level. High adrenaline surges trigger blanking on proofs, claiming all tasks peak together ignores working-memory limits, and simple physical tasks tolerate higher activation than multi-step reasoning.",
  },
  {
    id: `${L}/stress-and-anxiety/arousal-reframe`,
    lesson: "stress-and-anxiety",
    section: "balancing-extremes-of-anxiety",
    difficulty: 1,
    prompt: "Five minutes before an exam starts, your heart beats faster and your hands feel cold. What is the best way to interpret those signals?",
    options: [
      { id: "a", text: "Treat them as your body delivering oxygen and fuel so you can focus" },
      { id: "b", text: "Treat them as a sign of panic and try to suppress every sensation" },
      { id: "c", text: "Take fast, deep chest breaths until your heart rate drops to normal" },
      { id: "d", text: "Open your summary sheet to calm down with one last quick check" },
    ],
    correctOptionId: "a",
    explanation:
      "Normal physical activation prepares your brain to focus; labeling it as panic creates a fear loop that pushes you past the Yerkes-Dodson peak. Fighting the sensations feeds that fear loop, fast chest breaths cause hyperventilation and dizziness, and opening notes minutes before the start risks spotting an uncertain formula right before doors open.",
  },
  {
    id: `${L}/stress-and-anxiety/negativity-bias`,
    lesson: "stress-and-anxiety",
    section: "negativity-bias",
    difficulty: 1,
    prompt: "You answer nineteen questions smoothly and struggle with one, yet on the walk home you feel sure you failed. Why does memory distort your estimate?",
    options: [
      { id: "a", text: "The fluency illusion hides correct steps once you leave the exam room" },
      { id: "b", text: "Attentional residue makes the missed problem erase the rest of the paper" },
      { id: "c", text: "Memory consolidation drops routine answers during the walk home" },
      { id: "d", text: "Negativity bias flags missed problems loudly while smooth wins fade" },
    ],
    correctOptionId: "d",
    explanation:
      "Negativity bias weights threats and errors heavily while leaving routine successes quiet in memory, so one stuck question feels larger than nineteen smooth ones. The fluency illusion happens when rereading notes feels like mastery, attentional residue describes split focus after checking notifications, and memory consolidation stabilizes memories during sleep instead of erasing them on the walk home.",
  },
  {
    id: `${L}/stress-and-anxiety/unfamiliar-question`,
    lesson: "stress-and-anxiety",
    section: "i-have-never-seen-this-before",
    difficulty: 2,
    prompt: "Early in an exam, you meet a question that looks completely unfamiliar. What should you do?",
    options: [
      { id: "a", text: "Name the topic in 30 seconds, mark it at 60 seconds, and return later" },
      { id: "b", text: "Stay on the problem for fifteen minutes until you derive a full answer" },
      { id: "c", text: "Skip straight to the next page without noting the topic or given values" },
      { id: "d", text: "Write a quick guess right away and cross the problem off your list" },
    ],
    correctOptionId: "a",
    explanation:
      "Exams mix baseline, intermediate, and stretch questions. Triage protects your time and working memory by capturing quick topic clues in 30 seconds, stopping at 60 seconds of work if no path opens, earning easier points elsewhere, and returning later with calmer focus. Spending fifteen minutes burns clock early, skipping without notes loses setup clues, and crossing it off throws away points you could recover.",
  },
  {
    id: `${L}/stress-and-anxiety/triage-protocol`,
    lesson: "stress-and-anxiety",
    section: "i-have-never-seen-this-before",
    difficulty: 2,
    prompt: "During an exam, you spot a promising path on a tough problem, start writing, and hit a dead end for two minutes. According to the triage plan, what is the right move?",
    options: [
      { id: "a", text: "Keep pushing on the same derivation since you already spent two minutes" },
      { id: "b", text: "Stop to write a quick summary of the whole chapter to jog your memory" },
      { id: "c", text: "Circle the question, earn easier points elsewhere, and come back later" },
      { id: "d", text: "Cross out the question completely and avoid spending extra time on it" },
    ],
    correctOptionId: "c",
    explanation:
      "Even after you start writing, hitting a dead end for two minutes means it is time to circle the question, earn straightforward points across the paper, and return later. Pushing endlessly wastes minutes needed elsewhere, summarizing a whole chapter burns exam time on unrelated notes, and crossing out the problem gives up partial credit you could recover at the end.",
  },
  {
    id: `${L}/stress-and-anxiety/physiological-sigh`,
    lesson: "stress-and-anxiety",
    section: "how-to-calm-down-and-recover",
    difficulty: 1,
    prompt: "Anxiety spikes at your desk mid-exam. Which breathing pattern activates your parasympathetic calming brake fastest?",
    options: [
      { id: "a", text: "Holding one deep breath for thirty seconds to reset your pulse" },
      { id: "b", text: "Taking rapid, deep chest breaths to bring in extra oxygen" },
      { id: "c", text: "Two inhales through the nose followed by one long mouth exhale" },
      { id: "d", text: "Taking short, quick breaths through your mouth while reading ahead" },
    ],
    correctOptionId: "c",
    explanation:
      "Two or three physiological sighs use a double nasal inhale and a long six-to-eight-second exhale to activate the parasympathetic brake silently at your desk. Holding one breath adds strain without triggering the exhale brake, while rapid chest breaths or short mouth breaths cause hyperventilation, lowering carbon dioxide and causing dizziness.",
  },
  {
    id: `${L}/stress-and-anxiety/physiological-sigh-mechanism`,
    lesson: "stress-and-anxiety",
    section: "how-to-calm-down-and-recover",
    difficulty: 2,
    prompt: "Why does the physiological sigh calm your body faster than taking rapid, deep chest breaths?",
    options: [
      { id: "a", text: "Rapid chest breaths slow your heart rate too fast and make you sleepy" },
      { id: "b", text: "The second inhale opens air sacs, and the long exhale slows your heart" },
      { id: "c", text: "Short inhales clear cortisol from your bloodstream in twenty seconds" },
      { id: "d", text: "Exhaling quickly raises blood pressure so more fuel reaches the brain" },
    ],
    correctOptionId: "b",
    explanation:
      "A second sharp inhale opens tiny air sacs (alveoli) to clear carbon dioxide cleanly, while the slow six-to-eight-second exhale stimulates the vagus nerve to slow your heart rate. Rapid chest breaths speed up panic and dizziness instead of causing sleepiness, cortisol takes over an hour to clear, and calm exhales lower blood pressure instead of raising it.",
  },
  {
    id: `${L}/exam-day/sleep`,
    lesson: "exam-day",
    section: "sleep-is-not-optional",
    difficulty: 1,
    prompt: "Why does getting a full night of sleep protect exam performance better than staying up late to study?",
    options: [
      { id: "a", text: "Extra late-night study hours easily replace two or three hours of sleep" },
      { id: "b", text: "Coffee cleanly substitutes for missing sleep cycles on a three-hour exam" },
      { id: "c", text: "Sleep locks in only brand-new formulas you read right before bedtime" },
      { id: "d", text: "Deep sleep consolidates memories, clears adenosine, and restores fuel" },
    ],
    correctOptionId: "d",
    explanation:
      "Deep sleep locks in what you studied, flushes accumulated adenosine (sleep pressure), and refills energy stores in the prefrontal cortex for multi-step reasoning and error checking. Extra late-night study cannot offset depleted working memory, coffee blocks sleep signals without restoring brain fuel, and sleep consolidates study sessions from across the whole week.",
  },
  {
    id: `${L}/exam-day/adenosine-caffeine`,
    lesson: "exam-day",
    section: "sleep-is-not-optional",
    difficulty: 2,
    prompt: "If you slept only four hours before an exam, why does drinking extra energy drinks fail to restore full focus?",
    options: [
      { id: "a", text: "Caffeine blocks adenosine sensors without clearing it or adding fuel" },
      { id: "b", text: "Caffeine speeds up sleep consolidation so fast that old formulas collide" },
      { id: "c", text: "Extra caffeine drops alertness to the tired side of the inverted-U curve" },
      { id: "d", text: "Caffeine flushes adenosine so fast that your prefrontal cortex runs empty" },
    ],
    correctOptionId: "a",
    explanation:
      "Caffeine masks tiredness by plugging adenosine receptors without restoring depleted brain fuel, and extra doses combine with exam adrenaline to push you past the Yerkes-Dodson peak into shaking and scattered focus. Caffeine does not speed up sleep consolidation, acts as a stimulant so it pushes alertness higher instead of lower, and blocks receptors without clearing adenosine.",
  },
  {
    id: `${L}/exam-day/morning-notes`,
    lesson: "exam-day",
    section: "stop-studying-an-hour-before",
    difficulty: 1,
    prompt: "Why does flipping through summary notes in the final hour before an exam usually lower your performance?",
    options: [
      { id: "a", text: "Reviewing any material on exam day violates spaced repetition" },
      { id: "b", text: "Last-minute notes erase long-term memory from earlier weeks" },
      { id: "c", text: "Spotting shaky details spikes cortisol and tires working memory early" },
      { id: "d", text: "Calm pre-exam reading keeps your heart rate too low to focus well" },
    ],
    correctOptionId: "c",
    explanation:
      "Last-minute skimming surfaces uncertain details that trigger a cortisol surge lasting over an hour, drains working memory before the timer starts, and adds interfering clutter. Light review earlier in the day does not break spacing, old long-term memories stay intact unless temporarily masked by interference, and last-minute skimming raises stress instead of lowering heart rate.",
  },
  {
    id: `${L}/exam-day/proactive-interference`,
    lesson: "exam-day",
    section: "stop-studying-an-hour-before",
    difficulty: 2,
    prompt: "Ten minutes before an exam, you skim an unfamiliar edge case in your notes and then struggle to recall the main rule you knew cleanly yesterday. What caused this?",
    options: [
      { id: "a", text: "Negativity bias erased the main rule as soon as you saw the edge case" },
      { id: "b", text: "Freshly skimmed details caused retroactive interference with old memories" },
      { id: "c", text: "Spaced repetition fails whenever you review a rule within seven days" },
      { id: "d", text: "Working memory locked in the edge case permanently under stress" },
    ],
    correctOptionId: "b",
    explanation:
      "Retroactive interference happens when freshly skimmed details create competing clutter that blocks retrieval of older, well-consolidated memories. Negativity bias distorts post-exam self-evaluation, spacing works across intervals inside seven days, and crammed last-minute traces are fragile and fade quickly instead of locking in permanently.",
  },
  {
    id: `${L}/exam-day/group-chat`,
    lesson: "exam-day",
    section: "stay-out-of-the-class-group-chat",
    difficulty: 1,
    prompt: "Why should you stay out of the class group chat during the hour before an exam?",
    options: [
      { id: "a", text: "Classmates in chat usually share the exact hidden test prompts early" },
      { id: "b", text: "Debating rare edge cases in chat reliably calms nerves before sitting" },
      { id: "c", text: "Hearing peers disagree helps only if you memorize their edge cases" },
      { id: "d", text: "Emotional contagion spreads panic, and mixed notation adds doubt" },
    ],
    correctOptionId: "d",
    explanation:
      "Group chats amplify anxiety through emotional contagion and mix different notation and rare edge cases right before you sit down, making you doubt solid preparation. Peers are guessing topics without knowing the exam paper, debating rare edge cases raises stress instead of calming it, and trying to memorize classmates' edge cases minutes before the test creates confusion.",
  },
  {
    id: `${L}/exam-day/its-a-normal-day`,
    lesson: "exam-day",
    section: "follow-a-calm-pre-exam-routine",
    difficulty: 1,
    prompt: "Your exam starts at 2:00 p.m. According to the pre-exam routine, how should you plan meals, study cutoff, and arrival?",
    options: [
      { id: "a", text: "Eat sugary snacks at 1:30 p.m., review until 1:55 p.m., and arrive late" },
      { id: "b", text: "Eat a balanced meal 1-2 hours early, stop at 1:00 p.m., arrive at 1:40 p.m." },
      { id: "c", text: "Fast until 2:00 p.m., stop notes at noon, and arrive 60 minutes early" },
      { id: "d", text: "Skip lunch to study until 1:15 p.m., then review cards outside the room" },
    ],
    correctOptionId: "b",
    explanation:
      "Eating a balanced meal avoids a mid-exam sugar crash, closing notes and chats 60 minutes ahead prevents last-minute cortisol spikes and interference, and arriving 20 minutes early leaves time to settle without hallway anxiety. Sugary snacks and reviewing until 1:55 p.m. invite a crash and interference, arriving 60 minutes early traps you in hallway panic, and skipping lunch leaves your brain short on fuel.",
  },
  {
    id: `${L}/exam-day/first-five-minutes`,
    lesson: "exam-day",
    section: "the-first-five-minutes",
    difficulty: 1,
    prompt: "You receive a 100-point, 120-minute paper exam. What is the recommended sequence for your first five minutes?",
    options: [
      { id: "a", text: "Start Question 1 right away so you save all 120 minutes for writing" },
      { id: "b", text: "Tackle the hardest high-point question first while energy is fresh" },
      { id: "c", text: "Pause, scan the paper, dump formulas, budget time, and start easy" },
      { id: "d", text: "Read Question 1 carefully and solve each page strictly in order" },
    ],
    correctOptionId: "c",
    explanation:
      "A short pause steadies your nervous system, a two-minute scan prevents missed back-page questions, a targeted memory dump captures formulas for spotted problems, a 15 percent review buffer keeps pacing realistic, and starting with straightforward questions earns sure points early. Starting Question 1 right away or strictly in page order risks getting trapped on a hard opener, while tackling the hardest problem first spikes stress before securing accessible points.",
  },
  {
    id: `${L}/exam-day/time-budget`,
    lesson: "exam-day",
    section: "the-first-five-minutes",
    difficulty: 2,
    prompt: "You sit down for a 100-minute exam worth 85 points. Following the 15 percent review buffer rule, how many minutes do you reserve for review and roughly how much time do you budget per point?",
    options: [
      { id: "a", text: "Reserve 15 minutes for review, leaving about 1.2 minutes per point" },
      { id: "b", text: "Reserve 5 minutes for review, leaving about 1.1 minutes per point" },
      { id: "c", text: "Reserve 30 minutes for review, leaving about 49 seconds per point" },
      { id: "d", text: "Reserve 15 minutes for review, pacing at 1.0 minute per point" },
    ],
    correctOptionId: "d",
    explanation:
      "Fifteen percent of 100 minutes is 15 minutes for your review buffer, leaving 85 minutes for 85 points, or 1 minute per point. Dividing the full 100 minutes by 85 (1.2 minutes per point) forgets to subtract the review buffer, reserving 5 minutes confuses the 5-minute start routine with a 15 percent review buffer, and reserving 30 minutes doubles the buffer to 30 percent.",
  },
  {
    id: `${L}/exam-day/walk-away`,
    lesson: "exam-day",
    section: "after-the-exam-walk-away",
    difficulty: 1,
    prompt: "Why is it smart to walk past classmates debating answers outside the exam hall?",
    options: [
      { id: "a", text: "Hallway debates cannot change scores and trigger negativity bias" },
      { id: "b", text: "Peers outside the hall rarely remember the exact exam prompts" },
      { id: "c", text: "Post-exam talk causes retroactive interference on graded sheets" },
      { id: "d", text: "Comparing answers in the hallway accurately predicts your final grade" },
    ],
    correctOptionId: "a",
    explanation:
      "Once the paper is submitted, post-exam debates cannot raise your score, and negativity bias makes a single disputed answer feel like total failure, draining energy for rest or the next exam. Peers often remember the prompts accurately yet still spread doubt, retroactive interference cannot alter a submitted paper, and hallway disputes distort your expected score instead of predicting it accurately.",
  },
];
