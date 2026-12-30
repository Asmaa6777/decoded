/* ============================================================
   Disjoint sets, Bloom filters, signature files, hash tables
   and extendible hashing.
   ============================================================ */

/* ---------------- disjoint sets with the weight rule ---------------- */

/**
 * Each set is a tree stored in one array: p[i] is i's parent, and a root is its own parent.
 * Union links the root of the smaller tree under the root of the larger one. On a tie,
 * the root of the second argument's tree becomes the parent.
 */
export class DisjointSets {
  p: number[];
  size: number[];
  constructor(n: number) {
    this.p = [...Array(n).keys()];
    this.size = new Array(n).fill(1);
  }
  /** Rebuild a state from a list of Find results, the way exam questions give it. */
  static fromFinds(finds: number[]) {
    const d = new DisjointSets(finds.length);
    finds.forEach((r, i) => {
      if (r !== i) {
        d.p[i] = r;
        d.size[r]++;
      }
    });
    return d;
  }
  find(a: number) {
    const path = [a];
    while (this.p[a] !== a) {
      a = this.p[a];
      path.push(a);
    }
    return { root: a, path };
  }
  union(a: number, b: number) {
    const ra = this.find(a).root;
    const rb = this.find(b).root;
    if (ra === rb) return { joined: false as const, root: ra };
    const [parent, child] = this.size[ra] > this.size[rb] ? [ra, rb] : [rb, ra];
    this.p[child] = parent;
    this.size[parent] += this.size[child];
    return { joined: true as const, parent, child, sizes: [this.size[parent] - this.size[child], this.size[child]] as const };
  }
  height(): number {
    let h = 0;
    for (let i = 0; i < this.p.length; i++) h = Math.max(h, this.find(i).path.length - 1);
    return h;
  }
}

/* ---------------- Bloom filters ---------------- */

/** k bit positions for x in an m-bit array, from two simple string hashes (double hashing). */
export function bloomPositions(x: string, k: number, m: number): number[] {
  let h1 = 2166136261;
  let h2 = 5381;
  for (let i = 0; i < x.length; i++) {
    h1 = Math.imul(h1 ^ x.charCodeAt(i), 16777619) >>> 0;
    h2 = ((h2 * 33) ^ x.charCodeAt(i)) >>> 0;
  }
  return Array.from({ length: k }, (_, i) => (h1 + i * (h2 | 1)) % m);
}

/** Chance a word that was never inserted finds all its k bits set, after n inserts into m bits. */
export const bloomFalsePositive = (m: number, n: number, k: number) => Math.pow(1 - Math.exp((-k * n) / m), k);
/** The k that makes false positives rarest: (m / n) ln 2. */
export const bloomBestK = (m: number, n: number) => (m / n) * Math.LN2;
/** Bits needed for n items at false-positive rate f, with the best k: −n ln f / (ln 2)². */
export const bloomBitsFor = (n: number, f: number) => (-n * Math.log(f)) / (Math.LN2 * Math.LN2);

/* ---------------- signature files ---------------- */

/** A block's signature is the OR of its words' signatures. */
export const sigOr = (sigs: string[]) => [...sigs[0]].map((_, i) => (sigs.some((s) => s[i] === "1") ? "1" : "0")).join("");
/** A block may contain the word only if every 1-bit of the word's signature is also 1 in the block's. */
export function sigTest(block: string, word: string) {
  const need = [...word].flatMap((b, i) => (b === "1" ? [i] : []));
  const missing = need.filter((i) => block[i] !== "1");
  return { need, missing, maybe: missing.length === 0 };
}

/* ---------------- hash tables ---------------- */

export type Probe = "chaining" | "linear" | "quadratic" | "double";

/** Insert keys into m slots with h(k) = k mod m. Double hashing steps by h2(k) = R − (k mod R). */
export function hashInsertAll(keys: number[], m: number, method: Probe, R = 7) {
  const slots: (number | null)[] = new Array(m).fill(null);
  const chains: number[][] = Array.from({ length: m }, () => []);
  const log: { key: number; h: number; step?: number; tried: number[]; slot: number }[] = [];
  for (const k of keys) {
    const h = ((k % m) + m) % m;
    if (method === "chaining") {
      chains[h].push(k);
      log.push({ key: k, h, tried: [h], slot: h });
      continue;
    }
    const step = method === "double" ? R - (((k % R) + R) % R) : undefined;
    const tried: number[] = [];
    let slot = -1;
    for (let i = 0; i < m; i++) {
      const pos = method === "linear" ? (h + i) % m : method === "quadratic" ? (h + i * i) % m : (h + i * step!) % m;
      tried.push(pos);
      if (slots[pos] === null) {
        slots[pos] = k;
        slot = pos;
        break;
      }
    }
    log.push({ key: k, h, step, tried, slot });
  }
  return { slots, chains, log };
}

/* ---------------- extendible hashing ---------------- */

export type EHBucket = { id: number; depth: number; keys: number[] };
export type EHSnap = { global: number; dir: number[]; buckets: EHBucket[]; hl?: number };

/**
 * Extendible hashing on the last bits of each key (the board's convention): with global
 * depth d, a key goes to directory entry (k mod 2^d). Each bucket holds up to `cap` keys and
 * has a local depth: how many last bits its keys share. A full bucket splits on its next
 * bit; if its local depth already equals the global depth, the directory doubles first.
 */
export class ExtendibleHash {
  global = 0;
  dir: EHBucket[];
  private nextId = 1;
  frames: { snap: EHSnap; message: string }[] | null = null;
  constructor(public cap: number, public bits = 8) {
    this.dir = [{ id: 0, depth: 0, keys: [] }];
  }
  bin(k: number) {
    return (k % (1 << this.bits)).toString(2).padStart(this.bits, "0");
  }
  index(k: number, d = this.global) {
    return d ? k % (1 << d) : 0;
  }
  label(j: number) {
    return this.global ? j.toString(2).padStart(this.global, "0") : "·";
  }
  buckets() {
    const seen: EHBucket[] = [];
    this.dir.forEach((b) => {
      if (!seen.includes(b)) seen.push(b);
    });
    return seen;
  }
  snap(hl?: EHBucket): EHSnap {
    const bs = this.buckets();
    return { global: this.global, dir: this.dir.map((b) => bs.indexOf(b)), buckets: bs.map((b) => ({ ...b, keys: [...b.keys] })), hl: hl ? bs.indexOf(hl) : undefined };
  }
  private log(message: string, hl?: EHBucket) {
    this.frames?.push({ snap: this.snap(hl), message });
  }
  insert(k: number): boolean {
    let b = this.dir[this.index(k)];
    if (b.keys.includes(k)) return false;
    while (b.keys.length >= this.cap) {
      if (b.depth === this.global) {
        if (this.global >= this.bits) {
          this.log(`The bucket is full and all ${this.bits} bits are in use, so these keys cannot be told apart. A real system would add an overflow page.`, b);
          return false;
        }
        const old = this.dir;
        this.global++;
        this.dir = [...Array(old.length * 2).keys()].map((j) => old[j % old.length]);
        this.log(`The bucket for ${k} is full and its local depth equals the global depth (${this.global - 1}). Double the directory to ${this.dir.length} entries: the new half points to the same buckets as the old half.`, b);
      }
      const bit = b.depth;
      const fresh: EHBucket = { id: this.nextId++, depth: b.depth + 1, keys: [] };
      b.depth++;
      fresh.keys = b.keys.filter((x) => (x >> bit) & 1);
      b.keys = b.keys.filter((x) => !((x >> bit) & 1));
      this.dir = this.dir.map((x, j) => (x === b && (j >> bit) & 1 ? fresh : x));
      this.log(`Split the full bucket on bit ${bit + 1} from the right: keys with 0 there stay, keys with 1 move to a new bucket. Both now have local depth ${b.depth}.`, fresh);
      b = this.dir[this.index(k)];
    }
    b.keys.push(k);
    this.log(`Insert ${k} (binary ${this.bin(k)}): its last ${this.global || "zero"} bit${this.global === 1 ? "" : "s"} lead to entry ${this.label(this.index(k))}.`, b);
    return true;
  }
  /** The bucket a key would be in, with everything an exam asks about it. */
  lookup(k: number) {
    const b = this.dir[this.index(k)];
    return { bucket: b, entry: this.label(this.index(k)), pointers: this.dir.filter((x) => x === b).length, found: b.keys.includes(k) };
  }
}

export function ehRun(cap: number, keys: number[], bits = 8) {
  const t = new ExtendibleHash(cap, bits);
  t.frames = [{ snap: t.snap(), message: `An empty table: global depth 0, one bucket that holds up to ${cap} keys.` }];
  keys.forEach((k) => t.insert(k));
  return { table: t, frames: t.frames };
}
