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
import { recordPiiDetections } from "@/lib/pii/piiDetectionStats";
import { buildGdprPopiaRules, precedingContext } from "@/shared/utils/piiPatterns";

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
}

const PII_PATTERNS: PIIPattern[] = [
  {
    name: "email",
    regex: /(?<=^|[^A-Za-z0-9])[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}(?=$|[^A-Za-z0-9])/g,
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
  {
    name: "phone_us",
    regex:
      /(?<=^|[^A-Za-z0-9])(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}(?=$|[^A-Za-z0-9])/g,
    replacement: "[PHONE_REDACTED]",
    severity: "medium",
  },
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
  {
    name: "ip_address",
    regex: /(?<=^|[^A-Za-z0-9])(?:\d{1,3}\.){3}\d{1,3}(?=$|[^A-Za-z0-9])/g,
    replacement: "[IP_REDACTED]",
    severity: "low",
  },
  {
    name: "ipv6_address",
    // The bare `::` alternative is deliberately absent. `::` on its own is the
    // IPv6 unspecified address — never a usable host address — while a double
    // colon is load-bearing syntax in Python (`s[::-1]`), Rust (`::std`), C++
    // (`std::`), Haskell (`x :: Int`), Elixir, Scala and Markdown (`:::note`).
    // Matching it rewrote generated code to `[IP_REDACTED]`, and the result is
    // usually still syntactically valid (a function definition that is never
    // called), so downstream execution gates reported success on broken code.
    // The lookbehind admits a preceding `[` only when that bracket is itself
    // preceded by a non-alphanumeric character, so a URL literal
    // (`http://[::1]:8080/`) is still matched while a subscript (`s[::1]`) is
    // not. Every `::`-bearing IPv6 form is still caught: `::1`, `fe80::1`,
    // `::ffff:0:0`, `[::1]`.
    regex:
      /(?<=^|[^A-Za-z0-9:\[]|[^A-Za-z0-9]\[)(?:[0-9a-fA-F]{1,4}(?::[0-9a-fA-F]{1,4}){7}|(?:[0-9a-fA-F]{1,4}:){1,7}:|::(?:[0-9a-fA-F]{1,4}:){0,6}[0-9a-fA-F]{1,4}|[0-9a-fA-F]{1,4}::(?:[0-9a-fA-F]{1,4}:){0,5}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){2}:(?:[0-9a-fA-F]{1,4}:){0,4}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){3}:(?:[0-9a-fA-F]{1,4}:){0,3}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){4}:(?:[0-9a-fA-F]{1,4}:){0,2}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){5}:(?:[0-9a-fA-F]{1,4}:){0,1}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){6}:[0-9a-fA-F]{1,4})(?=$|[^A-Za-z0-9])(?!:[0-9a-fA-F:])/g,
    replacement: "[IP_REDACTED]",
    severity: "low",
  },
  {
    name: "aws_key",
    regex: /(?<=^|[^A-Za-z0-9])AKIA[0-9A-Z]{16}(?=$|[^A-Za-z0-9])/g,
    replacement: "[AWS_KEY_REDACTED]",
    severity: "high",
  },
  {
    name: "api_key_generic",
    regex: /(?<=^|[^A-Za-z0-9])(?:sk|pk|api|key|token)[_-][a-zA-Z0-9]{20,}(?=$|[^A-Za-z0-9])/gi,
    replacement: "[API_KEY_REDACTED]",
    severity: "high",
  },
];

/** Built-in patterns the operator kept enabled, followed by their gate-checked custom rules. */
function resolveActivePatterns(rules: PiiRuleConfig): PIIPattern[] {
  const builtins = rules.enabledTypes
    ? PII_PATTERNS.filter((pattern) => rules.enabledTypes!.has(pattern.name))
    : PII_PATTERNS;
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
}

export interface SanitizeResult {
  text: string;
  detections: Array<{
    pattern: string;
    count: number;
    severity: string;
  }>;
  redacted: boolean;
  endMatchIndex?: number;
}

const IGNORED_PII_CHARS = new Set([
  "\u200B", // Zero Width Space
  "\u200C", // Zero Width Non-Joiner
  "\u200D", // Zero Width Joiner
  "\u200E", // Left-to-Right Mark
  "\u200F", // Right-to-Left Mark
  "\uFEFF", // Byte Order Mark
  "\u2060", // Word Joiner
  "\u00AD", // Soft Hyphen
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
const PII_ASYNC_OVERLAP = 1024;

interface RedactRange {
  start: number;
  end: number;
  replacement: string;
  pattern: string;
}

function yieldPiiEventLoop(): Promise<void> {
  return new Promise<void>((resolve) => setImmediate(resolve));
}

function isValidPatternMatch(
  pattern: PIIPattern,
  matchText: string,
  contextText: string,
  matchIndex: number
): boolean {
  if (pattern.validate && !pattern.validate(matchText, precedingContext(contextText, matchIndex))) {
    return false;
  }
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

async function buildCleanTextMapAsync(
  text: string
): Promise<{ cleanText: string; cleanToOrig: number[] }> {
  const cleanToOrig: number[] = [];
  const cleanParts: string[] = [];
  for (let start = 0; start < text.length; start += PII_ASYNC_CHUNK_SIZE) {
    if (start > 0) await yieldPiiEventLoop();
    const end = Math.min(text.length, start + PII_ASYNC_CHUNK_SIZE);
    let chunkClean = "";
    for (let i = start; i < end; i++) {
      const char = text[i];
      if (!IGNORED_PII_CHARS.has(char)) {
        cleanToOrig.push(i);
        chunkClean += char;
      }
    }
    cleanParts.push(chunkClean);
  }
  cleanToOrig.push(text.length);
  return { cleanText: cleanParts.join(""), cleanToOrig };
}

interface WindowScanContext {
  winStart: number;
  coreStart: number;
  coreEnd: number;
  cleanToOrig: number[];
  cleanTextLen: number;
  isStreaming: boolean;
}

function recordWindowMatch(
  pattern: PIIPattern,
  windowText: string,
  match: RegExpExecArray,
  ctx: WindowScanContext,
  ranges: RedactRange[],
  endMatchIndex: number | undefined
): number | undefined {
  const cleanStart = ctx.winStart + match.index;
  if (cleanStart < ctx.coreStart || cleanStart >= ctx.coreEnd) return endMatchIndex;
  if (!isValidPatternMatch(pattern, match[0], windowText, match.index)) return endMatchIndex;

  const cleanEnd = cleanStart + match[0].length;
  const start = ctx.cleanToOrig[cleanStart];
  const end = ctx.cleanToOrig[cleanEnd];
  if (ctx.isStreaming && cleanEnd === ctx.cleanTextLen && cleanEnd - cleanStart < 100) {
    if (endMatchIndex === undefined || start < endMatchIndex) {
      return start;
    }
    return endMatchIndex;
  }
  ranges.push({ start, end, replacement: pattern.replacement, pattern: pattern.name });
  return endMatchIndex;
}

function scanPatternInWindow(
  pattern: PIIPattern,
  windowText: string,
  ctx: WindowScanContext,
  ranges: RedactRange[],
  endMatchIndex: number | undefined
): number | undefined {
  pattern.regex.lastIndex = 0;
  let match: RegExpExecArray | null;
  let nextEndMatchIndex = endMatchIndex;
  while ((match = pattern.regex.exec(windowText)) !== null) {
    if (match[0].length === 0) {
      pattern.regex.lastIndex++;
      continue;
    }
    nextEndMatchIndex = recordWindowMatch(
      pattern,
      windowText,
      match,
      ctx,
      ranges,
      nextEndMatchIndex
    );
    if (!pattern.regex.global) break;
  }
  return nextEndMatchIndex;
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
    detections.push({ pattern: name, count, severity: patternDef?.severity || "medium" });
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
    console.warn(
      `[PII] Blocked response due to PII detection: ${detections.map((d) => d.pattern).join(", ")}`
    );
    throw new Error("[PII] Blocked response due to PII detection");
  }
}

function applyRedactionRanges(text: string, ranges: RedactRange[]): string {
  if (ranges.length === 0) return text;
  ranges.sort((a, b) => b.start - a.start);
  const mergedRanges: RedactRange[] = [];
  for (const r of ranges) {
    const last = mergedRanges[mergedRanges.length - 1];
    if (!last || r.end < last.start) {
      mergedRanges.push({ ...r });
    } else {
      last.start = Math.min(r.start, last.start);
      last.end = Math.max(r.end, last.end);
    }
  }
  let sanitized = text;
  for (const range of mergedRanges) {
    sanitized = sanitized.slice(0, range.start) + range.replacement + sanitized.slice(range.end);
  }
  return sanitized;
}

function finalizeSanitizedResult(
  text: string,
  ranges: RedactRange[],
  activePatterns: PIIPattern[],
  mode: PiiMode,
  options: SanitizePiiOptions,
  endMatchIndex: number | undefined
): SanitizeResult {
  const detections = buildPiiDetections(ranges, activePatterns);
  handlePiiModeSideEffects(detections, mode, options);
  const sanitized = mode === "redact" ? applyRedactionRanges(text, ranges) : text;
  return {
    text: sanitized,
    detections,
    redacted: mode === "redact" && detections.length > 0,
    endMatchIndex,
  };
}

/**
 * Cooperative async variant of `sanitizePII` that yields to the event loop
 * every `PII_ASYNC_CHUNK_SIZE` characters while preserving boundary-spanning matches.
 */
export async function sanitizePIIAsync(
  text: string,
  isStreaming = false,
  options: SanitizePiiOptions = {}
): Promise<SanitizeResult> {
  if (!isEnabled() || !text || typeof text !== "string") {
    return { text, detections: [], redacted: false };
  }
  if (text.length <= PII_ASYNC_CHUNK_SIZE) {
    return sanitizePII(text, isStreaming, options);
  }
  const mode = getMode();
  const activePatterns = resolveActivePatterns(options.rules ?? getPiiRuleConfig());
  const { cleanText, cleanToOrig } = await buildCleanTextMapAsync(text);
  const ranges: RedactRange[] = [];
  let endMatchIndex: number | undefined = undefined;

  for (let coreStart = 0; coreStart < cleanText.length; coreStart += PII_ASYNC_CHUNK_SIZE) {
    if (coreStart > 0) await yieldPiiEventLoop();
    const coreEnd = Math.min(cleanText.length, coreStart + PII_ASYNC_CHUNK_SIZE);
    const winStart = Math.max(0, coreStart - PII_ASYNC_OVERLAP);
    const winEnd = Math.min(cleanText.length, coreEnd + PII_ASYNC_OVERLAP);
    const windowText = cleanText.slice(winStart, winEnd);
    const ctx: WindowScanContext = {
      winStart,
      coreStart,
      coreEnd,
      cleanToOrig,
      cleanTextLen: cleanText.length,
      isStreaming,
    };
    for (const pattern of activePatterns) {
      endMatchIndex = scanPatternInWindow(pattern, windowText, ctx, ranges, endMatchIndex);
    }
  }

  return finalizeSanitizedResult(text, ranges, activePatterns, mode, options, endMatchIndex);
}

/**
 * Scan and optionally redact PII from LLM response text.
 */
export function sanitizePII(
  text: string,
  isStreaming = false,
  options: SanitizePiiOptions = {}
): SanitizeResult {
  if (!isEnabled() || !text || typeof text !== "string") {
    return { text, detections: [], redacted: false };
  }

  const mode = getMode();
  const activePatterns = resolveActivePatterns(options.rules ?? getPiiRuleConfig());
  const detections: SanitizeResult["detections"] = [];

  // Build a map of clean character index to original character index.
  // Ignore zero-width and invisible formatting characters to prevent obfuscation bypasses.
  const IGNORED_CHARS = new Set([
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
  const cleanToOrig: number[] = [];
  let cleanText = "";
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (IGNORED_CHARS.has(char)) {
      // Obfuscator / joiner, ignore in clean text
    } else {
      cleanToOrig.push(i);
      cleanText += char;
    }
  }
  cleanToOrig.push(text.length);

  interface RedactRange {
    start: number;
    end: number;
    replacement: string;
    pattern: string;
  }
  const ranges: RedactRange[] = [];
  let endMatchIndex: number | undefined = undefined;

  for (const pattern of activePatterns) {
    pattern.regex.lastIndex = 0;
    let match;
    while ((match = pattern.regex.exec(cleanText)) !== null) {
      if (match[0].length === 0) {
        // Defense in depth: custom rules that match "" are refused at save time.
        pattern.regex.lastIndex++;
        continue;
      }
      const cleanStart = match.index;
      const cleanEnd = cleanStart + match[0].length;
      const start = cleanToOrig[cleanStart];
      const end = cleanToOrig[cleanEnd];

      if (
        pattern.validate &&
        !pattern.validate(match[0], precedingContext(cleanText, cleanStart))
      ) {
        continue;
      }

      // Perform checksum validation to minimize false positives
      if (pattern.name === "credit_card" && !isValidLuhn(match[0].replace(/[-\s]/g, ""))) {
        continue;
      }
      if (pattern.name === "cpf" && !isValidCPF(match[0])) {
        continue;
      }
      if (pattern.name === "cnpj" && !isValidCNPJ(match[0])) {
        continue;
      }

      if (isStreaming && cleanEnd === cleanText.length) {
        // Prevent premature redaction of variable-length PII touching the end of the streaming buffer.
        // Clamp maximum match length to 100 to prevent infinite buffer accumulation (OOM).
        const matchLength = cleanEnd - cleanStart;
        if (matchLength < 100) {
          if (endMatchIndex === undefined || start < endMatchIndex) {
            endMatchIndex = start;
          }
        }
      } else {
        ranges.push({
          start,
          end,
          replacement: pattern.replacement,
          pattern: pattern.name,
        });
      }

      if (!pattern.regex.global) {
        break;
      }
    }
  }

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

  if (options.recordStats) recordPiiDetections("response", detections);

  if (detections.length > 0) {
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
      throw new Error("[PII] Blocked response due to PII detection");
    }
  }

  let sanitized = text;
  if (mode === "redact" && ranges.length > 0) {
    // Sort ranges from right to left to avoid shifting offsets
    ranges.sort((a, b) => b.start - a.start);

    // Merge overlapping or adjacent ranges
    const mergedRanges: typeof ranges = [];
    for (const r of ranges) {
      if (mergedRanges.length === 0) {
        mergedRanges.push(r);
      } else {
        const last = mergedRanges[mergedRanges.length - 1];
        if (r.end >= last.start) {
          last.start = Math.min(r.start, last.start);
          last.end = Math.max(r.end, last.end);
        } else {
          mergedRanges.push(r);
        }
      }
    }

    for (const range of mergedRanges) {
      sanitized = sanitized.slice(0, range.start) + range.replacement + sanitized.slice(range.end);
    }
  }

  return {
    text: mode === "redact" ? sanitized : text,
    detections,
    redacted: mode === "redact" && detections.length > 0,
    endMatchIndex,
  };
}

/**
 * Sanitize a streaming chunk (text content only).
 */
export function sanitizePIIChunk(chunk: string, isStopSignal = false): string {
  if (!isEnabled()) return chunk;
  // If it's a stop signal, we are flushing the final chunk, so we shouldn't treat it as a partial streaming buffer (force redaction)
  const { text } = sanitizePII(chunk, !isStopSignal);
  return text;
}

/**
 * Sanitize PII in a full response object (OpenAI-compatible format).
 */
export function sanitizePIIResponse(response: any): any {
  if (!isEnabled() || !response) return response;

  try {
    const visited = new WeakSet();
    // Deep sanitize the entire response object recursively
    const deepSanitize = (obj: any, depth = 0): any => {
      if (depth > 100) {
        throw new Error("Maximum sanitization depth exceeded");
      }
      if (!obj) return obj;
      if (typeof obj === "string") {
        return sanitizePII(obj, false, { recordStats: true }).text;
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
            obj[key] = deepSanitize(obj[key], depth + 1);
          }
        }
      }
      return obj;
    };

    return deepSanitize(response);
  } catch (err: any) {
    if (err?.message?.startsWith("[PII] Blocked response")) {
      throw err;
    }
    // Fail secure — try raw string sanitization instead of failing open
    try {
      const serialized = JSON.stringify(response);
      const { text: sanitized } = sanitizePII(serialized, false, { recordStats: true });
      return JSON.parse(sanitized);
    } catch (fallbackErr) {
      // Suppress err.message — never surface upstream error detail to the client
      // (Hard Rule #12). The underlying error is available in server logs.
      console.warn("[PII] Sanitization fallback failed:", err?.message);
      throw new Error("[PII] Blocked response due to sanitization failure");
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
