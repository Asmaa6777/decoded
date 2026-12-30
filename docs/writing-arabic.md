# Writing Arabic lessons

Every lesson page has a language switch with two choices: **English**, or **عربي + English**. The second shows the lesson explained in Arabic, with the technical terms kept in English. Readers keep the vocabulary they'll meet in exams, documentation and tools, and get the explanation in the language they think in.

Everything in [writing-lessons.md](writing-lessons.md) still applies. This page adds what's specific to Arabic.

## Where the file goes

An Arabic lesson sits in an `ar/` folder next to its English lesson, with the **same file name**:

```
src/content/computer-architecture/m0-01-eras-and-the-von-neumann-model.mdx
src/content/computer-architecture/ar/m0-01-eras-and-the-von-neumann-model.mdx
```

You don't need to register it anywhere. `src/content/arabic.ts` finds it, and the switch shows it. A lesson with no Arabic file shows the English lesson with a short note, so you can translate one lesson at a time.

## The mix: Arabic explanation, English terms

The one rule that matters most: **the explanation is Arabic, and the terms are English.** Don't mix the two at random.

- **Keep every technical term in English**, exactly as the English lesson spells it: `CPU`, `stored-program concept`, `virtual memory`, `public key`, `time-sharing`. Don't translate them, and don't transliterate them into Arabic letters ("سي بي يو").
- **Write everything else in Arabic**: the reasoning, the examples, the warnings, the connecting words. If a word is everyday English rather than a term ("the result", "first", "because"), write it in Arabic.
- **Use الـ before a term** when Arabic grammar needs the definite article: الـ CPU، الـ registers، الـ bus. Keep a space after الـ.
- **An Arabic gloss is optional.** Add a short Arabic gloss in brackets only when a term is new and the Arabic word helps, and only on first use: البطاقات المثقّبة (punched cards). Don't repeat both forms every time.
- **Keep a whole term together.** Write `von Neumann bottleneck`, not "عنق الزجاجة الخاص بـ von Neumann", once it's been named.

Good:

> لأن كود البرنامج وبيانات التشغيل يشتركان في bus واحد بين الـ CPU والذاكرة، لا يستطيع الـ processor أن يجلب تعليمة ويقرأ بيانات في اللحظة نفسها.

Not this, where English filler words leak into the Arabic:

> لأن الـ code و الـ data shared في bus واحد، الـ processor can't يجلب instruction.

## Language and punctuation

- **Modern Standard Arabic**, in short, plain sentences. Write for a student reading in their second language for the terms and their first for everything else.
- **Arabic punctuation** in Arabic sentences: the comma ، the semicolon ؛ and the question mark ؟. The full stop and colon are the same characters as in English.
- **Western digits** (0-9), never Arabic-Indic digits (٠-٩). Numbers then match the code, formulas and diagrams. The test enforces this.
- **No em-dashes**, as in English.

## Same shape as the English lesson

- **Same headings, same order, same levels.** Translate each heading, but keep one Arabic heading for every English one. At build time each Arabic heading takes the English heading's id, so `#section` links, the contents sidebar and link previews work in both languages. `src/test/arabic-lessons.test.tsx` fails if the headings don't line up.
- **Same imports and components.** Copy the English lesson's `import` lines and keep every visualizer, `<CodeTabs>` and `<Quiz>` in the same place.
- **Same links.** Keep each link's URL exactly; translate only the link text, or keep it as the English term.
- **Code, formulas and diagrams stay as they are.** Don't translate code, variable names, KaTeX, or SVG labels. Comments inside code stay in English too.
- **Component text is yours to translate:** `<Callout label="...">`, quiz prompts, options and explanations, `<ModelAnswer>` contents. Visualizers keep their English interface; that's intended.
- **Quotes** (`<Epigraph>`) stay in their original language.

## How the mixing is handled for you

You write plain text; you don't need to add any direction marks.

- The Arabic lesson renders right to left (`dir="rtl"`).
- `src/lib/rehypeArabic.ts` wraps every English run inside Arabic text (a term, a number, a short formula such as `f(x)`) in `<bdi dir="ltr">`, so its brackets and punctuation stay where you put them.
- Code blocks, maths, SVGs and visualizers stay left to right.
- Quiz text (a component prop, which can't hold markup) gets the same treatment with Unicode isolate marks, through `isolateLatin` in `src/lib/bidi.ts`.

If a sentence still reads oddly, it's usually because it mixes two directions too often. Rewrite it so the English terms come in fewer, longer runs.

## Before you commit

```bash
npx vitest run src/test/arabic-lessons.test.tsx src/test/lesson-links.test.ts
```

Then open the lesson with `npm run dev`, choose **عربي + English**, and read it through once on a phone-width window.
