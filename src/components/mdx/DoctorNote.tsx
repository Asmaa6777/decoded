import { ReactNode, useEffect, useState } from "react";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import { doctorNotes } from "@/content/advanced-data-structures/doctorNotes";
import { splitLatinRuns } from "@/lib/bidi";

/* ============================================================
   DoctorNote: what was said in a lecture, in Modern Standard Arabic,
   each part followed by its English translation. The
   reader can hide the Arabic; the choice is shared by every note.

   Board: what was written on the board in class, typed out, so a
   lesson can show the worked steps without the photo.
   ============================================================ */

const NOTE_LANG_KEY = "decoded:note-lang";
const NOTE_LANG_EVENT = "decoded:note-lang";
type NoteLang = "both" | "en";

function readNoteLang(): NoteLang {
  try {
    return localStorage.getItem(NOTE_LANG_KEY) === "en" ? "en" : "both";
  } catch {
    return "both";
  }
}

function useNoteLang(): [NoteLang, (l: NoteLang) => void] {
  const [lang, setLang] = useState<NoteLang>(readNoteLang);
  useEffect(() => {
    const sync = () => setLang(readNoteLang());
    window.addEventListener(NOTE_LANG_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(NOTE_LANG_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const choose = (l: NoteLang) => {
    try {
      localStorage.setItem(NOTE_LANG_KEY, l);
    } catch {
      /* private mode: the choice lasts for this page only */
    }
    setLang(l);
    window.dispatchEvent(new Event(NOTE_LANG_EVENT));
  };
  return [lang, choose];
}

/** Arabic text with each English term, number or formula kept left to right. */
function Arabic({ text }: { text: string }) {
  return (
    <>
      {splitLatinRuns(text).map((s, i) =>
        s.ltr ? (
          <bdi key={i} dir="ltr">
            {s.text}
          </bdi>
        ) : (
          <span key={i}>{s.text}</span>
        ),
      )}
    </>
  );
}

export function DoctorNote({ id, title }: { id: string; title?: string }) {
  const [lang, setLang] = useNoteLang();
  const pairs = doctorNotes[id];
  if (!pairs) throw new Error(`No doctor record with id ${id}`);
  const lecture = id.split("-")[0].slice(1);

  return (
    <figure className="not-prose my-8 overflow-hidden rounded-xl border border-sky/30 bg-sky/[0.04]" data-note={id}>
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-sky/20 px-5 py-2.5">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky">
          Doctor record: <span className="text-muted-foreground">Lecture {lecture}</span>
          {title && <span className="ml-2 normal-case tracking-normal text-foreground/80">{title}</span>}
        </div>
        <div role="group" aria-label="Record language" className="flex gap-1 font-mono text-[10px] uppercase tracking-widest">
          {(["both", "en"] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              className={`rounded-sm border px-2 py-0.5 transition ${
                lang === l ? "border-sky/60 bg-sky/15 text-foreground" : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {l === "both" ? "عربي + English" : "English"}
            </button>
          ))}
        </div>
      </header>
      <div className="divide-y divide-border/60">
        {pairs.map((p, i) => (
          <div key={i} className="px-5 py-3.5">
            {lang === "both" && (
              <p
                dir="rtl"
                lang="ar"
                className="mb-2 text-[1.02rem] leading-loose text-foreground"
                style={{ fontFamily: "'IBM Plex Sans Arabic', system-ui, sans-serif" }}
              >
                <Arabic text={p.ar} />
              </p>
            )}
            <p lang="en" className={`font-body leading-relaxed ${lang === "both" ? "text-[0.95rem] italic text-foreground/75" : "text-base text-foreground/90"}`}>
              {p.en}
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function Board({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <figure className="not-prose my-8 overflow-hidden rounded-xl border border-mint/40 bg-mint/[0.06] text-foreground/90 shadow-inner dark:border-mint/30 dark:bg-[hsl(160_25%_12%)] dark:text-white/90">
      <header className="border-b border-mint/25 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-mint dark:border-white/10">
        From the board{title && <span className="ml-2 normal-case tracking-normal text-foreground/80 dark:text-white/80">{title}</span>}
      </header>
      <div className="board-body px-5 py-4 font-mono text-[0.9rem] leading-relaxed [&_code]:text-mint [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-2 [&_strong]:text-foreground dark:[&_strong]:text-white [&_table]:my-2 [&_td]:border [&_td]:border-mint/25 dark:[&_td]:border-white/15 [&_td]:px-2 [&_td]:py-0.5 [&_th]:border [&_th]:border-mint/25 dark:[&_th]:border-white/15 [&_th]:px-2 [&_th]:py-0.5 [&_th]:text-mint [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </figure>
  );
}
