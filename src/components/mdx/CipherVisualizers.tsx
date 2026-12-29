import { useMemo, useState } from "react";
import { Panel, Stepper, Toggle, btn, inputCls, useTween } from "@/components/mdx/vizKit";
import { rsaFactorAttack, rsaRoundTrip, rsaSetup, affineDecrypt, affineEncrypt, affineTable, ALPHABET, groupsOfFive, inversePermutation, isPermutation, lettersOnly, polyShift, transposeBlocks, bitsToText, findPeakLetter, FLOW_CODE, flowFrames, keystream, letterCounts, letterFrequencies, MATLAB_XOR, shiftDecrypt, shiftEncrypt, textToBits, validAffineKey, xorBits, xorFrames } from "@/lib/ciphers";
import { gcd, inverseMod } from "@/lib/numberTheory";

/* ------------------------------ secret-key flow ----------------------------- */

// Stations sit 95 units apart in a 480-wide drawing, so it fits a phone without shrinking the text too far.
const FLOW_X = [50, 145, 240, 335, 430];

export function SecretKeyFlow({ text = "HELLO", k = 3 }: { text?: string; k?: number }) {
  const frames = useMemo(() => flowFrames(text, k), [text, k]);
  return (
    <Stepper
      title="A secret-key system"
      frames={frames}
      code={FLOW_CODE}
      codeLabel="Pseudocode"
      legend={[["bg-mint", "readable"], ["bg-orange", "encrypted"], ["bg-violet", "secret key"]]}
      render={(s) => {
        const isCipher = s.stage >= 1 && s.stage <= 3;
        const word = isCipher ? s.cipher : s.plain;
        const boxes = [
          { x: FLOW_X[1], label: "E" },
          { x: FLOW_X[3], label: "D" },
        ];
        return (
          <svg viewBox="0 0 480 190" className="w-full max-w-[600px] mx-auto" role="img" aria-label={`Message ${s.plain} encrypted to ${s.cipher} and decrypted again`}>
            <path d={`M${FLOW_X[0]},70H${FLOW_X[4]}`} className="stroke-border" strokeWidth={2} />
            <text x={FLOW_X[2]} y={40} textAnchor="middle" fontSize={11} className="fill-muted-foreground font-mono">public channel</text>
            <path d={`M${FLOW_X[1]},95V150H${FLOW_X[3]}V95`} fill="none" strokeDasharray="5 4" className="stroke-violet" strokeWidth={1.6} />
            <rect x={FLOW_X[2] - 62} y={137} width={124} height={26} rx={3} className="fill-card stroke-violet" />
            <text x={FLOW_X[2]} y={154} textAnchor="middle" fontSize={12} className="fill-violet font-mono">secret key k = {s.k}</text>
            {boxes.map((b, i) => {
              const live = (i === 0 && s.stage === 1) || (i === 1 && s.stage === 3);
              return (
                <g key={b.label}>
                  <rect x={b.x - 26} y={46} width={52} height={48} rx={4} className={`transition-colors duration-300 ${live ? "fill-violet/40 stroke-violet" : "fill-card stroke-border"}`} strokeWidth={1.6} />
                  <text x={b.x} y={76} textAnchor="middle" fontSize={18} className="fill-foreground font-display">{b.label}</text>
                </g>
              );
            })}
            <g className="transition-transform duration-700 ease-in-out motion-reduce:transition-none" style={{ transform: `translate(${FLOW_X[s.stage]}px, ${s.stage === 1 || s.stage === 3 ? 20 : 70}px)` }}>
              <rect x={-44} y={-14} width={88} height={28} rx={3} className={`transition-colors duration-500 ${isCipher ? "fill-orange" : "fill-mint"}`} />
              <text textAnchor="middle" dy=".35em" fontSize={14} className="fill-background font-mono font-bold">{word}</text>
            </g>
          </svg>
        );
      }}
    />
  );
}

/* ------------------------------- XOR stream ------------------------------- */

function BitRow({ label, bits, at, tone, keyPrefix }: { label: string; bits: (number | null)[]; at: number | null; tone: string; keyPrefix: string }) {
  return (
    <div className="flex items-center gap-1 font-mono">
      <span className="w-10 text-[11px] text-muted-foreground shrink-0">{label}</span>
      {bits.map((b, i) => (
        <div
          key={`${keyPrefix}${i}`}
          className={`w-6 h-7 shrink-0 flex items-center justify-center text-[12px] rounded-[2px] border transition-[transform,background-color,border-color,opacity] duration-200 motion-reduce:transition-none ${i === at ? `${tone} scale-110` : "border-border bg-background/50"}`}
          style={{ opacity: b === null ? 0.25 : 1 }}
        >
          {b ?? "·"}
        </div>
      ))}
    </div>
  );
}

export function XorStreamVisualizer() {
  const [text, setText] = useState("HI");
  const [seed, setSeed] = useState(44257);
  const [decrypt, setDecrypt] = useState(false);
  const plain = useMemo(() => textToBits(text), [text]);
  const key = useMemo(() => keystream(seed, plain.length), [seed, plain.length]);
  const frames = useMemo(() => xorFrames(decrypt ? xorBits(plain, key) : plain, key, decrypt), [plain, key, decrypt]);
  return (
    <Stepper
      title="A stream cipher, bit by bit"
      frames={frames}
      code={MATLAB_XOR}
      codeLabel="MATLAB"
      legend={[["bg-neon", "this bit"], ["bg-violet", "key"], ["bg-mint", "output"]]}
      inputs={
        <div className="flex flex-wrap items-center gap-2">
          <input aria-label="Message, up to 3 characters" className={`${inputCls} w-24`} maxLength={3} value={text} onChange={(e) => setText(e.target.value.replace(/[^\x20-\x7e]/g, "") || "A")} />
          <Toggle<string> value={decrypt ? "d" : "e"} onChange={(v) => setDecrypt(v === "d")} options={[["e", "Encrypt"], ["d", "Decrypt"]]} />
          <button type="button" className={btn} onClick={() => setSeed((s) => (s * 75 + 74) % 65537 || 1)}>New key stream</button>
        </div>
      }
      render={(s) => (
        <div className="flex flex-col gap-1.5 pb-1">
          {/* One group per byte (character). Groups sit side by side and wrap onto new lines on a phone. */}
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {Array.from({ length: Math.ceil(s.input.length / 8) }, (_, g) => {
              const part = (xs: (number | null)[]) => xs.slice(g * 8, g * 8 + 8);
              const at = s.at !== null && s.at >= g * 8 && s.at < g * 8 + 8 ? s.at - g * 8 : null;
              return (
                <div key={g} className="flex flex-col gap-1.5">
                  <BitRow label={s.decrypt ? "c" : "m"} bits={part(s.input)} at={at} tone="border-neon bg-neon/25" keyPrefix={`i${g}-`} />
                  <BitRow label="⊕ k" bits={part(s.key)} at={at} tone="border-violet bg-violet/30" keyPrefix={`k${g}-`} />
                  <div className="h-px bg-foreground/40 ml-11 my-0.5" />
                  <BitRow label={s.decrypt ? "m" : "c"} bits={part(s.output)} at={at} tone="border-mint bg-mint/30" keyPrefix={`o${g}-`} />
                </div>
              );
            })}
          </div>
          <div className="font-mono text-[12px] text-muted-foreground ml-11 mt-1 min-h-[1.4em]">
            {s.decrypt && s.output.every((x) => x !== null) ? <>reads: <span className="text-mint">{bitsToText(s.output as number[])}</span></> : ""}
          </div>
        </div>
      )}
    />
  );
}

/* ------------------------------- cipher wheel ------------------------------ */

const ringAt = (i: number, r: number): [number, number] => {
  const t = (2 * Math.PI * i) / 26 - Math.PI / 2;
  return [170 + r * Math.cos(t), 170 + r * Math.sin(t)];
};

/** The inner ring turns against the outer one, so each plaintext letter sits above its ciphertext. */
export function CipherWheel({ start = "ATTACK AT DAWN", k: k0 = 3 }: { start?: string; k?: number }) {
  const [k, setK] = useState(k0);
  const [text, setText] = useState(start);
  const [focus, setFocus] = useState(0);
  const clean = text.toUpperCase().replace(/[^A-Z ]/g, "");
  const out = shiftEncrypt(clean, k);
  const letters = clean.split("").map((c, i) => ({ c, o: out[i], i })).filter((x) => x.c !== " ");
  const cur = letters[Math.min(focus, letters.length - 1)];
  const plainIdx = cur ? ALPHABET.indexOf(cur.c) : -1;
  return (
    <Panel title="Cipher wheel" legend={[["bg-mint", "plaintext ring"], ["bg-orange", "ciphertext ring"], ["bg-neon", "current letter"]]}>
      <div className="flex flex-wrap items-center gap-6">
        <svg viewBox="0 0 340 340" className="w-full max-w-[340px]" role="img" aria-label={`Caesar wheel with shift ${k}`}>
          <circle cx={170} cy={170} r={162} className="fill-background/60 stroke-border" />
          <circle cx={170} cy={170} r={122} className="fill-card stroke-border" />
          {ALPHABET.split("").map((ch, i) => {
            const [x, y] = ringAt(i, 142);
            const live = i === plainIdx;
            return (
              <g key={ch}>
                {live && <circle cx={x} cy={y} r={12} className="fill-neon" />}
                <text x={x} y={y} dy=".35em" textAnchor="middle" fontSize={14} className={`font-mono ${live ? "fill-background font-bold" : "fill-mint"}`}>{ch}</text>
              </g>
            );
          })}
          <g className="transition-transform duration-700 ease-in-out motion-reduce:transition-none" style={{ transformOrigin: "170px 170px", transform: `rotate(${(-k * 360) / 26}deg)` }}>
            {ALPHABET.split("").map((ch, i) => {
              const [x, y] = ringAt(i, 104);
              const live = plainIdx >= 0 && i === (plainIdx + k) % 26;
              return (
                <g key={ch} transform={`rotate(${(i * 360) / 26} ${x} ${y})`}>
                  {live && <circle cx={x} cy={y} r={11} className="fill-orange" />}
                  <text x={x} y={y} dy=".35em" textAnchor="middle" fontSize={13} className={`font-mono ${live ? "fill-background font-bold" : "fill-orange"}`}>{ch}</text>
                </g>
              );
            })}
          </g>
          <text x={170} y={164} textAnchor="middle" fontSize={11} className="fill-muted-foreground font-mono">shift</text>
          <text x={170} y={190} textAnchor="middle" fontSize={26} className="fill-foreground font-display">{k}</text>
        </svg>
        <div className="flex flex-col gap-3 flex-1 min-w-[240px] font-mono text-sm">
          <input aria-label="Message" className={inputCls} value={text} onChange={(e) => { setText(e.target.value.slice(0, 40)); setFocus(0); }} />
          <label className="flex flex-col gap-1 text-[11px] text-muted-foreground">
            shift k = {k}{k === 3 ? " (the Caesar cipher)" : ""}
            <input type="range" aria-label="Shift" min={0} max={25} value={k} onChange={(e) => setK(Number(e.target.value))} className="accent-[hsl(var(--orange))]" />
          </label>
          <div className="flex flex-wrap gap-y-1">
            {clean.split("").map((c, i) => {
              const hot = cur?.i === i;
              return (
                <button type="button" key={i} disabled={c === " "} aria-label={c === " " ? "space" : `Show letter ${c}`} onClick={() => setFocus(letters.findIndex((l) => l.i === i))} className={`w-6 flex flex-col items-center rounded-sm transition-colors ${hot ? "bg-neon/20" : ""}`}>
                  <span className="text-mint">{c === " " ? " " : c}</span>
                  <span className="text-orange">{c === " " ? " " : out[i]}</span>
                </button>
              );
            })}
          </div>
          {cur && <div className="text-[12px] text-muted-foreground">{cur.c} = {plainIdx}, and ({plainIdx} + {k}) mod 26 = {(plainIdx + k) % 26}, which is {cur.o}</div>}
          <button type="button" className={`${btn} self-start`} onClick={() => setFocus((f) => (f + 1) % Math.max(1, letters.length))}>Next letter →</button>
        </div>
      </div>
    </Panel>
  );
}

/* ------------------------------ brute force ----------------------------- */

export function ShiftBruteForce({ cipher = shiftEncrypt("MEET ME AFTER THE TOGA PARTY", 3) }: { cipher?: string }) {
  const [shown, setShown] = useState(1);
  const [picked, setPicked] = useState<number | null>(null);
  const rows = Array.from({ length: 25 }, (_, i) => i + 1);
  return (
    <Panel title="Trying every key" legend={[["bg-mint", "readable"]]}>
      <div className="font-mono text-sm break-all">ciphertext: <span className="text-orange">{cipher}</span></div>
      <div className="grid gap-y-0.5 font-mono text-[12px] max-h-[290px] overflow-y-auto">
        {rows.slice(0, shown).map((k) => (
          <button type="button" key={k} onClick={() => setPicked(k)} className={`text-left px-2 py-0.5 rounded-sm transition-colors ${picked === k ? (k === 3 ? "bg-mint/25 text-mint" : "bg-orange/15") : "hover:bg-background/60"}`}>
            <span className="inline-block w-12 text-muted-foreground">k = {k}</span>
            {shiftDecrypt(cipher, k)}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={btn} disabled={shown >= 25} onClick={() => setShown((s) => Math.min(25, s + 1))}>Try next key</button>
        <button type="button" className={btn} disabled={shown >= 25} onClick={() => setShown(25)}>Try them all</button>
        <span className="font-mono text-[11px] text-muted-foreground">{picked === 3 ? "That's the one. 25 keys took a moment." : "Click the line that reads like English."}</span>
      </div>
    </Panel>
  );
}

/* -------------------------- frequency analysis -------------------------- */

const DEFAULT_CIPHER = "GHIHQG WKH HDVW ZDOO RI WKH FDVWOH"; // "DEFEND THE EAST WALL OF THE CASTLE" with k = 3

export function FrequencyAnalysisVisualizer({ start = DEFAULT_CIPHER }: { start?: string }) {
  const [text, setText] = useState(start);
  const [target, setTarget] = useState("E");
  const clean = text.toUpperCase().replace(/[^A-Z ]/g, "");
  const counts = useMemo(() => letterCounts(clean), [clean]);
  const maxCount = Math.max(...counts, 1);
  const peak = useMemo(() => findPeakLetter(clean), [clean]);
  const targetIdx = ALPHABET.indexOf(target);
  const deducedK = peak.count > 0 ? (peak.index - (targetIdx >= 0 ? targetIdx : 4) + 26) % 26 : 0;
  const [k, setK] = useState(deducedK);

  const decrypted = useMemo(() => shiftDecrypt(clean, k), [clean, k]);

  return (
    <Panel
      title="Frequency cryptanalysis"
      legend={[
        ["bg-orange", "ciphertext counts"],
        ["bg-neon", "peak letter"],
        ["bg-mint", "decrypted text"],
      ]}
    >
      <div className="flex flex-col gap-3 font-mono text-sm">
        <label className="flex flex-col gap-1 text-[11px] text-muted-foreground">
          Ciphertext to analyze
          <input
            aria-label="Ciphertext"
            className={inputCls}
            value={text}
            onChange={(e) => {
              const val = e.target.value.slice(0, 60);
              setText(val);
              const p = findPeakLetter(val);
              setK((p.index - targetIdx + 26) % 26);
            }}
          />
        </label>

        {/* 26-letter frequency histogram */}
        {/* all 26 letters fit a phone: the chart scales down and its labels get larger font sizes there to stay readable */}
        <div className="overflow-x-auto pb-1">
          <svg
            viewBox="0 -8 546 148"
            className="w-full sm:min-w-[480px]"
            role="img"
            aria-label="Letter frequency bar chart of ciphertext"
          >
            {ALPHABET.split("").map((ch, i) => {
              const count = counts[i];
              const isPeak = i === peak.index && peak.count > 0;
              const barH = count > 0 ? Math.max(4, Math.round((count / maxCount) * 85)) : 0;
              const x = i * 21 + 4;
              const y = 100 - barH;
              return (
                <g key={ch}>
                  {count > 0 && (
                    <rect
                      x={x}
                      y={y}
                      width={14}
                      height={barH}
                      rx={2}
                      className={`transition-all duration-300 ${
                        isPeak ? "fill-neon" : "fill-orange/80 hover:fill-orange"
                      }`}
                    />
                  )}
                  {count > 0 && (
                    <text
                      x={x + 7}
                      y={y - 4}
                      textAnchor="middle"
                      fontSize={10}
                      className="fill-muted-foreground font-mono [font-size:16px] sm:[font-size:10px]"
                    >
                      {count}
                    </text>
                  )}
                  <text
                    x={x + 7}
                    y={118}
                    textAnchor="middle"
                    fontSize={12}
                    className={`font-mono [font-size:19px] sm:[font-size:12px] ${
                      isPeak ? "fill-neon font-bold" : "fill-foreground"
                    }`}
                  >
                    {ch}
                  </text>
                </g>
              );
            })}
            <line x1={0} y1={102} x2={546} y2={102} className="stroke-border" strokeWidth={1} />
          </svg>
        </div>

        {/* Readout and controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1 border-t border-border/60">
          <div className="flex flex-col gap-1 min-w-[220px]">
            <div className="text-[12px] text-muted-foreground">
              Peak ciphertext letter: <span className="text-neon font-bold">{peak.letter}</span> ({peak.count} {peak.count === 1 ? "time" : "times"})
            </div>
            <div className="text-[12px] text-muted-foreground">
              Match <span className="text-neon">{peak.letter}</span> to{" "}
              <select
                aria-label="Plaintext target letter"
                value={target}
                onChange={(e) => {
                  const t = e.target.value;
                  setTarget(t);
                  const tIdx = ALPHABET.indexOf(t);
                  setK((peak.index - tIdx + 26) % 26);
                }}
                className="bg-secondary text-foreground rounded px-1.5 py-0.5 border border-border text-[12px]"
              >
                <option value="E">E (most common, ~12.7%)</option>
                <option value="T">T (second, ~9.1%)</option>
                <option value="A">A (third, ~8.2%)</option>
                <option value="O">O (fourth, ~7.5%)</option>
              </select>
              : shift <span className="text-violet font-bold">k = ({peak.index} - {targetIdx} + 26) mod 26 = {deducedK}</span>
            </div>
          </div>

          <div className="flex flex-col gap-1 flex-1 min-w-[200px]">
            <label className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span>Applied shift k = {k}</span>
              <button
                type="button"
                className="text-[11px] text-mint underline hover:text-foreground"
                onClick={() => setK(deducedK)}
              >
                Use deduced k ({deducedK})
              </button>
            </label>
            <input
              type="range"
              aria-label="Shift key k"
              min={0}
              max={25}
              value={k}
              onChange={(e) => setK(Number(e.target.value))}
              className="accent-[hsl(var(--orange))]"
            />
          </div>
        </div>

        {/* Decrypted result */}
        <div className="p-3 rounded-md bg-secondary/40 border border-border flex flex-col gap-1">
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Decrypted message:</div>
          <div className="text-mint font-bold text-sm tracking-wide break-all">
            {decrypted || "—"}
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] text-muted-foreground">Presets:</span>
          <button
            type="button"
            className={btn}
            onClick={() => {
              setText(DEFAULT_CIPHER);
              setTarget("E");
              setK(3);
            }}
          >
            Castle guard (k = 3)
          </button>
          <button
            type="button"
            className={btn}
            onClick={() => {
              const msg = shiftEncrypt("MEET ME AFTER THE TOGA PARTY", 3);
              setText(msg);
              setTarget("E");
              setK(3);
            }}
          >
            Toga party (k = 3)
          </button>
          <button
            type="button"
            className={btn}
            onClick={() => {
              const msg = shiftEncrypt("CRYPTOGRAPHY IS THE SCIENCE OF SECRECY", 7);
              setText(msg);
              setTarget("E");
              const p = findPeakLetter(msg);
              setK((p.index - 4 + 26) % 26);
            }}
          >
            Science of secrecy (k = 7)
          </button>
        </div>
      </div>
    </Panel>
  );
}

/* ------------------------------- affine map ------------------------------ */

const STEP = 21;

/** Lines from each letter to its image. A bad k1 makes them pile up, so the map visibly can't be undone. */
export function AffineMapVisualizer({ start = "SECURITY" }: { start?: string }) {
  const [k1, setK1] = useState(7);
  const [k2, setK2] = useState(21);
  const [text, setText] = useState(start);
  const table = useMemo(() => affineTable(k1, k2), [k1, k2]);
  const [xs] = useTween(table, 700);
  const clean = text.toUpperCase().replace(/[^A-Z ]/g, "");
  const ok = validAffineKey(k1);
  const distinct = new Set(table).size;
  const cipher = affineEncrypt(clean, k1, k2);
  const back = affineDecrypt(cipher, k1, k2);
  const used = new Set(clean.replace(/ /g, "").split("").map((c) => ALPHABET.indexOf(c)));
  const inv = inverseMod(k1, 26);
  return (
    <Panel title="Affine map" legend={[["bg-mint", "letters in your message"], ["bg-sky", "other letters"]]}>
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${26 * STEP + 8} 170`} className="w-full sm:min-w-[560px]" role="img" aria-label={`Letters mapped by ${k1} m plus ${k2} mod 26`}>
          {ALPHABET.split("").map((_, m) => {
            const x1 = m * STEP + 14;
            const x2 = (xs[m] ?? table[m]) * STEP + 14;
            return <line key={m} x1={x1} y1={32} x2={x2} y2={138} strokeWidth={used.has(m) ? 2 : 1} className={used.has(m) ? "stroke-mint" : "stroke-sky/35"} />;
          })}
          {ALPHABET.split("").map((ch, i) => (
            <g key={ch}>
              <text x={i * STEP + 14} y={20} textAnchor="middle" fontSize={13} className={`font-mono [font-size:17px] sm:[font-size:13px] ${used.has(i) ? "fill-mint font-bold" : "fill-foreground"}`}>{ch}</text>
              <text x={i * STEP + 14} y={158} textAnchor="middle" fontSize={13} className={`font-mono [font-size:17px] sm:[font-size:13px] transition-opacity duration-300 ${table.includes(i) ? "fill-orange" : "fill-muted-foreground/25"}`}>{ch}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="flex flex-wrap gap-5 font-mono text-sm">
        <div className="flex flex-col gap-2 min-w-[220px] flex-1">
          <div>E(m) = ({k1} × m + {k2}) mod 26</div>
          <label className="flex flex-col gap-1 text-[11px] text-muted-foreground">
            k₁ = {k1}
            <input type="range" aria-label="Multiplier" min={1} max={25} value={k1} onChange={(e) => setK1(Number(e.target.value))} className="accent-[hsl(var(--mint))]" />
          </label>
          <label className="flex flex-col gap-1 text-[11px] text-muted-foreground">
            k₂ = {k2}
            <input type="range" aria-label="Shift" min={0} max={25} value={k2} onChange={(e) => setK2(Number(e.target.value))} className="accent-[hsl(var(--mint))]" />
          </label>
          <input aria-label="Message" className={inputCls} value={text} onChange={(e) => setText(e.target.value.slice(0, 30))} />
        </div>
        <div className="flex flex-col gap-1.5 min-w-[240px] flex-1 text-[13px]">
          <div>cipher: <span className="text-orange">{cipher}</span></div>
          {ok ? (
            <>
              <div className="text-muted-foreground">inverse of {k1} modulo 26 is {inv}</div>
              <div>D(c) = {inv} × (c − {k2}) mod 26</div>
              <div>decrypts to: <span className="text-mint">{back}</span></div>
            </>
          ) : (
            <p className="font-body text-orange leading-relaxed">
              gcd({k1}, 26) = {gcd(k1, 26)}, so {k1} has no inverse. All 26 letters land on just {distinct} {distinct === 1 ? "letter" : "letters"}, and different messages can encrypt the same way. This key can't be decrypted.
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btn} onClick={() => { setK1(7); setK2(21); }}>k = (7, 21)</button>
        <button type="button" className={btn} onClick={() => { setK1(11); setK2(23); }}>k = (11, 23)</button>
        <button type="button" className={btn} onClick={() => { setK1(13); setK2(5); }}>Bad key: k₁ = 13</button>
        <button type="button" className={btn} onClick={() => { setK1(2); setK2(0); }}>Bad key: k₁ = 2</button>
      </div>
    </Panel>
  );
}

/* ---------------------------- polyalphabetic cipher ---------------------------- */

/** Each letter gets its own shift from a repeating key, so one plaintext letter can become many ciphertext letters. */
export function PolyalphabeticVisualizer({ start = "THIS IS AN INTRODUCTORY", keyword = "SURE" }: { start?: string; keyword?: string }) {
  const [text, setText] = useState(start);
  const [key, setKey] = useState(keyword);
  const [at, setAt] = useState(0);
  const plain = lettersOnly(text).slice(0, 32);
  const k = lettersOnly(key).slice(0, 8) || "A";
  const out = polyShift(plain, k);
  const i = Math.min(at, Math.max(0, plain.length - 1));
  const p = plain.charCodeAt(i) - 65;
  const kk = k.charCodeAt(i % k.length) - 65;
  const cell = "w-6 h-7 shrink-0 flex items-center justify-center rounded-[2px] border text-[12px] transition-colors motion-reduce:transition-none";
  return (
    <Panel title="Polyalphabetic cipher" legend={[["bg-mint", "plaintext"], ["bg-violet", "key letter"], ["bg-orange", "ciphertext"], ["bg-neon", "this letter"]]}>
      <div className="flex flex-wrap gap-2 font-mono text-sm">
        <input aria-label="Message" className={`${inputCls} flex-1 min-w-[200px]`} value={text} onChange={(e) => { setText(e.target.value.slice(0, 40)); setAt(0); }} />
        <input aria-label="Key" className={`${inputCls} w-28`} value={key} onChange={(e) => { setKey(e.target.value.slice(0, 8)); setAt(0); }} />
      </div>
      <div className="font-mono text-[11px] text-muted-foreground">period P = {k.length} (the key has {k.length} letters, so every {k.length}th letter uses the same shift)</div>
      <div className="flex flex-wrap gap-x-3 gap-y-3">
        {Array.from({ length: Math.ceil(plain.length / k.length) }, (_, g) => (
          <div key={g} className="flex flex-col gap-1 font-mono">
            {(["p", "k", "c"] as const).map((row) => (
              <div key={row} className="flex gap-0.5">
                {plain.slice(g * k.length, g * k.length + k.length).split("").map((ch, j) => {
                  const idx = g * k.length + j;
                  const hot = idx === i;
                  const tone = row === "p" ? "text-mint" : row === "k" ? "text-violet" : "text-orange";
                  const letter = row === "p" ? ch : row === "k" ? k[idx % k.length] : out[idx];
                  return (
                    <button type="button" key={j} aria-label={`Show letter ${idx + 1}`} onClick={() => setAt(idx)} className={`${cell} ${tone} ${hot ? "border-neon bg-neon/20" : "border-border bg-background/50"}`}>{letter}</button>
                  );
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
      {plain.length > 0 && (
        <div className="font-mono text-[12px] text-muted-foreground">
          letter {i + 1}: {plain[i]} = {p}, key {k[i % k.length]} = {kk}, ({p} + {kk}) mod 26 = {(p + kk) % 26}, which is <span className="text-orange">{out[i]}</span>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={btn} onClick={() => setAt((a) => (a + 1) % Math.max(1, plain.length))}>Next letter →</button>
        <span className="font-mono text-[11px] text-muted-foreground break-all">ciphertext: <span className="text-orange">{groupsOfFive(out)}</span></span>
      </div>
    </Panel>
  );
}

/* ---------------------------- transposition cipher ---------------------------- */

const parsePerm = (s: string) => s.replace(/[^0-9 ]/g, " ").trim().split(/\s+/).filter(Boolean).map(Number);

/** Letters keep their identity and only change places, block by block. */
export function TranspositionVisualizer({ start = "CRYPTO TALK WILL BE INTRODUCED IN ONE PART SOON", keyText = "4 3 1 2 7 6 5" }: { start?: string; keyText?: string }) {
  const [text, setText] = useState(start);
  const [permText, setPermText] = useState(keyText);
  const [pad, setPad] = useState("X");
  const [decrypt, setDecrypt] = useState(false);
  const [block, setBlock] = useState(0);
  const perm = parsePerm(permText);
  const ok = isPermutation(perm) && perm.length <= 9;
  const used = ok ? (decrypt ? inversePermutation(perm) : perm) : [];
  const cipherOfText = ok ? transposeBlocks(text, perm, pad).out.join("") : "";
  const source = decrypt ? cipherOfText : lettersOnly(text);
  const { blocks, out } = ok ? transposeBlocks(source, used, pad) : { blocks: [], out: [] };
  const b = Math.min(block, Math.max(0, blocks.length - 1));
  const W = 40 * Math.max(used.length, 1) + 20;
  return (
    <Panel title="Transposition cipher" legend={[["bg-mint", "input block"], ["bg-orange", "output block"], ["bg-violet", "key"]]}>
      <div className="flex flex-wrap gap-2 font-mono text-sm">
        <input aria-label="Message" className={`${inputCls} flex-1 min-w-[200px]`} value={text} onChange={(e) => { setText(e.target.value.slice(0, 60)); setBlock(0); }} />
        <input aria-label="Key, a permutation such as 4 3 1 2" className={`${inputCls} w-36`} value={permText} onChange={(e) => { setPermText(e.target.value.slice(0, 30)); setBlock(0); }} />
        <input aria-label="Padding letters" className={`${inputCls} w-20`} value={pad} onChange={(e) => setPad(e.target.value.slice(0, 6))} />
        <Toggle<string> value={decrypt ? "d" : "e"} onChange={(v) => { setDecrypt(v === "d"); setBlock(0); }} options={[["e", "Encrypt"], ["d", "Decrypt"]]} />
      </div>
      {!ok ? (
        <div className="font-mono text-[12px] text-orange">The key must use each number from 1 to N once (N up to 9), for example 4 3 1 2.</div>
      ) : (
        <>
          <div className="font-mono text-[11px] text-muted-foreground">
            {decrypt ? <>decryption key = the inverse permutation {used.join(" ")}</> : <>key {used.join(" ")}: output slot j takes input position key[j]</>}
          </div>
          <svg viewBox={`0 0 ${W} 150`} className="w-full h-auto max-w-[420px]" role="img" aria-label={`Block ${b + 1}: ${blocks[b]} becomes ${out[b]}`}>
            {used.map((q, j) => (
              <g key={j}>
                <path d={`M${30 + (q - 1) * 40},48 L${30 + j * 40},102`} className="stroke-violet/70" strokeWidth={1.4} fill="none" />
                <rect x={16 + j * 40} y={14} width={28} height={30} rx={3} className="fill-mint/15 stroke-mint" />
                <text x={30 + j * 40} y={34} textAnchor="middle" fontSize={14} className="fill-mint font-mono">{blocks[b]?.[j]}</text>
                <text x={30 + j * 40} y={10} textAnchor="middle" fontSize={9} className="fill-muted-foreground font-mono">{j + 1}</text>
                <rect x={16 + j * 40} y={106} width={28} height={30} rx={3} className="fill-orange/15 stroke-orange" />
                <text x={30 + j * 40} y={126} textAnchor="middle" fontSize={14} className="fill-orange font-mono">{out[b]?.[j]}</text>
                <text x={30 + j * 40} y={148} textAnchor="middle" fontSize={9} className="fill-violet font-mono">{q}</text>
              </g>
            ))}
          </svg>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className={btn} disabled={blocks.length < 2} onClick={() => setBlock((x) => (x + 1) % Math.max(1, blocks.length))}>Next block →</button>
            <span className="font-mono text-[11px] text-muted-foreground">block {b + 1} of {blocks.length}</span>
          </div>
          <div className="font-mono text-[12px] break-all">
            {decrypt ? "plaintext" : "ciphertext"}: <span className={decrypt ? "text-mint" : "text-orange"}>{decrypt ? out.join("") : groupsOfFive(out.join(""))}</span>
          </div>
        </>
      )}
    </Panel>
  );
}

/* ------------------------------ six attack cases ------------------------------ */

type Attack = { name: string; kind: string; sent: string; got: string | null; attacker: string | null; note: string };
const ATTACKS: Attack[] = [
  { name: "Interception", kind: "passive", sent: "MEET AT 3 PM", got: "MEET AT 3 PM", attacker: "reads a copy", note: "Bob gets the message unchanged, so nobody notices. The attacker now knows the plan. Defence: confidentiality (encryption)." },
  { name: "Modification", kind: "active", sent: "MEET AT 3 PM", got: "MEET AT 6 PM", attacker: "changes 3 to 6", note: "Bob gets a message that looks real but says something else. Defence: integrity (checksum, digital signature)." },
  { name: "Fabrication or replay", kind: "active", sent: "", got: "MEET AT 3 PM", attacker: "sends it as Alice", note: "Alice sent nothing this time. The attacker invents a message, or sends an old one again. Defence: authentication." },
  { name: "Interruption", kind: "active", sent: "MEET AT 3 PM", got: null, attacker: "destroys it", note: "The message never arrives. Defence: availability (firewalls, intrusion detection)." },
  { name: "Sender denies sending", kind: "repudiation", sent: "MEET AT 3 PM", got: "MEET AT 3 PM", attacker: null, note: "Delivery worked. Later Alice says she never sent it. Defence: non-repudiation (digital signature, trusted third party)." },
  { name: "Receiver denies receiving", kind: "repudiation", sent: "MEET AT 3 PM", got: "MEET AT 3 PM", attacker: null, note: "Delivery worked. Later Bob says it never came. Defence: non-repudiation." },
];

/** One picture per threat: Alice, Bob, and what (if anything) happens on the line between them. */
export function AttackScenarios() {
  const [i, setI] = useState(0);
  const a = ATTACKS[i];
  const denier = i === 4 ? "A" : i === 5 ? "B" : null;
  return (
    <Panel title="Six ways a message can go wrong" legend={[["bg-mint", "message as sent"], ["bg-orange", "attacker"], ["bg-violet", "denial"]]}>
      <div className="flex flex-wrap gap-1.5">
        {ATTACKS.map((x, j) => (
          <button type="button" key={x.name} onClick={() => setI(j)} className={`${btn} ${j === i ? "border-violet bg-violet/10" : ""}`}>{j + 1}. {x.name}</button>
        ))}
      </div>
      <svg viewBox="0 0 480 200" className="w-full h-auto max-w-[560px]" role="img" aria-label={`${a.name}: ${a.note}`}>
        <path d="M70,90H410" className="stroke-border" strokeWidth={2} strokeDasharray={a.got === null ? "6 5" : undefined} />
        {[["A", 40, "Alice"], ["B", 440, "Bob"]].map(([id, x, label]) => (
          <g key={id as string}>
            <circle cx={x as number} cy={90} r={26} className={denier === id ? "fill-violet/25 stroke-violet" : "fill-card stroke-border"} strokeWidth={1.6} />
            <text x={x as number} y={96} textAnchor="middle" fontSize={18} className="fill-foreground font-display">{id}</text>
            <text x={x as number} y={134} textAnchor="middle" fontSize={11} className="fill-muted-foreground font-mono">{label}</text>
            {denier === id && <text x={x as number} y={52} textAnchor="middle" fontSize={11} className="fill-violet font-mono">"I never {id === "A" ? "sent" : "got"} it"</text>}
          </g>
        ))}
        {a.sent && <g><rect x={78} y={66} width={112} height={22} rx={3} className="fill-mint/20 stroke-mint" /><text x={134} y={81} textAnchor="middle" fontSize={11} className="fill-mint font-mono">{a.sent}</text></g>}
        {a.got && <g><rect x={290} y={66} width={112} height={22} rx={3} className={a.got !== a.sent && a.sent ? "fill-orange/20 stroke-orange" : i === 2 ? "fill-orange/20 stroke-orange" : "fill-mint/20 stroke-mint"} /><text x={346} y={81} textAnchor="middle" fontSize={11} className={(a.got !== a.sent && a.sent) || i === 2 ? "fill-orange font-mono" : "fill-mint font-mono"}>{a.got}</text></g>}
        {a.got === null && <text x={346} y={81} textAnchor="middle" fontSize={11} className="fill-orange font-mono">(nothing arrives)</text>}
        {a.attacker && (
          <g>
            <path d="M240,92V140" className="stroke-orange" strokeWidth={1.6} strokeDasharray="4 3" />
            <circle cx={240} cy={160} r={18} className="fill-orange/20 stroke-orange" strokeWidth={1.6} />
            <text x={240} y={165} textAnchor="middle" fontSize={13} className="fill-orange font-display">X</text>
            <text x={240} y={194} textAnchor="middle" fontSize={11} className="fill-orange font-mono">{a.attacker}</text>
          </g>
        )}
        <text x={240} y={24} textAnchor="middle" fontSize={11} className="fill-muted-foreground font-mono">{a.kind} {a.kind === "repudiation" ? "(no outside attacker)" : "attack"}</text>
      </svg>
      <div className="font-mono text-[12px] text-muted-foreground">{a.note}</div>
    </Panel>
  );
}

/* ------------------------------- one-time key ------------------------------- */

/** With a key as long as the message, any plaintext of the right length fits the ciphertext. */
export function OneTimeKeyVisualizer({ cipher = "XMCKL", guess = "HELLO" }: { cipher?: string; guess?: string }) {
  const c = lettersOnly(cipher);
  const [text, setText] = useState(guess);
  const p = lettersOnly(text).slice(0, c.length);
  const key = p.split("").map((ch, i) => ALPHABET[((c.charCodeAt(i) - ch.charCodeAt(0)) % 26 + 26) % 26]).join("");
  return (
    <Panel title="Every message fits the one-time key ciphertext" legend={[["bg-orange", "ciphertext (fixed)"], ["bg-mint", "your guess"], ["bg-violet", "the key that gives it"]]}>
      <div className="flex flex-wrap items-center gap-2 font-mono text-sm">
        <span className="text-muted-foreground text-[12px]">guess a {c.length}-letter message:</span>
        <input aria-label={`A ${c.length}-letter message`} className={`${inputCls} w-32`} value={text} onChange={(e) => setText(e.target.value.slice(0, c.length))} />
        {["HELLO", "WORLD", "PEACE", "ABORT"].filter((w) => w.length === c.length).map((w) => (
          <button type="button" key={w} className={btn} onClick={() => setText(w)}>{w}</button>
        ))}
      </div>
      <div className="grid grid-cols-[5rem_1fr] gap-y-1 font-mono text-sm">
        <span className="text-[11px] text-muted-foreground self-center">ciphertext</span><span className="tracking-[0.3em] text-orange">{c}</span>
        <span className="text-[11px] text-muted-foreground self-center">message</span><span className="tracking-[0.3em] text-mint">{p.padEnd(c.length, "·")}</span>
        <span className="text-[11px] text-muted-foreground self-center">key</span><span className="tracking-[0.3em] text-violet">{key.padEnd(c.length, "·")}</span>
      </div>
      <div className="font-mono text-[12px] text-muted-foreground">
        {p.length === c.length ? <>Key {key} turns {p} into {c}: K<sub>i</sub> = (C<sub>i</sub> − P<sub>i</sub>) mod 26. Every guess has its own key, so the ciphertext can't tell an attacker which message was sent.</> : <>Type {c.length} letters.</>}
      </div>
    </Panel>
  );
}

/* ------------------------------------ RSA ----------------------------------- */

const RSA_PRESETS: [string, [number, number, number, number]][] = [
  ["p=17, q=11, e=7, M=88", [17, 11, 7, 88]],
  ["p=3, q=11, e=7, M=5", [3, 11, 7, 5]],
  ["p=5, q=11, e=3, M=9", [5, 11, 3, 9]],
];

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="flex items-center gap-1.5 font-mono text-sm">
      <span className="text-muted-foreground">{label} =</span>
      <input
        aria-label={label}
        inputMode="numeric"
        className={`${inputCls} w-20`}
        value={Number.isFinite(value) ? String(value) : ""}
        onChange={(ev) => onChange(Math.min(999, Math.max(0, parseInt(ev.target.value.replace(/\D/g, "") || "0", 10))))}
      />
    </label>
  );
}

export function RsaVisualizer({ p: p0 = 17, q: q0 = 11, e: e0 = 7, m: m0 = 88 }: { p?: number; q?: number; e?: number; m?: number }) {
  const [[p, q, e, m], setVals] = useState<[number, number, number, number]>([p0, q0, e0, m0]);
  const set = (i: number) => (v: number) => setVals((old) => old.map((x, j) => (j === i ? v : x)) as [number, number, number, number]);
  const s = rsaSetup(p, q, e);
  const trip = rsaRoundTrip(s, m);
  const k = s.d !== null ? (e * s.d - 1) / s.phi : null;
  const rows: [string, React.ReactNode, string][] = [
    ["1", <>n = p × q = {p} × {q} = {s.n}</>, "text-foreground"],
    ["2", <>φ(n) = (p − 1)(q − 1) = {p - 1} × {q - 1} = {s.phi}</>, "text-foreground"],
    ["3", <>gcd(e, φ(n)) = gcd({e}, {s.phi}) = {gcd(e, s.phi)}</>, gcd(e, s.phi) === 1 ? "text-foreground" : "text-orange"],
    ["4", s.d !== null ? <>d = {s.d}, because {e} × {s.d} = {e * s.d} = {k} × {s.phi} + 1</> : <>no d: e needs an inverse mod φ(n)</>, s.d !== null ? "text-foreground" : "text-orange"],
  ];
  return (
    <Panel title="RSA from two primes" legend={[["bg-mint", "public key"], ["bg-violet", "private key"], ["bg-orange", "ciphertext"]]}>
      <div className="flex flex-wrap gap-2">
        {RSA_PRESETS.map(([label, v]) => (
          <button type="button" key={label} className={btn} onClick={() => setVals(v)}>{label}</button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <NumberField label="p" value={p} onChange={set(0)} />
        <NumberField label="q" value={q} onChange={set(1)} />
        <NumberField label="e" value={e} onChange={set(2)} />
        <NumberField label="M" value={m} onChange={set(3)} />
      </div>
      <ol className="flex flex-col gap-1 font-mono text-[13px]">
        {rows.map(([n, body, tone]) => (
          <li key={n} className={tone}><span className="text-muted-foreground mr-2">{n}.</span>{body}</li>
        ))}
      </ol>
      {s.problem ? (
        <div className="font-mono text-[13px] text-orange">Not a valid key: {s.problem}.</div>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2 font-mono text-[13px]">
          <div className="rounded-md border border-mint/40 bg-mint/5 p-2">
            <div className="text-[11px] uppercase tracking-wider text-mint">public key, for anyone</div>
            KU = {"{"}e, n{"}"} = {"{"}{e}, {s.n}{"}"}
          </div>
          <div className="rounded-md border border-violet/40 bg-violet/5 p-2">
            <div className="text-[11px] uppercase tracking-wider text-violet">private key, kept secret</div>
            KR = {"{"}d, p, q{"}"} = {"{"}{s.d}, {p}, {q}{"}"}
          </div>
        </div>
      )}
      {!s.problem && (trip ? (
        <div className="flex flex-col gap-1 font-mono text-[13px]">
          <div>encrypt: C = M<sup>e</sup> mod n = {m}<sup>{e}</sup> mod {s.n} = <span className="text-orange font-semibold">{trip.c}</span></div>
          <div>decrypt: M = C<sup>d</sup> mod n = {trip.c}<sup>{s.d}</sup> mod {s.n} = <span className="text-mint font-semibold">{trip.back}</span></div>
        </div>
      ) : (
        <div className="font-mono text-[13px] text-orange">The message must be a number from 0 to n − 1 = {s.n - 1}.</div>
      ))}
    </Panel>
  );
}

/* ------------------------------ RSA: the attack ----------------------------- */

const ATTACK_PRESETS: [number, number][] = [[187, 7], [33, 7], [55, 3], [35, 5], [3233, 17]];

export function RsaFactorAttack({ n: n0 = 187, e: e0 = 7 }: { n?: number; e?: number }) {
  const [[n, e], setKey] = useState<[number, number]>([n0, e0]);
  const a = rsaFactorAttack(n, e);
  return (
    <Panel title="Breaking RSA by factoring N" legend={[["bg-mint", "public key, known to the attacker"], ["bg-orange", "trial divisions"], ["bg-violet", "the private key, recovered"]]}>
      <div className="flex flex-wrap items-center gap-2 font-mono text-sm">
        <span className="text-[12px] text-muted-foreground">intercepted public key:</span>
        {ATTACK_PRESETS.map(([pn, pe]) => (
          <button type="button" key={pn} className={`${btn} ${pn === n ? "border-mint text-mint" : ""}`} onClick={() => setKey([pn, pe])}>{"{"}e = {pe}, N = {pn}{"}"}</button>
        ))}
      </div>
      {a ? (
        <div className="flex flex-col gap-2 font-mono text-[13px]">
          <div className="flex flex-wrap gap-1">
            {a.tried.map((k) => (
              <span key={k} className={`rounded-sm px-1.5 py-0.5 ${k === a.p ? "bg-orange/25 text-orange font-semibold" : "bg-secondary text-muted-foreground"}`}>
                {n} ÷ {k}{k === a.p ? ` = ${a.q}` : " ✗"}
              </span>
            ))}
          </div>
          <div>N = {a.p} × {a.q}, found after {a.tried.length} division{a.tried.length === 1 ? "" : "s"} (every k up to √N ≈ {Math.sqrt(n).toFixed(1)} would do).</div>
          <div>φ(N) = ({a.p} − 1)({a.q} − 1) = {a.phi}</div>
          <div className="text-violet font-semibold">d = {e}⁻¹ mod {a.phi} = {a.d ?? "none"}: the private key</div>
          <div className="text-[12px] text-muted-foreground">
            A 2048-bit N would need trial divisions up to a number with about 309 digits. That is why RSA's security rests on factoring being hard.
          </div>
        </div>
      ) : (
        <div className="font-mono text-[13px] text-orange">N is prime, so it isn't an RSA modulus.</div>
      )}
    </Panel>
  );
}
