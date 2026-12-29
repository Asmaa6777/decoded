/* ============================================================
   Small, exact models of two software weaknesses, for the
   software security lesson: SQL injection on a toy table, and
   32-bit integer overflow.
   ============================================================ */

export type ResultRow = { student_id: string; name: string; grade: string };

export const RESULTS_TABLE: ResultRow[] = [
  { student_id: "1041", name: "Lina", grade: "78" },
  { student_id: "1042", name: "Omar", grade: "91" },
  { student_id: "1043", name: "Sara", grade: "64" },
  { student_id: "1044", name: "Yusuf", grade: "85" },
];

const COLUMNS = ["student_id", "name", "grade"] as const;

/** The vulnerable query: the typed text is pasted between quote marks. */
export const injectedQuery = (input: string) => `SELECT * FROM results WHERE student_id = '${input}';`;

type Token = { kind: "str" | "num" | "id" | "op" | "lp" | "rp" | "semi"; text: string };

/** Splits a WHERE clause into tokens. `--` starts a comment that runs to the end. */
function tokenize(src: string): Token[] {
  const out: Token[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if (src.startsWith("--", i)) break;
    if (c === "'") {
      let s = "";
      i++;
      for (;;) {
        if (i >= src.length) throw new Error("a string was opened with ' and never closed");
        if (src[i] === "'") {
          if (src[i + 1] === "'") { s += "'"; i += 2; continue; }
          i++;
          break;
        }
        s += src[i++];
      }
      out.push({ kind: "str", text: s });
      continue;
    }
    if (/\d/.test(c)) {
      let s = "";
      while (i < src.length && /\d/.test(src[i])) s += src[i++];
      out.push({ kind: "num", text: s });
      continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      let s = "";
      while (i < src.length && /\w/.test(src[i])) s += src[i++];
      out.push({ kind: "id", text: s });
      continue;
    }
    if (src.startsWith("<>", i) || src.startsWith("!=", i)) { out.push({ kind: "op", text: "<>" }); i += 2; continue; }
    if (c === "=") { out.push({ kind: "op", text: "=" }); i++; continue; }
    if (c === "(") { out.push({ kind: "lp", text: c }); i++; continue; }
    if (c === ")") { out.push({ kind: "rp", text: c }); i++; continue; }
    if (c === ";") { out.push({ kind: "semi", text: c }); i++; continue; }
    throw new Error(`unexpected character ${c}`);
  }
  return out;
}

type Expr = (row: ResultRow) => boolean;

/** Parses `expr := and (OR and)*`, `and := cmp (AND cmp)*`, `cmp := value op value | ( expr )`. */
function parse(tokens: Token[]): Expr {
  let k = 0;
  const peek = () => tokens[k];
  const isWord = (w: string) => peek()?.kind === "id" && peek().text.toUpperCase() === w;
  const value = (): ((row: ResultRow) => string) => {
    const t = tokens[k++];
    if (!t) throw new Error("the query ends too early");
    if (t.kind === "str" || t.kind === "num") return () => t.text;
    if (t.kind === "id" && (COLUMNS as readonly string[]).includes(t.text.toLowerCase())) {
      const col = t.text.toLowerCase() as (typeof COLUMNS)[number];
      return (row) => row[col];
    }
    throw new Error(`near "${t.text}"`);
  };
  const cmp = (): Expr => {
    if (peek()?.kind === "lp") {
      k++;
      const e = or();
      if (tokens[k++]?.kind !== "rp") throw new Error("a ( is never closed");
      return e;
    }
    const a = value();
    const op = tokens[k++];
    if (op?.kind !== "op") throw new Error(op ? `near "${op.text}"` : "the query ends too early");
    const b = value();
    return op.text === "=" ? (row) => a(row) === b(row) : (row) => a(row) !== b(row);
  };
  const and = (): Expr => {
    let e = cmp();
    while (isWord("AND")) { k++; const l = e, r = cmp(); e = (row) => l(row) && r(row); }
    return e;
  };
  const or = (): Expr => {
    let e = and();
    while (isWord("OR")) { k++; const l = e, r = and(); e = (row) => l(row) || r(row); }
    return e;
  };
  const e = or();
  if (peek()?.kind === "semi") k++;
  if (k < tokens.length) throw new Error(`near "${tokens[k].text}"`);
  return e;
}

export type QueryResult = { query: string; rows: ResultRow[] | null; error: string | null };

/** Runs the vulnerable query on the toy table, the way a database would read the pasted text. */
export function runInjected(input: string): QueryResult {
  const query = injectedQuery(input);
  try {
    const where = parse(tokenize(`student_id = '${input}';`));
    return { query, rows: RESULTS_TABLE.filter(where), error: null };
  } catch (e) {
    return { query, rows: null, error: `syntax error ${(e as Error).message}` };
  }
}

/** The parameterized query: the input is only ever compared as a value. */
export function runParameterized(input: string): QueryResult {
  return { query: "SELECT * FROM results WHERE student_id = ?;", rows: RESULTS_TABLE.filter((r) => r.student_id === input), error: null };
}

/** What a 32-bit signed integer holds after the exact value wraps around. Exact for |x| < 2^53. */
export function wrapInt32(x: number): number {
  const m = 2 ** 32;
  const u = ((x % m) + m) % m;
  return u >= 2 ** 31 ? u - m : u;
}
