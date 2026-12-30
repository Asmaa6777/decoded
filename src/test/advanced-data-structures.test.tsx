import { renderLesson } from "./renderLesson";
import { beforeAll, describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "fs";
import path from "path";
import { render, screen, fireEvent } from "@testing-library/react";
import { flattenLessons, getCourse } from "@/content/registry";
import { doctorNotes } from "@/content/advanced-data-structures/doctorNotes";
import { questions } from "@/content/advanced-data-structures/questions";
import { DoctorNote } from "@/components/mdx/DoctorNote";
import { rbRun, parseRBOps } from "@/lib/ads/redBlack";
import GithubSlugger from "github-slugger";

const SLUG = "advanced-data-structures";
const dir = path.resolve(__dirname, "../content", SLUG);
const sources = readdirSync(dir)
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => ({ file: f, text: readFileSync(path.join(dir, f), "utf8") }));
const all = sources.map((s) => s.text).join("\n");

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

describe("Advanced Data Structures course", () => {
  const course = getCourse(SLUG)!;

  it("is available and registers every lesson file", () => {
    expect(course.status).toBe("available");
    expect(sources.length).toBe(flattenLessons(course).length);
  });

  it("ends every module with a quiz", () => {
    for (const m of course.modules) expect(m.lessons.at(-1)?.kind, m.title).toBe("quiz");
  });

  for (const lesson of flattenLessons(course)) {
    it(`renders "${lesson.slug}" with its title`, async () => {
      const { container, unmount } = await renderLesson(lesson);
      expect(container.querySelector("h1")?.textContent).toBe(lesson.title);
      const bad = [...container.querySelectorAll(".katex-error")].map((e) => e.getAttribute("title") ?? e.textContent);
      expect(bad, "math that KaTeX could not render").toEqual([]);
      unmount();
    });
  }

  it("gives every quiz this course's slug and its own lesson slug, with questions in the bank", () => {
    for (const lesson of flattenLessons(course).filter((l) => l.kind === "quiz")) {
      const src = sources.find((s) => s.text.includes(`lessonSlug="${lesson.slug}"`));
      expect(src, lesson.slug).toBeTruthy();
      expect(src!.text).toContain(`courseSlug="${SLUG}"`);
      expect(questions.filter((q) => q.quiz === lesson.slug).length, lesson.slug).toBeGreaterThanOrEqual(5);
    }
  });

  it("keeps people, institutions and the course code out of the lessons and notes", () => {
    const notes = JSON.stringify(doctorNotes).toLowerCase();
    for (const text of [all.toLowerCase(), notes]) {
      for (const banned of ["cairo", "university", "faculty", "lecturer", "instructor", "allam", "cs316", "copyright", "©", "dr.", "prof.", "phd", "8-day", "day 1"]) {
        expect(text, `found "${banned}"`).not.toContain(banned);
      }
      expect(text).not.toMatch(/\bamin\b/);
    }
  });

  it("shows every lecture note in exactly one lesson, and only notes that exist", () => {
    const used = [...all.matchAll(/<DoctorNote id="([^"]+)"/g)].map((m) => m[1]);
    for (const id of used) expect(doctorNotes[id], id).toBeDefined();
    const shown = new Set(used);
    const modules = course.modules.length;
    for (const id of Object.keys(doctorNotes)) {
      // a note belongs to a lecture; only lectures that already have lessons are checked
      if (Number(id.slice(1).split("-")[0]) <= modules) expect(shown.has(id), `note ${id} is not shown`).toBe(true);
    }
    expect(used.length).toBe(shown.size);
  });

  it("keeps every note an Arabic and English pair with no em-dashes in the English", () => {
    for (const [id, pairs] of Object.entries(doctorNotes)) {
      expect(pairs.length, id).toBeGreaterThan(0);
      for (const p of pairs) {
        expect(p.ar, id).toMatch(/[\u0600-\u06FF]/);
        expect(p.en, id).not.toMatch(/[\u0600-\u06FF]/);
        expect(p.en, id).not.toContain("\u2014");
      }
    }
  });

  it("points every bank question at a real lesson and heading", () => {
    const lessons = flattenLessons(course);
    for (const q of questions) {
      expect(q.id.startsWith(`${SLUG}/`), q.id).toBe(true);
      const lesson = lessons.find((l) => l.slug === q.lesson);
      expect(lesson, q.id).toBeTruthy();
      if (!q.section) continue;
      const file = sources.find((s) => s.text.replace(/\r/g, "").includes(`\n# ${lesson!.title}\n`))!;
      const slugger = new GithubSlugger();
      const ids = [...file.text.replace(/\r/g, "").matchAll(/^#{2,4} (.+)$/gm)].map((m) => slugger.slug(m[1].replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[`*_]/g, "").trim()));
      expect(ids, q.id).toContain(q.section);
    }
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
  });

  it("links to the courses it builds on", () => {
    for (const other of ["data-structures", "advanced-algorithms"]) expect(all, other).toContain(`/courses/${other}/`);
  });

  it("answers its own red-black bank question the way the engine does", () => {
    const pairs = rbRun(parseRBOps("+3 +2 +1 +4 +5")).tree.redPairs();
    expect(pairs).toEqual([
      [3, 2],
      [5, 2],
    ]);
  });
});

describe("DoctorNote", () => {
  it("shows Arabic with its translation, and can hide the Arabic", () => {
    localStorage.clear();
    const { container } = render(<DoctorNote id="L1-1" />);
    expect(container.querySelector('[lang="ar"]')?.getAttribute("dir")).toBe("rtl");
    expect(container.querySelector('[lang="en"]')?.textContent).toContain("balanced");
    // English terms inside the Arabic stay left to right
    expect(container.querySelector('[lang="ar"] bdi[dir="ltr"]')).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "English" }));
    expect(container.querySelector('[lang="ar"]')).toBeNull();
    expect(localStorage.getItem("decoded:note-lang")).toBe("en");
  });
});
