import type { LessonKind } from "@/content/registry";

/* Line icons from the Decoded brand sheet. All are 24×24, stroke-based and
   take currentColor, so callers colour them with a text-* class. */

type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  "aria-hidden": true as const,
  focusable: false as const,
};

const COURSE_GLYPHS: Record<string, (p: IconProps) => JSX.Element> = {
  // accepting state with an entry arrow
  "theory-of-computation": ({ className }) => (
    <svg {...base} className={className}>
      <circle cx="14" cy="12" r="7" />
      <circle cx="14" cy="12" r="4" />
      <path d="M1 12h5M4 9l3 3-3 3" />
    </svg>
  ),
  // shell prompt
  "computer-literacy": ({ className }) => (
    <svg {...base} className={className}>
      <path d="M4 7l5 5-5 5M12 17h8" />
    </svg>
  ),
  // sorted bars
  "algorithm-design-and-analysis": ({ className }) => (
    <svg {...base} strokeWidth={2.6} strokeLinecap="square" className={className}>
      <path d="M5 20v-6M12 20V9M19 20V4" />
    </svg>
  ),
  // balanced tree: a root and two children
  "advanced-algorithms": ({ className }) => (
    <svg {...base} className={className}>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="18" r="2.5" fill="currentColor" />
      <path d="M10.6 7.1L7.2 15.8M13.4 7.1l3.4 8.7" />
    </svg>
  ),
  // a segment tree: one span split into halves, then quarters
  "advanced-data-structures": ({ className }) => (
    <svg {...base} className={className}>
      <path d="M4 5h16M4 12h7M13 12h7M4 19h3M9 19h2M13 19h2M17 19h3" />
      <path d="M12 5v4M7.5 12v4M16.5 12v4" />
      <circle cx="16.5" cy="19" r="1.6" fill="currentColor" />
    </svg>
  ),
  // three stacked layers: an architecture
  "advanced-software-engineering": ({ className }) => (
    <svg {...base} className={className}>
      <rect x="4" y="4" width="16" height="4" rx="1" />
      <rect x="4" y="10" width="7" height="4" rx="1" />
      <rect x="13" y="10" width="7" height="4" rx="1" fill="currentColor" />
      <rect x="4" y="16" width="16" height="4" rx="1" />
    </svg>
  ),
  // bracketed matrix
  "computational-mathematics": ({ className }) => (
    <svg {...base} className={className}>
      <path d="M7 4H4v16h3M17 4h3v16h-3" />
      <path d="M9 9h.01M15 9h.01M9 15h.01M15 15h.01" strokeWidth={2.6} strokeLinecap="round" />
    </svg>
  ),
  // a processor with its registers
  "computer-organization": ({ className }) => (
    <svg {...base} className={className}>
      <rect x="3" y="4" width="18" height="16" rx="1" />
      <path d="M3 10h18M9 10v10M13 15h4" />
    </svg>
  ),
  // assembly: an instruction pointer on a line of code
  microprocessors: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M3 8l4 4-4 4M11 7h10M11 12h6M11 17h10" />
    </svg>
  ),
  // pipeline stages, overlapped
  "computer-architecture": ({ className }) => (
    <svg {...base} className={className}>
      <rect x="2" y="4" width="9" height="4" />
      <rect x="7.5" y="10" width="9" height="4" />
      <rect x="13" y="16" width="9" height="4" />
    </svg>
  ),
  // a NAND gate
  "logic-design": ({ className }) => (
    <svg {...base} className={className}>
      <path d="M5 5h6a7 7 0 010 14H5z" />
      <circle cx="19.5" cy="12" r="1.8" />
      <path d="M1 9h4M1 15h4M21.3 12H23" />
    </svg>
  ),
  // chip
  "operating-systems": ({ className }) => (
    <svg {...base} className={className}>
      <rect x="6" y="6" width="12" height="12" rx="1" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  ),
  // three connected nodes
  "distributed-systems": ({ className }) => (
    <svg {...base} className={className}>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="5" cy="18" r="2.5" />
      <circle cx="19" cy="18" r="2.5" />
      <path d="M11 7.3L6.3 15.8M13 7.3l4.7 8.5M7.5 18h9" />
    </svg>
  ),
  // Venn diagram: two overlapping sets, the shared region filled
  "discrete-mathematics": ({ className }) => (
    <svg {...base} className={className}>
      <circle cx="9" cy="12" r="6.5" />
      <circle cx="15" cy="12" r="6.5" />
      <path d="M12 6.2a6.5 6.5 0 010 11.6a6.5 6.5 0 010-11.6z" fill="currentColor" stroke="none" />
    </svg>
  ),
  // a node pointing to the next: the linked list every structure starts from
  "data-structures": ({ className }) => (
    <svg {...base} className={className}>
      <rect x="2" y="8" width="7" height="8" />
      <rect x="15" y="8" width="7" height="8" />
      <path d="M9 12h5M12 10l2 2-2 2" />
    </svg>
  ),
  // a globe: one machine reaching the whole network
  "computer-networks": ({ className }) => (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
    </svg>
  ),
  // a diagonal line drawn as pixel steps
  "computer-graphics": ({ className }) => (
    <svg {...base} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <path d="M6 18h3v-3h3v-3h3V9h3V6" />
    </svg>
  ),
  // target
  "the-exam-mind": ({ className }) => (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  ),
  // game controller: d-pad and action buttons
  "game-development": ({ className }) => (
    <svg {...base} className={className}>
      <rect x="2.5" y="6.5" width="19" height="11" rx="5.5" />
      <path d="M6.5 12h4M8.5 10v4" />
      <circle cx="15.5" cy="10.8" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="13.2" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
};

/** The course's glyph, or a plain square for a course without one yet. */
export function CourseGlyph({ slug, className = "h-6 w-6" }: { slug: string; className?: string }) {
  const Glyph = COURSE_GLYPHS[slug];
  if (Glyph) return <Glyph className={className} />;
  return (
    <svg {...base} className={className}>
      <rect x="5" y="5" width="14" height="14" rx="1" />
    </svg>
  );
}

const KIND_LABEL: Record<LessonKind, string> = { theory: "Theory", practical: "Practical", quiz: "Quiz" };

/** Book for theory, code brackets for practical, check box for quiz. */
export function LessonKindIcon({ kind, className = "h-4 w-4" }: { kind: LessonKind; className?: string }) {
  const label = KIND_LABEL[kind];
  return (
    <svg {...base} aria-hidden={undefined} role="img" aria-label={label} className={className}>
      <title>{label}</title>
      {kind === "theory" && <path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z" />}
      {kind === "practical" && <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />}
      {kind === "quiz" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M8 12l3 3 5-6" />
        </>
      )}
    </svg>
  );
}
