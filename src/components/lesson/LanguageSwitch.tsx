import { Languages } from "lucide-react";
import type { LessonLanguage } from "@/hooks/useLessonLanguage";

const OPTIONS: { value: LessonLanguage; label: string; lang: string; dir: "ltr" | "rtl"; hint: string }[] = [
  { value: "en", label: "English", lang: "en", dir: "ltr", hint: "Lessons in English" },
  { value: "ar", label: "عربي + English", lang: "ar", dir: "rtl", hint: "الشرح بالعربية والمصطلحات بالإنجليزية" },
];

/** Picks the lesson language: English only, or the Arabic explanation with English terms. */
export function LanguageSwitch({ value, onChange }: { value: LessonLanguage; onChange: (lang: LessonLanguage) => void }) {
  return (
    <div role="radiogroup" aria-label="Lesson language" className="inline-flex items-center gap-1 rounded-full border border-border p-0.5">
      <Languages className="mx-1.5 h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          title={o.hint}
          lang={o.lang}
          dir={o.dir}
          onClick={() => onChange(o.value)}
          className={`rounded-full px-3 py-1 text-xs transition-colors ${
            value === o.value ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
          } ${o.value === "ar" ? "font-arabic" : "font-mono uppercase tracking-widest text-[11px]"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Shown in Arabic mode on a lesson that has no Arabic version yet. */
export function NoArabicYet() {
  return (
    <p lang="ar" dir="rtl" className="font-arabic mb-6 rounded-md border border-border bg-secondary/40 px-4 py-2.5 text-sm text-muted-foreground">
      هذا الدرس غير متوفر بالعربية بعد، لذلك يظهر بالإنجليزية.{" "}
      <bdi dir="ltr" lang="en">This lesson isn't in Arabic yet.</bdi>
    </p>
  );
}
