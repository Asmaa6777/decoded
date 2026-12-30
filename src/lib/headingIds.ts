import GithubSlugger from "github-slugger";

export type MarkdownHeading = { level: number; text: string; id: string };

/** A lesson's headings in order, with the ids rehype-slug gives them (github-slugger over the heading's text). */
export function markdownHeadings(source: string): MarkdownHeading[] {
  const slugger = new GithubSlugger();
  const prose = source.replace(/\r\n/g, "\n").replace(/^```[\s\S]*?^```/gm, "");
  return [...prose.matchAll(/^(#{1,6})\s+(.+)$/gm)].map(([, hashes, raw]) => {
    const text = raw.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[`*_]/g, "").trim();
    return { level: hashes.length, text, id: slugger.slug(text) };
  });
}
