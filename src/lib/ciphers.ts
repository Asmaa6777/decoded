import type { Frame } from "@/lib/algorithms";
import { gcd, inverseMod, isPrime, mod, modPow } from "@/lib/numberTheory";

/* ============================================================
   Classical ciphers and a toy stream cipher. Letters map to
   A = 0 ... Z = 25, and anything else passes through unchanged.
   These are for learning. None of them is safe to use.
   ============================================================ */

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const mapLetters = (text: string, f: (m: number) => number) =>
  text.toUpperCase().replace(/[A-Z]/g, (ch) => ALPHABET[mod(f(ch.charCodeAt(0) - 65), 26)]);

export const shiftEncrypt = (text: string, k: number) => mapLetters(text, (m) => m + k);
export const shiftDecrypt = (text: string, k: number) => mapLetters(text, (c) => c - k);

export const validAffineKey = (k1: number) => gcd(k1, 26) === 1;
export const VALID_K1 = Array.from({ length: 25 }, (_, i) => i + 1).filter(validAffineKey);

export const affineEncrypt = (text: string, k1: number, k2: number) => mapLetters(text, (m) => k1 * m + k2);

export function affineDecrypt(text: string, k1: number, k2: number): string | null {
  const inv = inverseMod(mod(k1, 26), 26);
  if (inv === null) return null;
  return mapLetters(text, (c) => inv * (c - k2));
}

/** Where each of the 26 letters lands. */
export const affineTable = (k1: number, k2: number) => Array.from({ length: 26 }, (_, m) => mod(k1 * m + k2, 26));

/* -------------------------------- stream cipher ------------------------------ */

export const textToBits = (text: string) => text.split("").flatMap((ch) => ch.charCodeAt(0).toString(2).padStart(8, "0").split("").map(Number));
export const bitsToText = (bits: number[]) => Array.from({ length: Math.floor(bits.length / 8) }, (_, i) => String.fromCharCode(parseInt(bits.slice(i * 8, i * 8 + 8).join(""), 2))).join("");

/** A toy 16-bit LFSR. Real stream ciphers use far stronger generators. */
export function keystream(seed: number, count: number): number[] {
  let s = seed & 0xffff || 1;
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    const bit = ((s >> 0) ^ (s >> 2) ^ (s >> 3) ^ (s >> 5)) & 1;
    s = (s >> 1) | (bit << 15);
    out.push(s & 1);
  }
  return out;
}

export const xorBits = (a: number[], b: number[]) => a.map((x, i) => x ^ b[i]);

export type XorState = { input: number[]; key: number[]; output: (number | null)[]; at: number | null; decrypt: boolean };

export const MATLAB_XOR = ["m = double(dec2bin('HI', 8)' - '0');", "k = randi([0 1], size(m));   % the key stream", "c = xor(m, k)                % encrypt", "m2 = xor(c, k)               % decrypt"];

export function xorFrames(input: number[], key: number[], decrypt: boolean): Frame<XorState>[] {
  const output: (number | null)[] = input.map(() => null);
  const line = decrypt ? 3 : 2;
  const frames: Frame<XorState>[] = [{ state: { input, key, output: [...output], at: null, decrypt }, line, message: decrypt ? "XOR the ciphertext with the same key stream, using the same generator and seed." : "Mix the plaintext with the key stream, one bit at a time.", stats: { bits: 0 } }];
  input.forEach((b, i) => {
    output[i] = b ^ key[i];
    frames.push({ state: { input, key, output: [...output], at: i, decrypt }, line, message: `Bit ${i + 1}: ${b} XOR ${key[i]} = ${b ^ key[i]}. ${b === key[i] ? "They match, so the result is 0." : "They differ, so the result is 1."}`, stats: { bits: i + 1 } });
  });
  frames.push({ state: { input, key, output: [...output], at: null, decrypt }, line, message: decrypt ? `The original message is back: "${bitsToText(output as number[])}". XOR-ing with the same key twice cancels out.` : "Done. Without the key stream, these bits look random.", stats: { bits: input.length } });
  return frames;
}

/* ------------------------------ secret-key flow ------------------------------ */

export type FlowState = { stage: 0 | 1 | 2 | 3 | 4; plain: string; cipher: string; k: number };

export const FLOW_CODE = ["c = E(k, m);   % sender encrypts", "% c crosses the public channel", "m = D(k, c);   % receiver decrypts"];

export function flowFrames(plain: string, k: number): Frame<FlowState>[] {
  const cipher = shiftEncrypt(plain, k);
  const msgs = [
    `The sender and the receiver already share the secret key k = ${k}, sent over a secure channel. Now the sender has the message "${plain}".`,
    `The sender computes c = E(k, m) = "${cipher}".`,
    `"${cipher}" crosses the public channel. Anybody can read it, but without k it means nothing to them.`,
    `The receiver computes D(k, c), using the same key.`,
    `The receiver gets "${plain}" back: D(k, E(k, m)) = m.`,
  ];
  return msgs.map((message, i) => ({ state: { stage: i as FlowState["stage"], plain, cipher, k }, line: i < 2 ? 0 : i === 2 ? 1 : 2, message, stats: {} }));
}

/* ---------------------------- frequency analysis ---------------------------- */

/** Letter counts for A-Z in 0-based order (ignoring other characters). */
export function letterCounts(text: string): number[] {
  const counts = Array(26).fill(0);
  const clean = text.toUpperCase();
  for (let i = 0; i < clean.length; i++) {
    const code = clean.charCodeAt(i) - 65;
    if (code >= 0 && code < 26) counts[code]++;
  }
  return counts;
}

/** Standard relative frequencies (%) of English letters A to Z. */
export const ENGLISH_FREQUENCIES: number[] = [
  8.2, 1.5, 2.8, 4.3, 12.7, 2.2, 2.0, 6.1, 7.0, 0.15, 0.77, 4.0, 2.4,
  6.7, 7.5, 1.9, 0.09, 6.0, 6.3, 9.1, 2.8, 1.0, 2.4, 0.15, 2.0, 0.07,
];

/** Relative percentage frequencies of A-Z in text. */
export function letterFrequencies(text: string): number[] {
  const counts = letterCounts(text);
  const total = counts.reduce((a, b) => a + b, 0);
  if (total === 0) return Array(26).fill(0);
  return counts.map((c) => (c / total) * 100);
}

/** Finds the most frequent letter in text and its count. */
export function findPeakLetter(text: string): { letter: string; index: number; count: number } {
  const counts = letterCounts(text);
  let maxIdx = 0;
  let maxCount = -1;
  for (let i = 0; i < 26; i++) {
    if (counts[i] > maxCount) {
      maxCount = counts[i];
      maxIdx = i;
    }
  }
  return { letter: ALPHABET[maxIdx], index: maxIdx, count: Math.max(0, maxCount) };
}

/** Cracks a shift cipher by aligning the peak letter with targetLetter (defaults to 'E' = index 4). */
export function crackShiftByFrequency(ciphertext: string, targetLetter = "E"): { peak: string; key: number; decrypted: string } {
  const peak = findPeakLetter(ciphertext);
  const targetIdx = ALPHABET.indexOf(targetLetter.toUpperCase());
  const key = mod(peak.index - (targetIdx >= 0 ? targetIdx : 4), 26);
  return { peak: peak.letter, key, decrypted: shiftDecrypt(ciphertext, key) };
}

/* ------------------------- polyalphabetic and transposition ------------------------ */

/** Letters only, upper case: the form polyalphabetic and transposition ciphers work on. */
export const lettersOnly = (text: string) => text.toUpperCase().replace(/[^A-Z]/g, "");

/**
 * Polyalphabetic shift with a repeating key: c_i = (p_i + k_(i mod P)) mod 26, where P is the
 * key's length (the cipher's period). decrypt subtracts instead.
 */
export function polyShift(text: string, key: string, decrypt = false): string {
  const p = lettersOnly(text);
  const k = lettersOnly(key) || "A";
  return p
    .split("")
    .map((ch, i) => ALPHABET[mod(ch.charCodeAt(0) - 65 + (decrypt ? -1 : 1) * (k.charCodeAt(i % k.length) - 65), 26)])
    .join("");
}

/** True when perm is 1..N in some order. */
export function isPermutation(perm: number[]): boolean {
  const n = perm.length;
  return n > 0 && [...perm].sort((a, b) => a - b).every((v, i) => v === i + 1);
}

/** The permutation that undoes perm: if perm sends position p to slot j, inverse sends j back to p. */
export function inversePermutation(perm: number[]): number[] {
  const inv = Array(perm.length).fill(0);
  perm.forEach((p, j) => { inv[p - 1] = j + 1; });
  return inv;
}

/**
 * Block transposition: split the letters into blocks of N = perm.length, pad the last block
 * with pad letters, then output slot j of each block takes the block's letter at position perm[j].
 */
export function transposeBlocks(text: string, perm: number[], pad = "X"): { blocks: string[]; out: string[] } {
  const p = lettersOnly(text);
  const n = perm.length;
  const blocks: string[] = [];
  for (let i = 0; i < p.length; i += n) blocks.push(p.slice(i, i + n));
  if (blocks.length && blocks[blocks.length - 1].length < n) {
    const last = blocks.length - 1;
    const fill = lettersOnly(pad) || "X";
    let b = blocks[last];
    for (let j = 0; b.length < n; j++) b += fill[j % fill.length];
    blocks[last] = b;
  }
  return { blocks, out: blocks.map((b) => perm.map((q) => b[q - 1]).join("")) };
}

/** Groups letters in fives, the usual way ciphertext is written down. */
export const groupsOfFive = (text: string) => lettersOnly(text).replace(/(.{5})/g, "$1 ").trim();

/* ------------------------------------ RSA ----------------------------------- */

export type RsaSetup = {
  p: number;
  q: number;
  e: number;
  n: number;
  phi: number;
  d: number | null;
  /** The first rule the numbers break, or null when they make a working key pair. */
  problem: string | null;
};

/** Textbook RSA key setup on small numbers: n = pq, φ(n) = (p − 1)(q − 1), d = e⁻¹ mod φ(n). */
export function rsaSetup(p: number, q: number, e: number): RsaSetup {
  const n = p * q;
  const phi = (p - 1) * (q - 1);
  let problem: string | null = null;
  if (!isPrime(p) || !isPrime(q)) problem = `${isPrime(p) ? q : p} isn't prime`;
  else if (p === q) problem = "p and q must be different primes";
  else if (e <= 1 || e >= phi) problem = `e must be between 1 and φ(n) = ${phi}`;
  else if (gcd(e, phi) !== 1) problem = `gcd(${e}, ${phi}) = ${gcd(e, phi)}, not 1, so e has no inverse`;
  const d = problem ? null : inverseMod(e, phi);
  return { p, q, e, n, phi, d, problem };
}

/** C = M^e mod n and back again with M = C^d mod n. */
export function rsaRoundTrip(setup: RsaSetup, m: number): { c: number; back: number } | null {
  if (setup.problem || setup.d === null || m < 0 || m >= setup.n) return null;
  const c = modPow(m, setup.e, setup.n);
  return { c, back: modPow(c, setup.d, setup.n) };
}

export type FactorAttack = { tried: number[]; p: number; q: number; phi: number; d: number | null } | null;

/** The attacker's side: factor N by trial division, then rebuild φ(N) and d from the public key. */
export function rsaFactorAttack(n: number, e: number): FactorAttack {
  const tried: number[] = [];
  for (let k = 2; k * k <= n; k++) {
    tried.push(k);
    if (n % k === 0) {
      const p = k, q = n / k;
      const phi = (p - 1) * (q - 1);
      return { tried, p, q, phi, d: gcd(e, phi) === 1 ? inverseMod(e, phi) : null };
    }
  }
  return null;
}
