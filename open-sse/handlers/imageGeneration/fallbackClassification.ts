/** Keep routing classifications private when public error projection strips them. */
type FallbackClassification = "quota" | "blocked" | undefined;
const fallbackClassifications = new WeakMap<object, Exclude<FallbackClassification, undefined>>();
const QUOTA_CODES = new Set([
  "insufficient_quota",
  "organization_quota_exceeded",
  "quota_exceeded",
  "quota_exhausted",
  "rate_limit_error",
  "rate_limit_exceeded",
  "usage_limit_reached",
]);

/**
 * A 429 alone is insufficient. Only whole affirmative messages known from the
 * provider protocol (including Antigravity's documented reset suffix) count.
 */
const AFFIRMATIVE_QUOTA_MESSAGE =
  /^(?:(?:(?:individual|monthly|weekly|daily|account|organization) )?quota (?:has been )?(?:reached|exceeded|exhausted|depleted)|(?:rate|usage) limit (?:reached|exceeded)(?: for requests)?|too many requests|insufficient quota)[.!]?(?: (?:contact your administrator(?: to enable overages)?|please upgrade your subscription to increase your limits)\.)?(?: resets in (?:\d+[dhms])+\.?)?$/i;
const IMAGE_POLICY_REFUSAL =
  /moderation|safety|policy.?(?:violation|block|reject|refus)|content.?policy|content.?filter|unsafe|cyber.?policy|guardrail|prompt.?injection/i;
const QUOTA_MENTION = /quota|(?:rate|usage)[ _-]?limit/i;
const NEGATING_DIAGNOSTIC = /\b(?:not|never|unrelated|whether)\b/i;
const DIAGNOSTIC_IDENTIFIERS = new Set([
  "code",
  "errorcode",
  "type",
  "errortype",
  "subtype",
  "reason",
  "errorreason",
  "status",
  "statuscode",
  "errorstatus",
  "errorstatuscode",
]);
const DIAGNOSTIC_MESSAGES = new Set(["message", "detail", "name"]);
const DIAGNOSTIC_ENVELOPES = new Set([
  "error",
  "errors",
  "details",
  "warning",
  "warnings",
  "response",
]);
// Known scalar provider fields (Codex reset hints, OpenAI error param, request id)
// are not quota evidence. Unknown keys could carry a refusal: fail closed.
const NON_DIAGNOSTIC_SCALARS = new Set([
  "requestid",
  "param",
  "plantype",
  "resetsat",
  "resetsinseconds",
  "retryafter",
]);

function diagnosticRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function normalizeKey(key: string): string {
  return key.replace(/[-_]/g, "").toLowerCase();
}

/** Incomplete diagnostics cannot establish that a quota rejection contained no policy refusal. */
function blocksText(text: string): boolean {
  // The public sanitizer truncates at 4096 characters and can insert [truncated] in
  // nested details. A marker or text at its cap is insufficient evidence to replay.
  return (
    text.length >= 4096 ||
    text === "[truncated]" ||
    IMAGE_POLICY_REFUSAL.test(text) ||
    (QUOTA_MENTION.test(text) && NEGATING_DIAGNOSTIC.test(text))
  );
}

function blocksScalar(value: unknown, key: string): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "number")
    return (
      !Number.isFinite(value) ||
      !(key.endsWith("code") || key.endsWith("status") || NON_DIAGNOSTIC_SCALARS.has(key))
    );
  return typeof value !== "string" || blocksText(value);
}

function blocksFallback(value: unknown, depth = 0): boolean {
  if (value === null || value === undefined) return false;
  if (depth > 6) return true;
  if (typeof value === "string") return blocksText(value);
  if (Array.isArray(value)) {
    return value.length > 32 || value.some((entry) => blocksFallback(entry, depth + 1));
  }
  const record = diagnosticRecord(value);
  if (!record) return true;
  return Object.entries(record).some(([key, entry]) => {
    const normalized = normalizeKey(key);
    // Explicit request echoes are not provider diagnostics, and never supply
    // quota evidence. Other unknown envelope keys cannot prove safety.
    if (normalized === "request") return false;
    if (DIAGNOSTIC_ENVELOPES.has(normalized)) return blocksFallback(entry, depth + 1);
    if (
      DIAGNOSTIC_IDENTIFIERS.has(normalized) ||
      DIAGNOSTIC_MESSAGES.has(normalized) ||
      NON_DIAGNOSTIC_SCALARS.has(normalized)
    )
      return blocksScalar(entry, normalized);
    return true;
  });
}

function affirmativeQuotaMessage(value: string): boolean {
  const text = value.trim();
  return QUOTA_CODES.has(text.toLowerCase()) || AFFIRMATIVE_QUOTA_MESSAGE.test(text);
}

/** Only an exact known identifier or actual diagnostic message can establish quota. */
function hasQuotaEvidence(value: unknown): boolean {
  if (typeof value === "string") return affirmativeQuotaMessage(value);
  const envelope = diagnosticRecord(value);
  if (!envelope) return false;
  if (typeof envelope.error === "string") return affirmativeQuotaMessage(envelope.error);
  const error = diagnosticRecord(envelope.error) ?? envelope;
  return Object.entries(error).some(([key, entry]) => {
    if (typeof entry !== "string") return false;
    const normalized = normalizeKey(key);
    return DIAGNOSTIC_IDENTIFIERS.has(normalized)
      ? QUOTA_CODES.has(entry.toLowerCase())
      : (normalized === "message" || normalized === "detail") && affirmativeQuotaMessage(entry);
  });
}

function parseDiagnostic(raw: unknown): unknown {
  if (typeof raw !== "string") return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

/** The raw and sanitized adapters share the same conservative diagnostic contract. */
function classify(raw: unknown): FallbackClassification {
  const value = parseDiagnostic(raw);
  if (blocksFallback(value)) return "blocked";
  return hasQuotaEvidence(value) ? "quota" : undefined;
}

/** Store only a fixed classification, never raw values or request metadata. */
export function rememberImageFallbackClassification(raw: unknown, sanitized: unknown): unknown {
  const classification = classify(raw) ?? "blocked";
  const safeError = diagnosticRecord(sanitized);
  if (safeError) fallbackClassifications.set(safeError, classification);
  // A scalar cannot carry a WeakMap entry. If sanitization erased a refusal or
  // incomplete diagnostic but left apparent quota text, retain the same public
  // message in a record so the private terminal classification survives.
  if (
    classification === "blocked" &&
    typeof sanitized === "string" &&
    classify(sanitized) === "quota"
  ) {
    const error = { message: sanitized };
    fallbackClassifications.set(error, classification);
    return error;
  }
  return sanitized;
}

export function imageFallbackClassification(error: unknown): FallbackClassification {
  const safeError = diagnosticRecord(error);
  const remembered = safeError ? fallbackClassifications.get(safeError) : undefined;
  const current = classify(error);
  if (remembered === "blocked" || current === "blocked") return "blocked";
  return remembered ?? current;
}

/** Attach only a fixed classification to an internal dispatch result or adapter exception.
 * This preserves the public error string even when an adapter selects or prefixes a diagnostic. */
export function rememberImageDispatchFallbackClassification<T extends object>(
  carrier: T,
  raw: unknown
): T {
  fallbackClassifications.set(carrier, classify(raw) ?? "blocked");
  return carrier;
}

/** Propagate private evidence through an adapter exception without retaining the raw response. */
export function inheritImageDispatchFallbackClassification<T extends object>(
  source: unknown,
  carrier: T
): T {
  const record = diagnosticRecord(source);
  const classification = record ? fallbackClassifications.get(record) : undefined;
  if (classification) fallbackClassifications.set(carrier, classification);
  return carrier;
}

/** Policy or incomplete evidence must win over quota on either representation. */
export function imageDispatchFallbackClassification(carrier: {
  error?: unknown;
}): FallbackClassification {
  const remembered = fallbackClassifications.get(carrier);
  const current = imageFallbackClassification(carrier.error);
  if (remembered === "blocked" || current === "blocked") return "blocked";
  return remembered ?? current;
}
