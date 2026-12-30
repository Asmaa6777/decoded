import { lazy, type ComponentType } from "react";

/* Arabic versions of lessons. Each one sits next to its English lesson in an ar/
   folder with the same file name: src/content/<course>/ar/m1-02-<slug>.mdx.
   Nothing else needs registering: adding the file is enough. Like the English
   lessons, each loads only when it's opened. */

const files = import.meta.glob<{ default: ComponentType }>("./*/ar/*.mdx");

/** "./<course>/ar/m1-02-<slug>.mdx" → "<course>/<slug>" */
export function arabicKeyFromPath(file: string) {
  const m = file.match(/\/([^/]+)\/ar\/(?:m\d+-)?\d+-([^/]+)\.mdx$/);
  return m ? `${m[1]}/${m[2]}` : null;
}

const lessons = new Map<string, ComponentType>();
for (const [file, load] of Object.entries(files)) {
  const key = arabicKeyFromPath(file);
  if (key) lessons.set(key, lazy(load));
}

/** The Arabic version of a lesson, or null when it hasn't been written yet. */
export const arabicLesson = (course: string, lesson: string) => lessons.get(`${course}/${lesson}`) ?? null;

/** Every lesson with an Arabic version, as "<course>/<slug>". */
export const arabicLessonKeys = () => [...lessons.keys()];
