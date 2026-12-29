import { useState } from "react";
import { Panel, Toggle, btn, inputCls } from "@/components/mdx/vizKit";
import { RESULTS_TABLE, runInjected, runParameterized, wrapInt32 } from "@/lib/security";

/* ------------------------------- SQL injection ------------------------------ */

const SQL_TRIES = ["1042", "' OR '1'='1", "' OR 1=1 --", "O'Brien"];

export function SqlInjectionDemo({ start = "1042" }: { start?: string }) {
  const [input, setInput] = useState(start);
  const [mode, setMode] = useState<"pasted" | "param">("pasted");
  const r = mode === "pasted" ? runInjected(input) : runParameterized(input);
  const shown = new Set((r.rows ?? []).map((row) => row.student_id));
  const [before, after] = mode === "pasted" ? ["SELECT * FROM results WHERE student_id = '", "';"] : ["SELECT * FROM results WHERE student_id = ", ";"];
  return (
    <Panel title="What the database runs" legend={[["bg-sky", "the code's own query"], ["bg-orange", "what the user typed"], ["bg-mint", "rows the page shows"]]}>
      <Toggle<"pasted" | "param">
        value={mode}
        onChange={setMode}
        options={[["pasted", "input pasted into the query"], ["param", "parameterized query"]]}
      />
      <div className="flex flex-wrap items-center gap-2 font-mono text-sm">
        <span className="text-[12px] text-muted-foreground">student ID:</span>
        <input aria-label="Student ID typed into the page" className={`${inputCls} w-48`} value={input} onChange={(e) => setInput(e.target.value.slice(0, 40))} />
        {SQL_TRIES.map((t) => (
          <button type="button" key={t} className={btn} onClick={() => setInput(t)}>{t}</button>
        ))}
      </div>
      <div className="rounded-md border border-border bg-background/60 p-2 font-mono text-[13px] break-all">
        <span className="text-sky">{before}</span>
        <span className="rounded-sm bg-orange/20 text-orange">{mode === "pasted" ? input : "?"}</span>
        <span className="text-sky">{after}</span>
        {mode === "param" && <div className="mt-1 text-[12px] text-muted-foreground">sent separately, as a value: <span className="text-orange">{JSON.stringify(input)}</span></div>}
      </div>
      {r.error ? (
        <div className="font-mono text-[13px] text-orange">The database rejects it: {r.error}.</div>
      ) : (
        <table className="w-full max-w-md font-mono text-[13px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground"><th>student_id</th><th>name</th><th>grade</th></tr>
          </thead>
          <tbody>
            {RESULTS_TABLE.map((row) => (
              <tr key={row.student_id} className={shown.has(row.student_id) ? "text-mint font-semibold" : "text-muted-foreground/40"}>
                <td>{row.student_id}</td><td>{row.name}</td><td>{row.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="font-mono text-[12px] text-muted-foreground">
        {r.error
          ? "The quote mark in the input closed the string early, and the rest isn't valid SQL. An honest name broke the page."
          : shown.size > 1
            ? `The page shows ${shown.size} students' results. Part of the input ran as SQL.`
            : shown.size === 1
              ? "One row: the student's own record."
              : "No row matches: the input was compared as a plain value."}
      </div>
    </Panel>
  );
}

/* ------------------------------ integer overflow ----------------------------- */

const readInt = (s: string) => Math.min(9_999_999_999, parseInt(s.replace(/\D/g, "") || "0", 10));

export function IntegerOverflowCalculator({ price: p0 = 50, quantity: q0 = 100000000 }: { price?: number; quantity?: number }) {
  const [price, setPrice] = useState(p0);
  const [qty, setQty] = useState(q0);
  const exact = price * qty;
  const stored = wrapInt32(exact);
  const wrapped = stored !== exact;
  return (
    <Panel title="price × quantity in a 32-bit integer" legend={[["bg-mint", "the true total"], ["bg-orange", "what the integer holds"]]}>
      <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
        <label className="flex items-center gap-1.5"><span className="text-muted-foreground">price =</span>
          <input aria-label="Price" inputMode="numeric" className={`${inputCls} w-28`} value={String(price)} onChange={(e) => setPrice(Math.min(1_000_000, readInt(e.target.value)))} />
        </label>
        <label className="flex items-center gap-1.5"><span className="text-muted-foreground">quantity =</span>
          <input aria-label="Quantity" inputMode="numeric" className={`${inputCls} w-36`} value={String(qty)} onChange={(e) => setQty(readInt(e.target.value))} />
        </label>
        {[[50, 3], [50, 100000000], [1, 2147483648]].map(([a, b]) => (
          <button type="button" key={`${a}x${b}`} className={btn} onClick={() => { setPrice(a); setQty(b); }}>{a} × {b.toLocaleString("en-US")}</button>
        ))}
      </div>
      <div className="grid grid-cols-[9rem_1fr] gap-y-1 font-mono text-[13px]">
        <span className="text-muted-foreground">true total</span><span className="text-mint">{exact.toLocaleString("en-US")}</span>
        <span className="text-muted-foreground">32-bit integer</span><span className={wrapped ? "text-orange font-semibold" : "text-foreground"}>{stored.toLocaleString("en-US")}</span>
      </div>
      <div className="font-mono text-[12px] text-muted-foreground">
        {wrapped
          ? `The total passed 2,147,483,647, the largest value the type holds, and wrapped around. The shop charges ${stored.toLocaleString("en-US")}.`
          : "The total fits, so the integer holds it exactly."}
      </div>
    </Panel>
  );
}
