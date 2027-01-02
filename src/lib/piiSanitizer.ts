/**
 * Output PII Sanitization — L-3
 *
 * Scans LLM response text for PII patterns and optionally redacts them.
 * This is the OUTPUT-side counterpart to the input sanitizer.
 * Configurable via environment variables:
 *
 *   PII_RESPONSE_SANITIZATION=true|false  (default: false)
 *   PII_RESPONSE_SANITIZATION_MODE=redact|warn|block  (default: redact)
 *
 * @module lib/piiSanitizer
 */

// ── Configuration ──

import { isFeatureFlagEnabled, resolveFeatureFlag } from "@/shared/utils/featureFlags";
import { getPiiRuleConfig, type PiiRuleConfig } from "@/lib/pii/piiRuleConfig";
import { withoutLogprobs } from "@/lib/responseLogprobs";
import { recordPiiDetections } from "@/lib/pii/piiDetectionStats";
import { buildGdprPopiaRules, buildRuPiiRules, precedingContext } from "@/shared/utils/piiPatterns";
import { buildSharedPiiRule } from "@/shared/utils/piiCommonPatterns";
import {
  CUSTOM_PII_REPLACEMENT,
  piiStreamWindow,
  streamWindowOf,
} from "@/shared/utils/piiCustomPatterns";
import { computePiiDrainKeep } from "./piiDrainBoundary";

const isEnabled = () => isFeatureFlagEnabled("PII_RESPONSE_SANITIZATION");

/** Whether response PII sanitization is switched on (DB override > env > default). */
export function isPiiSanitizationEnabled(): boolean {
  return isEnabled();
}
const VALID_MODES = ["redact", "warn", "block", "off"] as const;
type PiiMode = (typeof VALID_MODES)[number];

const getMode = (): PiiMode => {
  const value = resolveFeatureFlag("PII_RESPONSE_SANITIZATION_MODE");
  if (value === "" || value === undefined || value === null) return "redact";
  if (String(value) === "false") return "off";
  if ((VALID_MODES as readonly any[]).includes(value)) return value as PiiMode;
  console.error(`[PII] Invalid PII_RESPONSE_SANITIZATION_MODE: "${value}", defaulting to "redact"`);
  return "redact";
};

function getModeFor(options: SanitizePiiOptions): PiiMode {
  const mode = getMode();
  return mode === "block" && options.stored ? "redact" : mode;
}

/** Current response-sanitization mode (redact | warn | block | off). */
export function getPiiResponseMode(): PiiMode {
  return getMode();
}

// ── PII Patterns ──

interface PIIPattern {
  name: string;
  regex: RegExp;
  replacement: string;
  severity: "high" | "medium" | "low";
  /** When present, a regex match is redacted only if this accepts it (checksum / structure / context). */
  validate?: (match: string, context: string) => boolean;
  optIn?: boolean;
}

const PII_PATTERNS: PIIPattern[] = [
  {
    name: "email",
    regex: /(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}(?![A-Za-z0-9])/g,
    replacement: "[EMAIL_REDACTED]",
    severity: "medium",
  },
  {
    name: "ssn",
    regex: /(?<=^|[^A-Za-z0-9])\d{3}-\d{2}-\d{4}(?=$|[^A-Za-z0-9])/g,
    replacement: "[SSN_REDACTED]",
    severity: "high",
  },
  {
    name: "credit_card",
    regex:
      /(?<=^|[^A-Za-z0-9])(?:\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}|\d{4}[-\s]?\d{6}[-\s]?\d{4,5})(?=$|[^A-Za-z0-9])/g,
    replacement: "[CC_REDACTED]",
    severity: "high",
  },
  // GDPR (EU) and POPIA (ZA) identifiers, shared with the request-side sanitizer
  // (src/shared/utils/piiPatterns.ts). Every match goes through its validator, and the
  // group sits ahead of the generic phone patterns so a validated ID keeps its own label.
  ...buildGdprPopiaRules(),
  // Russia (RU) identifiers, strict opt-in: absent unless the operator selects them. They sit
  // ahead of the generic phones for the same reason.
  ...buildRuPiiRules(),
  buildSharedPiiRule("phone_us"),
  {
    name: "phone_br",
    regex:
      /(?<=^|[^A-Za-z0-9])(?:\+?55[-.\s]?)?\(?\d{2}\)?[-.\s]?(?:9\d{4}|[2-5]\d{3})[-.\s]?\d{4}(?=$|[^A-Za-z0-9])/g,
    replacement: "[PHONE_REDACTED]",
    severity: "medium",
  },
  {
    name: "cpf",
    regex: /(?<=^|[^A-Za-z0-9])\d{3}\.?\d{3}\.?\d{3}-?\d{2}(?=$|[^A-Za-z0-9])/g,
    replacement: "[CPF_REDACTED]",
    severity: "high",
  },
  {
    name: "cnpj",
    regex: /(?<=^|[^A-Za-z0-9])\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}(?=$|[^A-Za-z0-9])/g,
    replacement: "[CNPJ_REDACTED]",
    severity: "high",
  },
  buildSharedPiiRule("ip_address"),
  buildSharedPiiRule("ipv6_address"),
  buildSharedPiiRule("aws_key"),
  buildSharedPiiRule("api_key_generic"),
];

/** Built-in patterns the operator kept enabled, followed by their gate-checked custom rules. */
function resolveActivePatterns(rules: PiiRuleConfig): PIIPattern[] {
  const builtins = rules.enabledTypes
    ? PII_PATTERNS.filter((pattern) => rules.enabledTypes!.has(pattern.name))
    : PII_PATTERNS.filter((pattern) => !pattern.optIn);
  if (rules.customRules.length === 0) return builtins;
  return [
    ...builtins,
    ...rules.customRules.map((rule) => ({ ...rule, severity: "high" as const })),
  ];
}

// ── Public API ──

export interface SanitizePiiOptions {
  /** Override the stored per-type selection / custom rules (defaults to the DB settings). */
  rules?: PiiRuleConfig;
  /** Count the detections in the dashboard stats (response masking paths only). */
  recordStats?: boolean;
  /** The text is kept (log, history, memory), not returned to the client: `block` redacts it. */
  stored?: boolean;
}

/** Options for text that is kept, not returned to the client. */
export const PII_STORED: SanitizePiiOptions = { stored: true };

const BLOCKED_RESPONSE = "[PII] Blocked response";

/** Whether the mode acts on what the client gets; `warn` and `off` leave the response as it came. */
export function rewritesPiiResponses(): boolean {
  return ["redact", "block"].includes(getMode());
}

/** Whether a match in a response refuses it (the filter is on, in `block` mode). */
export function refusesPiiResponses(): boolean {
  return isEnabled() && getMode() === "block";
}

/** Whether the sanitizer refused the response, as opposed to failing on it. */
export function isPiiBlockedResponse(error: unknown): boolean {
  return error instanceof Error && error.message.startsWith(BLOCKED_RESPONSE);
}

export interface SanitizeResult {
  text: string;
  detections: Array<{
    pattern: string;
    count: number;
    severity: string;
  }>;
  redacted: boolean;
}

const EMAIL_ADJACENT_SEPARATORS = new Set([".", "_", "%", "+", "-"]);

const IGNORED_PII_CHARS = new Set([
  "\u200B", // Zero Width Space
  "\u200C", // Zero Width Non-Joiner
  "\u200D", // Zero Width Joiner
  "\u200E", // Left-to-Right Mark
  "\u200F", // Right-to-Left Mark
  "\uFEFF", // Byte Order Mark
  "\u2060", // Word Joiner
  "\u00AD", // Soft Hyphen
  // Bidirectional formatting controls
  "\u202A",
  "\u202B",
  "\u202C",
  "\u202D",
  "\u202E",
  "\u2066",
  "\u2067",
  "\u2068",
  "\u2069",
]);

const PII_ASYNC_CHUNK_SIZE = 16384;

interface RedactRange {
  start: number;
  end: number;
  replacement: string;
  pattern: string;
  optIn?: boolean;
}

interface PatternScanContext {
  text: string;
  cleanText: string;
  cleanToOrig: number[];
}

interface PatternMatch {
  index: number;
  text: string;
}

function yieldPiiEventLoop(): Promise<void> {
  return new Promise<void>((resolve) => setImmediate(resolve));
}

function extractCleanSlice(
  text: string,
  start: number,
  end: number,
  cleanToOrig: number[]
): string {
  let cleanSlice = "";
  for (let i = start; i < end; i++) {
    const char = text[i];
    if (!IGNORED_PII_CHARS.has(char)) {
      cleanToOrig.push(i);
      cleanSlice += char;
    }
  }
  return cleanSlice;
}

function buildCleanTextMap(text: string): { cleanText: string; cleanToOrig: number[] } {
  const cleanToOrig: number[] = [];
  const cleanText = extractCleanSlice(text, 0, text.length, cleanToOrig);
  cleanToOrig.push(text.length);
  return { cleanText, cleanToOrig };
}

async function buildCleanTextMapAsync(
  text: string
): Promise<{ cleanText: string; cleanToOrig: number[] }> {
  const cleanToOrig: number[] = [];
  const cleanParts: string[] = [];
  for (let start = 0; start < text.length; start += PII_ASYNC_CHUNK_SIZE) {
    if (start > 0) await yieldPiiEventLoop();
    const end = Math.min(text.length, start + PII_ASYNC_CHUNK_SIZE);
    cleanParts.push(extractCleanSlice(text, start, end, cleanToOrig));
  }
  cleanToOrig.push(text.length);
  return { cleanText: cleanParts.join(""), cleanToOrig };
}

function isValidPatternMatch(
  pattern: PIIPattern,
  matchText: string,
  cleanText: string,
  cleanStart: number
): boolean {
  if (pattern.validate && !pattern.validate(matchText, precedingContext(cleanText, cleanStart))) {
    return false;
  }
  // Perform checksum validation to minimize false positives
  if (pattern.name === "credit_card" && !isValidLuhn(matchText.replace(/[-\s]/g, ""))) {
    return false;
  }
  if (pattern.name === "cpf" && !isValidCPF(matchText)) {
    return false;
  }
  if (pattern.name === "cnpj" && !isValidCNPJ(matchText)) {
    return false;
  }
  return true;
}

function scanEmailMatches(cleanText: string, regex: RegExp, from: number): PatternMatch[] {
  const matches: PatternMatch[] = [];
  let offset = 0;
  regex.lastIndex = from;
  while (offset < cleanText.length) {
    const slice = offset === 0 ? cleanText : cleanText.slice(offset);
    let match: RegExpExecArray | null;
    let restarted = false;
    while ((match = regex.exec(slice)) !== null) {
      if (match[0].length === 0) {
        regex.lastIndex++;
        continue;
      }
      const absStart = offset + match.index;
      const absEnd = absStart + match[0].length;
      matches.push({ index: absStart, text: match[0] });
      // Resume after a successful match when an adjacent email is joined by a
      // local-part separator (+, _, %, -, .), without relaxing the lookbehind
      // inside failing local-part runs.
      if (absEnd < cleanText.length && EMAIL_ADJACENT_SEPARATORS.has(cleanText[absEnd])) {
        offset = absEnd + 1;
        regex.lastIndex = 0;
        restarted = true;
        break;
      }
    }
    if (!restarted) break;
  }
  return matches;
}

/** Every match that starts at `from` or later, valid or not. */
function collectPatternMatches(
  pattern: PIIPattern,
  cleanText: string,
  from = 0,
  base = 0
): PatternMatch[] {
  if (pattern.name === "email") {
    if (!cleanText.includes("@")) return [];
    // With a `base`, the search does not see the text before it.
    return scanEmailMatches(cleanText.slice(base), pattern.regex, from - base).map((match) => ({
      ...match,
      index: match.index + base,
    }));
  }
  const matches: PatternMatch[] = [];
  pattern.regex.lastIndex = from;
  let match: RegExpExecArray | null;
  while ((match = pattern.regex.exec(cleanText)) !== null) {
    if (match[0].length === 0) {
      // Defense in depth: custom rules that match "" are refused at save time.
      pattern.regex.lastIndex++;
      continue;
    }
    matches.push({ index: match.index, text: match[0] });
    if (!pattern.regex.global) {
      break;
    }
  }
  return matches;
}

function scanPatternMatches(
  pattern: PIIPattern,
  ctx: PatternScanContext,
  ranges: RedactRange[],
  matches = collectPatternMatches(pattern, ctx.cleanText)
): void {
  for (const match of matches) {
    const cleanStart = match.index;
    const cleanEnd = cleanStart + match.text.length;
    const start = ctx.cleanToOrig[cleanStart];
    const end = ctx.cleanToOrig[cleanEnd];

    if (!isValidPatternMatch(pattern, match.text, ctx.cleanText, cleanStart)) {
      continue;
    }

    ranges.push({
      start,
      end,
      replacement: pattern.replacement,
      pattern: pattern.name,
      optIn: pattern.optIn,
    });
  }
}

function buildPiiDetections(
  ranges: RedactRange[],
  activePatterns: PIIPattern[]
): SanitizeResult["detections"] {
  const detections: SanitizeResult["detections"] = [];
  const patternCounts = new Map<string, number>();
  for (const range of ranges) {
    patternCounts.set(range.pattern, (patternCounts.get(range.pattern) || 0) + 1);
  }
  for (const [name, count] of patternCounts.entries()) {
    const patternDef = activePatterns.find((p) => p.name === name);
    detections.push({
      pattern: name,
      count,
      severity: patternDef?.severity || "medium",
    });
  }
  return detections;
}

function handlePiiModeSideEffects(
  detections: SanitizeResult["detections"],
  mode: PiiMode,
  options: SanitizePiiOptions
): void {
  if (options.recordStats) recordPiiDetections("response", detections);

  if (detections.length === 0) return;

  if (mode === "warn") {
    console.warn(
      `[PII] Detected PII in response: ${detections.map((d) => `${d.pattern}(${d.count})`).join(", ")}`
    );
  } else if (mode === "block") {
    // Log the matched pattern types server-side, but never put them in the
    // thrown message — it can surface to the client via controller.error
    // (Hard Rule #12: no internal detail in response/stream errors).
    console.warn(
      `[PII] Blocked response due to PII detection: ${detections.map((d) => d.pattern).join(", ")}`
    );
    throw new Error(`${BLOCKED_RESPONSE} due to PII detection`);
  }
}

/** Overlapping or adjacent ranges as one, from right to left to avoid shifting offsets. */
function mergeRanges(ranges: RedactRange[]): RedactRange[] {
  const merged: RedactRange[] = [];
  for (const range of [...ranges].sort((a, b) => b.start - a.start)) {
    const next = { ...range };
    // A long range can reach more than one of those after it. The last one gives the label.
    while (merged.length > 0 && next.end >= merged[merged.length - 1].start) {
      const later = merged.pop()!;
      next.end = Math.max(next.end, later.end);
      // An opt-in type names the merged range; without one the label is never changed.
      if (later.optIn || !next.optIn) {
        next.replacement = later.replacement;
        next.optIn = later.optIn;
      }
    }
    merged.push(next);
  }
  return merged;
}

/** Reads the text once, from left to right: `mergeRanges` gives the ranges from right to left. */
function applyRedactionRanges(text: string, ranges: RedactRange[]): string {
  let sanitized = "";
  let copied = 0;
  for (const range of mergeRanges(ranges).reverse()) {
    sanitized += text.slice(copied, range.start) + range.replacement;
    copied = range.end;
  }
  return sanitized + text.slice(copied);
}

function finalizeSanitizedResult(
  text: string,
  ranges: RedactRange[],
  activePatterns: PIIPattern[],
  mode: PiiMode,
  options: SanitizePiiOptions
): SanitizeResult {
  const detections = buildPiiDetections(ranges, activePatterns);
  handlePiiModeSideEffects(detections, mode, options);
  const sanitized = mode === "redact" ? applyRedactionRanges(text, ranges) : text;
  return {
    text: mode === "redact" ? sanitized : text,
    detections,
    redacted: mode === "redact" && detections.length > 0,
  };
}

/**
 * Scan and optionally redact PII from LLM response text.
 */
export function sanitizePII(text: string, options: SanitizePiiOptions = {}): SanitizeResult {
  if (!isEnabled() || !text || typeof text !== "string") {
    return { text, detections: [], redacted: false };
  }

  const mode = getModeFor(options);
  const activePatterns = resolveActivePatterns(options.rules ?? getPiiRuleConfig());
  const ctx: PatternScanContext = { text, ...buildCleanTextMap(text) };
  const ranges: RedactRange[] = [];
  for (const pattern of activePatterns) scanPatternMatches(pattern, ctx, ranges);
  return finalizeSanitizedResult(text, ranges, activePatterns, mode, options);
}

/**
 * Cooperative async variant of `sanitizePII` that yields to the event loop
 * during clean-text construction and between pattern passes on large strings,
 * sharing the exact same matching, validation, and redaction pipeline.
 */
export async function sanitizePIIAsync(
  text: string,
  options: SanitizePiiOptions = {}
): Promise<SanitizeResult> {
  if (!isEnabled() || !text || typeof text !== "string") {
    return { text, detections: [], redacted: false };
  }
  if (text.length <= PII_ASYNC_CHUNK_SIZE) {
    return sanitizePII(text, options);
  }

  const mode = getModeFor(options);
  const activePatterns = resolveActivePatterns(options.rules ?? getPiiRuleConfig());
  const ctx: PatternScanContext = { text, ...(await buildCleanTextMapAsync(text)) };
  const ranges: RedactRange[] = [];

  for (let i = 0; i < activePatterns.length; i++) {
    if (i > 0) await yieldPiiEventLoop();
    scanPatternMatches(activePatterns[i], ctx, ranges);
  }

  return finalizeSanitizedResult(text, ranges, activePatterns, mode, options);
}

/** Longest value a stream holds back. Past it, the value is masked up to there. */
const MAX_HELD_PII_VALUE = 8192;

/** What a stream remembers of the text that already went out. */
export interface PiiStreamState {
  /** The end of it, without the characters the patterns skip. */
  sent: string;
  /** How much of the text after it a pattern has read, when its last match reached past it. */
  read: Map<RegExp, number>;
  /** Set when `sent` ends in email characters that went out: the next email starts on its own. */
  emailRestarts?: boolean;
}

/** Where the last run of email characters starts: the next text may still turn it into one. */
function findOpenEmail(cleanText: string, from: number): number {
  let start = cleanText.length;
  while (start > from && /[A-Za-z0-9._%+@-]/.test(cleanText[start - 1])) start--;
  return start;
}

/**
 * Where the text that can go out ends: `keep` characters before the end, never inside a value or
 * between two that a whole answer reads together.
 */
function findStreamCut(
  { text, cleanText, cleanToOrig }: PatternScanContext,
  from: number,
  keep: number,
  ranges: RedactRange[],
  masksEmail: boolean
): number {
  const oldest = text.length - Math.max(MAX_HELD_PII_VALUE, keep);
  let cut = Math.max(cleanToOrig[Math.max(from, cleanText.length - keep)], oldest);
  if (cut > from && cut < text.length && /[\uD800-\uDBFF]/.test(text[cut - 1])) cut--;
  if (masksEmail && keep > 0) {
    const open = cleanToOrig[findOpenEmail(cleanText, from)];
    if (open > oldest) cut = Math.min(cut, open);
  }
  // An email can start right after the separator that ends another one.
  const values = ranges.map((range) => {
    if (range.pattern !== "email" || !EMAIL_ADJACENT_SEPARATORS.has(text[range.end])) return range;
    let end = range.end + 1;
    while (IGNORED_PII_CHARS.has(text[end])) end++;
    return { ...range, end };
  });
  const value = mergeRanges(values).find(({ start, end }) => start < cut && end > cut);
  if (value) cut = value.start > oldest ? value.start : value.end;
  return cut;
}

/**
 * Mask the part of a stream's text that is ready to go out. The last `keep` characters stay in
 * `rest` as received, and so does a value that reaches into them: it can still grow, or stop
 * matching. With the `state` of the call before, the search of each pattern goes on where it would
 * in a whole answer, and a value is judged by the same text before it.
 */
export function sanitizePiiStreamText(
  state: PiiStreamState,
  pending: string,
  keep: number,
  options: SanitizePiiOptions = {}
): { text: string; rest: string; state: PiiStreamState } {
  const patterns = isEnabled() ? resolveActivePatterns(options.rules ?? getPiiRuleConfig()) : [];
  const mode = getModeFor(options);
  const { found, ...masked } = maskStreamText(state, pending, keep, patterns, mode);
  handlePiiModeSideEffects(buildPiiDetections(found, patterns), mode, options);
  return masked;
}

/**
 * Drain an inactive channel on a channel transition: release all completed text immediately,
 * while holding back any trailing prefix that an enabled built-in or custom rule can still
 * complete if the channel later resumes (#24693).
 */
export function drainPiiStreamText(
  state: PiiStreamState,
  pending: string,
  windowSize: number,
  options: SanitizePiiOptions = {}
): { text: string; rest: string; state: PiiStreamState } {
  const patterns = isEnabled() ? resolveActivePatterns(options.rules ?? getPiiRuleConfig()) : [];
  const mode = getModeFor(options);
  const { cleanText } = buildCleanTextMap(state.sent + pending);
  const keep = computePiiDrainKeep(
    cleanText,
    pending,
    state.sent.length,
    state.read,
    patterns,
    windowSize,
    MAX_HELD_PII_VALUE
  );
  const { found, ...masked } = maskStreamText(state, pending, keep, patterns, mode);
  handlePiiModeSideEffects(buildPiiDetections(found, patterns), mode, options);
  return masked;
}

/** The masking of `sanitizePiiStreamText`, and the values it found. */
function maskStreamText(
  { sent, read, emailRestarts }: PiiStreamState,
  pending: string,
  keep: number,
  patterns: PIIPattern[],
  mode: PiiMode
) {
  const text = sent + pending;
  const ctx: PatternScanContext = { text, ...buildCleanTextMap(text) };
  const ranges: RedactRange[] = [];
  const searches = patterns.map((pattern) => {
    const from = sent.length + (read.get(pattern.regex) ?? 0);
    const base = emailRestarts && pattern.name === "email" ? sent.length : 0;
    const matches = collectPatternMatches(pattern, ctx.cleanText, from, base);
    scanPatternMatches(pattern, ctx, ranges, matches);
    return { regex: pattern.regex, from, matches };
  });
  const masksEmail = patterns.some(({ name }) => name === "email");
  const cut = findStreamCut(ctx, sent.length, keep, ranges, masksEmail);
  const cleanCut = ctx.cleanToOrig.findIndex((index) => index >= cut);
  const sendsOpenEmail = masksEmail && cleanCut > findOpenEmail(ctx.cleanText, sent.length);
  const state: PiiStreamState = {
    // An email cut at the hold limit goes on in the next text, which is then searched on its own.
    sent: sendsOpenEmail && keep > 0 ? "" : precedingContext(ctx.cleanText, cleanCut),
    read: new Map(),
    // A drain also sends the end of a sentence ("done."), and an email can follow it directly.
    emailRestarts: sendsOpenEmail || (emailRestarts && cleanCut === sent.length),
  };
  for (const { regex, from, matches } of searches) {
    const last = matches.findLast(({ index }) => index < cleanCut);
    const end = last ? last.index + last.text.length : from;
    if (end > cleanCut) state.read.set(regex, end - cleanCut);
  }
  const ready = ranges.filter(({ end }) => end <= cut);
  // `block` refuses a finished value even while it is held back: nothing after it should go out.
  const found =
    mode === "block" ? ranges.filter(({ end }) => end <= cut || end < text.length) : ready;
  const head = text.slice(0, cut);
  return {
    found,
    text: (mode === "redact" ? applyRedactionRanges(head, ready) : head).slice(sent.length),
    rest: text.slice(cut),
    state,
  };
}

/** How much held text calls for the next scan, which reads all of it: 1/8 more, past the default window. */
export function nextPiiScanAt(held: number): number {
  return held > 200 ? Math.ceil(held * 1.125) : 0;
}

/** Whether a stream masks `sample` as a whole reply does, with only this pattern, in any mode. */
export function masksInStream(sample: string, regex: RegExp): boolean {
  const patterns: PIIPattern[] = [
    { name: "custom", regex, replacement: CUSTOM_PII_REPLACEMENT, severity: "high" },
  ];
  const start: PiiStreamState = { sent: "", read: new Map() };
  const window = piiStreamWindow(streamWindowOf(regex));
  let state = start;
  let pending = "";
  let masked = "";
  // In small pieces, as models send it: a large one could bring all of a value at once.
  for (let from = 0, scanAt = 0; from < sample.length; from += 4) {
    pending += sample.slice(from, from + 4);
    if (pending.length < scanAt) continue;
    const next = maskStreamText(state, pending, window, patterns, "redact");
    masked += next.text;
    ({ rest: pending, state } = next);
    scanAt = nextPiiScanAt(pending.length);
  }
  masked += maskStreamText(state, pending, 0, patterns, "redact").text;
  return masked === maskStreamText(start, sample, 0, patterns, "redact").text;
}

// Where a response puts the input of a tool call, as an object or as JSON text. The model names
// every field in it.
const TOOL_INPUT_KEYS = new Set(["input", "args", "arguments"]);
const JSON_STRING_OR_NUMBER = /"[^"\\]*(?:\\.[^"\\]*)*"|-?\d[\d.eE+-]*/g;
const JSON_ESCAPE = /\\(?:u([0-9a-fA-F]{4})|([^u]))/g;
const CONTROL_ESCAPES: Record<string, string> = { b: "\b", f: "\f", n: "\n", r: "\r", t: "\t" };
const MAX_JSON_TEXT_LEVELS = 3;

function isJsonContainer(text: string): boolean {
  if (!/^\s*[[{]/.test(text)) return false;
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}

function decodeJsonEscapes(text: string): string {
  return text.replace(JSON_ESCAPE, (_, hex?: string, char = "") =>
    hex ? String.fromCharCode(parseInt(hex, 16)) : (CONTROL_ESCAPES[char] ?? char)
  );
}

/**
 * Check a text in the input of a tool call, for `block` mode. It is read as it is written, so a
 * repeated field counts, and again with its escapes decoded, once for each level of JSON text in JSON
 * text. Text that is cut or is not JSON is read the same way. In the input itself (level 0) a bare
 * number in a JSON document passes, as it does in an input sent as an object.
 */
function checkToolText(text: string, level: number): void {
  const written =
    level === 0 && isJsonContainer(text)
      ? text.replace(JSON_STRING_OR_NUMBER, (token) => (token.startsWith('"') ? token : "0"))
      : text;
  sanitizePII(written, { recordStats: true });
  if (level <= MAX_JSON_TEXT_LEVELS && written.includes("\\")) {
    checkToolText(decodeJsonEscapes(written), level + 1);
  }
}

/** Check every field name and text in the input of a tool call, for `block` mode. */
function checkToolInput(input: unknown, depth: number, level = 0): void {
  if (depth > 100) throw new Error("Maximum sanitization depth exceeded");
  if (typeof input === "string") checkToolText(input, level);
  if (!input || typeof input !== "object") return;
  for (const [key, value] of Object.entries(input)) {
    if (!Array.isArray(input)) checkToolText(key, 1);
    checkToolInput(value, depth + 1, 1);
  }
}

/**
 * Sanitize PII in a full response object (OpenAI-compatible format).
 */
export function sanitizePIIResponse(response: any): any {
  if (!isEnabled() || !response) return response;
  if (rewritesPiiResponses()) response = withoutLogprobs(response);

  try {
    const visited = new WeakSet();
    const refuses = refusesPiiResponses();
    // Deep sanitize the entire response object recursively
    const deepSanitize = (obj: any, depth = 0): any => {
      if (depth > 100) {
        throw new Error("Maximum sanitization depth exceeded");
      }
      if (!obj) return obj;
      if (typeof obj === "string") {
        return sanitizePII(obj, { recordStats: true }).text;
      }
      if (typeof obj === "object") {
        if (visited.has(obj)) {
          return "[CIRCULAR_REFERENCE_REDACTED]";
        }
        visited.add(obj);

        if (Array.isArray(obj)) {
          for (let i = 0; i < obj.length; i++) {
            obj[i] = deepSanitize(obj[i], depth + 1);
          }
        } else {
          for (const key of Object.keys(obj)) {
            // Skip known non-PII system metadata keys to optimize performance
            if (
              [
                "id",
                "model",
                "object",
                "created",
                "finish_reason",
                "finishReason",
                "role",
                "type",
                "index",
                "stop_reason",
              ].includes(key)
            ) {
              continue;
            }
            if (refuses && TOOL_INPUT_KEYS.has(key)) checkToolInput(obj[key], depth + 1);
            else obj[key] = deepSanitize(obj[key], depth + 1);
          }
        }
      }
      return obj;
    };

    return deepSanitize(response);
  } catch (err: any) {
    if (isPiiBlockedResponse(err)) {
      throw err;
    }
    // Fail secure — try raw string sanitization instead of failing open
    try {
      const serialized = JSON.stringify(response);
      const { text: sanitized } = sanitizePII(serialized, { recordStats: true });
      return JSON.parse(sanitized);
    } catch (fallbackErr) {
      // Suppress err.message — never surface upstream error detail to the client
      // (Hard Rule #12). The underlying error is available in server logs.
      console.warn("[PII] Sanitization fallback failed:", err?.message);
      throw new Error(`${BLOCKED_RESPONSE} due to sanitization failure`);
    }
  }
}

// ── Checksum Validation Helpers ──

function isValidLuhn(digits: string): boolean {
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function isValidCPF(cpf: string): boolean {
  const digits = cpf.replace(/\D/g, "");
  if (digits.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(digits[i], 10) * (10 - i);
  }
  let rev = 11 - (sum % 11);
  if (rev === 10 || rev === 11) rev = 0;
  if (rev !== parseInt(digits[9], 10)) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(digits[i], 10) * (11 - i);
  }
  rev = 11 - (sum % 11);
  if (rev === 10 || rev === 11) rev = 0;
  if (rev !== parseInt(digits[10], 10)) return false;

  return true;
}

function isValidCNPJ(cnpj: string): boolean {
  const digits = cnpj.replace(/\D/g, "");
  if (digits.length !== 14) return false;
  if (/^(\d)\1{13}$/.test(digits)) return false;

  let size = 12;
  let numbers = digits.substring(0, size);
  const tempDigits = digits.substring(size);
  let sum = 0;
  let pos = size - 7;
  for (let i = size; i >= 1; i--) {
    sum += parseInt(numbers.charAt(size - i), 10) * pos--;
    if (pos < 2) pos = 9;
  }
  let result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
  if (result !== parseInt(tempDigits.charAt(0), 10)) return false;

  size = 13;
  numbers = digits.substring(0, size);
  sum = 0;
  pos = size - 7;
  for (let i = size; i >= 1; i--) {
    sum += parseInt(numbers.charAt(size - i), 10) * pos--;
    if (pos < 2) pos = 9;
  }
  result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
  if (result !== parseInt(tempDigits.charAt(1), 10)) return false;

  return true;
}
