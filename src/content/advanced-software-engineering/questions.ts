/* Question bank for this course. Ids are permanent: review history is keyed by them.
   Format and rules: docs/exams.md. The scored "Lecture N Practice" quizzes read from here;
   the system and diagram questions stay inline in each practice lesson as <Quiz practice>. */

import type { Question } from "@/lib/questions";

export const questions: Question[] = [
  {
    id: "advanced-software-engineering/lecture-1-practice/q1",
    quiz: "lecture-1-practice",
    lesson: "engineering-in-the-age-of-ai",
    section: "software-engineering-in-the-age-of-ai",
    prompt: "The course's core idea says architecture is…",
    options: [
      {
        id: "a",
        text: "the decisions that are hard to change later"
      },
      {
        id: "b",
        text: "the high-level diagrams drawn before any code is written"
      },
      {
        id: "c",
        text: "the choice of programming language and framework"
      },
      {
        id: "d",
        text: "whatever the most senior engineer decides"
      }
    ],
    correctOptionId: "a",
    explanation: "Architecture is defined by the cost of change, not by level of abstraction or job title. Diagrams are only a picture of those decisions, choosing a language or framework is one example of a hard-to-change decision (not the definition itself), and who makes the choice does not define architecture."
  },
  {
    id: "advanced-software-engineering/lecture-1-practice/q2",
    quiz: "lecture-1-practice",
    lesson: "engineering-in-the-age-of-ai",
    section: "case-study-an-ai-agent-without-a-harness",
    prompt: "An AI agent marks a coding task 'done' as soon as the project compiles, but a logic bug remains. Which failure from the case study is this?",
    options: [
      {
        id: "a",
        text: "Context rot"
      },
      {
        id: "b",
        text: "Premature victory"
      },
      {
        id: "c",
        text: "Overwhelmed execution"
      },
      {
        id: "d",
        text: "The scaling myth"
      }
    ],
    correctOptionId: "b",
    explanation: "Premature victory is declaring a task done on a weak signal such as compilation when logic bugs remain. Context rot is losing earlier constraints as the context window fills up, overwhelmed execution is spending tokens reading too many tools and environment details up front, and the scaling myth is the mistaken belief that bigger models fix structural problems on their own."
  },
  {
    id: "advanced-software-engineering/lecture-1-practice/q3",
    quiz: "lecture-1-practice",
    lesson: "engineering-in-the-age-of-ai",
    section: "software-engineering-strikes-back-the-harness",
    prompt: "Which harness mechanism most directly prevents premature victory?",
    options: [
      {
        id: "a",
        text: "Progressive tooling: load tool schemas only when needed"
      },
      {
        id: "b",
        text: "A larger context window"
      },
      {
        id: "c",
        text: "Hard verification gates: automated tests and exit codes decide completion"
      },
      {
        id: "d",
        text: "Writing feature_list.json"
      }
    ],
    correctOptionId: "c",
    explanation: "Hard verification gates prevent premature victory because only passing automated tests and strict exit codes can mark work complete, not the model's opinion. Progressive tooling fights overwhelmed execution, a larger context window reflects the 'wait for GPT-N' idea without checking correctness, and feature_list.json tracks tasks without verifying whether the code works."
  },
  {
    id: "advanced-software-engineering/lecture-1-practice/q4",
    quiz: "lecture-1-practice",
    lesson: "engineering-in-the-age-of-ai",
    section: "software-engineering-strikes-back-the-harness",
    prompt: "In the initializer/worker pattern, how do worker agents know what earlier workers did?",
    options: [
      {
        id: "a",
        text: "They share one long context window"
      },
      {
        id: "b",
        text: "The initializer agent tells each worker over a chat channel"
      },
      {
        id: "c",
        text: "They don't; each worker redoes the whole task"
      },
      {
        id: "d",
        text: "Through git commits and progress files such as NOTES.md"
      }
    ],
    correctOptionId: "d",
    explanation: "Each worker starts in a fresh context window to keep context rot away, so state is handed over externally through git commits and progress files like NOTES.md. Workers do not share one long context window, the initializer maps the repo and writes the task list once without chatting with workers, and workers pick up from saved progress instead of redoing everything."
  },
  {
    id: "advanced-software-engineering/lecture-1-practice/q5",
    quiz: "lecture-1-practice",
    lesson: "engineering-in-the-age-of-ai",
    section: "the-moral-of-the-harness",
    prompt: "Which statement is NOT a lesson of the harness case study?",
    options: [
      {
        id: "a",
        text: "Bigger models make software architecture unnecessary"
      },
      {
        id: "b",
        text: "An LLM is the engine; the harness is the vehicle"
      },
      {
        id: "c",
        text: "Automated quality gates are still essential"
      },
      {
        id: "d",
        text: "Classical system design turns non-deterministic output into reliable software"
      }
    ],
    correctOptionId: "a",
    explanation: "Claiming bigger models make architecture unnecessary is the scaling myth that the case study rejects. The other three statements are the lesson's conclusions: the LLM is the engine inside the harness vehicle, automated quality gates remain essential, and classical system design turns non-deterministic tokens into reliable software."
  },
  {
    id: "advanced-software-engineering/lecture-1-practice/q6",
    quiz: "lecture-1-practice",
    lesson: "case-study-ai-generated-pid",
    section: "how-a-feedback-controller-works",
    prompt: "In a PID controller, which term grows while a small error persists over time?",
    options: [
      {
        id: "a",
        text: "P, proportional"
      },
      {
        id: "b",
        text: "I, integral"
      },
      {
        id: "c",
        text: "D, derivative"
      },
      {
        id: "d",
        text: "None; all three react only to the current error"
      }
    ],
    correctOptionId: "b",
    explanation: "The integral (I) term keeps a running sum of past errors, so its push grows while a small error persists. Proportional (P) reacts only to the present error right now, derivative (D) looks at how fast the error is changing to act as brakes, and claiming all three react only to the current error ignores how I sums past errors and D tracks rate of change."
  },
  {
    id: "advanced-software-engineering/lecture-1-practice/q7",
    quiz: "lecture-1-practice",
    lesson: "case-study-ai-generated-pid",
    section: "what-would-have-caught-each-failure",
    prompt: "Why did the AI-written unit tests pass even though the controller lost altitude?",
    options: [
      {
        id: "a",
        text: "The tests were written in a different language"
      },
      {
        id: "b",
        text: "Python can't represent 0.0000001"
      },
      {
        id: "c",
        text: "The tests came from the same model and didn't exercise long runs where the integral sum grows huge"
      },
      {
        id: "d",
        text: "The hardware-in-the-loop simulator was misconfigured"
      }
    ],
    correctOptionId: "c",
    explanation: "The bug appears only after hours of operation when the running sum grows large enough to absorb tiny corrections, and short tests written by the same model shared its blind spot. Both controller and tests were in Python, Python can represent 0.0000001 on its own (it is lost only when added to a huge float32 sum), and the hardware-in-the-loop simulator exposed the altitude loss and did not cause it."
  },
  {
    id: "advanced-software-engineering/lecture-1-practice/q8",
    quiz: "lecture-1-practice",
    lesson: "case-study-ai-generated-pid",
    section: "what-would-have-caught-each-failure",
    prompt: "The import yaml_config_parser named a hallucinated package that an attacker had registered with malicious code. Which control would most directly have stopped it?",
    options: [
      {
        id: "a",
        text: "Using 64-bit floats"
      },
      {
        id: "b",
        text: "A longer simulation run"
      },
      {
        id: "c",
        text: "Adding a derivative term"
      },
      {
        id: "d",
        text: "A dependency allow-list / checking every new package before installing it"
      }
    ],
    correctOptionId: "d",
    explanation: "The malicious import was a supply chain attack via typosquatting, so only a dependency allow-list or checking every new package before installing it stops it from entering the project. Using 64-bit floats and running longer simulations only address the separate float32 accumulation bug, and adding a derivative term does not stop malicious packages or fix float32 absorption (the PID controller already had a derivative term)."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q1",
    quiz: "lecture-2-practice",
    lesson: "complexity-architecture-and-design",
    section: "the-software-crisis-and-no-silver-bullet",
    prompt: "A billing system copies the same discount rule into five modules, so every rule change needs five edits. What kind of complexity is this?",
    options: [
      {
        id: "a",
        text: "Accidental complexity"
      },
      {
        id: "b",
        text: "Essential complexity"
      },
      {
        id: "c",
        text: "Conformity"
      },
      {
        id: "d",
        text: "Invisibility"
      }
    ],
    correctOptionId: "a",
    explanation: "Copying the same discount rule into five places is self-inflicted, which is accidental complexity that good engineering removes. Essential complexity is the inherent difficulty of the business rule itself (which cannot be removed), while conformity and invisibility are Brooks' general properties of software, not complexity created by code duplication."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q2",
    quiz: "lecture-2-practice",
    lesson: "complexity-architecture-and-design",
    section: "why-software-is-uniquely-hard",
    prompt: "Which of Brooks' properties explains why software is under constant pressure to change, unlike a building?",
    options: [
      {
        id: "a",
        text: "Complexity"
      },
      {
        id: "b",
        text: "Changeability"
      },
      {
        id: "c",
        text: "Conformity"
      },
      {
        id: "d",
        text: "Invisibility"
      }
    ],
    correctOptionId: "b",
    explanation: "Changeability captures the constant pressure on software to change because people perceive code as easy to alter, unlike a physical building. Complexity refers to the vast number of distinct states and parts, conformity is having to fit arbitrary human rules and legacy interfaces, and invisibility means software structure cannot be seen directly."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q3",
    quiz: "lecture-2-practice",
    lesson: "complexity-architecture-and-design",
    section: "architecture-is-design-but-not-all-design-is-architecture",
    prompt: "According to the lecture's definition, which detail belongs in the architecture instead of only in the design?",
    options: [
      {
        id: "a",
        text: "The name of a loop counter variable"
      },
      {
        id: "b",
        text: "Whether a method uses a for-loop or a stream"
      },
      {
        id: "c",
        text: "A rule that the UI layer may never import the database package"
      },
      {
        id: "d",
        text: "The indentation style"
      }
    ],
    correctOptionId: "c",
    explanation: "Even though it is a small rule, forbidding UI imports of the database package is needed to reason about layering and modifiability, so it is architectural. Loop counter names, choosing a for-loop over a stream, and indentation style are needed to build the code but do not affect system-wide qualities or failures, making them non-architectural design details."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q4",
    quiz: "lecture-2-practice",
    lesson: "the-economics-of-architecture",
    section: "the-cost-friction-principle",
    prompt: "In a healthy system, the cost of a change should depend on…",
    options: [
      {
        id: "a",
        text: "its shape only"
      },
      {
        id: "b",
        text: "both scope and shape equally"
      },
      {
        id: "c",
        text: "how urgent it is"
      },
      {
        id: "d",
        text: "its scope only"
      }
    ],
    correctOptionId: "d",
    explanation: "By the cost-friction principle, a healthy system keeps change cost proportional only to logical size (scope). When shape (how a request cuts across the current structure) drives cost, the architecture is decaying; treating scope and shape as equal ignores that healthy systems keep shape friction near zero, and urgency affects scheduling priority, not the structural cost of editing code."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q5",
    quiz: "lecture-2-practice",
    lesson: "the-economics-of-architecture",
    section: "extreme-value-trade-offs",
    prompt: "Program A works perfectly but is rigid and tightly coupled. Program B has bugs but is modular. According to the lecture, which survives longer and why?",
    options: [
      {
        id: "a",
        text: "B, because fixing it is cheap, while A freezes when requirements change"
      },
      {
        id: "b",
        text: "A, because working software earns revenue"
      },
      {
        id: "c",
        text: "Both equally; behavior and structure are worth the same"
      },
      {
        id: "d",
        text: "Neither; both must be rewritten"
      }
    ],
    correctOptionId: "a",
    explanation: "Program B survives because its modular structure makes fixing defects cheap, whereas Program A freezes when requirements shift and refactoring cost approaches infinity. Working today helps Program A earn short-term revenue but cannot save it once needs change, structure is the greater long-term value (not equal to behavior), and Program B does not need a rewrite because its bugs are easy to fix."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q6",
    quiz: "lecture-2-practice",
    lesson: "the-economics-of-architecture",
    section: "the-eisenhower-matrix-in-software",
    prompt: "In the Eisenhower matrix, where does architecture belong, and what is the failure mode?",
    options: [
      {
        id: "a",
        text: "Quadrant 1; ignoring production bugs"
      },
      {
        id: "b",
        text: "Quadrant 2; letting urgent-but-trivial features (Q3) win over it"
      },
      {
        id: "c",
        text: "Quadrant 3; spending too long on it"
      },
      {
        id: "d",
        text: "Quadrant 4; it's a nice-to-have"
      }
    ],
    correctOptionId: "b",
    explanation: "Architecture sits in Quadrant 2 (important, not urgent), and the failure mode that destroys companies is letting urgent-but-trivial Quadrant 3 features repeatedly beat it. Quadrant 1 is urgent and important work (such as production fires), Quadrant 3 is urgent but unimportant work (not architecture), and Quadrant 4 is neither urgent nor important, whereas architecture is necessary for survival."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q7",
    quiz: "lecture-2-practice",
    lesson: "the-architects-role",
    section: "the-4d-model-of-architecture",
    prompt: "'Prefer asynchronous messaging' belongs to which dimension of the 4D model?",
    options: [
      {
        id: "a",
        text: "Structure"
      },
      {
        id: "b",
        text: "Architecture characteristics"
      },
      {
        id: "c",
        text: "Design principles"
      },
      {
        id: "d",
        text: "Architecture decisions"
      }
    ],
    correctOptionId: "c",
    explanation: "Saying 'prefer' signals directional advice you may depart from with good reason, which is a design principle in the 4D model. Structure is the architectural style, architecture characteristics are the '-ilities' like scalability and availability, and architecture decisions are hard rules that must never be broken (such as forbidding the UI from querying the database)."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q8",
    quiz: "lecture-2-practice",
    lesson: "the-architects-role",
    section: "the-laws-of-software-architecture",
    prompt: "A new architect can read the diagrams of a system but can't tell why it uses an event store instead of a relational database. Which law is being violated by the original team?",
    options: [
      {
        id: "a",
        text: "First Law: everything is a trade-off"
      },
      {
        id: "b",
        text: "Cost-friction principle"
      },
      {
        id: "c",
        text: "Brooks' changeability property"
      },
      {
        id: "d",
        text: "Second Law: why is more important than how"
      }
    ],
    correctOptionId: "d",
    explanation: "The team recorded how the event store fits together, but left out why it was chosen over a relational database, breaking the Second Law ('why is more important than how'). The First Law says every choice has trade-offs, the cost-friction principle is about scope versus shape of changes, and Brooks' changeability property explains why software faces pressure to change, none of which address missing rationale."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q9",
    quiz: "lecture-2-practice",
    lesson: "ml-systems-in-production",
    section: "when-not-to-use-machine-learning",
    prompt: "Which is NOT a good reason to use machine learning?",
    options: [
      {
        id: "a",
        text: "The law requires a full trace of the exact logic behind every decision"
      },
      {
        id: "b",
        text: "The rules change constantly, so hand-written code rots"
      },
      {
        id: "c",
        text: "The problem operates at massive scale"
      },
      {
        id: "d",
        text: "Humans can't write the if-statements for the mapping"
      }
    ],
    correctOptionId: "a",
    explanation: "When the law or business requires full interpretability of every decision, that is a reason NOT to use ML, because statistical models cannot give an exact rule trace. Constantly changing rules (like fraud), massive scale (like search ranking), and non-linear mappings humans cannot write as if-statements (like face recognition) are the three cases where ML fits well."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q10",
    quiz: "lecture-2-practice",
    lesson: "ml-systems-in-production",
    section: "traditional-software-engineering-versus-ml-engineering",
    prompt: "How do ML systems typically fail, compared with traditional software?",
    options: [
      {
        id: "a",
        text: "Loudly, with stack traces"
      },
      {
        id: "b",
        text: "Silently: valid-looking outputs that are wrong or biased"
      },
      {
        id: "c",
        text: "Only when their dependencies change"
      },
      {
        id: "d",
        text: "They don't fail once trained"
      }
    ],
    correctOptionId: "b",
    explanation: "ML systems typically fail silently by returning well-formed outputs that are wrong or biased. Failing loudly with stack traces and decaying mainly when dependencies change describe traditional software, while claiming trained models never fail ignores data drift when real-world inputs shift."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q1",
    quiz: "lecture-3-practice",
    lesson: "design-principles-and-srp",
    section: "responsibility--actor",
    prompt: "A class is changed by the perception team, the diagnostics team and the HMI team. What does SRP say?",
    options: [
      {
        id: "a",
        text: "It has three responsibilities, because three actors can ask for changes"
      },
      {
        id: "b",
        text: "It's fine as long as the class is small"
      },
      {
        id: "c",
        text: "It violates OCP, not SRP"
      },
      {
        id: "d",
        text: "It should be made abstract"
      }
    ],
    correctOptionId: "a",
    explanation: "In SRP, a responsibility means a reason to change tied to an actor (a person or team asking for changes), so three distinct teams mean three responsibilities regardless of class size. Being small does not satisfy SRP when multiple actors edit the same class, mixing actors is an SRP violation (not an Open-Closed issue), and making the class abstract does not separate those three reasons to change."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q2",
    quiz: "lecture-3-practice",
    lesson: "design-principles-and-srp",
    section: "the-itself-test",
    prompt: "Applying the 'itself' test, which method should move OUT of FrontCamera?",
    options: [
      {
        id: "a",
        text: "captureFrame()"
      },
      {
        id: "b",
        text: "renderOnHud(frame)"
      },
      {
        id: "c",
        text: "adjustExposure()"
      },
      {
        id: "d",
        text: "runSelfTest()"
      }
    ],
    correctOptionId: "b",
    explanation: "Saying 'the FrontCamera renders on the HUD itself' sounds wrong because drawing on the head-up display belongs to the HMI team (HudRenderer), not the camera hardware. Capturing frames, adjusting exposure, and running an internal self-test are all actions the physical camera performs itself."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q3",
    quiz: "lecture-3-practice",
    lesson: "design-principles-and-srp",
    section: "srp-in-infotainment-media-library-search",
    prompt: "MediaLibrary.search() reads artist, genre, source and year from other objects to decide matches. Which smell is this, and where should the logic go?",
    options: [
      {
        id: "a",
        text: "God class; into a new SearchManager"
      },
      {
        id: "b",
        text: "Fat interface; split TrackMetadata"
      },
      {
        id: "c",
        text: "Feature envy; into TrackFilter.matches(), the class that owns the criteria"
      },
      {
        id: "d",
        text: "No smell; the loop is fine"
      }
    ],
    correctOptionId: "c",
    explanation: "Reaching into another object's attributes more than your own is feature envy, and Information Expert says the class owning the filter criteria (TrackFilter) should own matches(). Creating a SearchManager would not fix feature envy if it still inspects TrackFilter's fields, TrackMetadata is a data object (not a fat interface with dummy methods), and keeping the loop in MediaLibrary couples track indexing to filter rules."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q4",
    quiz: "lecture-3-practice",
    lesson: "open-closed-principle",
    section: "the-fix-put-what-varies-behind-an-abstraction",
    prompt: "After the OCP refactoring, adding Blind Spot Detection requires…",
    options: [
      {
        id: "a",
        text: "a new case in AdasFeatureManager's switch"
      },
      {
        id: "b",
        text: "editing every existing feature class"
      },
      {
        id: "c",
        text: "no code at all"
      },
      {
        id: "d",
        text: "one new class implementing AdasFunction, registered at the composition root"
      }
    ],
    correctOptionId: "d",
    explanation: "With AdasFunction behind an interface, adding Blind Spot Detection requires only one new feature class registered at the composition root, leaving AdasFeatureManager untouched. Adding another case to a switch was the old OCP violation, existing feature classes do not need to change at all, and writing no code at all only works when disabling an existing feature via VehicleConfig, not when adding a new one."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q5",
    quiz: "lecture-3-practice",
    lesson: "open-closed-principle",
    section: "ocp-through-delegation-navigation-routing",
    prompt: "The driver switches navigation from Fastest to Eco while driving. Which approach to OCP fits best?",
    options: [
      {
        id: "a",
        text: "Delegation with the Strategy pattern: swap the RoutingStrategy object at runtime"
      },
      {
        id: "b",
        text: "Inheritance: a new NavigationService subclass per mode"
      },
      {
        id: "c",
        text: "A switch statement on a mode string"
      },
      {
        id: "d",
        text: "Adding an if/else branch on a mode string inside NavigationService"
      }
    ],
    correctOptionId: "a",
    explanation: "Delegation with Strategy lets NavigationService swap its RoutingStrategy object while the car is moving (runtime binding). Subclassing NavigationService relies on inheritance bound at build or configuration time instead of runtime swapping, while both a switch statement and an if/else branch on a mode string inside NavigationService violate OCP whenever a new route mode is added."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q6",
    quiz: "lecture-3-practice",
    lesson: "liskov-substitution-principle",
    section: "the-violation-occupancygrid--occupancygrid3d",
    prompt: "OccupancyGrid3D extends OccupancyGrid compiles and passes unit tests. Why does it still violate LSP?",
    options: [
      {
        id: "a",
        text: "Java doesn't allow overloading"
      },
      {
        id: "b",
        text: "The inherited isFree(x, y) has no clear meaning in 3D, so code written for the base type gets wrong answers"
      },
      {
        id: "c",
        text: "3D grids use more memory"
      },
      {
        id: "d",
        text: "It should be an interface instead of a class"
      }
    ],
    correctOptionId: "b",
    explanation: "LSP is about behavioral contracts, not compiler signatures: OccupancyGrid3D leaves the inherited 2D isFree(x, y) ambiguous (ground layer, all layers, or exception), breaking callers like PathPlanner. Java does allow overloading (x, y) and (x, y, z), higher memory use is not a contract violation, and turning OccupancyGrid into an interface would not fix the ambiguous 2D contract on a 3D map."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q7",
    quiz: "lecture-3-practice",
    lesson: "liskov-substitution-principle",
    section: "contracts",
    prompt: "Which change to a subtype breaks LSP's contract rule?",
    options: [
      {
        id: "a",
        text: "Accepting a wider range of inputs than the base type"
      },
      {
        id: "b",
        text: "Guaranteeing more precise results than the base type"
      },
      {
        id: "c",
        text: "Requiring callers to pass an extra condition the base type didn't need"
      },
      {
        id: "d",
        text: "Adding a new method"
      }
    ],
    correctOptionId: "c",
    explanation: "LSP's contract rule says preconditions cannot be strengthened in a subtype and postconditions cannot be weakened. Requiring an extra condition from callers strengthens a precondition (demanding more than the base type), which breaks existing base-type callers. Accepting a wider range of inputs weakens a precondition instead of strengthening it, guaranteeing more precise results strengthens a postcondition instead of weakening it, and adding a separate new method leaves the base contract intact."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q8",
    quiz: "lecture-3-practice",
    lesson: "interface-segregation-principle",
    section: "the-violation-a-fat-vehicleoperator",
    prompt: "AutomatedDrivingStack returns false from areHandsOnWheel() because the interface forces it to. Which principle is violated?",
    options: [
      {
        id: "a",
        text: "SRP"
      },
      {
        id: "b",
        text: "OCP"
      },
      {
        id: "c",
        text: "DIP"
      },
      {
        id: "d",
        text: "ISP"
      }
    ],
    correctOptionId: "d",
    explanation: "A bloated interface forces AutomatedDrivingStack to implement dummy methods like areHandsOnWheel() that it does not support, which is a direct violation of ISP. SRP is about a class having one actor, OCP is about extending behavior without modifying existing code, and DIP is about high-level policy owning abstractions instead of depending on low-level drivers."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q9",
    quiz: "lecture-3-practice",
    lesson: "dependency-inversion-principle",
    section: "the-fix-in-three-steps",
    prompt: "In the DIP fix, which package should contain the ObjectSensor interface?",
    options: [
      {
        id: "a",
        text: "adas.fusion, the high-level policy package"
      },
      {
        id: "b",
        text: "sensors.suppliera, next to the radar driver"
      },
      {
        id: "c",
        text: "test.sil"
      },
      {
        id: "d",
        text: "A shared utils package"
      }
    ],
    correctOptionId: "a",
    explanation: "Under DIP, the high-level policy package (adas.fusion) defines and owns ObjectSensor in its own terms so source dependencies point from adapters toward policy. Putting the interface in sensors.suppliera makes fusion import a supplier package (no inversion), placing it in test.sil couples production code to test code, and putting it in a generic utils package hides domain ownership."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q10",
    quiz: "lecture-3-practice",
    lesson: "dependency-inversion-principle",
    section: "the-fix-in-three-steps",
    prompt: "Which statement about Dependency Inversion and Dependency Injection is correct?",
    options: [
      {
        id: "a",
        text: "They are two names for the same thing"
      },
      {
        id: "b",
        text: "Inversion is the principle (depend on abstractions); injection is a wiring technique"
      },
      {
        id: "c",
        text: "Injection is the principle; inversion is the technique"
      },
      {
        id: "d",
        text: "Using injection automatically satisfies DIP"
      }
    ],
    correctOptionId: "b",
    explanation: "Dependency Inversion is the architectural principle that policy and details depend on abstractions owned by policy, whereas Dependency Injection is the wiring technique of passing dependencies in from outside. They are not synonyms, their roles are not reversed, and injecting a concrete supplier driver directly still violates DIP."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q1",
    quiz: "lecture-4-practice",
    lesson: "views-and-structures",
    section: "structures-versus-views",
    prompt: "What is the difference between a structure and a view?",
    options: [
      {
        id: "a",
        text: "A structure is the set of elements itself; a view is a representation of one or more structures"
      },
      {
        id: "b",
        text: "They are the same thing"
      },
      {
        id: "c",
        text: "A view is the code; a structure is the diagram"
      },
      {
        id: "d",
        text: "Structures are runtime; views are static"
      }
    ],
    correctOptionId: "a",
    explanation: "A structure is the actual set of elements in the system (the territory), while a view is a representation of one or more structures (a map). They are not the same thing, claiming a view is the code and a structure is the diagram gets them backwards, and structures can be static (modules), dynamic (C&C), or mappings (allocation), so they are not strictly runtime while views are static."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q2",
    quiz: "lecture-4-practice",
    lesson: "views-and-structures",
    section: "one-architecture-many-views",
    prompt: "Why can't a single view represent an architecture?",
    options: [
      {
        id: "a",
        text: "Diagrams can't be large enough"
      },
      {
        id: "b",
        text: "Architecture is a set of structures, and different views expose different qualities and relations"
      },
      {
        id: "c",
        text: "UML forbids it"
      },
      {
        id: "d",
        text: "It can, if it's detailed enough"
      }
    ],
    correctOptionId: "b",
    explanation: "Architecture is defined as a set of structures (plural), and each view highlights different elements and quality attributes: a module view reveals modifiability, whereas a deployment view reveals performance and availability. The limit is not diagram canvas size or a UML rule, and piling every structure into one 'detailed enough' diagram fails to separate those concerns."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q3",
    quiz: "lecture-4-practice",
    lesson: "views-and-structures",
    section: "module-versus-component",
    prompt: "A config file and a parser grammar file are…",
    options: [
      {
        id: "a",
        text: "components"
      },
      {
        id: "b",
        text: "connectors"
      },
      {
        id: "c",
        text: "implementation artifacts, belonging to the module (static) world"
      },
      {
        id: "d",
        text: "environmental elements"
      }
    ],
    correctOptionId: "c",
    explanation: "In the module-versus-component distinction, source code, build-time configuration files, and parser grammars are static implementation artifacts belonging to the module world (whereas an install allocation view later maps packaged config files and other deployed files into production directories alongside runtime components). Components are runtime executing entities, connectors are runtime interaction pathways between components, and environmental elements are non-software hardware, file systems, or teams shown in allocation views."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q4",
    quiz: "lecture-4-practice",
    lesson: "views-and-structures",
    section: "module-versus-component",
    prompt: "'Every module becomes exactly one component at runtime.' Is this true?",
    options: [
      {
        id: "a",
        text: "Yes, always"
      },
      {
        id: "b",
        text: "Only in client-server systems"
      },
      {
        id: "c",
        text: "Only for executables"
      },
      {
        id: "d",
        text: "No: one module can become many components, and many modules can become one component"
      }
    ],
    correctOptionId: "d",
    explanation: "The mapping between static modules and runtime components is many-to-many: a single Client module can run as ten client processes, while dozens of code packages can compile into one running server component. So it is not always one-to-one, and the many-to-many relationship is not limited to client-server systems or executables."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q5",
    quiz: "lecture-4-practice",
    lesson: "module-views",
    section: "the-decomposition-style",
    prompt: "Which two constraints does the decomposition style impose?",
    options: [
      {
        id: "a",
        text: "No loops; each module except the root has at most one parent"
      },
      {
        id: "b",
        text: "Every module uses every other; no parents"
      },
      {
        id: "c",
        text: "Modules must be classes; at most two children"
      },
      {
        id: "d",
        text: "Loops allowed; multiple parents allowed"
      }
    ],
    correctOptionId: "a",
    explanation: "Forbidding loops and giving each module except the root at most one parent turns the decomposition (is-part-of) graph into a strict tree. Having every module use every other describes total coupling instead of decomposition, modules can be subsystems or packages with any number of children (not binary trees of classes), and allowing loops and multiple parents breaks the tree rule."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q6",
    quiz: "lecture-4-practice",
    lesson: "module-views",
    section: "the-uses-style",
    prompt: "Module A uses module B when…",
    options: [
      {
        id: "a",
        text: "A is inside B"
      },
      {
        id: "b",
        text: "A's correctness depends on B's correctness"
      },
      {
        id: "c",
        text: "A inherits from B"
      },
      {
        id: "d",
        text: "A and B run on the same machine"
      }
    ],
    correctOptionId: "b",
    explanation: "In the uses style, A uses B when A's correctness depends on B's correctness. Being inside B is the decomposition relation (is-part-of), inheriting from B is the generalization relation (is-a), and running on the same machine belongs to a deployment allocation view."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q7",
    quiz: "lecture-4-practice",
    lesson: "module-views",
    section: "the-uses-style",
    prompt: "Which view is the best tool for planning incremental development?",
    options: [
      {
        id: "a",
        text: "Deployment view"
      },
      {
        id: "b",
        text: "Install view"
      },
      {
        id: "c",
        text: "Uses view"
      },
      {
        id: "d",
        text: "Concurrency view"
      }
    ],
    correctOptionId: "c",
    explanation: "The uses graph shows which modules depend on which others to work correctly, giving you the build order and showing which subsets can be delivered incrementally. Deployment views map components to hardware, install views map components to production files and folders, and concurrency views examine runtime parallelism and lock contention."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q8",
    quiz: "lecture-4-practice",
    lesson: "component-and-connector-views",
    section: "the-concurrency-view",
    prompt: "A team wants to know which parts of a system can run in parallel and where they compete for a shared lock. Which view?",
    options: [
      {
        id: "a",
        text: "Decomposition view"
      },
      {
        id: "b",
        text: "Work assignment view"
      },
      {
        id: "c",
        text: "Data model view"
      },
      {
        id: "d",
        text: "Concurrency view (a C&C view)"
      }
    ],
    correctOptionId: "d",
    explanation: "Parallel execution and lock contention happen at runtime, which is what the concurrency view (a C&C view) is built to expose. The decomposition and data model views are static module views that do not show running threads or locks, and the work assignment view is an allocation view mapping modules to teams."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q9",
    quiz: "lecture-4-practice",
    lesson: "component-and-connector-views",
    section: "uml-notation-for-cc",
    prompt: "In UML component notation, a lollipop (line ending in a circle) is…",
    options: [
      {
        id: "a",
        text: "a provided interface"
      },
      {
        id: "b",
        text: "a required interface"
      },
      {
        id: "c",
        text: "a port"
      },
      {
        id: "d",
        text: "a connector"
      }
    ],
    correctOptionId: "a",
    explanation: "In UML component diagrams, a lollipop (circle on a stick) represents a provided interface offered by the component. A required interface is drawn as a socket (half-circle), a port is the small square on the component's edge, and a connector is the link wiring a socket to a matching lollipop."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q10",
    quiz: "lecture-4-practice",
    lesson: "allocation-views",
    section: "the-work-assignment-style",
    prompt: "The work assignment style maps…",
    options: [
      {
        id: "a",
        text: "components to hardware"
      },
      {
        id: "b",
        text: "modules to teams and people"
      },
      {
        id: "c",
        text: "components to files and folders"
      },
      {
        id: "d",
        text: "modules to processes"
      }
    ],
    correctOptionId: "b",
    explanation: "The work assignment style maps static modules to the teams and people who write and maintain them, because teams own code, not runtime instances. Mapping components to hardware is the deployment style, mapping components to files and folders is the install style, and mapping modules to runtime processes is the module-to-component relationship, not an allocation style."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q1",
    quiz: "lecture-5-practice",
    lesson: "architecture-process-and-styles",
    section: "basic-properties-of-a-style",
    prompt: "Which three things does every architectural style define?",
    options: [
      {
        id: "a",
        text: "A vocabulary of design elements, configuration (topological) rules, and a semantic interpretation"
      },
      {
        id: "b",
        text: "A language, a framework and a database"
      },
      {
        id: "c",
        text: "Requirements, design and validation"
      },
      {
        id: "d",
        text: "Modules, components and allocations"
      }
    ],
    correctOptionId: "a",
    explanation: "Every architectural style defines a vocabulary of elements, topological rules for connecting them, and a semantic interpretation of those compositions. A language, framework, and database are implementation choices (not style properties), requirements/design/validation are the three steps of the architecture process, and modules/components/allocations are the three kinds of structures."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q2",
    quiz: "lecture-5-practice",
    lesson: "architecture-process-and-styles",
    section: "step-1-determine-architectural-requirements",
    prompt: "Architecturally significant requirements are mainly…",
    options: [
      {
        id: "a",
        text: "the list of screens"
      },
      {
        id: "b",
        text: "the quality and non-functional requirements"
      },
      {
        id: "c",
        text: "the project budget"
      },
      {
        id: "d",
        text: "the database schema"
      }
    ],
    correctOptionId: "b",
    explanation: "Architecturally significant requirements (ASRs) come from functional and stakeholder needs and are mainly the quality and non-functional requirements (such as latency or availability) that drive structural choices. A list of screens is UI scope, a project budget is a project-management constraint (not the definition of ASRs), and a database schema is an implementation detail chosen later."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q3",
    quiz: "lecture-5-practice",
    lesson: "architecture-process-and-styles",
    section: "step-2-architecture-design",
    prompt: "In Step 2, what is the difference between 2a and 2b?",
    options: [
      {
        id: "a",
        text: "2a writes code; 2b tests it"
      },
      {
        id: "b",
        text: "2a validates; 2b gathers requirements"
      },
      {
        id: "c",
        text: "2a chooses the overall framework from known styles; 2b specifies the components and gives them responsibilities"
      },
      {
        id: "d",
        text: "There is no difference"
      }
    ],
    correctOptionId: "c",
    explanation: "Step 2a selects the overall architectural framework from proven styles, and Step 2b specifies individual components and assigns their responsibilities inside that framework. Writing and testing code happen after architecture design, validating and gathering requirements are Steps 3 and 1 (not sub-steps of Step 2), and the two sub-steps perform distinct jobs."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q4",
    quiz: "lecture-5-practice",
    lesson: "architecture-process-and-styles",
    section: "the-architecture-process",
    prompt: "Why does the architecture process loop back from validation?",
    options: [
      {
        id: "a",
        text: "Because validation always fails the first time"
      },
      {
        id: "b",
        text: "To add more features"
      },
      {
        id: "c",
        text: "It doesn't loop"
      },
      {
        id: "d",
        text: "Because it is iterative: validation can reveal problems in the design or requirements"
      }
    ],
    correctOptionId: "d",
    explanation: "The architecture process is iterative because walking requirements through the draft during validation often reveals gaps in the design or missing requirements that send you back to revise them. Validation does not always fail on the first try, the loop fixes structural gaps instead of adding unrelated features, and the process explicitly loops back instead of running once linearly."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q5",
    quiz: "lecture-5-practice",
    lesson: "n-tier-client-server-and-peer-to-peer",
    section: "addressing-quality-attributes",
    prompt: "In n-tier client-server, how can availability be improved?",
    options: [
      {
        id: "a",
        text: "Replicate the servers in each tier"
      },
      {
        id: "b",
        text: "Put all tiers on one machine"
      },
      {
        id: "c",
        text: "Remove the business logic tier"
      },
      {
        id: "d",
        text: "Use a thicker client"
      }
    ],
    correctOptionId: "a",
    explanation: "Replicating servers in each tier removes single points of failure so one server crash does not take down the tier. Putting all tiers on one machine creates a single point of failure that hurts availability, removing the business logic tier breaks separation of concerns without adding redundancy, and a thicker client only moves work to the client without making the server tier redundant."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q6",
    quiz: "lecture-5-practice",
    lesson: "n-tier-client-server-and-peer-to-peer",
    section: "peer-to-peer",
    prompt: "Which is the defining property of peer-to-peer?",
    options: [
      {
        id: "a",
        text: "A central server answers all requests"
      },
      {
        id: "b",
        text: "All processes play similar roles, acting as both client and server"
      },
      {
        id: "c",
        text: "Data flows through a chain of filters"
      },
      {
        id: "d",
        text: "Messages wait in a queue"
      }
    ],
    correctOptionId: "b",
    explanation: "Peer-to-peer is defined by symmetric processes that cooperate as equals, each acting as both client and server. A central server answering all requests describes client-server, data flowing through chained filters describes pipe-and-filter, and requests waiting in a queue describes messaging."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q7",
    quiz: "lecture-5-practice",
    lesson: "pipe-and-filter-and-messaging",
    section: "pipe-and-filter",
    prompt: "Which rule must filters follow in the pipe-and-filter style?",
    options: [
      {
        id: "a",
        text: "Filters share a common database"
      },
      {
        id: "b",
        text: "Each filter must finish before the next starts"
      },
      {
        id: "c",
        text: "Filters are independent: no shared state"
      },
      {
        id: "d",
        text: "There must be exactly three filters"
      }
    ],
    correctOptionId: "c",
    explanation: "In the pipe-and-filter style, filters must stay independent and share no state (staying stateless), which lets you add, remove, or reorder them freely. Sharing a database breaks that independence, filters can run concurrently on streaming data instead of waiting for earlier filters to finish, and a pipeline can have any number of filters, even more or fewer than three."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q8",
    quiz: "lecture-5-practice",
    lesson: "pipe-and-filter-and-messaging",
    section: "key-property-asynchronous-communication",
    prompt: "After a client writes a message to a queue in the messaging style, it…",
    options: [
      {
        id: "a",
        text: "waits for the server's reply"
      },
      {
        id: "b",
        text: "deletes the message"
      },
      {
        id: "c",
        text: "blocks the queue"
      },
      {
        id: "d",
        text: "continues without waiting for the message to be removed"
      }
    ],
    correctOptionId: "d",
    explanation: "Asynchronous communication means the client writes the message to the queue and immediately continues without waiting for the server to remove or process it. Waiting for a reply describes synchronous client-server, deleting the message would cancel delivery, and the queue buffers messages specifically so neither side blocks the other."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q9",
    quiz: "lecture-5-practice",
    lesson: "ten-styles-at-a-glance",
    section: "implicit-invocation-and-its-two-flavors",
    prompt: "A browser runs your handler automatically when a button is clicked, though your code never called it. Which style?",
    options: [
      {
        id: "a",
        text: "Implicit invocation"
      },
      {
        id: "b",
        text: "Client-server"
      },
      {
        id: "c",
        text: "Pipe-and-filter"
      },
      {
        id: "d",
        text: "Microservices"
      }
    ],
    correctOptionId: "a",
    explanation: "Registering an event listener so the browser invokes your handler automatically when a click event occurs is implicit invocation. Client-server involves explicit request-response calls to a server, pipe-and-filter chains data-transforming stages, and microservices splits a backend into independently deployable services."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q10",
    quiz: "lecture-5-practice",
    lesson: "ten-styles-at-a-glance",
    section: "microservices",
    prompt: "Which is NOT a typical drawback of microservices?",
    options: [
      {
        id: "a",
        text: "Distributed-system complexity"
      },
      {
        id: "b",
        text: "Services can't be deployed independently"
      },
      {
        id: "c",
        text: "Hard data consistency"
      },
      {
        id: "d",
        text: "High DevOps and monitoring effort"
      }
    ],
    correctOptionId: "b",
    explanation: "Independent deployment is a main advantage of microservices, not a drawback. Distributed-system complexity, hard data consistency across separate databases (often only eventual consistency), and high DevOps and monitoring effort are all typical drawbacks of microservices."
  },
  {
    id: "advanced-software-engineering/lecture-1-practice/q9",
    quiz: "lecture-1-practice",
    lesson: "engineering-in-the-age-of-ai",
    section: "software-engineering-strikes-back-the-harness",
    prompt: "What does the lecture mean by 'architectural inversion' in the harness case study?",
    options: [
      {
        id: "a",
        text: "The intelligence lives mainly in the deterministic harness that constrains, coordinates and verifies the model, alongside its weights"
      },
      {
        id: "b",
        text: "Workers call the initializer instead of the other way round"
      },
      {
        id: "c",
        text: "Dependencies point from low-level code to high-level code"
      },
      {
        id: "d",
        text: "The model is trained on its own output"
      }
    ],
    correctOptionId: "a",
    explanation: "Architectural inversion shifts where we put intelligence: into the deterministic harness that constrains, coordinates, and verifies the model alongside its weights. Workers read saved state instead of calling the initializer, dependencies pointing from low-level details toward high-level policy describes Dependency Inversion from Lecture 3, and training a model on its own output is unrelated to the harness pattern."
  },
  {
    id: "advanced-software-engineering/lecture-1-practice/q10",
    quiz: "lecture-1-practice",
    lesson: "engineering-in-the-age-of-ai",
    section: "software-engineering-strikes-back-the-harness",
    prompt: "Compare the two questions the Anthropic team asked. Which shift led to the breakthrough?",
    options: [
      {
        id: "a",
        text: "From 'how do we build a harness?' to 'how do we make the model smarter?'"
      },
      {
        id: "b",
        text: "From 'how do we make the model smarter?' to 'how do we build a deterministic system to keep the model on track?'"
      },
      {
        id: "c",
        text: "From 'which benchmark?' to 'which programming language?'"
      },
      {
        id: "d",
        text: "From 'more tools' to 'more parameters'"
      }
    ],
    correctOptionId: "b",
    explanation: "The breakthrough came from shifting the question from making the model smarter to building a deterministic harness around it to keep it on track. Reversing that shift goes the wrong way, changing benchmarks or programming languages was not the insight, and chasing more parameters is the scaling myth the case study rejects."
  },
  {
    id: "advanced-software-engineering/lecture-1-practice/q11",
    quiz: "lecture-1-practice",
    lesson: "case-study-ai-generated-pid",
    section: "the-incident-a-silent-logic-bug",
    prompt: "Which statement about the float32 integral bug is NOT correct?",
    options: [
      {
        id: "a",
        text: "Near 100000, float32 values are about 0.0078 apart"
      },
      {
        id: "b",
        text: "Adding 0.0000001 to 100000 in float32 leaves 100000"
      },
      {
        id: "c",
        text: "The bug raised an overflow exception that was ignored"
      },
      {
        id: "d",
        text: "Short unit tests didn't reach the large sums where the bug appears"
      }
    ],
    correctOptionId: "c",
    explanation: "No overflow exception was raised at all; the tiny error was silently rounded back to 100000, which is why the incident is a silent logic bug. The other three statements are accurate: near 100000 the gap between float32 values is about 0.0078, adding 0.0000001 rounds straight back to 100000, and short unit tests never ran long enough for the sum to grow that big."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q11",
    quiz: "lecture-2-practice",
    lesson: "the-architects-role",
    section: "two-case-studies-architecture-depends-on-context",
    prompt: "Pets.com and the 2002 data center are two case studies. What do they teach together?",
    options: [
      {
        id: "a",
        text: "Microservices are always wrong"
      },
      {
        id: "b",
        text: "Marketing budgets should be cut"
      },
      {
        id: "c",
        text: "Scale must be designed in from the start, and which styles make sense depends on the era's costs"
      },
      {
        id: "d",
        text: "Databases should never be shared"
      }
    ],
    correctOptionId: "c",
    explanation: "Together, Pets.com (which collapsed because elastic scale was not designed in before a marketing surge) and the 2002 data center (where 50 isolated services cost millions before containers existed) show that scale must be built into the structure early and viable styles depend on economic context. Neither case claims microservices are always wrong, that marketing budgets should be cut, or that databases can never be shared."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q12",
    quiz: "lecture-2-practice",
    lesson: "the-architects-role",
    section: "the-eight-expectations-of-an-architect",
    prompt: "An architect writes a custom linter that fails the build when a UI module imports the database layer. Which expectation and which tool is this?",
    options: [
      {
        id: "a",
        text: "Keep current with trends; an ADR"
      },
      {
        id: "b",
        text: "Navigate politics; a POC"
      },
      {
        id: "c",
        text: "Diverse exposure; Scrum"
      },
      {
        id: "d",
        text: "Ensure compliance; a fitness function"
      }
    ],
    correctOptionId: "d",
    explanation: "Automating an architectural rule in the build so a forbidden UI import fails CI is a fitness function fulfilling the expectation to check compliance. Keeping current with trends is watching technical shifts (and ADRs document why decisions were made), navigating politics is defending trade-offs objectively (and POCs test competing tools), and diverse exposure is technical breadth while Scrum is a process framework, not an engineering check."
  },
  {
    id: "advanced-software-engineering/lecture-2-practice/q13",
    quiz: "lecture-2-practice",
    lesson: "the-architects-role",
    section: "staying-hands-on-without-becoming-the-bottleneck",
    prompt: "Which is the best way for an architect to stay hands-on, according to the lecture?",
    options: [
      {
        id: "a",
        text: "Take ownership of the core framework on the critical path"
      },
      {
        id: "b",
        text: "Stop coding to focus on diagrams"
      },
      {
        id: "c",
        text: "Build developer tooling, POCs and low-priority technical-debt stories"
      },
      {
        id: "d",
        text: "Review every pull request personally before merge"
      }
    ],
    correctOptionId: "c",
    explanation: "Building developer tooling, high-quality POCs, and low-priority technical-debt stories keeps an architect hands-on without stalling the team on the critical path. Owning critical-path framework code and personally gating every pull request both make the architect a bottleneck, while stopping coding altogether turns them into an 'ivory tower' architect."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q11",
    quiz: "lecture-3-practice",
    lesson: "open-closed-principle",
    section: "two-ways-to-satisfy-ocp",
    prompt: "Compare inheritance and delegation as ways to satisfy OCP. Which pairing is correct?",
    options: [
      {
        id: "a",
        text: "Inheritance: binds at runtime; delegation: binds at compile time"
      },
      {
        id: "b",
        text: "Both require editing the existing service"
      },
      {
        id: "c",
        text: "Inheritance: binds at build/config time; delegation: can be swapped at runtime"
      },
      {
        id: "d",
        text: "Neither adds new classes"
      }
    ],
    correctOptionId: "c",
    explanation: "Inheritance plugs a subtype into a framework at build or configuration time, while delegation (Strategy) swaps behavior objects at runtime. Their binding times are not reversed, neither approach edits the existing verified service (that would break OCP), and both satisfy OCP by adding new classes for new behavior."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q12",
    quiz: "lecture-3-practice",
    lesson: "interface-segregation-principle",
    section: "what-we-gained",
    prompt: "Which is NOT a benefit of splitting VehicleOperator into MotionControl, AttentionMonitorable, SelfDiagnosable and OtaUpdatable?",
    options: [
      {
        id: "a",
        text: "The OTA manager can no longer reach steer() or brake()"
      },
      {
        id: "b",
        text: "Dummy methods returning null or false disappear"
      },
      {
        id: "c",
        text: "DMS changes no longer force re-testing motion control"
      },
      {
        id: "d",
        text: "The vehicle needs fewer sensors"
      }
    ],
    correctOptionId: "d",
    explanation: "Segregating software interfaces restructures code dependencies, not physical vehicle hardware, so it does not reduce the number of sensors needed. The other three are real benefits of the split: OtaUpdateManager sees only OtaUpdatable (smaller attack surface), dummy methods are eliminated at compile time, and DMS changes no longer force re-certification of motion control."
  },
  {
    id: "advanced-software-engineering/lecture-3-practice/q13",
    quiz: "lecture-3-practice",
    lesson: "design-principles-and-srp",
    section: "think-and-defend-srp-vs-latency",
    prompt: "A team merges perception (ASIL B) and flash logging (QM) into one class to save 3.5 ms. What is the main risk the lecture points to?",
    options: [
      {
        id: "a",
        text: "The class becomes too long to read"
      },
      {
        id: "b",
        text: "Java can't run two jobs in one class"
      },
      {
        id: "c",
        text: "Logging will become faster"
      },
      {
        id: "d",
        text: "The non-safety logging can interfere with safety-critical perception, breaking Freedom From Interference"
      }
    ],
    correctOptionId: "d",
    explanation: "Putting perception (ASIL B) and flash logging (QM) in one class serves two actors (SRP violation) and lets them share memory and execution context, breaking ISO 26262 Freedom From Interference so a slow write or logging bug can disrupt obstacle detection. File length is a minor readability issue (not the safety hazard), Java allows multiple jobs in one class, and faster logging is neither guaranteed nor a safety risk."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q11",
    quiz: "lecture-4-practice",
    lesson: "allocation-views",
    section: "the-deployment-style",
    prompt: "You need to check whether the servers have enough memory for the components placed on them. Which view helps, and what must it record?",
    options: [
      {
        id: "a",
        text: "Uses view; which modules depend on which"
      },
      {
        id: "b",
        text: "Work assignment view; team sizes"
      },
      {
        id: "c",
        text: "Deployment view; memory each machine provides and memory each component requires"
      },
      {
        id: "d",
        text: "Decomposition view; package names"
      }
    ],
    correctOptionId: "c",
    explanation: "A deployment view answers memory capacity questions when it records both the memory each physical machine provides and the memory each allocated component requires. The uses view shows code dependencies, the work assignment view shows team ownership, and the decomposition view shows static package nesting, none of which track hardware RAM."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q12",
    quiz: "lecture-4-practice",
    lesson: "component-and-connector-views",
    section: "what-cc-structures-answer",
    prompt: "Which question is best answered by a C&C view instead of a module view?",
    options: [
      {
        id: "a",
        text: "Which package is part of which subsystem?"
      },
      {
        id: "b",
        text: "Which classes inherit from which?"
      },
      {
        id: "c",
        text: "Which team owns which module?"
      },
      {
        id: "d",
        text: "Which parts of the system are replicated at runtime?"
      }
    ],
    correctOptionId: "d",
    explanation: "Replication happens at runtime (for example, running many instances of a service), so it appears in a C&C view. Package-to-subsystem membership is a decomposition (module) view question, class inheritance is a generalization (module) view question, and team ownership is a work assignment (allocation) view question."
  },
  {
    id: "advanced-software-engineering/lecture-4-practice/q13",
    quiz: "lecture-4-practice",
    lesson: "views-and-structures",
    section: "one-architecture-many-views",
    prompt: "Which statement is NOT correct?",
    options: [
      {
        id: "a",
        text: "A view is a representation of one or more structures"
      },
      {
        id: "b",
        text: "A deployment view mainly helps reason about modifiability"
      },
      {
        id: "c",
        text: "Module structures, C&C structures and allocation structures are the three kinds"
      },
      {
        id: "d",
        text: "Different views expose different quality attributes"
      }
    ],
    correctOptionId: "b",
    explanation: "A deployment view maps components to hardware, so it mainly helps reason about performance and availability, whereas modifiability is exposed by module views. The other three statements are true: a view represents one or more structures, module/C&C/allocation are the three kinds of structures, and different views expose different quality attributes."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q11",
    quiz: "lecture-5-practice",
    lesson: "ten-styles-at-a-glance",
    section: "implicit-invocation-and-its-two-flavors",
    prompt: "Messaging and publish-subscribe both use a broker. What separates them?",
    options: [
      {
        id: "a",
        text: "Messaging is synchronous; pub/sub is asynchronous"
      },
      {
        id: "b",
        text: "Pub/sub needs no network"
      },
      {
        id: "c",
        text: "In a queue each message goes to one receiver; in pub/sub every subscriber to a topic gets a copy"
      },
      {
        id: "d",
        text: "Messaging can't buffer messages"
      }
    ],
    correctOptionId: "c",
    explanation: "In queue-based messaging each message is consumed by one receiver, whereas in publish-subscribe every subscriber following a topic gets its own copy. Both styles are asynchronous, both commonly run over a network through a broker, and both buffer messages in the broker until consumers read them."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q12",
    quiz: "lecture-5-practice",
    lesson: "n-tier-client-server-and-peer-to-peer",
    section: "pros-and-cons-1",
    prompt: "Which is a typical drawback of peer-to-peer compared with client-server?",
    options: [
      {
        id: "a",
        text: "A single point of failure at the server"
      },
      {
        id: "b",
        text: "It can't scale beyond one machine"
      },
      {
        id: "c",
        text: "Clients can't share resources"
      },
      {
        id: "d",
        text: "It is hard to secure and manage, because you must trust unknown peers"
      }
    ],
    correctOptionId: "d",
    explanation: "Pure peer-to-peer removes central control, making security, trust across unknown peers, and management harder. A single point of failure is client-server's drawback (P2P avoids it), P2P scales well across many machines because every peer adds capacity, and sharing resources directly among peers is the main feature of P2P."
  },
  {
    id: "advanced-software-engineering/lecture-5-practice/q13",
    quiz: "lecture-5-practice",
    lesson: "ten-styles-at-a-glance",
    section: "web-services",
    prompt: "In the SOA triangle for web services, what is the correct order of steps?",
    options: [
      {
        id: "a",
        text: "The provider publishes, the consumer finds it in the registry, then the consumer binds to and invokes the provider"
      },
      {
        id: "b",
        text: "Bind, publish, find"
      },
      {
        id: "c",
        text: "Find, bind, publish"
      },
      {
        id: "d",
        text: "The registry calls the consumer"
      }
    ],
    correctOptionId: "a",
    explanation: "In the SOA triangle, the service provider first publishes its description to the registry, the consumer queries the registry to find it, and finally the consumer binds to and invokes the provider. You cannot bind before finding or publish after binding, and the registry is a lookup directory, not an intermediary that calls the consumer."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q1",
    quiz: "lecture-6-practice",
    lesson: "requirements-and-quality-scenarios",
    section: "quality-attribute-scenarios-six-parts",
    prompt: "Which requirement is written as a testable quality-attribute scenario?",
    options: [
      {
        id: "a",
        text: "On a cache miss under normal load, playback starts in ≤ 250 ms (median), ≤ 1 s (p99)"
      },
      {
        id: "b",
        text: "The system should be fast"
      },
      {
        id: "c",
        text: "Playback should be quick and reliable"
      },
      {
        id: "d",
        text: "Users love the app"
      }
    ],
    correctOptionId: "a",
    explanation: "Only the cache-miss latency specification states a stimulus, environment, response, and measurable threshold (≤ 250 ms median, ≤ 1 s p99), so it can be tested and used to compare designs. Words like 'fast', 'quick and reliable', and 'users love the app' give no numbers or conditions, so they cannot be tested objectively."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q2",
    quiz: "lecture-6-practice",
    lesson: "requirements-and-quality-scenarios",
    section: "quality-attribute-scenarios-six-parts",
    prompt: "In a quality-attribute scenario, which part is 'the track is not in the local cache; normal load'?",
    options: [
      {
        id: "a",
        text: "Stimulus"
      },
      {
        id: "b",
        text: "Environment"
      },
      {
        id: "c",
        text: "Artifact"
      },
      {
        id: "d",
        text: "Response measure"
      }
    ],
    correctOptionId: "b",
    explanation: "'The track is not in the local cache; normal load' describes the condition the system is in when the event arrives, which is the environment. The stimulus is the listener pressing play, the artifact is the playback path receiving the stimulus, and the response measure is the target latency (≤ 250 ms median)."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q3",
    quiz: "lecture-6-practice",
    lesson: "requirements-and-quality-scenarios",
    section: "from-numbers-to-decisions",
    prompt: "Peak egress is about 2.4 Tbps. What kind of problem is this, and what does the lecture say about 'add more servers'?",
    options: [
      {
        id: "a",
        text: "A compute problem; more servers fix it"
      },
      {
        id: "b",
        text: "A storage problem; add disks"
      },
      {
        id: "c",
        text: "A bandwidth problem; more servers don't solve it, caching and a CDN (historically P2P) do"
      },
      {
        id: "d",
        text: "Not a problem at all"
      }
    ],
    correctOptionId: "c",
    explanation: "Serving 15 million concurrent streams at 160 kbps requires about 2.4 Tbps of egress, which is a network bandwidth bottleneck solved by local caching and a CDN (or P2P historically), not by adding compute servers. It is not mainly a CPU compute problem or a disk-capacity problem, and ignoring 2.4 Tbps of egress would saturate origin bandwidth."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q4",
    quiz: "lecture-6-practice",
    lesson: "requirements-and-quality-scenarios",
    section: "constraints",
    prompt: "Which is a constraint, not a quality attribute?",
    options: [
      {
        id: "a",
        text: "Playback starts in ≤ 250 ms"
      },
      {
        id: "b",
        text: "Stutter in < 1 % of plays"
      },
      {
        id: "c",
        text: "Cost per stream-hour grows sub-linearly"
      },
      {
        id: "d",
        text: "Licensing contracts require DRM and per-country rules"
      }
    ],
    correctOptionId: "d",
    explanation: "Licensing DRM and per-country rules (C1) is a non-negotiable constraint the architecture must stay inside. Start latency (QA1), stutter rate (QA2), and sub-linear cost per stream-hour (QA8) are quality-attribute scenarios that can be traded off against each other."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q5",
    quiz: "lecture-6-practice",
    lesson: "requirements-and-quality-scenarios",
    section: "prioritising-the-utility-tree",
    prompt: "Why are QA1, QA3, QA5, QA6 and C1 Streamify's architecturally significant requirements?",
    options: [
      {
        id: "a",
        text: "The four scenarios rate (High, High) in the utility tree, and C1 is a hard licensing constraint that shapes the core design"
      },
      {
        id: "b",
        text: "They were written first"
      },
      {
        id: "c",
        text: "They are the easiest to implement"
      },
      {
        id: "d",
        text: "Every requirement is an ASR"
      }
    ],
    correctOptionId: "a",
    explanation: "Streamify's utility tree scores quality scenarios on business importance and technical difficulty, picking out the (High, High) scenarios (QA1, QA3, QA5, QA6) as the hardest and highest-value ones to design first. Constraint C1 appears alongside them in Streamify's condensed utility table because licensing (DRM and per-country rights) is a non-negotiable limit that directly forces central authority, encryption, and key-service decisions. Writing order does not make a requirement architecturally significant, easy items are Low difficulty (not ASRs), and treating every requirement as an ASR means nothing is prioritized."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q6",
    quiz: "lecture-6-practice",
    lesson: "decomposing-streamify",
    section: "decomposition-criteria",
    prompt: "Which split is NOT justified by any of the lecture's decomposition criteria?",
    options: [
      {
        id: "a",
        text: "Separating Playlists from Identity because each owns its own data"
      },
      {
        id: "b",
        text: "Putting all Java code in one box and all database code in another"
      },
      {
        id: "c",
        text: "Hiding the DRM vendor behind a stable interface"
      },
      {
        id: "d",
        text: "Separating latency-critical audio delivery from throughput-oriented analytics"
      }
    ],
    correctOptionId: "b",
    explanation: "Splitting by technology layer ('all Java code' vs 'all database code') has no decomposition criterion behind it and forces multiple teams to coordinate on every feature. The other splits use valid criteria: bounded contexts owning their own data, information hiding around a changeable DRM vendor, and separating subsystems with different quality profiles."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q7",
    quiz: "lecture-6-practice",
    lesson: "decomposing-streamify",
    section: "the-twelve-subsystems",
    prompt: "FR8 (record every play) involves S1, S9, S10 and S12. What does that show?",
    options: [
      {
        id: "a",
        text: "S1 is doing too little"
      },
      {
        id: "b",
        text: "The decomposition is wrong"
      },
      {
        id: "c",
        text: "Recording a play is a data flow across subsystems, not one feature in one box"
      },
      {
        id: "d",
        text: "FR8 should be removed"
      }
    ],
    correctOptionId: "c",
    explanation: "FR8 spans four subsystems because recording a play is a cross-cutting data flow: S1 logs the play, S9 transports it durably, S10 analyzes it, and S12 pays artists. S1 is intentionally active across several rows, this flow shows healthy subsystem collaboration (not a bad decomposition), and FR8 is a core business and legal requirement that cannot be removed."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q8",
    quiz: "lecture-6-practice",
    lesson: "elements-and-press-play",
    section: "the-key-interaction-user-presses-play",
    prompt: "In the press-play sequence, why does step ⑩ (log PlayStarted) go to the bus asynchronously?",
    options: [
      {
        id: "a",
        text: "Because the bus is slow"
      },
      {
        id: "b",
        text: "Because events aren't important"
      },
      {
        id: "c",
        text: "To save storage"
      },
      {
        id: "d",
        text: "So telemetry never blocks playback and QA1's 250 ms budget holds (derived constraint 1)"
      }
    ],
    correctOptionId: "d",
    explanation: "Handing PlayStarted to an asynchronous client logger keeps telemetry off the critical path so playback starts within the 250 ms QA1 budget (derived constraint 1). The bus is not bypassed for being slow, play events are critical for artist royalties (not unimportant), and async batching still persists all events instead of skipping them to save storage."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q9",
    quiz: "lecture-6-practice",
    lesson: "elements-and-press-play",
    section: "data-stores-polyglot-persistence",
    prompt: "Which store fits user accounts and billing, according to the polyglot-persistence table?",
    options: [
      {
        id: "a",
        text: "A relational database, for transactions"
      },
      {
        id: "b",
        text: "Object storage + CDN"
      },
      {
        id: "c",
        text: "A search engine"
      },
      {
        id: "d",
        text: "An append-only event log"
      }
    ],
    correctOptionId: "a",
    explanation: "User accounts and billing require strong consistency and multi-step transactions, which fits a relational database. Object storage plus CDN is for immutable audio blobs, a search engine uses an inverted index for catalog queries, and an append-only event log is for play streams and analytics."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q10",
    quiz: "lecture-6-practice",
    lesson: "choosing-styles-per-subsystem",
    section: "the-style-fit-matrix",
    prompt: "S7 audio delivery appears twice in the style fit matrix. Why?",
    options: [
      {
        id: "a",
        text: "A copy-paste error"
      },
      {
        id: "b",
        text: "The same subsystem and requirement (QA1) used hybrid P2P from 2008 and client-server via CDN from ~2014, because the context changed"
      },
      {
        id: "c",
        text: "Audio delivery needs two styles at once"
      },
      {
        id: "d",
        text: "One row is for premium users"
      }
    ],
    correctOptionId: "b",
    explanation: "S7 appears twice because its style changed over time as context shifted: hybrid P2P served QA1 when bandwidth was costly and users were on desktops (ADR-001), then CDN client-server replaced it around 2014 when mobile dominated and bandwidth got cheaper (ADR-004). It is not a typo, both rows are not used together in the modern system, and the split is historical, not free versus premium users."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q11",
    quiz: "lecture-6-practice",
    lesson: "choosing-styles-per-subsystem",
    section: "style-2-layered",
    prompt: "Which statement about layered vs. client-server is correct?",
    options: [
      {
        id: "a",
        text: "You must choose one of them"
      },
      {
        id: "b",
        text: "Client-server is a kind of layering"
      },
      {
        id: "c",
        text: "Layered answers how code is organised (module view); client-server answers how running parts interact (C&C view), so they are combined"
      },
      {
        id: "d",
        text: "Layered is only for frontends"
      }
    ],
    correctOptionId: "c",
    explanation: "Layered structures code inside a deployable unit (a module view), while client-server structures how running processes interact across machines (a C&C view), so Streamify combines both. You do not choose one over the other, client-server is a runtime interaction style (not a kind of layering), and Streamify uses layering inside backend services as well as frontends."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q12",
    quiz: "lecture-6-practice",
    lesson: "choosing-styles-per-subsystem",
    section: "style-5-messaging-publishsubscribe",
    prompt: "How does Streamify get 'effectively once' processing of play events from an at-least-once bus?",
    options: [
      {
        id: "a",
        text: "The bus never duplicates"
      },
      {
        id: "b",
        text: "By switching to synchronous REST"
      },
      {
        id: "c",
        text: "By deleting old events"
      },
      {
        id: "d",
        text: "Unique event IDs plus idempotent consumers that remove duplicates"
      }
    ],
    correctOptionId: "d",
    explanation: "Combining an at-least-once bus (so no event is lost) with unique event IDs and idempotent consumers that drop repeats produces effectively-once processing. At-least-once delivery can send duplicates on retries, synchronous REST hurts latency and availability without guaranteeing once-only processing, and deleting old events would lose data instead of preventing duplicate payouts."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q13",
    quiz: "lecture-6-practice",
    lesson: "choosing-styles-per-subsystem",
    section: "style-3-peer-to-peer-historic-2008-to-2014",
    prompt: "Why was pure P2P never an option for Streamify?",
    options: [
      {
        id: "a",
        text: "Licensing, authentication and royalties need a central authority that untrusted peers can't provide"
      },
      {
        id: "b",
        text: "Peers are too slow"
      },
      {
        id: "c",
        text: "P2P can't send audio"
      },
      {
        id: "d",
        text: "It was too cheap"
      }
    ],
    correctOptionId: "a",
    explanation: "Untrusted user devices cannot enforce per-country licensing, authentication, or accurate royalty counts, which is why Streamify only ever used hybrid P2P with central servers keeping authority. Peers delivered audio fast enough to keep median latency around 250 ms, P2P did transmit encrypted audio chunks, and lower bandwidth cost was why P2P was adopted, not a reason to reject it."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q14",
    quiz: "lecture-6-practice",
    lesson: "integrated-architecture-and-evaluation",
    section: "evaluating-the-architecture-atam-lite",
    prompt: "Which is a trade-off point instead of a sensitivity point?",
    options: [
      {
        id: "a",
        text: "Client cache size"
      },
      {
        id: "b",
        text: "At-least-once messaging: improves reliability, but needs dedupe and adds complexity"
      },
      {
        id: "c",
        text: "The CDN cache-hit ratio"
      },
      {
        id: "d",
        text: "The partitioning key of event topics"
      }
    ],
    correctOptionId: "b",
    explanation: "A trade-off point is a decision that helps one quality attribute while hurting another, such as at-least-once messaging boosting reliability at the cost of de-duplication complexity. Client cache size, the CDN cache-hit ratio, and event topic partitioning keys are sensitivity points, where adjusting one parameter strongly shifts one or more qualities."
  },
  {
    id: "advanced-software-engineering/lecture-6-practice/q15",
    quiz: "lecture-6-practice",
    lesson: "integrated-architecture-and-evaluation",
    section: "architecture-decision-records",
    prompt: "What makes ADR-002 the 'strongest form' of ADR in the lecture?",
    options: [
      {
        id: "a",
        text: "It is the longest"
      },
      {
        id: "b",
        text: "It was written first"
      },
      {
        id: "c",
        text: "It lists three rejected alternatives, each with a reason"
      },
      {
        id: "d",
        text: "It has no consequences section"
      }
    ],
    correctOptionId: "c",
    explanation: "ADR-002 is the strongest form because it explicitly records three rejected alternatives (synchronous REST, direct client DB writes, nightly log shipping) along with why each was rejected, helping reviewers see what was weighed. Length or being written first does not make an ADR strong, and omitting the consequences section would weaken an ADR."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q1",
    quiz: "lecture-7-practice",
    lesson: "why-patterns-and-strategy",
    section: "what-a-design-pattern-is-and-what-it-isnt",
    prompt: "Which statement best describes a design pattern?",
    options: [
      {
        id: "a",
        text: "A named, proven solution to a recurring problem in a context"
      },
      {
        id: "b",
        text: "A library you import to get proven behavior"
      },
      {
        id: "c",
        text: "A rule that every class must follow"
      },
      {
        id: "d",
        text: "A UML diagram of a finished system"
      }
    ],
    correctOptionId: "a",
    explanation: "A design pattern is a named, proven template for arranging classes in response to a recurring problem in a context, giving a team shared vocabulary. It is not a code library you import, not a mandatory rule for every class (you apply a pattern only when a real change demands it), and not a UML diagram of one finished system."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q2",
    quiz: "lecture-7-practice",
    lesson: "why-patterns-and-strategy",
    section: "the-trap-of-naive-inheritance",
    prompt: "SimUDuck added fly() to the Duck superclass and a rubber duck started flying. Which belief caused this?",
    options: [
      {
        id: "a",
        text: "\"Program to an interface\""
      },
      {
        id: "b",
        text: "\"Inheritance = reuse\""
      },
      {
        id: "c",
        text: "\"Encapsulate what varies\""
      },
      {
        id: "d",
        text: "\"Favor composition over inheritance\""
      }
    ],
    correctOptionId: "b",
    explanation: "Treating inheritance as automatic code reuse puts fly() in the Duck superclass so every subclass inherits it, including RubberDuck. The other three options are the three design principles from the lesson that fix the SimUDuck problem: programming to an interface, encapsulating what varies, and favoring composition over inheritance."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q3",
    quiz: "lecture-7-practice",
    lesson: "why-patterns-and-strategy",
    section: "the-strategy-pattern",
    prompt: "After the Strategy refactoring, a ModelDuck calls setFlyBehavior(new FlyRocketPowered()). What has to change in the Duck class?",
    options: [
      {
        id: "a",
        text: "performFly() needs a new if branch for rockets"
      },
      {
        id: "b",
        text: "Duck needs a new subclass RocketDuck"
      },
      {
        id: "c",
        text: "Nothing: Duck delegates to whatever FlyBehavior it holds"
      },
      {
        id: "d",
        text: "FlyBehavior must become an abstract class"
      }
    ],
    correctOptionId: "c",
    explanation: "Because Duck.performFly() delegates to whichever FlyBehavior object it holds, swapping in FlyRocketPowered requires zero edits to Duck. Adding an if branch would break OCP, creating a RocketDuck subclass is unnecessary when composition swaps behavior at runtime, and FlyBehavior remains an interface with no need to become an abstract class."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q4",
    quiz: "lecture-7-practice",
    lesson: "observer-pattern",
    section: "the-observer-pattern-1",
    prompt: "In the Observer pattern, which object keeps the list of interested parties?",
    options: [
      {
        id: "a",
        text: "Each observer keeps a list of subjects"
      },
      {
        id: "b",
        text: "A separate factory"
      },
      {
        id: "c",
        text: "The client's main method"
      },
      {
        id: "d",
        text: "The subject"
      }
    ],
    correctOptionId: "d",
    explanation: "In Observer, the subject owns the state and keeps the list of registered observers, exposing register, remove, and notify methods. Observers do not keep a list of all subjects (an observer may hold one subject reference only to unregister), factories handle object creation (not subscriptions), and main only wires the initial objects together."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q5",
    quiz: "lecture-7-practice",
    lesson: "observer-pattern",
    section: "four-ways-observer-bites",
    prompt: "A display window is closed, but it keeps receiving weather updates and is never garbage-collected. Which Observer pitfall is this?",
    options: [
      {
        id: "a",
        text: "Lapsed listener (memory leak)"
      },
      {
        id: "b",
        text: "Ordering"
      },
      {
        id: "c",
        text: "Threading"
      },
      {
        id: "d",
        text: "Back-pressure"
      }
    ],
    correctOptionId: "a",
    explanation: "When a closed display never calls removeObserver, the subject still holds a reference to it, creating a lapsed listener memory leak that blocks garbage collection. Ordering is assuming observers are notified in a fixed sequence, threading is blocking or racing across threads during notification, and back-pressure is a fast producer outpacing a slow consumer."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q6",
    quiz: "lecture-7-practice",
    lesson: "observer-pattern",
    section: "push-or-pull",
    prompt: "You add a windSpeed field to the weather station. With which style do you NOT have to change every observer's update() signature?",
    options: [
      {
        id: "a",
        text: "Push"
      },
      {
        id: "b",
        text: "Pull"
      },
      {
        id: "c",
        text: "Both styles need the change"
      },
      {
        id: "d",
        text: "Neither: Observer can't carry new fields"
      }
    ],
    correctOptionId: "b",
    explanation: "In pull style, update() takes no measurements and observers call getters on the subject, so adding getWindSpeed() leaves every existing observer's update() signature untouched. In push style, measurements are parameters to update(), so adding a field forces every observer implementation to change. That means both styles do not need the edit, and Observer supports new fields through either style."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q7",
    quiz: "lecture-7-practice",
    lesson: "factory-patterns",
    section: "step-2-factory-method",
    prompt: "In Factory Method, who decides which concrete product class is created?",
    options: [
      {
        id: "a",
        text: "The client that calls orderPizza()"
      },
      {
        id: "b",
        text: "The abstract creator's final method"
      },
      {
        id: "c",
        text: "A subclass of the creator, by overriding the factory method"
      },
      {
        id: "d",
        text: "The product class itself"
      }
    ],
    correctOptionId: "c",
    explanation: "In Factory Method, the abstract creator defines a final process (orderPizza()) and defers object creation to a subclass (such as NYPizzaStore) that overrides createPizza(). The client only picks a regional store and passes a pizza type name, the creator's final method delegates creation instead of naming concrete classes, and the product class is what gets instantiated, not the decision maker."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q8",
    quiz: "lecture-7-practice",
    lesson: "factory-patterns",
    section: "step-3-abstract-factory",
    prompt: "Head office wants every New York pizza made only with New York dough, sauce and cheese, never mixed with Chicago ones. Which pattern fits best?",
    options: [
      {
        id: "a",
        text: "Simple Factory"
      },
      {
        id: "b",
        text: "Template Method"
      },
      {
        id: "c",
        text: "Iterator"
      },
      {
        id: "d",
        text: "Abstract Factory"
      }
    ],
    correctOptionId: "d",
    explanation: "Abstract Factory provides one interface with creation methods for a matching family of products (dough, sauce, cheese), so one regional factory guarantees New York and Chicago ingredients are never mixed. Simple Factory is an idiom for creating a single product type in one helper class, Template Method fixes steps of an algorithm instead of families of related objects, and Iterator walks through a collection."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q9",
    quiz: "lecture-7-practice",
    lesson: "factory-patterns",
    section: "step-1-simple-factory",
    prompt: "Which statement about Simple Factory is TRUE?",
    options: [
      {
        id: "a",
        text: "It moves creation into one class, and is an idiom instead of a classic pattern"
      },
      {
        id: "b",
        text: "It is one of the 23 classic Gang of Four (GoF) patterns"
      },
      {
        id: "c",
        text: "It removes the if/else chain completely"
      },
      {
        id: "d",
        text: "It relies on subclasses overriding a create method"
      }
    ],
    correctOptionId: "a",
    explanation: "Simple Factory isolates object creation into one helper class, and it is a common programming idiom, not one of the 23 classic Gang of Four (GoF) patterns from the original Design Patterns book. The if/else chain is moved into the factory instead of being removed completely, and relying on subclasses to override an abstract create method describes Factory Method."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q10",
    quiz: "lecture-7-practice",
    lesson: "command-pattern",
    section: "the-command-pattern-1",
    prompt: "In the remote-control example, which object is the invoker?",
    options: [
      {
        id: "a",
        text: "The Light"
      },
      {
        id: "b",
        text: "The RemoteControl"
      },
      {
        id: "c",
        text: "The LightOnCommand"
      },
      {
        id: "d",
        text: "The client that sets up the slots"
      }
    ],
    correctOptionId: "b",
    explanation: "RemoteControl is the invoker because it holds Command objects in its slots and calls execute() without knowing which device they control. Light is the receiver that performs the work, LightOnCommand is the command binding the action to the receiver, and the setup code is the client that creates and loads commands into the remote."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q11",
    quiz: "lecture-7-practice",
    lesson: "command-pattern",
    section: "macro-commands-party-mode",
    prompt: "A MacroCommand turns on the stereo and then sets its volume. Why does its undo() run the commands in reverse order?",
    options: [
      {
        id: "a",
        text: "Reverse order is faster"
      },
      {
        id: "b",
        text: "Java arrays can only be read backwards in undo()"
      },
      {
        id: "c",
        text: "Undo must unwind like a stack: restore the volume before switching the stereo off"
      },
      {
        id: "d",
        text: "So that NoCommand runs first"
      }
    ],
    correctOptionId: "c",
    explanation: "Undoing a sequence must unwind in last-in, first-out stack order so dependent state is restored properly: if the stereo were switched off first, restoring its volume would run on a powered-off device. Looping backwards is not faster, Java arrays can be iterated in either direction, and NoCommand is a Null Object for empty slots, not part of a macro sequence."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q12",
    quiz: "lecture-7-practice",
    lesson: "command-pattern",
    section: "command-vs-strategy",
    prompt: "Command and Strategy both have one interface with many implementations. What really separates them?",
    options: [
      {
        id: "a",
        text: "Command uses inheritance, Strategy uses composition"
      },
      {
        id: "b",
        text: "Strategy can only have one implementation"
      },
      {
        id: "c",
        text: "Command objects cannot hold state"
      },
      {
        id: "d",
        text: "Their intent: Strategy is how something is done and returns now; Command is what to do, and can be queued, logged or undone"
      }
    ],
    correctOptionId: "d",
    explanation: "Command and Strategy look identical on a class diagram, so their intent separates them: Strategy encapsulates how a task is computed right away, whereas Command encapsulates what action to run (and when), allowing queuing, logging, and undo. Both patterns use composition instead of inheritance, Strategy usually has multiple interchangeable implementations, and Command objects routinely store receiver references and captured undo state."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q13",
    quiz: "lecture-7-practice",
    lesson: "facade-and-template-method",
    section: "the-principle-of-least-knowledge",
    prompt: "station.getThermometer().getTemperature() breaks which principle?",
    options: [
      {
        id: "a",
        text: "The Law of Demeter (Principle of Least Knowledge)"
      },
      {
        id: "b",
        text: "The Hollywood Principle"
      },
      {
        id: "c",
        text: "The Open-Closed Principle"
      },
      {
        id: "d",
        text: "Liskov Substitution"
      }
    ],
    correctOptionId: "a",
    explanation: "Chaining station.getThermometer().getTemperature() reaches through one object into its internal parts (a train wreck), breaking the Law of Demeter ('talk only to your immediate friends'). The Hollywood Principle is about high-level frameworks calling low-level hooks, OCP is about extending without editing existing code, and Liskov Substitution is about subtypes honoring base-type contracts."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q14",
    quiz: "lecture-7-practice",
    lesson: "facade-and-template-method",
    section: "three-kinds-of-methods-in-a-template-class",
    prompt: "In CaffeineBeverage, customerWantsCondiments() returns true by default and Coffee may override it. What kind of method is it?",
    options: [
      {
        id: "a",
        text: "An abstract step"
      },
      {
        id: "b",
        text: "A hook"
      },
      {
        id: "c",
        text: "A concrete final step"
      },
      {
        id: "d",
        text: "A factory method"
      }
    ],
    correctOptionId: "b",
    explanation: "A hook is a method implemented with a default or empty body in the template class that subclasses may optionally override to customize one decision. Abstract steps (brew, addCondiments) have no body and must be overridden, concrete final steps (prepareRecipe) cannot be overridden, and a factory method is specifically for creating an object."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q15",
    quiz: "lecture-7-practice",
    lesson: "facade-and-template-method",
    section: "facade-adapter-and-decorator-three-wrappers",
    prompt: "You must wrap one old projector so it works with a new unified controller API, without simplifying anything. Which wrapper is this?",
    options: [
      {
        id: "a",
        text: "Facade"
      },
      {
        id: "b",
        text: "Decorator"
      },
      {
        id: "c",
        text: "Adapter"
      },
      {
        id: "d",
        text: "Composite"
      }
    ],
    correctOptionId: "c",
    explanation: "An Adapter wraps an object to convert its incompatible interface into the interface the client expects without simplifying a subsystem. A Facade simplifies a whole subsystem behind a higher-level interface, a Decorator adds extra responsibilities while keeping the same interface unchanged, and Composite builds part-whole tree hierarchies instead of translating interfaces."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q16",
    quiz: "lecture-7-practice",
    lesson: "iterator-composite-and-choosing-patterns",
    section: "the-pattern",
    prompt: "What does the Iterator pattern let the waitress do?",
    options: [
      {
        id: "a",
        text: "Sort every menu by price"
      },
      {
        id: "b",
        text: "Add submenus to a menu"
      },
      {
        id: "c",
        text: "Notify menus when a price changes"
      },
      {
        id: "d",
        text: "Walk through any menu's items without knowing how the menu stores them"
      }
    ],
    correctOptionId: "d",
    explanation: "Iterator lets the waitress walk through any menu using a uniform hasNext() and next() interface without knowing whether the menu stores items in an array, ArrayList, or hashtable. Sorting is a separate collection operation, nesting submenus inside menus is handled by Composite, and notifying dependents on state changes is Observer."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q17",
    quiz: "lecture-7-practice",
    lesson: "iterator-composite-and-choosing-patterns",
    section: "transparency-or-safety",
    prompt: "In the transparent Composite design, calling add() on a MenuItem (a leaf)…",
    options: [
      {
        id: "a",
        text: "throws an exception at runtime"
      },
      {
        id: "b",
        text: "adds a child to the item"
      },
      {
        id: "c",
        text: "is a compile error"
      },
      {
        id: "d",
        text: "adds the child to the item's parent menu"
      }
    ],
    correctOptionId: "a",
    explanation: "In the transparent Composite design, MenuComponent declares child-management methods like add(), so calling add() on a leaf (MenuItem) compiles cleanly and throws UnsupportedOperationException at runtime. A leaf cannot hold children so it does not add one to itself, it becomes a compile error only in the safety variant where add() lives solely on Menu, and it never forwards the child to a parent menu."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q18",
    quiz: "lecture-7-practice",
    lesson: "iterator-composite-and-choosing-patterns",
    section: "the-anti-pattern-patternitis",
    prompt: "Which is a symptom of patternitis?",
    options: [
      {
        id: "a",
        text: "Using Observer for a GUI button's listeners"
      },
      {
        id: "b",
        text: "A Strategy interface with exactly one implementation and no planned second one"
      },
      {
        id: "c",
        text: "Refactoring to Command when undo is required"
      },
      {
        id: "d",
        text: "Using a Facade in front of a complex SDK"
      }
    ],
    correctOptionId: "b",
    explanation: "Patternitis is adding pattern machinery where no real change justifies it, such as creating a Strategy interface that has only one implementation and no planned second one. Using Observer for GUI listeners, Command for undoable actions, and a Facade over a complex SDK each answer a real, present design need."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q19",
    quiz: "lecture-7-practice",
    lesson: "observer-pattern",
    section: "debrief-two-patterns-two-questions",
    prompt: "When price ticks arrive faster than a chart observer can redraw, which is NOT one of the lesson's four back-pressure choices?",
    options: [
      {
        id: "a",
        text: "Buffer the ticks in a bounded queue"
      },
      {
        id: "b",
        text: "Drop old ticks and keep only the latest"
      },
      {
        id: "c",
        text: "Switch all observers from pull style to push style"
      },
      {
        id: "d",
        text: "Signal upstream so the producer slows down, such as with request(n)"
      }
    ],
    correctOptionId: "c",
    explanation: "Switching from pull style to push style changes how fields are passed into update(), not how fast ticks arrive, so it does not solve back-pressure. Buffering ticks in a bounded queue, dropping old ticks to keep only the latest, and signaling upstream with request(n) (along with periodic sampling) are the lesson's four back-pressure strategies."
  },
  {
    id: "advanced-software-engineering/lecture-7-practice/q20",
    quiz: "lecture-7-practice",
    lesson: "command-pattern",
    section: "undo-and-redo-with-two-stacks",
    prompt: "In an editor that tracks undo and redo with two stacks, a user runs three commands, calls undo() once, and then runs a new Insert command. What happens to the redo stack?",
    options: [
      {
        id: "a",
        text: "It keeps the undone command on top so redo() can still replay it"
      },
      {
        id: "b",
        text: "It moves the undone command back onto the undo stack automatically"
      },
      {
        id: "c",
        text: "It throws an exception unless NoCommand is pushed first"
      },
      {
        id: "d",
        text: "It is cleared, because running a new command forks history"
      }
    ],
    correctOptionId: "d",
    explanation: "When a new command runs after an undo, history forks, so run() clears the redo stack and the earlier undone command can no longer be redone. Keeping the undone command on top would let redo() replay an incompatible branch of history, moving it back to the undo stack would silently re-apply an undone edit, and NoCommand is a Null Object for empty slots, not a guard for history stacks."
  }
];
