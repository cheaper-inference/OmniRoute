/**
 * Operator-defined PII masking patterns: compile, gate and preview.
 *
 * Every pattern passes the same gate before it is stored, previewed or run:
 * a length cap, a flag allow-list, a compile check, the `safe-regex`
 * catastrophic-backtracking check, a timed probe run, and a refusal of patterns that match the
 * empty string (a global regex that matches "" never advances). A stored
 * pattern that fails the gate at runtime (hand-edited DB row, or a probe run that
 * keeps timing out) is skipped instead of being compiled raw.
 */

import vm from "node:vm";
import safeRegex from "safe-regex";
import { PII_CUSTOM_PATTERN_LIMITS } from "@/shared/constants/piiTypes";
import { getPiiPatternSpanUpperBound } from "./piiPatternSpan";

export type PiiCustomPatternType = "regex" | "wildcard";

export interface PiiCustomPattern {
  id: string;
  name: string;
  type: PiiCustomPatternType;
  pattern: string;
  flags?: string;
  enabled: boolean;
}

export interface CompiledPiiRule {
  name: string;
  regex: RegExp;
  replacement: string;
}

export type PiiPatternRejection =
  | "too_long"
  | "invalid_flags"
  | "invalid"
  | "unsafe"
  | "matches_empty"
  | "matches_placeholder"
  | "span_unavailable";

export type PiiPatternCompileResult =
  | { ok: true; regex: RegExp; maxMatchCodeUnits?: number }
  | { ok: false; reason: PiiPatternRejection; timedOut?: true };

export const CUSTOM_PII_REPLACEMENT = "[CUSTOM_REDACTED]";

// Redaction tokens the sanitizers write. A custom rule that matched one of them
// would re-redact its own output on every pass of the streaming window.
const REDACTION_PLACEHOLDERS = [
  CUSTOM_PII_REPLACEMENT,
  "[EMAIL_REDACTED]",
  "[SSN_REDACTED]",
  "[CC_REDACTED]",
  "[CARD_REDACTED]",
  "[PHONE_REDACTED]",
  "[CPF_REDACTED]",
  "[CNPJ_REDACTED]",
  "[IP_REDACTED]",
  "[AWS_KEY_REDACTED]",
  "[API_KEY_REDACTED]",
];

/** Upper bound for one `*` in a wildcard, so a wildcard can never scan a whole token. */
const WILDCARD_SPAN = 64;
const ALLOWED_FLAGS = new Set(["g", "i", "m", "s", "u"]);

export const PII_PATTERN_REJECTION_MESSAGES: Record<PiiPatternRejection, string> = {
  too_long: `Pattern must be 1-${PII_CUSTOM_PATTERN_LIMITS.maxPatternLength} characters`,
  invalid_flags: "Flags may only contain g, i, m, s and u",
  invalid: "Pattern is not a valid regular expression",
  unsafe: "Pattern rejected: potentially catastrophic backtracking (ReDoS)",
  matches_empty: "Pattern must not match an empty string",
  matches_placeholder: "Pattern must not match a redaction placeholder such as [CUSTOM_REDACTED]",
  span_unavailable: "Pattern has no established span within the requested streaming window",
};

/**
 * Wildcard → regex source. `*` is a bounded run of non-whitespace, `?` one
 * non-whitespace character; everything else is literal. Consecutive `*` collapse
 * into one so `**` cannot stack two quantifiers.
 */
export function wildcardToRegexSource(pattern: string): string {
  let out = "";
  let previousWasStar = false;
  for (const ch of pattern) {
    if (ch === "*") {
      if (!previousWasStar) out += `\\S{0,${WILDCARD_SPAN}}`;
      previousWasStar = true;
      continue;
    }
    previousWasStar = false;
    out += ch === "?" ? "\\S" : ch.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  }
  return out;
}

// `safe-regex` is a static star-height check and accepts overlapping alternations such as
// `(x|xx)+$`, which take exponential time on a run of `x`. Run the pattern on a few long
// single-character runs under a vm deadline; a catastrophic one is cut off and refused.
// shortcut: only these run shapes are probed, widen the list if a slow pattern gets through.
const PROBE_RUN_CHARS = ["a", "\u00e9", "1", " ", "-", "_", "."];
const PROBE_RUN_LENGTH = 64;
const PROBE_DEADLINE_MS = 100;
// A busy or paused host can push a quick pattern past the deadline once, so only a run
// that times out every time counts.
const PROBE_TIMEOUT_ATTEMPTS = 3;
const probeScript = new vm.Script("re.lastIndex = 0; re.test(s)");

type ProbeOutcome = "finished" | "timed_out" | "failed";

function probeOnce(regex: RegExp, ch: string): ProbeOutcome {
  try {
    probeScript.runInNewContext(
      { re: regex, s: ch.repeat(PROBE_RUN_LENGTH) + "!" },
      { timeout: PROBE_DEADLINE_MS }
    );
    return "finished";
  } catch (error) {
    const code = (error as NodeJS.ErrnoException | undefined)?.code;
    return code === "ERR_SCRIPT_EXECUTION_TIMEOUT" ? "timed_out" : "failed";
  } finally {
    regex.lastIndex = 0;
  }
}

function probeRun(regex: RegExp, ch: string): ProbeOutcome {
  let outcome = probeOnce(regex, ch);
  for (let tries = 1; outcome === "timed_out" && tries < PROBE_TIMEOUT_ATTEMPTS; tries++) {
    outcome = probeOnce(regex, ch);
  }
  return outcome;
}

/** The first outcome other than "finished" across the probe runs. */
function probePattern(regex: RegExp): ProbeOutcome {
  for (const ch of PROBE_RUN_CHARS) {
    const outcome = probeRun(regex, ch);
    if (outcome !== "finished") return outcome;
  }
  return "finished";
}

function normalizeFlags(flags: string | undefined): string | null {
  const unique = new Set<string>();
  for (const flag of flags ?? "") {
    if (!ALLOWED_FLAGS.has(flag)) return null;
    unique.add(flag);
  }
  unique.add("g");
  return Array.from(unique).join("");
}

export function compilePiiCustomPattern(
  input: { type: PiiCustomPatternType; pattern: string; flags?: string },
  options?: { maxCodeUnits: number }
): PiiPatternCompileResult {
  const pattern = typeof input.pattern === "string" ? input.pattern : "";
  if (pattern.length === 0 || pattern.length > PII_CUSTOM_PATTERN_LIMITS.maxPatternLength) {
    return { ok: false, reason: "too_long" };
  }
  const flags = normalizeFlags(input.flags);
  if (flags === null) return { ok: false, reason: "invalid_flags" };

  const source = input.type === "wildcard" ? wildcardToRegexSource(pattern) : pattern;
  let regex: RegExp;
  try {
    regex = new RegExp(source, flags);
  } catch {
    return { ok: false, reason: "invalid" };
  }
  if (!safeRegex(regex)) return { ok: false, reason: "unsafe" };
  const outcome = probePattern(regex);
  if (outcome === "timed_out") return { ok: false, reason: "unsafe", timedOut: true };
  if (outcome === "failed") return { ok: false, reason: "unsafe" };
  const probe = new RegExp(source, flags.replace("g", ""));
  if (probe.test("")) return { ok: false, reason: "matches_empty" };
  if (REDACTION_PLACEHOLDERS.some((placeholder) => probe.test(placeholder))) {
    return { ok: false, reason: "matches_placeholder" };
  }
  return finishPatternCompilation(regex, options);
}

/** Longest pattern a stream waits for: past it, every streamed reply would lag too far behind. */
const MAX_STREAM_WINDOW = 1024;

/** Text a stream holds back for this pattern, or 0 if its length is not known or is too long. */
export function streamWindowOf(regex: RegExp): number {
  return getPiiPatternSpanUpperBound(regex, MAX_STREAM_WINDOW) ?? 0;
}

/** Characters a stream holds back: 200, `PII_WINDOW_SIZE` or the longest pattern. */
export function piiStreamWindow(
  patternWindow: number,
  windowSize = parseInt(process.env.PII_WINDOW_SIZE || "", 10) || 200
): number {
  return Math.max(200, windowSize, patternWindow);
}

/** Only callers explicitly requiring a bounded window run span analysis. */
function finishPatternCompilation(
  regex: RegExp,
  options?: { maxCodeUnits: number }
): PiiPatternCompileResult {
  if (!options) return { ok: true, regex };
  const span = getPiiPatternSpanUpperBound(regex, options.maxCodeUnits);
  return span === null
    ? { ok: false, reason: "span_unavailable" }
    : { ok: true, regex, maxMatchCodeUnits: span };
}

/**
 * Compile the enabled patterns that pass the gate; anything else is skipped.
 * `compile` lets a caller reuse earlier results, by position in `patterns`.
 */
export function compilePiiCustomRules(
  patterns: readonly PiiCustomPattern[] | null | undefined,
  compile: (entry: PiiCustomPattern, index: number) => PiiPatternCompileResult = (entry) =>
    compilePiiCustomPattern(entry)
) {
  const rules: CompiledPiiRule[] = [];
  for (const [index, entry] of (patterns ?? []).entries()) {
    if (rules.length >= PII_CUSTOM_PATTERN_LIMITS.maxPatterns) break;
    if (!entry || entry.enabled === false) continue;
    const compiled = compile(entry, index);
    if ("reason" in compiled) continue;
    rules.push({
      name: `custom:${entry.name}`,
      regex: compiled.regex,
      replacement: CUSTOM_PII_REPLACEMENT,
    });
  }
  return rules;
}

const MAX_PREVIEW_MATCHES = 50;

/** Dry run of one pattern against a sample, for the dashboard "Test" button. */
export function previewPiiCustomPattern(input: {
  type: PiiCustomPatternType;
  pattern: string;
  flags?: string;
  sampleText: string;
}) {
  const compiled = compilePiiCustomPattern(input);
  // `in` narrows the union without strictNullChecks (the dashboard tsconfig).
  if ("reason" in compiled) return { valid: false as const, reason: compiled.reason };
  const all = input.sampleText.match(compiled.regex) ?? [];
  return {
    valid: true as const,
    regex: compiled.regex,
    matches: all.slice(0, MAX_PREVIEW_MATCHES),
    count: all.length,
    preview: input.sampleText.replace(compiled.regex, CUSTOM_PII_REPLACEMENT),
  };
}
