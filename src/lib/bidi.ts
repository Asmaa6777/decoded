/* ============================================================
   Mixing English into Arabic text cleanly.

   Arabic runs right to left. An English term, a number or a
   formula inside an Arabic sentence runs left to right. Left to
   the browser, a run like "public key (e, N)." can get its
   brackets and full stop moved to the wrong side. Wrapping each
   left-to-right run as an isolated island fixes that: the run
   keeps its own order, and the Arabic sentence around it keeps
   its own.
   ============================================================ */

/** Letters and digits that start or end a left-to-right run. */
const EDGE = /[A-Za-z0-9\u00C0-\u024F]/;
/** Characters a run may continue through, as long as it ends on an EDGE character. */
const INNER = /[A-Za-z0-9\u00C0-\u024F \-_.,'’/+=×−%:()[\]<>≤≥^*&#|"·→←↔∈∉⊆∪∩≠≈≡φπΣΘΩθλμσΔαβγε]/;

export type BidiSegment = { text: string; ltr: boolean };

/** Splits text into Arabic (or neutral) pieces and left-to-right runs. */
export function splitLatinRuns(text: string): BidiSegment[] {
  const out: BidiSegment[] = [];
  let i = 0;
  let plain = "";
  while (i < text.length) {
    if (!EDGE.test(text[i])) {
      plain += text[i++];
      continue;
    }
    // grow the run as far as it may go, then cut it back to its last letter or digit
    let j = i;
    while (j < text.length && INNER.test(text[j])) j++;
    let end = j;
    while (end > i && !EDGE.test(text[end - 1]) && !closesBracketOpenedInside(text, i, end)) end--;
    if (plain) out.push({ text: plain, ltr: false });
    plain = "";
    out.push({ text: text.slice(i, end), ltr: true });
    i = end;
  }
  if (plain) out.push({ text: plain, ltr: false });
  return out;
}

/** Keeps a closing bracket at the end of a run when the run opened it: "f(x)" stays whole. */
function closesBracketOpenedInside(text: string, start: number, end: number) {
  const last = text[end - 1];
  const open = last === ")" ? "(" : last === "]" ? "[" : null;
  if (!open) return false;
  const inner = text.slice(start, end - 1);
  return inner.split(open).length - 1 > inner.split(last).length - 1;
}

/** Unicode isolate marks, for text that can't hold markup (component props such as quiz prompts). */
const LRI = "\u2066";
const PDI = "\u2069";

/** Wraps each left-to-right run in isolate marks, for showing inside right-to-left text. */
export function isolateLatin(text: string): string {
  return splitLatinRuns(text)
    .map((s) => (s.ltr ? `${LRI}${s.text}${PDI}` : s.text))
    .join("");
}

/** True when text contains Arabic letters. */
export const hasArabic = (text: string) => /[\u0600-\u06FF]/.test(text);
