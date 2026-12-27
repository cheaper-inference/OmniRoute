/** Conservative UTF-16 span bound for a deliberately restricted pattern grammar. */
interface Cursor {
  source: string;
  offset: number;
  width: number;
  limit: number;
}

const MAX_SOURCE_LENGTH = 8192;
const MAX_GROUP_DEPTH = 32;
const ESCAPED_ATOMS = new Set("dDsSwWtnrfv\\\\.^$*+?()[]{}|/-");
const SPECIAL_ATOMS = new Set(".^$*+?()[]{}|\\\\");

function readClass(cursor: Cursor): number | null {
  while (cursor.offset < cursor.source.length) {
    const ch = cursor.source[cursor.offset++];
    if (ch === "]") return cursor.width;
    if (ch === "\\") cursor.offset++;
  }
  return null;
}

function readGroup(cursor: Cursor, depth: number): number | null {
  if (depth >= MAX_GROUP_DEPTH || cursor.source[cursor.offset] === "?") return null;
  const span = readSequence(cursor, depth + 1);
  if (span === null || cursor.source[cursor.offset] !== ")") return null;
  cursor.offset++;
  return span;
}

function readAtom(cursor: Cursor, depth: number): number | null {
  const ch = cursor.source[cursor.offset++];
  if (ch === "[") return readClass(cursor);
  if (ch === "(") return readGroup(cursor, depth);
  if (ch === "\\") {
    const escaped = cursor.source[cursor.offset++];
    return ESCAPED_ATOMS.has(escaped) ? cursor.width : null;
  }
  if (!ch || SPECIAL_ATOMS.has(ch)) return null;
  // In Unicode mode an astral literal is a single regex atom but two code units.
  if (cursor.width === 2 && (cursor.source.codePointAt(cursor.offset - 1) ?? 0) > 0xffff) {
    cursor.offset++;
  }
  return cursor.width;
}

function readRepeat(cursor: Cursor): number | null {
  if (cursor.source[cursor.offset] !== "{") return 1;
  const match = /^\{(\d+)(?:,(\d+))?\}/.exec(cursor.source.slice(cursor.offset));
  if (!match) return null;
  const upper = Number(match[2] ?? match[1]);
  if (!Number.isSafeInteger(upper)) return null;
  cursor.offset += match[0].length;
  return upper;
}

function readSequence(cursor: Cursor, depth: number): number | null {
  let span = 0;
  while (cursor.offset < cursor.source.length && cursor.source[cursor.offset] !== ")") {
    const atom = readAtom(cursor, depth);
    if (atom === null) return null;
    const repeat = readRepeat(cursor);
    if (repeat === null) return null;
    if (atom && repeat > Math.floor((cursor.limit - span) / atom)) return null;
    span += atom * repeat;
  }
  return span;
}

/**
 * Return a conservative bound within the supplied window, or null when it cannot
 * be established. Only literals, character classes, ordinary groups, concatenation,
 * supported single-character escapes and explicit bounded repetitions are admitted.
 * This is an opt-in capability check, not a replacement for the existing regex gate.
 */
export function getPiiPatternSpanUpperBound(regex: RegExp, maxCodeUnits: number): number | null {
  if (!Number.isSafeInteger(maxCodeUnits) || maxCodeUnits < 1) return null;
  if (regex.source.length > MAX_SOURCE_LENGTH || /[^gimsu]/.test(regex.flags)) return null;
  const cursor: Cursor = {
    source: regex.source,
    offset: 0,
    width: regex.unicode ? 2 : 1,
    limit: maxCodeUnits,
  };
  const span = readSequence(cursor, 0);
  return span !== null && span > 0 && cursor.offset === cursor.source.length ? span : null;
}
