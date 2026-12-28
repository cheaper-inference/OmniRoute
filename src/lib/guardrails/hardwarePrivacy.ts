import { z } from "zod";
import { PII_TOKEN_PATTERN, TOKEN_VAULT_LIMITS } from "@/lib/pii/tokenVault";
import { redactCredentials } from "./credentialMasker";
import { currentHardwareScope } from "@omniroute/open-sse/utils/hardwareScope.ts";
import type { GuardrailContext } from "./base";

export const hardwareRulesSchema = z.strictObject({
  budgetChars: z.number().int().min(1024).max(4_000_000).optional(),
  skus: z.array(z.string().regex(/^[A-Z]{2,5}[0-9]{3,5}[A-Z0-9-]{0,5}$/)).max(2048),
  references: z
    .array(
      z
        .array(
          z
            .number()
            .int()
            .min(0)
            .max(2 ** 48 - 1)
        )
        .min(8)
        .max(4096)
    )
    .max(256),
});
export type HardwareRules = z.infer<typeof hardwareRulesSchema>;
const omitted = "[hardware omitted]";
const signals = [
  // A register row and its address represent one signal, not two.
  /\b0[xX][0-9A-Fa-f]{4,8}\b|\b0[xX][0-9A-Fa-f]{3,8}\s+[A-Za-z0-9_]+\s+(?:RW|RO|WO)\b/g,
  /\b[A-Z][A-Z0-9_]{1,24}\[\d{1,2}:\d{1,2}\]/g,
  /\b(?:VDD|VCC|VPP|AVDD|DVDD|VDDIO|VBAT)[A-Z0-9_]*\s*[=:]\s*\d+(?:\.\d+)?\s*(?:V|mV)\b/g,
  /\bREG_[A-Z0-9_]+|\bbitfield\b/g,
];

function seal(
  text: string,
  mint: (value: string) => string | null,
  onOmit: (segment: string) => string
): string {
  const parts: string[] = [];
  const chars = Array.from(text);
  let start = 0;
  let bytes = 0;
  for (let i = 0; i < chars.length; i++) {
    const width = Buffer.byteLength(chars[i]);
    if (bytes + width <= TOKEN_VAULT_LIMITS.maxValueLength) {
      bytes += width;
      continue;
    }
    const token = mint(chars.slice(start, i).join(""));
    if (!token) return parts.join("") + onOmit(chars.slice(start).join(""));
    parts.push(token);
    start = i;
    bytes = width;
  }
  if (start >= chars.length) return parts.join("");
  const tail = chars.slice(start).join("");
  const last = mint(tail);
  return last ? parts.join("") + last : parts.join("") + onOmit(tail);
}

export type HardwareMask = (text: string, pii: (text: string) => string) => string;

type Range = [start: number, end: number];

// The offline index uses lowercase ASCII five-word groups, joined with one space.
function hash48(words: string): number {
  let a = 0x811c9dc5;
  let b = a ^ 0x5bd1e995;
  for (let i = 0; i < words.length; i++) {
    const byte = words.charCodeAt(i);
    a = Math.imul(a ^ byte, 0x01000193);
    b = Math.imul(b ^ ((byte + 0x31) & 255), 0x01000193);
  }
  return (b >>> 0) * 65536 + ((a ^ (a >>> 16)) & 65535);
}

function buildReferenceIndex(references: number[][]) {
  const ids = new Map<number, number[]>();
  const totals = references.map((list, index) => {
    const set = new Set(list);
    if (set.size < 8) throw new Error("Insufficient distinct reference hashes");
    for (const key of set) {
      const matches = ids.get(key) ?? [];
      matches.push(index);
      ids.set(key, matches);
    }
    return set.size;
  });
  return { ids, totals };
}

interface WordBuffers {
  positions: Uint32Array;
  lengths: Uint32Array;
  hashes: Float64Array;
}

function growPair(positions: Uint32Array, lengths: Uint32Array) {
  const nextPositions = new Uint32Array(positions.length * 2);
  nextPositions.set(positions);
  const nextLengths = new Uint32Array(lengths.length * 2);
  nextLengths.set(lengths);
  return { positions: nextPositions, lengths: nextLengths };
}

// Compact typed arrays avoid per-number heap boxing and never materialize Match objects.
function collectWordBuffers(text: string): WordBuffers {
  let positions = new Uint32Array(65_536);
  let lengths = new Uint32Array(65_536);
  let hashes = new Float64Array(65_536);
  let wordCount = 0;
  let hashCount = 0;
  const ring: string[] = [];
  for (const match of text.matchAll(/[A-Za-z0-9_.:-]+/g)) {
    if (wordCount === positions.length) {
      const grown = growPair(positions, lengths);
      positions = grown.positions;
      lengths = grown.lengths;
    }
    const value = match[0];
    positions[wordCount] = match.index;
    lengths[wordCount] = value.length;
    wordCount++;
    ring.push(value.toLowerCase());
    if (ring.length === 5) {
      if (hashCount === hashes.length) {
        const nextHashes = new Float64Array(hashes.length * 2);
        nextHashes.set(hashes);
        hashes = nextHashes;
      }
      hashes[hashCount] = hash48(ring.join(" "));
      hashCount++;
      ring.shift();
    }
  }
  return {
    positions: positions.subarray(0, wordCount),
    lengths: lengths.subarray(0, wordCount),
    hashes: hashes.subarray(0, hashCount),
  };
}

// A window minimum absent from ids looks up no references and casts zero votes,
// so skipping it bounds selected.size to ids.size instead of the input word count.
function selectReferenceMinima(hashes: Float64Array, ids: Map<number, number[]>) {
  const selected = new Set<number>();
  const width = Math.min(4, hashes.length);
  for (let i = 0; i <= hashes.length - width; i++) {
    let min = hashes[i];
    for (let j = i + 1, stop = i + width; j < stop; j++) {
      if (hashes[j] < min) min = hashes[j];
    }
    if (ids.has(min)) selected.add(min);
  }
  return { selected, width };
}

function computeMatchedFlags(selected: Set<number>, ids: Map<number, number[]>, totals: number[]) {
  const votes = totals.map(() => 0);
  for (const key of selected) {
    for (const id of ids.get(key) ?? []) votes[id]++;
  }
  return votes.map((count, id) => count >= 8 && count * 5 >= totals[id]);
}

function isStandaloneEdgeWord(text: string, pos: number, len: number) {
  const stop = pos + len;
  const left = text.slice(Math.max(0, pos - 256), pos);
  const right = text.slice(stop, stop + 256);
  return (
    (pos < 256 || left.includes("\n")) &&
    (right.length < 256 || right.includes("\n")) &&
    /^[ \t+-]*$/.test(left.split("\n").at(-1)!) &&
    /^[ \t\r]*$/.test(right.split("\n")[0])
  );
}

function extendLeftEdge(
  text: string,
  buf: WordBuffers,
  first: number,
  width: number,
  start: number
) {
  let out = start;
  for (let i = first - 1; i >= 0 && i > first - width; i--) {
    const pos = buf.positions[i];
    const gap = text.slice(pos + buf.lengths[i], out);
    if (!isStandaloneEdgeWord(text, pos, buf.lengths[i]) || !/^[ \t\r]*\n[ \t+-]*$/.test(gap))
      break;
    out = pos;
  }
  return out;
}

function extendRightEdge(
  text: string,
  buf: WordBuffers,
  covered: number,
  width: number,
  end: number
) {
  let out = end;
  for (let i = covered + 1; i < buf.positions.length && i < covered + width; i++) {
    const pos = buf.positions[i];
    if (
      !isStandaloneEdgeWord(text, pos, buf.lengths[i]) ||
      !/^[ \t\r]*\n[ \t+-]*$/.test(text.slice(out, pos))
    )
      break;
    out = pos + buf.lengths[i];
  }
  return out;
}

function pushGroupRange(
  text: string,
  buf: WordBuffers,
  first: number,
  covered: number,
  width: number,
  ranges: Range[]
) {
  if (first < 0) return;
  const start = extendLeftEdge(text, buf, first, width, buf.positions[first]);
  const end = extendRightEdge(
    text,
    buf,
    covered,
    width,
    buf.positions[covered] + buf.lengths[covered]
  );
  ranges.push([start, end]);
}

function emitReferenceRanges(
  text: string,
  buf: WordBuffers,
  ids: Map<number, number[]>,
  matched: boolean[],
  width: number,
  ranges: Range[]
) {
  let covered = -1;
  let first = -1;
  for (let i = 0; i < buf.hashes.length; i++) {
    if (!ids.get(buf.hashes[i])?.some((id) => matched[id])) continue;
    if (i > covered + 1 || first < 0) {
      pushGroupRange(text, buf, first, covered, width, ranges);
      first = i;
    }
    covered = i + 4;
  }
  pushGroupRange(text, buf, first, covered, width, ranges);
}

// A minimum covers five words. The first and last window can leave up to three words at
// the edges; only standalone short edge lines are included so nearby source stays clean.
function referenceDetector(references: number[][]) {
  const { ids, totals } = buildReferenceIndex(references);
  return (text: string, ranges: Range[]) => {
    if (!ids.size) return;
    const buf = collectWordBuffers(text);
    if (buf.positions.length < 5) return;
    const { selected, width } = selectReferenceMinima(buf.hashes, ids);
    const matched = computeMatchedFlags(selected, ids, totals);
    if (!matched.includes(true)) return;
    emitReferenceRanges(text, buf, ids, matched, width, ranges);
  };
}

function touchedLines(text: string, hits: Range[]): Range[] {
  const lines: Range[] = [];
  for (const [start, end] of hits.sort(([a], [b]) => a - b)) {
    const prev = lines.at(-1);
    if (prev && prev[1] >= end) continue;
    const next = text.indexOf("\n", end);
    const right = next === -1 ? text.length : next;
    if (prev && start <= prev[1] + 1) prev[1] = right;
    else lines.push([text.lastIndexOf("\n", start - 1) + 1, right]);
  }
  return lines;
}

// PII is evaluated over the complete string. The masking rules may consume a
// hardware discriminator, so preserve the original hit lines in the rewritten text.
// Ordinary PII substitutions do not insert newlines; align lines when their count is
// unchanged. When a match consumes a newline, protect the ambiguous changed span
// rather than assume that a disappeared discriminator makes its line safe.
function nextLineEnd(text: string, start: number): number {
  const end = text.indexOf("\n", start);
  return end < 0 ? text.length : end;
}

function projectAlignedHitLines(before: string, after: string, lines: Range[]): Range[] | null {
  const mapped: Range[] = [];
  let index = 0;
  let left = 0;
  let right = 0;
  let mappedStart = 0;
  while (true) {
    const oldEnd = nextLineEnd(before, left);
    const newEnd = nextLineEnd(after, right);
    const atEnd = oldEnd === before.length;
    if (atEnd !== (newEnd === after.length)) return null;
    const line = lines[index];
    if (line?.[0] === left) mappedStart = right;
    if (line?.[1] === oldEnd) {
      mapped.push([mappedStart, newEnd]);
      index++;
    }
    if (atEnd) break;
    left = oldEnd + 1;
    right = newEnd + 1;
  }
  return index === lines.length ? mapped.filter(([start, end]) => start < end) : null;
}

function projectChangedHitLines(before: string, after: string, lines: Range[]): Range[] {
  let prefix = 0;
  const common = Math.min(before.length, after.length);
  while (prefix < common && before[prefix] === after[prefix]) prefix++;
  let oldEnd = before.length;
  let newEnd = after.length;
  while (oldEnd > prefix && newEnd > prefix && before[oldEnd - 1] === after[newEnd - 1]) {
    oldEnd--;
    newEnd--;
  }
  const delta = after.length - before.length;
  return lines
    .map(([start, end]): Range => [
      start <= prefix ? start : start >= oldEnd ? start + delta : prefix,
      end <= prefix ? end : end >= oldEnd ? end + delta : newEnd,
    ])
    .filter(([start, end]) => start < end);
}

function projectHitLines(before: string, after: string, lines: Range[]): Range[] {
  if (!lines.length || !after.length) return [];
  if (before === after) return lines;
  return (
    projectAlignedHitLines(before, after, lines) ?? projectChangedHitLines(before, after, lines)
  );
}

function findHardwareRanges(
  text: string,
  parts: Set<string>,
  detectReferences: (text: string, ranges: Range[]) => void
) {
  const hits: Range[] = [];
  detectReferences(text, hits);
  if (!parts.size) return hits;
  if (signals.filter((pattern) => text.search(pattern) >= 0).length < 2) return hits;
  let found = false;
  for (const m of text.matchAll(
    /(?<![A-Za-z0-9_-])[A-Z]{2,5}[0-9]{3,5}[A-Z0-9-]{0,5}(?![A-Za-z0-9_-])/g
  )) {
    if (!parts.has(m[0])) continue;
    found = true;
    hits.push([m.index, m.index + m[0].length]);
  }
  if (found) {
    for (const pattern of signals) {
      for (const m of text.matchAll(pattern)) hits.push([m.index, m.index + m[0].length]);
    }
  }
  return hits;
}

function sealRangeText(
  text: string,
  pii: (text: string) => string,
  mint: (value: string) => string | null,
  onOmit: (segment: string) => string
) {
  const masked = pii(text);
  let out = "";
  let offset = 0;
  for (const match of masked.matchAll(PII_TOKEN_PATTERN)) {
    out += seal(masked.slice(offset, match.index), mint, onOmit) + match[0];
    offset = match.index + match[0].length;
  }
  return out + seal(masked.slice(offset), mint, onOmit);
}

const defaultBudgetByVault = new WeakMap<object, { remaining: number }>();

function budgetStateFor(
  vault: unknown,
  budgetChars: number,
  budgetByVault: WeakMap<object, { remaining: number }>
) {
  if (!vault || (typeof vault !== "object" && typeof vault !== "function")) {
    return { remaining: budgetChars };
  }
  const key = vault as object;
  let state = budgetByVault.get(key);
  if (!state) {
    state = { remaining: budgetChars };
    budgetByVault.set(key, state);
  }
  return state;
}

export function compileHardwareRules(
  input: HardwareRules,
  options?: {
    mode?: "preCall" | "wire";
    budgetByVault?: WeakMap<object, { remaining: number }>;
  }
) {
  const mode = options?.mode ?? "wire";
  const budgetByVault = options?.budgetByVault ?? defaultBudgetByVault;
  const { skus, references, budgetChars = 600_000 } = hardwareRulesSchema.parse(input);
  const parts = new Set(skus);
  if (!parts.size && !references.length) throw new Error("Empty hardware policy");
  const detectReferences = referenceDetector(references);
  return (context: GuardrailContext): HardwareMask => {
    const caller = context.apiKeyInfo?.id;
    const session = context.clientSessionId;
    const scope =
      typeof caller === "string" && caller.trim() && session?.trim() && session.length < 128
        ? JSON.stringify([caller, session])
        : null;
    const budgetState = budgetStateFor(context.tokenVault, budgetChars, budgetByVault);
    const mintBudgeted = (value: string): string | null => {
      if (value.length > budgetState.remaining) return null;
      try {
        const token = context.tokenVault?.tokenizeHardware?.(value, scope) ?? null;
        if (token !== null) budgetState.remaining -= value.length;
        return token;
      } catch {
        return null;
      }
    };
    const omitUnsealed = (segment: string): string =>
      (mode === "preCall" && currentHardwareScope()?.recordOmission(segment)) || omitted;
    return (raw: string, pii: (text: string) => string) => {
      if (!raw) return raw;
      const clean = redactCredentials(raw).text;
      const text = pii(clean);
      const originalHits = findHardwareRanges(clean, parts, detectReferences);
      const hits =
        clean === text
          ? originalHits
          : [
              ...projectHitLines(clean, text, touchedLines(clean, originalHits)),
              ...findHardwareRanges(text, parts, detectReferences),
            ];
      if (!hits.length) return text;
      let out = "";
      let cursor = 0;
      const alreadyMasked = (part: string) => part;
      for (const [start, end] of touchedLines(text, hits)) {
        out += text.slice(cursor, start);
        out += sealRangeText(text.slice(start, end), alreadyMasked, mintBudgeted, omitUnsealed);
        cursor = end;
      }
      return out + text.slice(cursor);
    };
  };
}
