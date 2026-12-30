import { createContext, useCallback, useContext, useEffect, useState } from "react";

/* Which language the reader wants lessons in: English only, or the Arabic
   explanation with the technical terms kept in English. Remembered on the
   device and shared by every lesson page and tab, like the code language. */

export type LessonLanguage = "en" | "ar";

const KEY = "decoded:lesson-lang";
const EVENT = "decoded:lesson-lang";

function read(): LessonLanguage {
  try {
    return localStorage.getItem(KEY) === "ar" ? "ar" : "en";
  } catch {
    return "en"; // private mode
  }
}

export function useLessonLanguage(): [LessonLanguage, (lang: LessonLanguage) => void] {
  const [lang, setLang] = useState<LessonLanguage>(read);

  useEffect(() => {
    const sync = () => setLang(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const choose = useCallback((next: LessonLanguage) => {
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* private mode: still switch for this page */
    }
    setLang(next);
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return [lang, choose];
}

/** True inside an Arabic lesson's content, so components can lay out their text right to left. */
export const ArabicContentContext = createContext(false);
export const useInArabicContent = () => useContext(ArabicContentContext);
