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

/** RESOURCE_EXHAUSTED alone can mean capacity or malformed input, not a rejected quota. */
const IMAGE_QUOTA_REJECTION =
  /rate.?limit|usage.?limit|too many requests|insufficient[ _-]+quota|quota[ _-]+(?:has[ _-]+been[ _-]+)?(?:reached|exceed(?:ed)?|exhaust(?:ed|ion)?|deplet(?:ed|ion)?|limit[ _-]+(?:reached|exceeded))/i;
const IMAGE_POLICY_REFUSAL =
  /moderation|safety|policy.?(?:violation|block|reject|refus)|content.?policy|content.?filter|unsafe|cyber.?policy|guardrail|prompt.?injection/i;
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
const DIAGNOSTIC_ENVELOPES = new Set(["error", "errors", "details", "warning", "warnings"]);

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
  return text.length >= 4096 || text === "[truncated]" || IMAGE_POLICY_REFUSAL.test(text);
}

function blocksFallback(value: unknown, depth = 0): boolean {
  if (value === null || value === undefined) return false;
  if (depth > 6) return true;
  if (typeof value === "string") return blocksText(value);
  if (Array.isArray(value)) {
    return value.length > 32 || value.some((entry) => blocksFallback(entry, depth + 1));
  }
  const record = diagnosticRecord(value);
  if (!record) return false;
  return Object.entries(record).some(([key, entry]) => {
    const normalized = normalizeKey(key);
    if (DIAGNOSTIC_ENVELOPES.has(normalized)) return blocksFallback(entry, depth + 1);
    if (normalized === "response") return blocksFallback(diagnosticRecord(entry)?.error, depth + 1);
    if (!DIAGNOSTIC_IDENTIFIERS.has(normalized) && !DIAGNOSTIC_MESSAGES.has(normalized))
      return false;
    // Structured/invalid diagnostic scalar fields also cannot prove no policy refusal.
    return (
      diagnosticRecord(entry) !== null ||
      Array.isArray(entry) ||
      (typeof entry === "string" && blocksText(entry))
    );
  });
}

/** Only an exact known identifier or actual diagnostic message can establish quota. */
function hasQuotaEvidence(value: unknown): boolean {
  if (typeof value === "string") return IMAGE_QUOTA_REJECTION.test(value);
  const envelope = diagnosticRecord(value);
  if (!envelope) return false;
  if (typeof envelope.error === "string") return IMAGE_QUOTA_REJECTION.test(envelope.error);
  const error = diagnosticRecord(envelope.error) ?? envelope;
  return Object.entries(error).some(([key, entry]) => {
    if (typeof entry !== "string") return false;
    const normalized = normalizeKey(key);
    return DIAGNOSTIC_IDENTIFIERS.has(normalized)
      ? QUOTA_CODES.has(entry.toLowerCase())
      : DIAGNOSTIC_MESSAGES.has(normalized) && IMAGE_QUOTA_REJECTION.test(entry);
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
  const classification = classify(raw);
  const safeError = diagnosticRecord(sanitized);
  if (safeError && classification) fallbackClassifications.set(safeError, classification);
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
