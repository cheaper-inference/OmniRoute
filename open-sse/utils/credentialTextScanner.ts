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
  /**
   * Set on the whole-value mask a credential-looking key name forces, and cleared when a signature
   * is found inside that value. A schema declaration drops exactly the masks still carrying it:
   * its own labels keep their shape, while a credential the catalog recognises stays masked.
   */
  field?: true;
};
const SECRET_MARKER = "[REDACTED:secret]";
const FIELD_SUFFIX =
  /(?:^|_)(?:password|passwd|secret|secret_key|secret_access_key|api_key|access_token|refresh_token|auth_token|private_key|authorization)$/;
const REFERENCE =
  /^(?:\$\{[A-Za-z_][A-Za-z0-9_]*\}|\$[A-Za-z_][A-Za-z0-9_]*|%[A-Za-z_][A-Za-z0-9_]*%)$/;
const MARKER = /^(?:<password>|\[REDACTED(?::[A-Za-z0-9_]+)?\]|<<PII_[A-Za-z0-9_]{1,40}>>)$/;
// Compiled once: the label lane tests a bounded window at every word start, so building a RegExp
// there would add a per-position compile to every scan.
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
  return FIELD_SUFFIX.test(suffix);
}

const AUTHORIZATION_KEY = /authorization$/i;
/** Header schemes that carry a credential: RFC 7235 plus the SASL and proprietary ones in use. */
const AUTHORIZATION_SCHEME =
  /^(?:Bearer|Basic|Token|Digest|Negotiate|NTLM|SSWS|OAuth|ApiKey|SharedKey)[ \t]+/i;
/** A run this short is a header word a client may send, whatever it is made of. */
const BARE_WORD_MAX = 5;
/**
 * A run is a credential rather than a word when it carries a digit, mixes case the way base64 does
 * (`dX`, `Xp`), or is long. A capitalised word such as `Credentials` mixes case the other way and
 * stays a word; so does `Authentication`.
 */
function isCredentialRun(run: string): boolean {
  const stem = run.endsWith(":") ? run.slice(0, -1) : run;
  return (
    stem.length > BARE_WORD_MAX &&
    (/\d/.test(stem) || /[a-z0-9][A-Z]/.test(stem) || stem.length >= 16)
  );
}

/**
 * Where the mask starts for a value whose key names an authorization header, or null when the value
 * is plainly not a credential and must not be rewritten. A scheme word survives; the secret behind
 * it does not. A plain phrase such as `Token budget is 500` is left to the signature lane, because
 * no scheme carries a sentence and masking it would corrupt the message.
 */
export function explicitMaskStart(key: string, value: string): number | null {
  if (!AUTHORIZATION_KEY.test(key.replace(/-/g, "_"))) return 0;
  const scheme = AUTHORIZATION_SCHEME.exec(value);
  const start = scheme ? scheme[0].length : 0;
  const tail = value.slice(start);
  // Only a scheme, nothing behind it: the whole value is the mask target.
  if (tail.length === 0) return 0;
  // A single unbroken run is judged by the shared predicate: `read`, `required` and `authenticated`
  // are values a client sends, while a base64 run or anything carrying a digit is a token.
  if (!/\s/.test(tail)) return isCredentialRun(tail) ? start : null;
  // A parameter list (`Digest username="…"`) or a `key:secret` pair carries a credential.
  return /[=,:]/.test(tail) ? start : null;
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
    (end - start > 64 || REFERENCE.test(text.slice(start, end)))
  );
}

function horizontal(c: string): boolean {
  return c === " " || c === "\t";
}
function identifier(c: string): boolean {
  return /[A-Za-z0-9_]/.test(c ?? "");
}

function assignmentMaskStart(key: string, value: string, unquoted: boolean): number | null {
  if (unquoted && isSourceExpression(value)) return null;
  return explicitMaskStart(key, value);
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
  const key = text.slice(keyStart, keyEnd);
  p = yield* scanWhile(text, p, end, horizontal, budget);
  if (text[p] !== "=" || !(yield* isCredentialField(key, budget))) return null;
  p++;
  p = yield* scanWhile(text, p, end, horizontal, budget);
  if (p === end || text[p] === "#") return null;
  const { valueStart, valueEnd } = yield* assignmentBounds(text, p, end, budget);
  // An authorization value keeps its scheme word, and a value that is not shaped like a credential
  // is left to the signature lane rather than rewritten.
  const maskStart = assignmentMaskStart(key, text.slice(valueStart, valueEnd), valueStart === p);
  if (maskStart === null) return null;
  const from = valueStart + maskStart;
  const preserved = yield* isPreservedValue(text, from, valueEnd, budget);
  return {
    start: from,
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
  let billed = start;
  while (p < end && matches(text[p])) {
    p++;
    if (p - billed >= 4096) {
      const units = p - billed;
      billed = p;
      if (budget.step(units)) yield;
    }
  }
  if (p !== billed && budget.step(p - billed)) yield;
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
  return { valueStart: start, valueEnd: Math.min(p, end) };
}

// An expression refers to a value rather than supplying a literal. The
// signature pass still checks the text, including any arguments in a call.
function isSourceExpression(value: string): boolean {
  if (/^(?:None|null|undefined|true|false|True|False)$/.test(value)) return true;
  const prefix = value.slice(0, 256);
  return (
    /^process\.env\.[A-Za-z_$][\w$]*$/.test(value) ||
    /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*\s*(?:\(|\[)/.test(prefix)
  );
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
  if (text[valueEnd - 1] === "," || text[valueEnd - 1] === ";") valueEnd--;
  return { valueStart: start, valueEnd };
}

function* environmentSpans(
  text: string,
  budget: CredentialScanBudget
): Generator<void, CredentialSpan[], void> {
  const spans: CredentialSpan[] = [];
  let start = 0;
  for (let p = 0; p <= text.length; p++) {
    if (budget.step()) yield;
    if (p !== text.length && text[p] !== "\n" && text[p] !== "\r") continue;
    const span = yield* assignment(text, start, p, budget);
    if (span) {
      budget.allocate(5);
      spans.push(span);
    }
    if (text[p] === "\r" && text[p + 1] === "\n") p++;
    start = p + 1;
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
    for (const key of new Set([prefix[0], prefix[0].toLowerCase(), prefix[0].toUpperCase()])) {
      const list = byInitial.get(key) ?? [];
      if (!list.includes(pattern)) list.push(pattern);
      byInitial.set(key, list);
    }
  }
}
// Pre-bucket by ASCII code so the per-character scan loop allocates no strings for case folding.
const initialLanes: (CatalogEntry[] | undefined)[] = Array.from({ length: 128 }, (_, code) =>
  code >= 32 ? byInitial.get(String.fromCharCode(code)) : undefined
);
// The label boundary class: unlike `word()` above, a label boundary character includes `-`.
const LABEL_BOUNDARY_CLASS = "A-Za-z0-9_-";
const labelChar = new RegExp(`[${LABEL_BOUNDARY_CLASS}]`);
const WORD_CHAR_CODES = new Uint8Array(128);
for (let code = 0; code < 128; code++) {
  WORD_CHAR_CODES[code] = labelChar.test(String.fromCharCode(code)) ? 1 : 0;
}
function isWordCode(code: number): boolean {
  return code < 128 && WORD_CHAR_CODES[code] === 1;
}
const WORD_RUN = new RegExp(`[${LABEL_BOUNDARY_CLASS}]*`, "y");
function rank(type: CredentialCategory): number {
  return ranks.get(type) ?? CREDENTIAL_PATTERNS.length;
}
function word(c: string): boolean {
  return /^[A-Za-z0-9_]$/.test(c ?? "");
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

const runRegexes = new Map<string, RegExp>();
function* consume(
  text: string,
  start: number,
  alphabet: string,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  let re = runRegexes.get(alphabet);
  if (!re) {
    re = new RegExp(`[${alphabet}]*`, "y");
    runRegexes.set(alphabet, re);
  }
  re.lastIndex = start;
  const match = re.exec(text);
  const end = match ? start + match[0].length : start;
  if (end !== start && budget.step(end - start)) yield;
  return end;
}

function* jwtEnd(
  text: string,
  start: number,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  if (word(text[start - 1])) return start;
  let p = start + 3;
  let finalStart = p;
  for (let part = 0; part < 3; part++) {
    const begin = p;
    if (part === 2) finalStart = p;
    p = yield* consume(text, p, "A-Za-z0-9_-", budget);
    if (p - begin < 10) return start;
    if (part < 2 && text[p++] !== ".") return start;
  }
  while (p > finalStart && !word(text[p - 1])) {
    p--;
    if (budget.step()) yield;
  }
  return p - finalStart >= 10 ? p : start;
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
    // A query before the colon rules out userinfo. Pasted passwords
    // sometimes contain a literal question mark or hash.
    const boundary = separator === ":" ? /[:/@?#\s"']/ : /[:/@\s"']/;
    while (p < text.length && !boundary.test(text[p])) {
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

// A source expression is not a literal just because the identifier is
// longer than the generic label threshold. Other patterns still scan it.
function unquotedExpressionAt(text: string, start: number, labelEnd: number): boolean {
  if (text[start - 1] === '"' || text[start - 1] === "'") return false;
  if (!text.slice(labelEnd, start).includes("=")) return false;
  const fragment = text
    .slice(start, start + 256)
    .split(/[\r\n,;]/, 1)[0]
    .trimEnd();
  return isSourceExpression(fragment);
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
  if (!header && !LABEL_KEYWORD_TAIL.test(text.slice(Math.max(start, labelEnd - 64), labelEnd)))
    return null;
  if (unquotedExpressionAt(text, p, labelEnd)) return null;
  if (header) {
    const parameterEnd = yield* headerParameterEnd(text, p, budget);
    if (parameterEnd !== null)
      return { start: p, end: parameterEnd, type: pattern.name, kind: "signature" };
    p = yield* headerValueOffset(text, p, budget);
  }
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
    const prefix = pattern.scan.prefixes.find(
      (value) => text.slice(start, start + value.length).toLowerCase() === value.toLowerCase()
    );
    if (!prefix) return null;
    p += prefix.length;
    if (budget.step(prefix.length)) yield;
  } else {
    if (isWordCode(text.charCodeAt(p - 1))) return null;
    WORD_RUN.lastIndex = p;
    const run = WORD_RUN.exec(text);
    const end = p + (run ? run[0].length : 0);
    if (end !== p && budget.step(end - p)) yield;
    p = end;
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

// Quoted parameter values can contain commas. Stop at the matching quote or line end.
function* parameterValueEnd(
  text: string,
  start: number,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  const quote = text[start];
  if (quote !== '"' && quote !== "'") {
    return yield* scanWhile(text, start, text.length, (c) => !/[,\s"']/.test(c), budget);
  }
  let p = start + 1;
  while (p < text.length && !/[\r\n]/.test(text[p])) {
    const c = text[p++];
    if (budget.step()) yield;
    if (c === quote) break;
    if (c === "\\" && p < text.length && !/[\r\n]/.test(text[p])) p++;
  }
  return p;
}

function* parameterEnd(
  text: string,
  start: number,
  budget: CredentialScanBudget
): Generator<void, number | null, void> {
  if (!/[A-Za-z_]/.test(text[start] ?? "")) return null;
  const nameEnd = yield* scanWhile(text, start, text.length, (c) => /[\w.-]/.test(c), budget);
  const delimiter = yield* scanWhile(text, nameEnd, text.length, horizontal, budget);
  if (text[delimiter] === ":" && delimiter === nameEnd) {
    const end = yield* scanWhile(
      text,
      delimiter + 1,
      text.length,
      (c) => !/[\s"']/.test(c),
      budget
    );
    return end > delimiter + 1 ? end : null;
  }
  if (text[delimiter] !== "=") return null;
  const value = yield* scanWhile(text, delimiter + 1, text.length, horizontal, budget);
  if (value !== nameEnd + 1 && text[value] !== '"' && text[value] !== "'") return null;
  const end = yield* parameterValueEnd(text, value, budget);
  return end > value ? end : null;
}

function* parameterListEnd(
  text: string,
  from: number,
  budget: CredentialScanBudget
): Generator<void, number | null, void> {
  let cursor = from;
  let end: number | null = null;
  while (cursor < text.length) {
    const next = yield* parameterEnd(text, cursor, budget);
    if (next === null) break;
    end = next;
    const comma = yield* scanWhile(text, end, text.length, horizontal, budget);
    if (text[comma] !== ",") break;
    cursor = yield* scanWhile(text, comma + 1, text.length, horizontal, budget);
    if (budget.step()) yield;
  }
  return end;
}

/**
 * A padding-terminated run shorter than the signature floor, when it is shaped like a token: a digit
 * or the case mixing base64 shows (`dX`). `Username=` has no such pair and stays a word; `NotePad=`
 * does have one, so it is masked. The gate is the same digit-or-lowercase-to-uppercase test the
 * shared predicate applies, not a call to it: at five characters or fewer the two answers differ.
 */
function paddedTokenEnd(run: string): number | null {
  // A separator only ends the run when the text before it still looks like padding; a dotted run
  // (`a.b1=`) would otherwise be cut down to a fragment that cannot end in `=`.
  const cut = run.split(/[.,;:]/, 1)[0] ?? "";
  const stem = cut.endsWith("=") ? cut : run;
  const looksPadded =
    stem.length < 10 &&
    /^[A-Za-z0-9+/._~-]+=$/.test(stem) &&
    (/\d/.test(stem) || /[a-z][A-Z]/.test(stem));
  return looksPadded ? stem.length : null;
}

/** Where the masked region of a parameter-form header value ends, or null when it is not one. */
function* headerParameterEnd(
  text: string,
  start: number,
  budget: CredentialScanBudget
): Generator<void, number | null, void> {
  const scheme = AUTHORIZATION_SCHEME.exec(text.slice(start, start + 16));
  if (!scheme) return null;
  const after = yield* scanWhile(text, start + scheme[0].length, text.length, horizontal, budget);
  const run = /^[^\s"']+/.exec(text.slice(after, after + 512));
  if (!run) return null;
  if (budget.step(run[0].length)) yield;
  // Padded Basic credentials are a single token, not a name followed by a quoted value.
  const padded = paddedTokenEnd(run[0]);
  if (padded !== null) return after + padded;
  if (/^Basic\s/i.test(scheme[0])) return null;
  return yield* parameterListEnd(text, after, budget);
}

function* headerValueOffset(
  text: string,
  start: number,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  // The same scheme list the key lane uses, so the two cannot drift apart.
  const scheme = AUTHORIZATION_SCHEME.exec(text.slice(start, start + 16));
  if (!scheme) return start;
  const after = start + scheme[0].length;
  const tail = /^[^\s"'\],;]+/.exec(text.slice(after, after + 512));
  if (!tail || !isCredentialRun(tail[0])) return start;
  return yield* scanWhile(text, after, text.length, whitespace, budget);
}

function* candidate(
  text: string,
  start: number,
  pattern: CatalogEntry,
  budget: CredentialScanBudget
): Generator<void, CredentialSpan | null, void> {
  const descriptor: CredentialScannerDescriptor = pattern.scan;
  if (usesLabelLane(descriptor)) return yield* labelSpan(text, start, pattern, budget);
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

/** `candidate` returns null without a prefix match; test that natively before opening a generator. */
function usesLabelLane(descriptor: CredentialScannerDescriptor): boolean {
  return descriptor.kind === "label" || descriptor.kind === "header";
}

/** Non-label patterns only match where one of their prefixes sits; labels match at word starts. */
function prefixedCandidate(pattern: CatalogEntry, text: string, start: number): boolean {
  if (usesLabelLane(pattern.scan)) return true;
  return pattern.scan.prefixes.some((value) => text.startsWith(value, start));
}

function initialAt(code: number): CatalogEntry[] | undefined {
  return code < 128 ? initialLanes[code] : undefined;
}

function* scanPatternsAt(
  text: string,
  p: number,
  patterns: CatalogEntry[],
  lanes: Map<CredentialCategory, SignatureLane>,
  covered: Map<CredentialCategory, number>,
  budget: CredentialScanBudget
): Generator<void, void, void> {
  for (const pattern of patterns) {
    if (p < (covered.get(pattern.name) ?? 0)) continue;
    if (!prefixedCandidate(pattern, text, p)) continue;
    yield* collectSignature(text, p, pattern, lanes, covered, budget);
  }
}

// Every label and header needs a separator. All other signatures have a literal prefix.
const SIGNATURE_PREFIXES = Array.from(
  new Set(
    CREDENTIAL_PATTERNS.flatMap(({ scan }) =>
      scan.kind === "header" || scan.kind === "label" ? [] : [...scan.prefixes]
    )
  )
);
const PREFIX_OVERLAP = Math.max(...SIGNATURE_PREFIXES.map((prefix) => prefix.length)) - 1;
const PROSE_BLOCK = 4096;

function proseEnd(text: string, start: number): number {
  const end = Math.min(start + PROSE_BLOCK, text.length);
  const block = text.slice(start, end + PREFIX_OVERLAP);
  if (block.includes(":") || block.includes("=")) return start;
  if (SIGNATURE_PREFIXES.some((prefix) => block.includes(prefix))) return start;
  if (end === text.length) return end;

  // Resume before the last word. A label near the edge may have its separator arbitrarily
  // far away, but it cannot span a space followed by a non-whitespace, non-separator byte.
  const space = block.lastIndexOf(" ", PROSE_BLOCK - 2);
  if (space < 0 || /\s/.test(block[space + 1])) return start;
  return start + space + 1;
}

function* skipProse(text: string, start: number, budget: CredentialScanBudget) {
  if (text.length - start < 512) return start;
  const end = proseEnd(text, start);
  if (end > start && budget.step(end - start)) yield;
  return end;
}

function* collectSignatureLanes(
  text: string,
  budget: CredentialScanBudget
): Generator<void, Map<CredentialCategory, SignatureLane>, void> {
  const lanes = new Map<CredentialCategory, SignatureLane>();
  const label = CREDENTIAL_PATTERNS.find((p) => p.name === "labelled_secret");
  const covered = new Map<CredentialCategory, number>();
  for (const pattern of CREDENTIAL_PATTERNS) {
    budget.dispatch();
    budget.allocate(3);
    lanes.set(pattern.name, { spans: [], index: 0 });
  }
  for (let p = 0; p < text.length; p++) {
    if (p % PROSE_BLOCK === 0) p = yield* skipProse(text, p, budget);
    if (p === text.length) break;
    if (budget.step()) yield;
    const patterns = initialAt(text.charCodeAt(p));
    if (patterns) yield* scanPatternsAt(text, p, patterns, lanes, covered, budget);
    if (label && isLabelStart(text, p)) {
      yield* collectSignature(text, p, label, lanes, covered, budget);
    }
  }
  return lanes;
}

function isLabelStart(text: string, p: number): boolean {
  return isWordCode(text.charCodeAt(p)) && !isWordCode(text.charCodeAt(p - 1));
}

function* collectSignature(
  text: string,
  start: number,
  pattern: CatalogEntry,
  lanes: Map<CredentialCategory, SignatureLane>,
  covered: Map<CredentialCategory, number>,
  budget: CredentialScanBudget
): Generator<void, void, void> {
  if (start < (covered.get(pattern.name) ?? 0)) return;
  if (budget.step()) yield;
  const span = yield* candidate(text, start, pattern, budget);
  if (!span) return;
  covered.set(pattern.name, span.end);
  const lane = lanes.get(pattern.name);
  if (!lane) throw new CredentialProtectionFailure();
  budget.allocate(6);
  lane.spans.push(span);
}

function* signatures(
  text: string,
  budget: CredentialScanBudget
): Generator<void, CredentialSpan[], void> {
  const spans: CredentialSpan[] = [];
  const lanes = yield* collectSignatureLanes(text, budget);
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
    // A signature inside the value means this span is no longer only the mask a key name forced,
    // which is what a declaration is allowed to drop.
    delete span.field;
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
  explicitStart = 0
): Generator<void, CredentialSpan[], void> {
  if (explicit && (yield* isPreservedValue(text, explicitStart, text.length, budget))) return [];
  const fields: CredentialSpan[] = explicit
    ? [{ start: explicitStart, end: text.length, type: "secret", kind: "explicit", field: true }]
    : yield* environmentSpans(text, budget);
  const found = yield* signatures(text, budget);
  const spans = yield* mergeSpans(fields, found, budget);
  budget.release(found.length * 5 + (explicit ? 0 : fields.length * 5));
  return spans;
}

export function* protectText(
  text: string,
  budget: CredentialScanBudget,
  counts: CredentialDetections,
  explicit = false,
  explicitStart = 0
): Generator<void, string, void> {
  const spans = yield* findCredentialSpans(text, budget, explicit, explicitStart);
  const result = yield* applyCredentialSpans(text, spans, budget);
  for (const span of spans) {
    counts.add(span.type);
    if (budget.step()) yield;
  }
  budget.release(spans.length * 5);
  return result;
}
