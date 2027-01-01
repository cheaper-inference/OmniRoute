/**
 * Channel-transition drain boundary analysis for streaming PII sanitization (#24693).
 *
 * When a stream transitions from one channel to another (e.g. reasoning -> content,
 * content -> tool_calls), ordinary completed text should drain immediately so channels
 * arrive in order. At the same time, any trailing prefix that an enabled PII rule
 * (built-in or custom) could still complete if the channel later resumes must stay held
 * so masking remains as strong as uninterrupted streaming.
 */

type CharTest = (ch: string) => boolean;
type AssertCheck = (text: string, pos: number) => boolean;

type AstNode =
  | { kind: "empty" }
  | { kind: "char"; test: CharTest }
  | { kind: "assert"; check: AssertCheck }
  | { kind: "lookahead"; check: AssertCheck }
  | { kind: "seq"; items: AstNode[] }
  | { kind: "alt"; branches: AstNode[] }
  | { kind: "repeat"; inner: AstNode; min: number; max: number | null };

type NfaEdge =
  | { kind: "eps"; to: number }
  | { kind: "char"; test: CharTest; to: number }
  | { kind: "assert"; check: AssertCheck; to: number }
  | { kind: "lookahead"; check: AssertCheck; to: number };

interface CompiledPrefixNfa {
  start: number;
  accept: number;
  states: NfaEdge[][];
  canConsumeMore: Uint8Array;
  maxMatchLength: number | null;
}

interface ParseCursor {
  source: string;
  offset: number;
  ignoreCase: boolean;
  dotAll: boolean;
  multiline: boolean;
  unicode: boolean;
}

interface DrainPatternLike {
  name: string;
  regex: RegExp;
}

const MAX_NFA_STATES = 1536;
const MAX_CACHE_ENTRIES = 256;

const COMPLETE_EMAIL_TAIL =
  /(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,24}$/;
const EMAIL_CHAR = /[A-Za-z0-9._%+@-]/;
const WORD_CHAR = /[A-Za-z0-9_]/;
const LINE_BREAK = /[\n\r\u2028\u2029]/;

const nfaCache = new Map<string, CompiledPrefixNfa | null>();

function buildCharTestFromRegex(pattern: string, flags: string): CharTest | null {
  if (/\\[pP]\{/.test(pattern)) return null;
  let re: RegExp;
  try {
    re = new RegExp(`^(?:${pattern})$`, flags);
  } catch {
    return null;
  }
  const ascii = new Uint8Array(128);
  for (let code = 0; code < 128; code++) {
    ascii[code] = re.test(String.fromCharCode(code)) ? 1 : 0;
  }
  return (ch: string) => {
    const code = ch.charCodeAt(0);
    return code < 128 ? ascii[code] === 1 : re.test(ch);
  };
}

function charFlagsOf(cursor: ParseCursor): string {
  return (cursor.ignoreCase ? "i" : "") + (cursor.unicode ? "u" : "");
}

function subFlagsOf(cursor: ParseCursor): string {
  return (
    (cursor.ignoreCase ? "i" : "") +
    (cursor.dotAll ? "s" : "") +
    (cursor.multiline ? "m" : "") +
    (cursor.unicode ? "u" : "")
  );
}

function escapeLiteralForCharRegex(ch: string): string {
  return ch.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&");
}

function makeWordBoundaryCheck(negated: boolean): AssertCheck {
  return (text: string, pos: number) => {
    if (pos >= text.length) return true;
    const left = pos > 0 && WORD_CHAR.test(text[pos - 1]);
    const right = WORD_CHAR.test(text[pos]);
    const isBoundary = left !== right;
    return negated ? !isBoundary : isBoundary;
  };
}

function makeStartAnchorCheck(multiline: boolean): AssertCheck {
  return (text: string, pos: number) =>
    pos === 0 || (multiline && pos > 0 && LINE_BREAK.test(text[pos - 1]));
}

function makeEndAnchorCheck(multiline: boolean): AssertCheck {
  return (text: string, pos: number) =>
    pos >= text.length || (multiline && LINE_BREAK.test(text[pos]));
}

function scanBalancedGroup(source: string, start: number): number {
  let depth = 1;
  let inClass = false;
  let i = start;
  while (i < source.length) {
    const ch = source[i++];
    if (ch === "\\") {
      i++;
      continue;
    }
    if (inClass) {
      if (ch === "]") inClass = false;
      continue;
    }
    if (ch === "[") inClass = true;
    else if (ch === "(") depth++;
    else if (ch === ")") {
      depth--;
      if (depth === 0) return i - 1;
    }
  }
  return -1;
}

function scanCharClass(source: string, start: number): number {
  let i = start;
  while (i < source.length) {
    const ch = source[i++];
    if (ch === "\\") {
      i++;
      continue;
    }
    if (ch === "]") return i;
  }
  return -1;
}

function readHexEscape(cursor: ParseCursor, digits: number): string | null {
  const slice = cursor.source.slice(cursor.offset, cursor.offset + digits);
  if (slice.length !== digits || !/^[0-9a-fA-F]+$/.test(slice)) return null;
  cursor.offset += digits;
  return String.fromCharCode(parseInt(slice, 16));
}

const UNSUPPORTED_ESCAPES = new Set(["p", "P", "k", "1", "2", "3", "4", "5", "6", "7", "8", "9"]);
const SHORTHAND_ESCAPES = new Set(["d", "D", "w", "W", "s", "S"]);

function charNodeFromPattern(pattern: string, cursor: ParseCursor): AstNode | null {
  const test = buildCharTestFromRegex(pattern, charFlagsOf(cursor));
  return test ? { kind: "char", test } : null;
}

function parseHexEscapeAtom(cursor: ParseCursor, esc: string): AstNode | null {
  if (esc === "u" && cursor.source[cursor.offset] === "{") return null;
  const ch = readHexEscape(cursor, esc === "x" ? 2 : 4);
  if (ch === null) return null;
  return charNodeFromPattern(escapeLiteralForCharRegex(ch), cursor);
}

function parseEscapeAtom(cursor: ParseCursor): AstNode | null {
  if (cursor.offset >= cursor.source.length) return null;
  const esc = cursor.source[cursor.offset++];
  if (esc === "b" || esc === "B") {
    return { kind: "assert", check: makeWordBoundaryCheck(esc === "B") };
  }
  if (UNSUPPORTED_ESCAPES.has(esc)) return null;
  if (SHORTHAND_ESCAPES.has(esc)) return charNodeFromPattern(`\\${esc}`, cursor);
  if (esc === "x" || esc === "u") return parseHexEscapeAtom(cursor, esc);
  return charNodeFromPattern(`\\${esc}`, cursor);
}

function parseLookaround(
  cursor: ParseCursor,
  kind: "lookbehind" | "lookahead",
  positive: boolean
): AstNode | null {
  const end = scanBalancedGroup(cursor.source, cursor.offset);
  if (end === -1) return null;
  const sub = cursor.source.slice(cursor.offset, end);
  cursor.offset = end + 1;
  if (/\\[pP]\{/.test(sub)) return null;
  const flags = subFlagsOf(cursor);
  if (kind === "lookbehind") {
    let re: RegExp;
    try {
      re = new RegExp(`(?:${sub})$`, flags);
    } catch {
      return null;
    }
    return {
      kind: "assert",
      check: (text: string, pos: number) => {
        const matched = re.test(text.slice(0, pos));
        return positive ? matched : !matched;
      },
    };
  }
  let re: RegExp;
  try {
    re = new RegExp(`^(?:${sub})`, flags);
  } catch {
    return null;
  }
  return {
    kind: "lookahead",
    check: (text: string, pos: number) => {
      if (pos >= text.length) return true;
      const matched = re.test(text.slice(pos));
      return positive ? matched : !matched;
    },
  };
}

function parseGroupAtom(cursor: ParseCursor): AstNode | null {
  if (cursor.source[cursor.offset] === "?") {
    const rest = cursor.source.slice(cursor.offset);
    if (rest.startsWith("?:")) {
      cursor.offset += 2;
    } else if (rest.startsWith("?<=")) {
      cursor.offset += 3;
      return parseLookaround(cursor, "lookbehind", true);
    } else if (rest.startsWith("?<!")) {
      cursor.offset += 3;
      return parseLookaround(cursor, "lookbehind", false);
    } else if (rest.startsWith("?=")) {
      cursor.offset += 2;
      return parseLookaround(cursor, "lookahead", true);
    } else if (rest.startsWith("?!")) {
      cursor.offset += 2;
      return parseLookaround(cursor, "lookahead", false);
    } else if (rest.startsWith("?<")) {
      const nameEnd = cursor.source.indexOf(">", cursor.offset + 2);
      if (nameEnd === -1) return null;
      cursor.offset = nameEnd + 1;
    } else {
      return null;
    }
  }
  const inner = parseAlternation(cursor);
  if (!inner || cursor.source[cursor.offset] !== ")") return null;
  cursor.offset++;
  return inner;
}

const DISALLOWED_ATOMS = new Set(["*", "+", "?", "{", "|", ")"]);

function parseCharClassAtom(cursor: ParseCursor): AstNode | null {
  const end = scanCharClass(cursor.source, cursor.offset);
  if (end === -1) return null;
  const raw = cursor.source.slice(cursor.offset - 1, end);
  cursor.offset = end;
  return charNodeFromPattern(raw, cursor);
}

function parseAtom(cursor: ParseCursor): AstNode | null {
  const ch = cursor.source[cursor.offset++];
  if (ch === "^") return { kind: "assert", check: makeStartAnchorCheck(cursor.multiline) };
  if (ch === "$") return { kind: "lookahead", check: makeEndAnchorCheck(cursor.multiline) };
  if (ch === ".") {
    return {
      kind: "char",
      test: cursor.dotAll ? () => true : (c: string) => !LINE_BREAK.test(c),
    };
  }
  if (ch === "\\") return parseEscapeAtom(cursor);
  if (ch === "[") return parseCharClassAtom(cursor);
  if (ch === "(") return parseGroupAtom(cursor);
  if (DISALLOWED_ATOMS.has(ch)) return null;
  return charNodeFromPattern(escapeLiteralForCharRegex(ch), cursor);
}

function consumeLazySuffix(cursor: ParseCursor): void {
  if (cursor.source[cursor.offset] === "?") cursor.offset++;
}

function parseBracedQuantifier(
  cursor: ParseCursor,
  atom: AstNode
): { node: AstNode; failed: boolean } {
  const match = /^\{(\d+)(?:,(\d*))?\}/.exec(cursor.source.slice(cursor.offset));
  if (!match) return { node: atom, failed: true };
  cursor.offset += match[0].length;
  consumeLazySuffix(cursor);
  const min = parseInt(match[1], 10);
  const max = match[2] === undefined ? min : match[2] === "" ? null : parseInt(match[2], 10);
  if (max !== null && max < min) return { node: atom, failed: true };
  return { node: { kind: "repeat", inner: atom, min, max }, failed: false };
}

function parseQuantifier(cursor: ParseCursor, atom: AstNode): { node: AstNode; failed: boolean } {
  const next = cursor.source[cursor.offset];
  if (next === "?" || next === "*" || next === "+") {
    cursor.offset++;
    consumeLazySuffix(cursor);
    return {
      node: {
        kind: "repeat",
        inner: atom,
        min: next === "+" ? 1 : 0,
        max: next === "?" ? 1 : null,
      },
      failed: false,
    };
  }
  if (next === "{") return parseBracedQuantifier(cursor, atom);
  return { node: atom, failed: false };
}

function parseSequence(cursor: ParseCursor): AstNode | null {
  const items: AstNode[] = [];
  while (cursor.offset < cursor.source.length) {
    const ch = cursor.source[cursor.offset];
    if (ch === "|" || ch === ")") break;
    const atom = parseAtom(cursor);
    if (!atom) return null;
    const quantified = parseQuantifier(cursor, atom);
    if (quantified.failed) return null;
    items.push(quantified.node);
  }
  if (items.length === 0) return { kind: "empty" };
  return items.length === 1 ? items[0] : { kind: "seq", items };
}

function parseAlternation(cursor: ParseCursor): AstNode | null {
  const first = parseSequence(cursor);
  if (!first) return null;
  const branches: AstNode[] = [first];
  while (cursor.source[cursor.offset] === "|") {
    cursor.offset++;
    const branch = parseSequence(cursor);
    if (!branch) return null;
    branches.push(branch);
  }
  return branches.length === 1 ? branches[0] : { kind: "alt", branches };
}

class NfaBuilder {
  readonly states: NfaEdge[][] = [];

  addState(): number {
    if (this.states.length >= MAX_NFA_STATES) {
      throw new Error("NFA state limit exceeded");
    }
    this.states.push([]);
    return this.states.length - 1;
  }

  addEdge(from: number, edge: NfaEdge): void {
    this.states[from].push(edge);
  }

  emit(node: AstNode): { start: number; end: number } {
    switch (node.kind) {
      case "empty": {
        const s = this.addState();
        return { start: s, end: s };
      }
      case "char":
        return this.emitSingle({ kind: "char", test: node.test, to: -1 });
      case "assert":
        return this.emitSingle({ kind: "assert", check: node.check, to: -1 });
      case "lookahead":
        return this.emitSingle({ kind: "lookahead", check: node.check, to: -1 });
      case "seq":
        return this.emitSeq(node.items);
      case "alt":
        return this.emitAlt(node.branches);
      case "repeat":
        return this.emitRepeat(node.inner, node.min, node.max);
    }
  }

  private emitSingle(edge: NfaEdge): { start: number; end: number } {
    const start = this.addState();
    const end = this.addState();
    this.addEdge(start, { ...edge, to: end });
    return { start, end };
  }

  private emitSeq(items: AstNode[]): { start: number; end: number } {
    let acc = this.emit(items[0]);
    for (let i = 1; i < items.length; i++) {
      const next = this.emit(items[i]);
      this.addEdge(acc.end, { kind: "eps", to: next.start });
      acc = { start: acc.start, end: next.end };
    }
    return acc;
  }

  private emitAlt(branches: AstNode[]): { start: number; end: number } {
    const start = this.addState();
    const end = this.addState();
    for (const branch of branches) {
      const frag = this.emit(branch);
      this.addEdge(start, { kind: "eps", to: frag.start });
      this.addEdge(frag.end, { kind: "eps", to: end });
    }
    return { start, end };
  }

  private emitRepeat(
    inner: AstNode,
    min: number,
    max: number | null
  ): { start: number; end: number } {
    const start = this.addState();
    let tail = start;
    for (let i = 0; i < min; i++) {
      const copy = this.emit(inner);
      this.addEdge(tail, { kind: "eps", to: copy.start });
      tail = copy.end;
    }
    if (max === null) {
      const loop = this.emit(inner);
      const end = this.addState();
      this.addEdge(tail, { kind: "eps", to: loop.start });
      this.addEdge(tail, { kind: "eps", to: end });
      this.addEdge(loop.end, { kind: "eps", to: loop.start });
      this.addEdge(loop.end, { kind: "eps", to: end });
      return { start, end };
    }
    const end = this.addState();
    this.addEdge(tail, { kind: "eps", to: end });
    for (let i = min; i < max; i++) {
      const opt = this.emit(inner);
      this.addEdge(tail, { kind: "eps", to: opt.start });
      this.addEdge(opt.end, { kind: "eps", to: end });
      tail = opt.end;
    }
    return { start, end };
  }
}

function buildReverseAdj(
  states: NfaEdge[][],
  includeChar: boolean,
  includeLookahead: boolean
): number[][] {
  const rev: number[][] = Array.from({ length: states.length }, () => []);
  for (let s = 0; s < states.length; s++) {
    for (const edge of states[s]) {
      if (edge.kind === "char" && !includeChar) continue;
      if (edge.kind === "lookahead" && !includeLookahead) continue;
      rev[edge.to].push(s);
    }
  }
  return rev;
}

function bfsReachable(rev: number[][], seeds: number[], count: number): Uint8Array {
  const visited = new Uint8Array(count);
  const queue = [...seeds];
  for (const s of seeds) visited[s] = 1;
  for (let head = 0; head < queue.length; head++) {
    for (const prev of rev[queue[head]]) {
      if (!visited[prev]) {
        visited[prev] = 1;
        queue.push(prev);
      }
    }
  }
  return visited;
}

function computeCanConsumeMore(states: NfaEdge[][], accept: number): Uint8Array {
  const count = states.length;
  const reachesAccept = bfsReachable(buildReverseAdj(states, true, true), [accept], count);
  const charSeeds: number[] = [];
  for (let s = 0; s < count; s++) {
    if (states[s].some((edge) => edge.kind === "char" && reachesAccept[edge.to] === 1)) {
      charSeeds.push(s);
    }
  }
  return bfsReachable(buildReverseAdj(states, false, false), charSeeds, count);
}

function hasMidPatternLookahead(states: NfaEdge[][], canConsumeMore: Uint8Array): boolean {
  for (const edges of states) {
    for (const edge of edges) {
      if (edge.kind === "lookahead" && canConsumeMore[edge.to] === 1) return true;
    }
  }
  return false;
}

function sumAstLengths(items: AstNode[]): number | null {
  let total = 0;
  for (const item of items) {
    const len = computeAstMaxLength(item);
    if (len === null) return null;
    total += len;
  }
  return total;
}

function maxAstBranchLength(branches: AstNode[]): number | null {
  let best = 0;
  for (const branch of branches) {
    const len = computeAstMaxLength(branch);
    if (len === null) return null;
    if (len > best) best = len;
  }
  return best;
}

function computeAstMaxLength(node: AstNode): number | null {
  switch (node.kind) {
    case "empty":
    case "assert":
    case "lookahead":
      return 0;
    case "char":
      return 1;
    case "seq":
      return sumAstLengths(node.items);
    case "alt":
      return maxAstBranchLength(node.branches);
    case "repeat": {
      if (node.max === null) return null;
      const inner = computeAstMaxLength(node.inner);
      return inner === null ? null : inner * node.max;
    }
  }
}

/** Compile a JS RegExp into a Thompson NFA for linear-time partial-prefix checks. */
function compilePrefixNfa(regex: RegExp): CompiledPrefixNfa | null {
  const key = `${regex.flags}\0${regex.source}`;
  if (nfaCache.has(key)) return nfaCache.get(key) ?? null;

  const cursor: ParseCursor = {
    source: regex.source,
    offset: 0,
    ignoreCase: regex.ignoreCase,
    dotAll: regex.dotAll,
    multiline: regex.multiline,
    unicode: regex.unicode,
  };
  const ast = parseAlternation(cursor);
  let compiled: CompiledPrefixNfa | null = null;
  if (ast && cursor.offset === cursor.source.length) {
    try {
      const builder = new NfaBuilder();
      const { start, end } = builder.emit(ast);
      const canConsumeMore = computeCanConsumeMore(builder.states, end);
      if (!hasMidPatternLookahead(builder.states, canConsumeMore)) {
        compiled = {
          start,
          accept: end,
          states: builder.states,
          canConsumeMore,
          maxMatchLength: computeAstMaxLength(ast),
        };
      }
    } catch {
      compiled = null;
    }
  }
  if (nfaCache.size >= MAX_CACHE_ENTRIES) nfaCache.clear();
  nfaCache.set(key, compiled);
  return compiled;
}

function canTraverseZeroWidth(
  edge: NfaEdge,
  text: string,
  pos: number,
  includeLookahead: boolean
): boolean {
  if (edge.kind === "eps") return true;
  if (edge.kind === "char") return false;
  if (edge.kind === "lookahead" && !includeLookahead) return false;
  return edge.check(text, pos);
}

function propagateClosure(
  states: NfaEdge[][],
  earliest: Int32Array,
  text: string,
  pos: number,
  includeLookahead: boolean,
  inf: number
): void {
  const queue: number[] = [];
  for (let s = 0; s < earliest.length; s++) {
    if (earliest[s] < inf) queue.push(s);
  }
  for (let head = 0; head < queue.length; head++) {
    const s = queue[head];
    const startIdx = earliest[s];
    for (const edge of states[s]) {
      if (!canTraverseZeroWidth(edge, text, pos, includeLookahead)) continue;
      if (startIdx < earliest[edge.to]) {
        earliest[edge.to] = startIdx;
        queue.push(edge.to);
      }
    }
  }
}

function stepNfaChar(
  states: NfaEdge[][],
  curr: Int32Array,
  next: Int32Array,
  ch: string,
  inf: number
): void {
  next.fill(inf);
  for (let s = 0; s < curr.length; s++) {
    const startIdx = curr[s];
    if (startIdx >= inf) continue;
    for (const edge of states[s]) {
      if (edge.kind === "char" && edge.test(ch) && startIdx < next[edge.to]) {
        next[edge.to] = startIdx;
      }
    }
  }
}

function findNfaPrefixStart(nfa: CompiledPrefixNfa, cleanText: string, scanStart: number): number {
  const inf = cleanText.length + 1;
  let curr = new Int32Array(nfa.states.length).fill(inf);
  let next = new Int32Array(nfa.states.length).fill(inf);

  for (let pos = scanStart; pos < cleanText.length; pos++) {
    if (pos < curr[nfa.start]) curr[nfa.start] = pos;
    propagateClosure(nfa.states, curr, cleanText, pos, true, inf);
    stepNfaChar(nfa.states, curr, next, cleanText[pos], inf);
    const tmp = curr;
    curr = next;
    next = tmp;
  }

  propagateClosure(nfa.states, curr, cleanText, cleanText.length, false, inf);
  let earliest = cleanText.length;
  for (let s = 0; s < curr.length; s++) {
    if (nfa.canConsumeMore[s] === 1 && curr[s] < earliest) {
      earliest = curr[s];
    }
  }
  return earliest;
}

function findEmailDrainStart(cleanText: string, from: number): number {
  let start = cleanText.length;
  while (start > from && EMAIL_CHAR.test(cleanText[start - 1])) start--;
  if (start === cleanText.length) return cleanText.length;
  const run = cleanText.slice(start);
  if (run.includes("@")) {
    // Release a complete email that ends a sentence at a channel transition while
    // keeping incomplete addresses such as `alice@example.` held.
    if (run.endsWith(".") && COMPLETE_EMAIL_TAIL.test(run.replace(/\.+$/, ""))) {
      return cleanText.length;
    }
    return start;
  }
  // Without '@', a trailing period closes ordinary prose ("done."), not a local-part.
  return run.endsWith(".") ? cleanText.length : start;
}

/**
 * Earliest clean-text index in `[from, cleanText.length]` that must remain buffered on a
 * channel transition so `pattern` keeps the same masking strength if the channel reopens.
 */
function findPatternDrainStart(
  pattern: DrainPatternLike,
  cleanText: string,
  from: number,
  windowSize: number,
  maxScanLength: number
): number {
  if (pattern.name === "email") {
    return findEmailDrainStart(cleanText, from);
  }
  const nfa = compilePrefixNfa(pattern.regex);
  if (!nfa) {
    // Unsupported regex syntax: fail closed to the full streaming window.
    return Math.max(from, cleanText.length - windowSize);
  }
  const scanBudget =
    nfa.maxMatchLength !== null ? nfa.maxMatchLength : Math.max(windowSize, maxScanLength);
  const scanStart = Math.max(from, cleanText.length - scanBudget);
  return findNfaPrefixStart(nfa, cleanText, scanStart);
}

/**
 * Compute how many clean characters to keep buffered when draining an inactive channel
 * across all enabled PII rules (built-in and custom).
 */
export function computePiiDrainKeep(
  cleanText: string,
  pending: string,
  sentLength: number,
  read: ReadonlyMap<RegExp, number>,
  patterns: readonly DrainPatternLike[],
  windowSize: number,
  maxHeldValue: number
): number {
  let keep = /[\uD800-\uDBFF]$/.test(pending) ? 1 : 0;
  for (const pattern of patterns) {
    const from = sentLength + (read.get(pattern.regex) ?? 0);
    if (from >= cleanText.length) continue;
    const start = findPatternDrainStart(pattern, cleanText, from, windowSize, maxHeldValue);
    keep = Math.max(keep, cleanText.length - start);
  }
  return keep;
}
