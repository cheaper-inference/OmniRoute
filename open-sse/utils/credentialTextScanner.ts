import {
  CREDENTIAL_PATTERNS,
  SECRET_LABEL_KEYWORDS,
  type CredentialPattern,
  type CredentialScannerDescriptor,
} from "./credentialPatterns.ts";
import {
  CredentialProtectionFailure,
  type CredentialCategory,
  type CredentialDetection,
} from "./credentialProtectionTypes.ts";
import { CredentialScanBudget } from "./credentialScanScheduler.ts";

export type CredentialSpan = {
  start: number;
  end: number;
  type: CredentialCategory;
  kind: "signature" | "explicit" | "preserved";
};

const SECRET_MARKER = "[REDACTED:secret]";

const FIELD_SUFFIX = new RegExp(`(?:^|_)(?:${SECRET_LABEL_KEYWORDS})$`, "i");

export const OPAQUE_PATTERN_NAMES = new Set([
  "private_key",
  "jwt",
  "aws_access_key",
  "anthropic",
  "anthropic_alt",
  "openai_proj",
  "stripe",
  "sendgrid",
  "slack",
  "connection_string",
]);

const IMAGE_HEADER = "data:image/";

const IMAGE_MARKER = ";base64,";

function asciiAlphanumeric(code: number): boolean {
  return (code >= 48 && code <= 57) || (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
}

function imagePayloadChar(code: number): boolean {
  return (
    asciiAlphanumeric(code) ||
    code === 43 ||
    code === 47 ||
    code === 61 ||
    code === 95 ||
    code === 45
  );
}

function* imageEnd(
  text: string,
  start: number,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  let pos = start + IMAGE_HEADER.length;
  while (pos < text.length) {
    const code = text.charCodeAt(pos);
    if (!asciiAlphanumeric(code) && code !== 46 && code !== 43 && code !== 45) break;
    pos++;
    if ((pos & 0x3fff) === 0 && budget.step(16384)) yield;
  }
  if (!text.startsWith(IMAGE_MARKER, pos)) return -1;
  pos += IMAGE_MARKER.length;
  const begin = pos;
  while (pos < text.length && imagePayloadChar(text.charCodeAt(pos))) {
    pos++;
    if ((pos & 0x3fff) === 0 && budget.step(16384)) yield;
  }
  return pos === begin ? -1 : pos;
}

export function* isAllImageValue(
  text: string,
  budget: CredentialScanBudget
): Generator<void, boolean, void> {
  let start = 0;
  while (start < text.length && text.charCodeAt(start) <= 32) {
    start++;
    if ((start & 0x3fff) === 0 && budget.step(16384)) yield;
  }
  if (!text.startsWith(IMAGE_HEADER, start)) return false;
  const end = yield* imageEnd(text, start, budget);
  if (end < 0) return false;
  for (let p = end; p < text.length; p++) {
    if (text.charCodeAt(p) > 32) return false;
    if ((p & 0x3fff) === 0 && budget.step(16384)) yield;
  }
  return true;
}

function* imageDataUrlRegions(
  text: string,
  budget: CredentialScanBudget
): Generator<void, Array<{ start: number; end: number }>, void> {
  const regions: Array<{ start: number; end: number }> = [];
  let index = 0;
  while ((index = text.indexOf(IMAGE_HEADER, index)) !== -1) {
    const end = yield* imageEnd(text, index, budget);
    if (end > index) regions.push({ start: index, end });
    index = end > index ? end : index + IMAGE_HEADER.length;
    if (budget.step()) yield;
  }
  return regions;
}

const BASE64_URL_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/_-";

function base64UrlRunEnd(text: string): number {
  let end = text.length;
  let padding = 0;
  while (end > 0 && text[end - 1] === "=" && padding < 3) {
    end--;
    padding++;
  }
  return padding > 2 ? -1 : end;
}

function* withoutImageRegions(
  spans: CredentialSpan[],
  regions: Array<{ start: number; end: number }>,
  budget: CredentialScanBudget
): Generator<void, CredentialSpan[], void> {
  const kept: CredentialSpan[] = [];
  let region = 0;
  for (const span of spans) {
    while (region < regions.length && regions[region].end <= span.start) {
      region++;
      if (budget.step()) yield;
    }
    const inside =
      region < regions.length &&
      span.start >= regions[region].start &&
      span.end <= regions[region].end;
    if (!inside) kept.push(span);
    if (budget.step()) yield;
  }
  return kept;
}

export function isOpaqueBlob(text: string): boolean {
  if (text.length < 256) return false;
  const end = base64UrlRunEnd(text);
  if (end < 256) return false;
  for (let index = 0; index < end; index++) {
    if (!BASE64_URL_CHARS.includes(text[index])) return false;
  }
  return true;
}

export function* isOpaqueBlobAsync(
  text: string,
  budget: CredentialScanBudget
): Generator<void, boolean, void> {
  if (text.length < 256) return false;
  const end = base64UrlRunEnd(text);
  if (end < 256) return false;
  for (let index = 0; index < end; index++) {
    if (!BASE64_URL_CHARS.includes(text[index])) return false;
    if ((index & 0x3fff) === 0 && budget.step(16384)) yield;
  }
  return true;
}

const REFERENCE =
  /^(?:\$\{[A-Za-z_][A-Za-z0-9_]*\}|\$[A-Za-z_][A-Za-z0-9_]*|%[A-Za-z_][A-Za-z0-9_]*%)$/;

const MARKER = /^(?:<password>|\[REDACTED(?::[A-Za-z0-9_]+)?\]|<<PII_[A-Za-z0-9_]{1,40}>>)$/;

const LABEL_KEYWORD_TAIL = new RegExp(`(?:${SECRET_LABEL_KEYWORDS})$`, "i");

export class CredentialDetections {
  private counts = new Map<CredentialCategory, number>();
  saturated = false;

  add(type: CredentialCategory, count = 1): void {
    const total = (this.counts.get(type) ?? 0) + count;
    if (total > 1000000) this.saturated = true;
    this.counts.set(type, Math.min(total, 1000000));
  }

  entries(): CredentialDetection[] {
    const result: CredentialDetection[] = [];
    for (const { name } of CREDENTIAL_PATTERNS) {
      const count = this.counts.get(name);
      if (count) result.push({ type: name, count });
    }
    const count = this.counts.get("secret");
    if (count) result.push({ type: "secret", count });
    return result;
  }
}

const EXACT_FIELDS = new Set(["token", "authorization"]);

export function* isCredentialField(
  key: string,
  budget: CredentialScanBudget
): Generator<void, boolean, void> {
  let suffix = "";
  for (let i = 0; i < key.length; i++) {
    const c = key.charCodeAt(i);
    const previous = key.charCodeAt(i - 1);
    const next = key.charCodeAt(i + 1);
    if (
      c >= 65 &&
      c <= 90 &&
      ((previous >= 97 && previous <= 122) ||
        (previous >= 48 && previous <= 57) ||
        (previous >= 65 && previous <= 90 && next >= 97 && next <= 122))
    )
      suffix += "_";
    suffix = (suffix + (c === 45 ? "_" : key[i].toLowerCase())).slice(-64);
    if (budget.step()) yield;
  }
  return EXACT_FIELDS.has(suffix) || FIELD_SUFFIX.test(suffix);
}

function* isPreservedValue(
  text: string,
  start: number,
  end: number,
  budget: CredentialScanBudget
): Generator<void, boolean, void> {
  if (start === end) return true;
  if (end - start <= 64 && MARKER.test(text.slice(start, end))) return true;
  return yield* preservedReference(text, start, end, budget);
}

function* preservedReference(
  text: string,
  start: number,
  end: number,
  budget: CredentialScanBudget
): Generator<void, boolean, void> {
  const first = text[start];
  if (first !== "$" && first !== "%") return false;
  let p = start + 1;
  let closing = "";
  if (first === "%") closing = "%";
  else if (text[p] === "{") closing = "}";
  if (text[p] === "{" && first === "$") p++;
  const nameStart = p;
  for (; p < end - closing.length; p++) {
    if (!(p === nameStart ? /[A-Za-z_]/ : /[A-Za-z0-9_]/).test(text[p])) return false;
    if (budget.step()) yield;
  }
  return (
    p > nameStart &&
    (!closing || text[p] === closing) &&
    end - start <= 64 &&
    REFERENCE.test(text.slice(start, end))
  );
}

function horizontal(c: string): boolean {
  return c === " " || c === "\t";
}

function identifier(c: string): boolean {
  return /[A-Za-z0-9_]/.test(c ?? "");
}

function* assignment(
  text: string,
  start: number,
  end: number,
  budget: CredentialScanBudget
): Generator<void, CredentialSpan | null, void> {
  let p = start;
  p = yield* scanWhile(text, p, end, horizontal, budget);
  if (text.startsWith("export", p) && horizontal(text[p + 6])) {
    p = yield* scanWhile(text, p + 6, end, horizontal, budget);
  }
  const keyStart = p;
  if (!/[A-Za-z_]/.test(text[p] ?? "")) return null;
  while (p < end && identifier(text[p])) {
    p++;
    if (budget.step()) yield;
  }
  const keyEnd = p;
  p = yield* scanWhile(text, p, end, horizontal, budget);
  if (text[p] !== "=" || !(yield* isCredentialField(text.slice(keyStart, keyEnd), budget)))
    return null;
  p++;
  p = yield* scanWhile(text, p, end, horizontal, budget);
  if (p === end || text[p] === "#") return null;
  const { valueStart, valueEnd } = yield* assignmentBounds(text, p, end, budget);
  const preserved = yield* isPreservedValue(text, valueStart, valueEnd, budget);
  return {
    start: valueStart,
    end: valueEnd,
    type: "secret",
    kind: preserved ? "preserved" : "explicit",
  };
}

function* scanWhile(
  text: string,
  start: number,
  end: number,
  matches: (c: string) => boolean,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  let p = start;
  while (p < end) {
    const chunkStart = p;
    const next = Math.min(p + 4096, end);
    while (p < next && matches(text[p])) p++;
    if (p > chunkStart && budget.step(p - chunkStart)) yield;
    if (p < next) break;
  }
  return p;
}

type AssignmentBounds = { valueStart: number; valueEnd: number };

function* assignmentBounds(
  text: string,
  start: number,
  end: number,
  budget: CredentialScanBudget
): Generator<void, AssignmentBounds, void> {
  let p = start;
  const quote = text[p] === '"' || text[p] === "'" ? text[p++] : "";
  if (quote) return yield* quotedAssignmentBounds(text, p, end, quote, budget);
  return yield* unquotedAssignmentBounds(text, p, end, budget);
}

function* quotedAssignmentBounds(
  text: string,
  start: number,
  end: number,
  quote: string,
  budget: CredentialScanBudget
): Generator<void, AssignmentBounds, void> {
  let p = start;
  for (; p < end; p++) {
    if (budget.step()) yield;
    if (quote === '"' && text[p] === "\\") {
      p++;
      if (budget.step()) yield;
      continue;
    }
    if (text[p] === quote) break;
  }
  // An unterminated quote still has a delimited-enough value: redact to the end of the line
  // instead of rejecting the whole chat request, and keep whatever follows a closed value.
  if (p >= end) return { valueStart: start, valueEnd: end };
  const valueEnd = p++;
  return { valueStart: start, valueEnd };
}

function* unquotedAssignmentBounds(
  text: string,
  start: number,
  end: number,
  budget: CredentialScanBudget
): Generator<void, AssignmentBounds, void> {
  let valueEnd = end;
  for (let p = start; p < end; p++) {
    if (budget.step()) yield;
    if (text[p] === "#" && p > start && horizontal(text[p - 1])) {
      valueEnd = p;
      break;
    }
  }
  while (valueEnd > start && horizontal(text[valueEnd - 1])) {
    valueEnd--;
    if (budget.step()) yield;
  }
  return { valueStart: start, valueEnd };
}

function* environmentSpans(
  text: string,
  budget: CredentialScanBudget
): Generator<void, CredentialSpan[], void> {
  const spans: CredentialSpan[] = [];
  let start = 0;
  while (start <= text.length) {
    const end = yield* lineEnd(text, start, budget);
    if (budget.step(end - start + 1)) yield;
    const span = yield* assignment(text, start, end, budget);
    if (span) {
      budget.allocate(5);
      spans.push(span);
      // Check while collecting: a body of 50 MiB assignment lines would otherwise grow the
      // field array to hundreds of MiB before any later check could run.
      if (spans.length > MAX_SPANS) throw new CredentialProtectionFailure();
    }
    if (end === text.length) break;
    start = text[end] === "\r" && text[end + 1] === "\n" ? end + 2 : end + 1;
  }
  return spans;
}

export function* applyCredentialSpans(
  text: string,
  spans: readonly CredentialSpan[],
  budget: CredentialScanBudget
): Generator<void, string, void> {
  if (!spans.length) return text;
  const pieces: string[] = [];
  let offset = 0;
  let allocated = 0;
  for (const span of spans) {
    allocated += yield* appendUnchangedText(text, offset, span.start, pieces, budget);
    const replacement =
      span.type === "secret"
        ? SECRET_MARKER
        : CREDENTIAL_PATTERNS.find((p) => p.name === span.type)?.replacement;
    if (!replacement) throw new CredentialProtectionFailure();
    const marker = replacement.replace("$1", "");
    budget.allocate(marker.length + 1);
    allocated += marker.length + 1;
    pieces.push(marker);
    offset = span.end;
    if (budget.step()) yield;
  }
  allocated += yield* appendUnchangedText(text, offset, text.length, pieces, budget);
  const result = pieces.join("");
  budget.release(allocated);
  return result;
}

function* appendUnchangedText(
  text: string,
  start: number,
  end: number,
  pieces: string[],
  budget: CredentialScanBudget
): Generator<void, number, void> {
  let allocated = 0;
  for (let offset = start; offset < end; offset += 4096) {
    const next = Math.min(offset + 4096, end);
    const length = next - offset;
    budget.allocate(length + 1);
    allocated += length + 1;
    pieces.push(text.slice(offset, next));
    if (budget.step(length)) yield;
  }
  return allocated;
}

type CatalogEntry = (typeof CREDENTIAL_PATTERNS)[number];

const ranks = new Map<CredentialCategory, number>(CREDENTIAL_PATTERNS.map((p, i) => [p.name, i]));

const byInitial = new Map<string, CatalogEntry[]>();

for (const pattern of CREDENTIAL_PATTERNS) {
  for (const prefix of pattern.scan.prefixes) {
    const first = prefix[0].toLowerCase();
    const list = byInitial.get(first) ?? [];
    if (!list.includes(pattern)) list.push(pattern);
    byInitial.set(first, list);
  }
}

const alphabets = new Map<string, RegExp>();

function inAlphabet(c: string, alphabet: string): boolean {
  let regex = alphabets.get(alphabet);
  if (!regex) {
    regex = new RegExp(`^[${alphabet}]$`);
    alphabets.set(alphabet, regex);
  }
  return regex.test(c ?? "");
}

export function credentialTypeRank(type: CredentialCategory): number {
  return rank(type);
}

function rank(type: CredentialCategory): number {
  return ranks.get(type) ?? CREDENTIAL_PATTERNS.length;
}

function word(c: string): boolean {
  return /^[A-Za-z0-9_]$/.test(c ?? "");
}

function asciiEqualFold(left: string, right: string): boolean {
  if (left.length !== right.length) return false;
  for (let index = 0; index < left.length; index++) {
    let a = left.charCodeAt(index);
    let b = right.charCodeAt(index);
    if (a >= 65 && a <= 90) a += 32;
    if (b >= 65 && b <= 90) b += 32;
    if (a !== b) return false;
  }
  return true;
}

const stickyByPattern = new Map<string, RegExp>();

function stickyFor(pattern: CredentialPattern): RegExp {
  let regex = stickyByPattern.get(pattern.name);
  if (!regex) {
    regex = new RegExp(pattern.regex.source, pattern.regex.flags.replace("g", "y"));
    stickyByPattern.set(pattern.name, regex);
  }
  return regex;
}

function regexAt(text: string, start: number, pattern: CredentialPattern, width: number): number {
  const left = Math.max(0, start - 1);
  const part = text.slice(left, start + width + 1);
  const regex = stickyFor(pattern);
  regex.lastIndex = start - left;
  const match = regex.exec(part);
  return match ? start + match[0].length : start;
}

function* consume(
  text: string,
  start: number,
  alphabet: string,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  const table = asciiAlphabetTable(alphabet);
  let end = start;
  while (end < text.length) {
    const chunkStart = end;
    const next = Math.min(end + 4096, text.length);
    while (end < next) {
      const code = text.charCodeAt(end);
      if (!(code < 128 ? table[code] : inAlphabet(text[end], alphabet))) break;
      end++;
    }
    const scanned = end - chunkStart;
    if (scanned > 0 && budget.step(scanned)) yield;
    if (end < next) break;
  }
  return end;
}

const EXHAUSTED = -1;

function* jwtSignatureEnd(
  text: string,
  begin: number,
  start: number,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  let end = yield* consume(text, begin, "A-Za-z0-9_-", budget);
  while (end > begin && !word(text[end - 1])) {
    end--;
    if (budget.step()) yield;
  }
  return end - begin >= 10 ? end : start;
}

function* jwtEnd(
  text: string,
  start: number,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  if (word(text[start - 1])) return start;
  let p = start + 3;
  for (let part = 0; part < 2; part++) {
    const begin = p;
    p = yield* consume(text, p, "A-Za-z0-9_-", budget);
    if (p - begin < 10) return start;
    if (text[p] !== ".") return p >= text.length ? EXHAUSTED : start;
    p++;
  }
  return yield* jwtSignatureEnd(text, p, start, budget);
}

function* connectionEnd(
  text: string,
  start: number,
  prefix: string,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  let p = start + prefix.length;
  for (const separator of [":", "@"]) {
    const begin = p;
    while (p < text.length && !/[:/@\s"']/.test(text[p])) {
      p++;
      if (budget.step()) yield;
    }
    if (p === begin || text[p++] !== separator) return start;
  }
  return p;
}

function* pemEnd(
  text: string,
  start: number,
  prefix: string,
  descriptor: Extract<CredentialScannerDescriptor, { kind: "pem" }>,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  for (let p = start + prefix.length; p < text.length; p++) {
    if (budget.step()) yield;
    if (!text.startsWith("-----", p)) continue;
    const ending = descriptor.endings.find((end) => text.startsWith(end, p));
    return ending ? p + ending.length : start;
  }
  return start;
}

function* labelSpan(
  text: string,
  start: number,
  pattern: CatalogEntry,
  budget: CredentialScanBudget
): Generator<void, CredentialSpan | null, void> {
  const header = pattern.name === "auth_header";
  const labelEnd = yield* labelEndOffset(text, start, pattern, budget);
  if (labelEnd === null) return null;
  let p = yield* labelValueOffset(text, labelEnd, budget);
  if (p === null) return null;
  if (
    !header &&
    !LABEL_KEYWORD_TAIL.test(
      text.slice(Math.max(start, labelEnd - 64), labelEnd).replaceAll("-", "_")
    )
  )
    return null;
  if (header) p = yield* headerValueOffset(text, p, budget);
  const end = yield* consume(
    text,
    p,
    header ? "A-Za-z0-9._~+/=-" : "A-Za-z0-9._~+/=!@#$%^*:-",
    budget
  );
  return end - p >= (header ? 10 : 12) && text[p] !== "$" && text[p] !== "%"
    ? { start: p, end, type: pattern.name, kind: "signature" }
    : null;
}

function* labelEndOffset(
  text: string,
  start: number,
  pattern: CatalogEntry,
  budget: CredentialScanBudget
): Generator<void, number | null, void> {
  let p = start;
  if (pattern.name === "auth_header") {
    const prefix = pattern.scan.prefixes.find((value) =>
      asciiEqualFold(text.slice(start, start + value.length), value)
    );
    if (!prefix) return null;
    p += prefix.length;
    if (budget.step(prefix.length)) yield;
  } else {
    if (/[A-Za-z0-9_-]/.test(text[p - 1] ?? "")) return null;
    while (p < text.length && /[A-Za-z0-9_-]/.test(text[p])) {
      p++;
      if (budget.step()) yield;
    }
  }
  return p;
}

function whitespace(c: string): boolean {
  return /\s/.test(c);
}

function* labelValueOffset(
  text: string,
  start: number,
  budget: CredentialScanBudget
): Generator<void, number | null, void> {
  let p = start;
  if (text[p] === '"' || text[p] === "'") p++;
  p = yield* scanWhile(text, p, text.length, whitespace, budget);
  if (text[p] !== ":" && text[p] !== "=") return null;
  p = yield* scanWhile(text, p + 1, text.length, whitespace, budget);
  if (text[p] === '"' || text[p] === "'") p++;
  return p;
}

function* headerValueOffset(
  text: string,
  start: number,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  const scheme = /^(?:Bearer|Basic|Token)\s/i.exec(text.slice(start, start + 8));
  if (!scheme) return start;
  const valueStart = yield* scanWhile(
    text,
    start + scheme[0].length,
    text.length,
    whitespace,
    budget
  );
  if (valueStart === text.length) return start;
  return valueStart;
}

function* candidate(
  text: string,
  start: number,
  pattern: CatalogEntry,
  budget: CredentialScanBudget,
  failure: { tailExhausted: boolean }
): Generator<void, CredentialSpan | null, void> {
  const descriptor: CredentialScannerDescriptor = pattern.scan;
  if (descriptor.kind === "label" || descriptor.kind === "header")
    return yield* labelSpan(text, start, pattern, budget);
  const prefix = descriptor.prefixes.find((value) => text.startsWith(value, start));
  if (!prefix) return null;
  let end = start;
  switch (descriptor.kind) {
    case "fixed":
      end = regexAt(text, start, pattern, descriptor.width);
      break;
    case "run":
      end = yield* runEnd(text, start, prefix, descriptor, budget);
      break;
    case "jwt":
      end = yield* jwtEnd(text, start, budget);
      if (end === EXHAUSTED) failure.tailExhausted = true;
      break;
    case "connection":
      end = yield* connectionEnd(text, start, prefix, budget);
      break;
    case "pem":
      end = yield* pemEnd(text, start, prefix, descriptor, budget);
      break;
  }
  return end > start ? { start, end, type: pattern.name, kind: "signature" } : null;
}

function* runEnd(
  text: string,
  start: number,
  prefix: string,
  descriptor: Extract<CredentialScannerDescriptor, { kind: "run" }>,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  if (descriptor.boundary === "word" && word(text[start - 1])) return start;
  if (descriptor.boundary === "alnum" && /[A-Za-z0-9]/.test(text[start - 1] ?? "")) return start;
  const next = yield* consume(text, start + prefix.length, descriptor.alphabet, budget);
  return next - start - prefix.length >= descriptor.minimum ? next : start;
}

type SignatureLane = { spans: CredentialSpan[]; index: number };

export const MAX_SPANS = 100000;

export function unionCredentialSpans(all: CredentialSpan[]): CredentialSpan[] {
  const sorted = [...all].sort((left, right) => left.start - right.start || left.end - right.end);
  const union: CredentialSpan[] = [];
  for (const span of sorted) {
    const last = union[union.length - 1];
    if (last && span.start < last.end) {
      if (span.end > last.end) last.end = span.end;
      if (credentialTypeRank(span.type) < credentialTypeRank(last.type)) {
        last.type = span.type;
        last.kind = span.kind;
      }
      continue;
    }
    union.push({ ...span });
  }
  return union;
}

function* lineEnd(
  text: string,
  start: number,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  let p = start;
  while (p < text.length) {
    const chunkStart = p;
    const next = Math.min(p + 4096, text.length);
    for (; p < next; p++) {
      const code = text.charCodeAt(p);
      if (code === 10 || code === 13) return p;
    }
    if (budget.step(next - chunkStart)) yield;
  }
  return text.length;
}

const byInitialCode: Array<CatalogEntry[] | undefined> = new Array(128);

for (const [first, list] of byInitial) byInitialCode[first.charCodeAt(0)] = list;

function isLabelChar(code: number): boolean {
  return (
    (code >= 48 && code <= 57) ||
    (code >= 65 && code <= 90) ||
    (code >= 97 && code <= 122) ||
    code === 45 ||
    code === 95
  );
}

function labelStart(text: string, p: number, code: number): boolean {
  return isLabelChar(code) && (p === 0 || !isLabelChar(text.charCodeAt(p - 1)));
}

const alphabetTables = new Map<string, Uint8Array>();

function asciiAlphabetTable(alphabet: string): Uint8Array {
  let table = alphabetTables.get(alphabet);
  if (!table) {
    table = new Uint8Array(128);
    for (let code = 0; code < 128; code++) {
      if (inAlphabet(String.fromCharCode(code), alphabet)) table[code] = 1;
    }
    alphabetTables.set(alphabet, table);
  }
  return table;
}

function patternsAtCode(code: number): CatalogEntry[] | undefined {
  const folded = code >= 65 && code <= 90 ? code + 32 : code;
  return folded < 128 ? byInitialCode[folded] : undefined;
}

function startsAsciiFoldAt(text: string, p: number, prefix: string): boolean {
  if (p + prefix.length > text.length) return false;
  for (let index = 0; index < prefix.length; index++) {
    let code = text.charCodeAt(p + index);
    if (code >= 65 && code <= 90) code += 32;
    let expected = prefix.charCodeAt(index);
    if (expected >= 65 && expected <= 90) expected += 32;
    if (code !== expected) return false;
  }
  return true;
}

function prefixMatchesAt(text: string, p: number, pattern: CatalogEntry): boolean {
  const { kind, prefixes } = pattern.scan;
  for (const prefix of prefixes) {
    if (kind === "header") {
      if (startsAsciiFoldAt(text, p, prefix)) return true;
    } else if (text.startsWith(prefix, p)) {
      return true;
    }
  }
  return false;
}

function isAsciiWhitespaceCode(code: number): boolean {
  return code === 32 || (code >= 9 && code <= 13);
}

function plausibleLabelStart(text: string, p: number): boolean {
  const limit = Math.min(text.length, p + 129);
  let cursor = p;
  while (cursor < limit && isLabelChar(text.charCodeAt(cursor))) cursor++;
  if (cursor === limit) return true;
  const quote = text.charCodeAt(cursor);
  if (quote === 34 || quote === 39) {
    cursor++;
    if (cursor === limit) return true;
  }
  while (cursor < limit) {
    const code = text.charCodeAt(cursor);
    if (isAsciiWhitespaceCode(code)) {
      cursor++;
      continue;
    }
    if (code >= 128) return true;
    return code === 58 || code === 61;
  }
  return cursor === limit;
}

function labelCandidateAt(text: string, p: number, code: number): boolean {
  return labelStart(text, p, code) && plausibleLabelStart(text, p);
}

// Non-generator pure prefilter: iterates at most a handful of candidate patterns per starting char
// so the scan loop never delegates per character into extra nested generator frames.
function prefetchedPatternsAt(
  text: string,
  p: number,
  code: number,
  lanes: Map<CredentialCategory, SignatureLane>,
  out: CatalogEntry[]
): number {
  const patterns = patternsAtCode(code);
  if (!patterns) return 0;
  let n = 0;
  for (const pattern of patterns) {
    if (lanes.has(pattern.name) && prefixMatchesAt(text, p, pattern)) {
      out[n++] = pattern;
    }
  }
  return n;
}

function* collectSignatureBlock(
  text: string,
  start: number,
  end: number,
  lanes: Map<CredentialCategory, SignatureLane>,
  label: CatalogEntry | null,
  covered: Map<CredentialCategory, number>,
  state: { spans: number },
  budget: CredentialScanBudget
): Generator<void, void, void> {
  let batchStart = start;
  const matched: CatalogEntry[] = [];
  for (let p = start; p < end; p++) {
    const code = text.charCodeAt(p);
    const hits = prefetchedPatternsAt(text, p, code, lanes, matched);
    for (let k = 0; k < hits; k++) {
      yield* collectSignature(text, p, matched[k], lanes, covered, state, budget);
    }
    if (label && labelCandidateAt(text, p, code)) {
      yield* collectSignature(text, p, label, lanes, covered, state, budget);
    }
    if (p + 1 - batchStart >= 256) {
      const batch = p + 1 - batchStart;
      batchStart = p + 1;
      if (budget.step(batch)) yield;
    }
  }
  if (end > batchStart && budget.step(end - batchStart)) yield;
}

function* collectSignatureLanes(
  text: string,
  budget: CredentialScanBudget,
  opaque: boolean
): Generator<void, Map<CredentialCategory, SignatureLane>, void> {
  const lanes = new Map<CredentialCategory, SignatureLane>();
  const label = opaque
    ? null
    : (CREDENTIAL_PATTERNS.find((p) => p.name === "labelled_secret") ?? null);
  const covered = new Map<CredentialCategory, number>();
  const state = { spans: 0 };
  for (const pattern of CREDENTIAL_PATTERNS) {
    if (opaque && !OPAQUE_PATTERN_NAMES.has(pattern.name)) continue;
    budget.dispatch();
    budget.allocate(3);
    lanes.set(pattern.name, { spans: [], index: 0 });
  }
  for (let block = 0; block < text.length; block += 4096) {
    const end = Math.min(block + 4096, text.length);
    yield* collectSignatureBlock(text, block, end, lanes, label, covered, state, budget);
  }
  return lanes;
}

function* collectSignature(
  text: string,
  start: number,
  pattern: CatalogEntry,
  lanes: Map<CredentialCategory, SignatureLane>,
  covered: Map<CredentialCategory, number>,
  state: { spans: number },
  budget: CredentialScanBudget
): Generator<void, void, void> {
  if (!lanes.has(pattern.name) || start < (covered.get(pattern.name) ?? 0)) return;
  if (budget.step()) yield;
  const failure = { tailExhausted: false };
  const span = yield* candidate(text, start, pattern, budget, failure);
  if (failure.tailExhausted) {
    // The rest of the text has no period, so no later JWT start can succeed either. Without
    // this, every following candidate rescans the same suffix.
    covered.set(pattern.name, text.length);
    return;
  }
  if (!span) return;
  covered.set(pattern.name, span.end);
  const lane = lanes.get(pattern.name);
  if (!lane) throw new CredentialProtectionFailure();
  budget.allocate(6);
  lane.spans.push(span);
  if (++state.spans > MAX_SPANS) throw new CredentialProtectionFailure();
}

function* signatures(
  text: string,
  budget: CredentialScanBudget,
  opaque: boolean
): Generator<void, CredentialSpan[], void> {
  const spans: CredentialSpan[] = [];
  const lanes = yield* collectSignatureLanes(text, budget, opaque);
  // Each catalog lane is ordered; labels can start after a later-discovered token.
  while (true) {
    let selected: SignatureLane | null = null;
    for (const lane of lanes.values()) {
      const next = lane.spans[lane.index];
      if (next && (!selected || next.start < selected.spans[selected.index].start)) selected = lane;
      if (budget.step()) yield;
    }
    if (!selected) break;
    budget.allocate(1);
    spans.push(selected.spans[selected.index++]);
  }
  budget.release(lanes.size * 3 + spans.length * 2);
  return spans;
}

export function* mergeSpans(
  explicit: CredentialSpan[],
  signatures: CredentialSpan[],
  budget: CredentialScanBudget
): Generator<void, CredentialSpan[], void> {
  const merged: CredentialSpan[] = [];
  let fieldIndex = 0;
  let signatureIndex = 0;
  while (fieldIndex < explicit.length || signatureIndex < signatures.length) {
    if (budget.step()) yield;
    const field = explicit[fieldIndex];
    const signature = signatures[signatureIndex];
    let span: CredentialSpan;
    if (field && (!signature || field.start <= signature.start)) {
      const mergedField = yield* mergeExplicitSpan(field, signatures, signatureIndex, budget);
      span = mergedField.span;
      signatureIndex = mergedField.next;
      fieldIndex++;
      if (span.kind === "preserved") continue;
    } else {
      span = { ...signature };
      signatureIndex++;
    }
    appendMergedSpan(merged, span, budget);
  }
  return merged;
}

function* mergeExplicitSpan(
  field: CredentialSpan,
  signatures: CredentialSpan[],
  start: number,
  budget: CredentialScanBudget
): Generator<void, { span: CredentialSpan; next: number }, void> {
  const span = { ...field };
  let next = start;
  while (next < signatures.length && signatures[next].start < field.end) {
    const inside = signatures[next++];
    if (inside.type !== "labelled_secret" && rank(inside.type) < rank(span.type))
      span.type = inside.type;
    if (span.kind !== "preserved") span.end = Math.max(span.end, inside.end);
    if (budget.step()) yield;
  }
  return { span, next };
}

function appendMergedSpan(
  merged: CredentialSpan[],
  span: CredentialSpan,
  budget: CredentialScanBudget
): void {
  const previous = merged.at(-1);
  if (previous && span.start < previous.end) {
    previous.end = Math.max(previous.end, span.end);
    if (
      !(previous.kind === "explicit" && span.type === "labelled_secret") &&
      rank(span.type) < rank(previous.type)
    )
      previous.type = span.type;
  } else {
    budget.allocate(5);
    merged.push(span);
  }
}

export function* findCredentialSpans(
  text: string,
  budget: CredentialScanBudget,
  explicit = false,
  opaque = false
): Generator<void, CredentialSpan[], void> {
  if (explicit && (yield* isPreservedValue(text, 0, text.length, budget))) return [];
  const fields: CredentialSpan[] = explicit
    ? [{ start: 0, end: text.length, type: "secret", kind: "explicit" }]
    : opaque
      ? []
      : yield* environmentSpans(text, budget);
  if (fields.length > MAX_SPANS) throw new CredentialProtectionFailure();
  const found = yield* signatures(text, budget, opaque);
  let spans = yield* mergeSpans(fields, found, budget);
  if (!explicit) {
    const regions = yield* imageDataUrlRegions(text, budget);
    if (regions.length) {
      spans = yield* withoutImageRegions(spans, regions, budget);
    }
  }
  budget.release(found.length * 5 + (explicit ? 0 : fields.length * 5));
  return spans;
}

export function* protectText(
  text: string,
  budget: CredentialScanBudget,
  counts: CredentialDetections,
  explicit = false,
  opaque = false
): Generator<void, string, void> {
  let spans = yield* findCredentialSpans(text, budget, explicit, opaque);
  if (!explicit && !opaque && text.includes("\\u")) {
    const decoded = yield* credentialSpansInDecodedEscapes(text, budget);
    if (decoded.length) spans = unionCredentialSpans([...spans, ...decoded]);
  }
  const result = yield* applyCredentialSpans(text, spans, budget);
  for (const span of spans) {
    counts.add(span.type);
    if (budget.step()) yield;
  }
  budget.release(spans.length * 5);
  return result;
}

export function* credentialSpansInDecodedEscapes(
  text: string,
  budget: CredentialScanBudget
): Generator<void, CredentialSpan[], void> {
  if (!text.includes("\\u")) return [];
  // Decode with one native pass; only a document with hits needs its escape table. Decoded
  // boundary d maps back to raw offset d + 5*k, where k is the number of escapes ending at or
  // before d. One exact pass means a credential of any length cannot be cut at a seam.
  const decodedText = text.replace(/\\u([0-9a-fA-F]{4})/g, (_all, hex: string) =>
    String.fromCharCode(parseInt(hex, 16))
  );
  budget.allocate(decodedText.length);
  const found = yield* findCredentialSpans(decodedText, budget);
  if (!found.length) {
    budget.release(decodedText.length);
    return [];
  }
  const rawEscapes: number[] = [];
  const pattern = /\\u[0-9a-fA-F]{4}/g;
  for (let match = pattern.exec(text); match; match = pattern.exec(text)) {
    rawEscapes.push(match.index);
    if ((rawEscapes.length & 0x3fff) === 0 && budget.step(16384)) yield;
  }
  let allocatedHere = decodedText.length;
  const mapped: CredentialSpan[] = [];
  for (const span of found) {
    if (span.start < 0 || span.end > decodedText.length || span.start >= span.end) continue;
    budget.allocate(5);
    allocatedHere += 5;
    mapped.push({
      start: rawBoundaryAt(span.start, rawEscapes),
      end: rawBoundaryAt(span.end, rawEscapes),
      type: span.type,
      kind: span.kind,
    });
    if (mapped.length > MAX_SPANS) throw new CredentialProtectionFailure();
  }
  const union = unionCredentialSpans(mapped);
  budget.release(allocatedHere);
  return union;
}

function rawBoundaryAt(d: number, rawEscapes: number[]): number {
  let lo = 0;
  let hi = rawEscapes.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    // Escape mid ends at decoded index rawEscapes[mid] - 5 * mid + 1.
    if (rawEscapes[mid] - 5 * mid + 1 <= d) lo = mid + 1;
    else hi = mid;
  }
  return d + lo * 5;
}
