import { existsSync, readFileSync } from "fs";
import path from "path";
import { splitLatinRuns } from "./bidi";
import { markdownHeadings } from "./headingIds";

/**
 * For Arabic lessons only (src/content/<course>/ar/<file>.mdx). Does two things at build time:
 *
 * 1. Every left-to-right run inside the prose (an English term, a number, a short formula
 *    such as "f(x)") becomes <bdi dir="ltr">, so it sits in the Arabic sentence as one
 *    island and its brackets and punctuation stay where the writer put them.
 * 2. Each heading gets the id of the English lesson's heading in the same position, so
 *    #section links, the contents sidebar and link previews work in both languages.
 *    src/test/arabic-lessons.test.tsx checks the two lessons' headings line up.
 *
 * Runs before rehype-slug (which keeps ids that are already set) and before KaTeX.
 */

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

/** Elements whose text is code, maths or drawing, never prose. */
const SKIP = new Set(["pre", "code", "kbd", "samp", "svg", "math", "script", "style", "bdi"]);

const classesOf = (n: HastNode) => {
  const c = n.properties?.className;
  return Array.isArray(c) ? c.map(String) : typeof c === "string" ? c.split(" ") : [];
};
const isSkipped = (n: HastNode) =>
  n.type === "element" && (SKIP.has(n.tagName ?? "") || classesOf(n).some((c) => c.includes("math") || c.includes("katex")));

export function isolateRuns(node: HastNode) {
  if (isSkipped(node) || !node.children) return;
  const next: HastNode[] = [];
  for (const child of node.children) {
    if (child.type === "text" && child.value) {
      for (const seg of splitLatinRuns(child.value)) {
        next.push(
          seg.ltr
            ? { type: "element", tagName: "bdi", properties: { dir: "ltr" }, children: [{ type: "text", value: seg.text }] }
            : { type: "text", value: seg.text },
        );
      }
    } else {
      isolateRuns(child);
      next.push(child);
    }
  }
  node.children = next;
}

const HEADING = /^h([1-6])$/;

function headingsOf(node: HastNode, out: HastNode[] = []) {
  if (node.type === "element" && HEADING.test(node.tagName ?? "")) out.push(node);
  for (const c of node.children ?? []) headingsOf(c, out);
  return out;
}

/** "…/<course>/ar/m1-02-x.mdx" → "…/<course>/m1-02-x.mdx" */
export const englishSibling = (file: string) => file.replace(/[\\/]ar[\\/]([^\\/]+\.mdx)$/, `${path.sep}$1`);

export const isArabicLessonPath = (file: string | undefined) => !!file && /[\\/]content[\\/][^\\/]+[\\/]ar[\\/][^\\/]+\.mdx$/.test(file.split("?")[0]);

export default function rehypeArabic() {
  return (tree: HastNode, file: { path?: string; history?: string[] }) => {
    const where = (file.path ?? file.history?.[0] ?? "").split("?")[0];
    if (!isArabicLessonPath(where)) return;

    const english = englishSibling(where);
    if (existsSync(english)) {
      const ids = markdownHeadings(readFileSync(english, "utf8"));
      headingsOf(tree).forEach((h, i) => {
        const level = Number(HEADING.exec(h.tagName ?? "")![1]);
        if (ids[i] && ids[i].level === level) (h.properties ??= {}).id = ids[i].id;
      });
    }
    isolateRuns(tree);
  };
}
