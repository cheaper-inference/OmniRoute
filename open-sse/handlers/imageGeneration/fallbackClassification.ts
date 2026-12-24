/** Keep known upstream routing identifiers private when public error projection strips them. */
const fallbackClassifications = new WeakMap<object, "quota" | "policy">();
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
export const IMAGE_QUOTA_REJECTION =
  /rate.?limit|usage.?limit|too many requests|insufficient[ _-]+quota|quota[ _-]+(?:has[ _-]+been[ _-]+)?(?:reached|exceed(?:ed)?|exhaust(?:ed|ion)?|deplet(?:ed|ion)?|limit[ _-]+(?:reached|exceeded))/i;

export const IMAGE_POLICY_REFUSAL =
  /moderation|safety|policy.?violation|content.?policy|content.?filter|unsafe|cyber.?policy|guardrail/i;

function diagnosticRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function diagnosticIdentifiers(raw: unknown): string[] {
  const envelope = diagnosticRecord(raw);
  const error = diagnosticRecord(envelope?.error) ?? envelope;
  if (!error) return [];
  return [error.code, error.type, error.reason, error.status]
    .filter((value): value is string => typeof value === "string")
    .map((value) => value.toLowerCase());
}

/**
 * Only inspect diagnostic fields and envelopes, not arbitrary request metadata.
 * Some native adapters return raw JSON text while others return sanitized objects.
 */
export function hasImagePolicyDiagnostic(raw: unknown, depth = 0): boolean {
  if (depth > 6) return false;
  if (typeof raw === "string") {
    if (depth !== 0) return IMAGE_POLICY_REFUSAL.test(raw);
    try {
      return hasImagePolicyDiagnostic(JSON.parse(raw), depth + 1);
    } catch {
      return IMAGE_POLICY_REFUSAL.test(raw);
    }
  }
  if (Array.isArray(raw)) {
    return raw.slice(0, 32).some((entry) => hasImagePolicyDiagnostic(entry, depth + 1));
  }
  const record = diagnosticRecord(raw);
  if (!record) return false;
  return (
    [record.code, record.type, record.message, record.reason, record.status].some(
      (value) => typeof value === "string" && IMAGE_POLICY_REFUSAL.test(value)
    ) ||
    [record.error, record.errors, record.details, record.warning, record.warnings].some((value) =>
      hasImagePolicyDiagnostic(value, depth + 1)
    )
  );
}

/** Store only a fixed classification, never raw values or request metadata. */
export function rememberImageFallbackClassification(raw: unknown, sanitized: unknown): void {
  const safeError = diagnosticRecord(sanitized);
  if (!safeError) return;
  const identifiers = diagnosticIdentifiers(raw);
  if (hasImagePolicyDiagnostic(raw)) {
    fallbackClassifications.set(safeError, "policy");
  } else if (identifiers.some((value) => QUOTA_CODES.has(value))) {
    fallbackClassifications.set(safeError, "quota");
  }
}

export function imageFallbackClassification(error: unknown): "quota" | "policy" | undefined {
  const safeError = diagnosticRecord(error);
  return safeError ? fallbackClassifications.get(safeError) : undefined;
}
