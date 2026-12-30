import { readFileSync } from "fs";
import path from "path";
import { Suspense } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { courses, flattenLessons, getLesson } from "@/content/registry";
import { arabicKeyFromPath, arabicLesson, arabicLessonKeys } from "@/content/arabic";
import { ArabicContentContext } from "@/hooks/useLessonLanguage";
import { hasArabic, isolateLatin, splitLatinRuns } from "@/lib/bidi";
import { markdownHeadings } from "@/lib/headingIds";
import { englishSibling, isArabicLessonPath, isolateRuns } from "@/lib/rehypeArabic";
import LessonPage from "@/pages/LessonPage";

vi.setConfig({ testTimeout: 60_000 });

/* Arabic lessons: src/content/<course>/ar/<same file name as the English lesson>.mdx.
   How to write them: docs/writing-arabic.md. */

const sources = import.meta.glob<string>("/src/content/*/ar/*.mdx", { query: "?raw", import: "default", eager: true });
const arabicFiles = Object.entries(sources).map(([file, src]) => ({ file, src: src.replace(/\r\n/g, "\n") }));
const englishSource = (file: string) =>
  readFileSync(path.join(process.cwd(), file.replace("/ar/", "/")), "utf8").replace(/\r\n/g, "\n");

describe("splitLatinRuns", () => {
  const ltr = (s: string) => splitLatinRuns(s).filter((x) => x.ltr).map((x) => x.text);

  it("keeps an English term with its spaces as one run", () => {
    expect(ltr("نستخدم الـ stored-program concept هنا")).toEqual(["stored-program concept"]);
  });
  it("leaves trailing punctuation and spaces to the Arabic sentence", () => {
    expect(ltr("هذا هو الـ CPU.")).toEqual(["CPU"]);
    expect(ltr("مثل Apple، وIBM")).toEqual(["Apple", "IBM"]);
  });
  it("keeps brackets the run opened, and drops one it didn't", () => {
    expect(ltr("الدالة f(x) هنا")).toEqual(["f(x)"]);
    expect(ltr("(الـ ALU)")).toEqual(["ALU"]);
    expect(ltr("المفتاح (e, N) العام")).toEqual(["e, N"]);
  });
  it("takes numbers and short formulas whole", () => {
    expect(ltr("من 1960 إلى 1968")).toEqual(["1960", "1968"]);
    expect(ltr("نحسب n = p × q أولًا")).toEqual(["n = p × q"]);
  });
  it("leaves Arabic-only text alone", () => {
    expect(splitLatinRuns("نص عربي فقط")).toEqual([{ text: "نص عربي فقط", ltr: false }]);
  });
  it("isolates runs with Unicode isolate marks for plain strings", () => {
    expect(isolateLatin("ما هو الـ CPU؟")).toBe("ما هو الـ \u2066CPU\u2069؟");
  });
});

describe("rehypeArabic", () => {
  it("only touches lessons in an ar/ folder", () => {
    expect(isArabicLessonPath("/x/src/content/data-structures/ar/m1-01-arrays.mdx")).toBe(true);
    expect(isArabicLessonPath("C:\\x\\src\\content\\data-structures\\ar\\m1-01-arrays.mdx")).toBe(true);
    expect(isArabicLessonPath("/x/src/content/data-structures/m1-01-arrays.mdx")).toBe(false);
    expect(englishSibling("/c/ar/m1-01-a.mdx").replace(/\\/g, "/")).toBe("/c/m1-01-a.mdx");
  });

  it("wraps English runs in <bdi dir=ltr> but leaves code and maths alone", () => {
    const tree = {
      type: "root",
      children: [
        { type: "element", tagName: "p", children: [{ type: "text", value: "الـ CPU سريع" }] },
        { type: "element", tagName: "code", children: [{ type: "text", value: "let x = 1" }] },
        { type: "element", tagName: "span", properties: { className: ["math", "math-inline"] }, children: [{ type: "text", value: "x^2" }] },
      ],
    };
    isolateRuns(tree);
    const [p, code, math] = tree.children as { children: { type: string; tagName?: string; children?: { value: string }[] }[] }[];
    expect(p.children.map((c) => c.tagName ?? c.type)).toEqual(["text", "bdi", "text"]);
    expect(p.children[1].children[0].value).toBe("CPU");
    expect(code.children).toHaveLength(1);
    expect(math.children).toHaveLength(1);
  });
});

describe("Arabic lessons", () => {
  it("there is at least one", () => {
    expect(arabicFiles.length).toBeGreaterThan(0);
    expect(arabicLessonKeys()).toHaveLength(arabicFiles.length);
  });

  for (const { file, src } of arabicFiles) {
    const key = arabicKeyFromPath(file);
    describe(file, () => {
      it("sits next to a lesson in the registry, with the same file name", () => {
        expect(key, "file name must match the English lesson's").toBeTruthy();
        const [course, lesson] = key!.split("/");
        expect(getLesson(course, lesson), `no English lesson ${key}`).toBeTruthy();
        expect(englishSource(file).length).toBeGreaterThan(0);
      });

      it("has the English lesson's headings, in the same order and levels", () => {
        const ar = markdownHeadings(src).map((h) => h.level);
        const en = markdownHeadings(englishSource(file)).map((h) => h.level);
        expect(ar).toEqual(en);
      });

      it("links only where the English lesson links, so every link is already checked", () => {
        const links = (text: string) => new Set([...text.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]));
        const english = links(englishSource(file));
        expect([...links(src)].filter((href) => !english.has(href))).toEqual([]);
      });

      it("is written in Arabic and follows the writing rules", () => {
        const prose = src.replace(/^```[\s\S]*?^```/gm, "");
        expect(hasArabic(prose)).toBe(true);
        expect(prose, "no em-dashes").not.toMatch(/—/);
        expect(prose, "use Western digits (0-9)").not.toMatch(/[\u0660-\u0669\u06F0-\u06F9]/);
      });

      it("renders, with the English heading ids and the English terms isolated", async () => {
        const [course, lesson] = key!.split("/");
        const Component = arabicLesson(course, lesson)!;
        const { container } = render(
          <ArabicContentContext.Provider value>
            <Suspense fallback={<div data-testid="loading" />}>
              <Component />
            </Suspense>
          </ArabicContentContext.Provider>,
        );
        await waitFor(() => expect(screen.queryByTestId("loading")).toBeNull(), { timeout: 60_000 });
        // the lesson's own headings sit at the top level; components such as PracticalApplication draw their own
        const ids = [...container.querySelectorAll("h1, h2, h3, h4, h5, h6")]
          .filter((h) => h.parentElement === container)
          .map((h) => h.id);
        expect(ids).toEqual(markdownHeadings(englishSource(file)).map((h) => h.id));
        expect(container.querySelector("bdi[dir=ltr]")).toBeTruthy();
        expect(container.querySelector(".katex-error")).toBeNull();
      });
    });
  }
});

describe("the language switch on a lesson page", () => {
  const [withArabic] = arabicLessonKeys();

  function show(key: string) {
    const [course, lesson] = key.split("/");
    return render(
      <MemoryRouter initialEntries={[`/courses/${course}/${lesson}`]}>
        <Routes>
          <Route path="/courses/:courseSlug/:lessonSlug" element={<LessonPage />} />
        </Routes>
      </MemoryRouter>,
    );
  }

  beforeEach(() => {
    window.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
  });
  afterEach(() => localStorage.removeItem("decoded:lesson-lang"));

  it("starts in English and switches to the Arabic version, remembering the choice", async () => {
    show(withArabic);
    await waitFor(() => expect(document.querySelector(".prose-reading h1")).toBeTruthy(), { timeout: 60_000 });
    expect(document.querySelector(".prose-reading")!.getAttribute("dir")).toBeNull();

    fireEvent.click(screen.getByRole("radio", { name: "عربي + English" }));
    await waitFor(() => expect(document.querySelector(".lesson-ar h1")).toBeTruthy(), { timeout: 60_000 });
    const body = document.querySelector(".prose-reading")!;
    expect(body.getAttribute("dir")).toBe("rtl");
    expect(body.getAttribute("lang")).toBe("ar");
    expect(localStorage.getItem("decoded:lesson-lang")).toBe("ar");
  });

  it("falls back to English with a note when a lesson has no Arabic version yet", async () => {
    localStorage.setItem("decoded:lesson-lang", "ar");
    const untranslated = courses
      .flatMap((c) => flattenLessons(c).map((l) => `${c.slug}/${l.slug}`))
      .find((k) => !arabicLessonKeys().includes(k))!;
    show(untranslated);
    await waitFor(() => expect(document.querySelector(".prose-reading h1")).toBeTruthy(), { timeout: 60_000 });
    expect(screen.getByText(/This lesson isn't in Arabic yet/)).toBeTruthy();
    expect(document.querySelector(".prose-reading")!.getAttribute("dir")).toBeNull();
  });
});
