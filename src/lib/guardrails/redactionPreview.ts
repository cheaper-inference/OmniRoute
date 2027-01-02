/**
 * Counts for a redaction preview. The counter stores a type name and a
 * number. It never stores the text that was matched.
 *
 * Off by default. A caller that does not enable it gets an empty summary,
 * and note() drops the count.
 */

export type RedactionCount = { type: string; count: number };

/** One match. `end` is exclusive. The preview does not keep these. */
export type RedactionHit = { type: string; start: number; end: number };

/**
 * Map a code-point index to a UTF-16 index. JS strings are UTF-16, so an
 * emoji occupies two units. The index must be a code-point boundary.
 */
const GUARD_KINDS = [
  "email",
  "phone",
  "account",
  "payment_card",
  "ip_address",
  "url",
  "common_secret",
  "private_address",
  "private_date",
  "private_person",
];

export type GuardSpan = { type: string; start: number; end: number; score: number };

/**
 * BIO path with the offset constraint from AstrLink's
 * `viterbi_offset_consistent`. A token that starts before the furthest end
 * seen so far may only continue the current entity or stay outside. The
 * label order is the fixed 21-tag map. This is a reading of the published
 * source, not a run of the official binary.
 */
function softmaxAt(logits: number[], token: number, width: number, label: number): number {
  const base = token * width;
  let peak = -Infinity;
  for (let index = 0; index < width; index++) peak = Math.max(peak, logits[base + index]);
  let sum = 0;
  for (let index = 0; index < width; index++) sum += Math.exp(logits[base + index] - peak);
  return Math.exp(logits[base + label] - peak) / sum;
}

function transitionAllowed(overlap: boolean, previous: number, target: number): boolean {
  const inside = target > 0 && target % 2 === 0;
  if (overlap) {
    return (
      (previous === 0 && target === 0) ||
      (inside && (previous === target || previous + 1 === target))
    );
  }
  return !inside || previous === target || previous + 1 === target;
}

function bestPrevious(scores: number[], overlap: boolean, target: number): [number, number] {
  let best = -Infinity;
  let parent = 0;
  for (let previous = 0; previous < scores.length; previous++) {
    if (transitionAllowed(overlap, previous, target) && scores[previous] > best) {
      best = scores[previous];
      parent = previous;
    }
  }
  return [best, parent];
}

function spanFromPath(
  path: number[],
  offsets: Array<[number, number]>,
  logits: number[],
  width: number,
  first: number,
  last: number
): GuardSpan {
  const kind = GUARD_KINDS[(path[first] - 1) >> 1];
  let end = offsets[first][1];
  let score = 0;
  for (let token = first; token < last; token++) {
    end = Math.max(end, offsets[token][1]);
    score += softmaxAt(logits, token, width, path[token]);
  }
  return { type: kind, start: offsets[first][0], end, score: score / (last - first) };
}

export function decodeOffsetConsistent(
  logits: number[],
  offsets: Array<[number, number]>
): GuardSpan[] {
  const width = 1 + GUARD_KINDS.length * 2;
  const count = offsets.length;
  if (count === 0) return [];
  const back = new Array<number>(count * width).fill(0);
  const scores = logits.slice(0, width);
  for (let label = 2; label < width; label += 2) scores[label] = -Infinity;
  let furthest = offsets[0][1];
  for (let token = 1; token < count; token++) {
    const overlap = offsets[token][0] < furthest;
    const emissions = logits.slice(token * width, (token + 1) * width);
    const next = new Array<number>(width).fill(-Infinity);
    for (let target = 0; target < width; target++) {
      const [best, parent] = bestPrevious(scores, overlap, target);
      next[target] = best + emissions[target];
      back[token * width + target] = parent;
    }
    scores.splice(0, width, ...next);
    furthest = Math.max(furthest, offsets[token][1]);
  }
  let last = 0;
  for (let state = 1; state < width; state++) if (scores[state] >= scores[last]) last = state;
  const path = new Array<number>(count);
  path[count - 1] = last;
  for (let token = count - 1; token > 0; token--)
    path[token - 1] = back[token * width + path[token]];
  const spans: GuardSpan[] = [];
  for (let index = 0; index < count;) {
    const label = path[index];
    if (label === 0) {
      index += 1;
      continue;
    }
    const inside = 2 + 2 * GUARD_KINDS.indexOf(GUARD_KINDS[(label - 1) >> 1]);
    const first = index;
    index += 1;
    while (index < count && path[index] === inside) index += 1;
    spans.push(spanFromPath(path, offsets, logits, width, first, index));
  }
  return spans;
}

export type ScoreReport = {
  lines: number;
  spans: number;
  scored: number;
  notRun: number;
  matched: number;
  predicted: number;
  expected: number;
};

/** The scored rows are a conditional result. Any line that did not run makes the overall incomplete. */
export function scoreReport(report: ScoreReport): string[] {
  const lines = [
    `lines ${report.lines} spans ${report.spans} scored ${report.scored} not-run ${report.notRun}`,
    `matched ${report.matched} predicted ${report.predicted} expected ${report.expected}`,
  ];
  if (report.notRun > 0) lines.push("overall incomplete");
  if (report.scored === 0) {
    lines.push("precision unavailable recall unavailable");
  } else {
    const precision = report.predicted ? report.matched / report.predicted : 0;
    const recall = report.expected ? report.matched / report.expected : 0;
    lines.push(`conditional precision ${precision.toFixed(3)} recall ${recall.toFixed(3)}`);
  }
  return lines;
}

export type ScoreTally = {
  matched: number;
  predicted: number;
  expected: number;
};

/** Fold one scored line into the tally. A line that did not run is not passed here. */
export function tallyLine(
  want: Array<{ type: string; start: number; end: number }>,
  got: Array<{ type: string; start: number; end: number }>
): ScoreTally {
  const used = new Set<number>();
  let matched = 0;
  for (const span of want) {
    const hit = got.findIndex(
      (item, index) =>
        !used.has(index) &&
        item.type === span.type &&
        item.start === span.start &&
        item.end === span.end
    );
    if (hit >= 0) {
      used.add(hit);
      matched += 1;
    }
  }
  return { matched, predicted: got.length, expected: want.length };
}

export function utf16ToCodePoint(text: string, units: number): number {
  let seen = 0;
  let codePoints = 0;
  for (const char of text) {
    if (seen === units) return codePoints;
    seen += char.codePointAt(0)! > 0xffff ? 2 : 1;
    codePoints += 1;
  }
  return codePoints;
}

export function codePointToUtf16(text: string, codePoints: number): number {
  let units = 0;
  let seen = 0;
  for (const char of text) {
    if (seen === codePoints) return units;
    units += char.codePointAt(0)! > 0xffff ? 2 : 1;
    seen += 1;
  }
  if (seen === codePoints) return units;
  throw new RangeError("code point index is past the text");
}

/**
 * Caller-supplied recogniser. Tests pass a stand-in. A real recogniser is
 * not bundled here, and none is downloaded.
 */
export type RedactionRecognizer = (text: string) => RedactionHit[];

export type RedactionPreviewResult = {
  text: string;
  counts: RedactionCount[];
  available: boolean;
};

/**
 * Replace matches with a fixed marker. Disabled, or a recogniser that throws,
 * returns the input unchanged and reports itself unavailable. The input is
 * not stored on the result.
 */
export function previewRedaction(
  text: string,
  recognize: RedactionRecognizer | null,
  enabled: boolean
): RedactionPreviewResult {
  if (!enabled || !recognize) return { text, counts: [], available: false };
  let hits: RedactionHit[];
  try {
    hits = recognize(text);
  } catch {
    return { text, counts: [], available: false };
  }
  const valid = hits
    .filter(
      (hit) =>
        Number.isInteger(hit.start) &&
        Number.isInteger(hit.end) &&
        hit.end > hit.start &&
        hit.start >= 0 &&
        hit.end <= text.length
    )
    .sort((a, b) => a.start - b.start || a.end - b.end);
  const counts = new Map<string, number>();
  const pieces: string[] = [];
  let cursor = 0;
  for (const hit of valid) {
    if (hit.end <= cursor) continue;
    const from = Math.max(hit.start, cursor);
    pieces.push(text.slice(cursor, from), `[${hit.type}]`);
    counts.set(hit.type, (counts.get(hit.type) ?? 0) + 1);
    cursor = hit.end;
  }
  pieces.push(text.slice(cursor));
  return {
    text: pieces.join(""),
    counts: [...counts.entries()].map(([type, count]) => ({ type, count })),
    available: true,
  };
}

export class RedactionPreview {
  #enabled = false;
  readonly #counts = new Map<string, number>();

  enable(): void {
    this.#enabled = true;
  }

  get enabled(): boolean {
    return this.#enabled;
  }

  note(type: string, found: number): void {
    if (!this.#enabled || found <= 0 || !type) return;
    const next = (this.#counts.get(type) ?? 0) + found;
    this.#counts.set(type, next > 1_000_000 ? 1_000_000 : next);
  }

  summary(): RedactionCount[] {
    return [...this.#counts.entries()].map(([type, count]) => ({ type, count }));
  }

  reset(): void {
    this.#counts.clear();
  }
}
