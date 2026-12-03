export function isKimiCodingProvider(provider: unknown): boolean {
  return provider === "kimi-coding" || provider === "kimi-coding-apikey";
}

const upstreamAccountRestrictions = new Set([
  "account_banned",
  "account_suspended",
  "account_deactivated",
  "account_disabled",
  "access_terminated_error",
  "account_terminated",
  "account_suspended_error",
]);

const kimiConcurrentLimitMessage =
  "You've reached your concurrent request limit. Please wait for your ongoing requests to finish and try again.";
const kimiBusyMessage =
  /^(?:too many concurrent requests\.?|you(?:'ve| have) reached your concurrent request limit\.(?: please wait for your ongoing requests to finish and try again\.)?)$/i;
const kimiConcurrencyEnvelopeTypes = new Set<unknown>([
  null,
  undefined,
  "rate_limit_error",
  "access_terminated_error",
]);
const kimiTypedConcurrencyIds = new Set<unknown>([
  null,
  undefined,
  "concurrency_limit_exceeded",
  "rate_limit_error",
]);

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function hasOnlyKimiEnvelopeKeys(body: Record<string, unknown>): boolean {
  return Object.keys(body).every((key) => {
    if (key === "error" || (key === "type" && body.type === "error")) return true;
    return (
      key === "request_id" &&
      typeof body.request_id === "string" &&
      /^[a-zA-Z0-9_.-]{1,128}$/.test(body.request_id)
    );
  });
}

/** Kimi reuses `access_terminated_error` on transient 403 concurrent-request-limit envelopes. */
export function isKimiConcurrency403Envelope(body: unknown): boolean {
  const envelope = Array.isArray(body) && body.length === 1 ? body[0] : body;
  if (!isPlainRecord(envelope) || !isPlainRecord(envelope.error)) return false;
  if (!hasOnlyKimiEnvelopeKeys(envelope)) return false;
  const err = envelope.error;
  if (Object.keys(err).some((key) => !["code", "type", "message"].includes(key))) return false;
  if (typeof err.message !== "string") return false;
  const trimmed = err.message.trim();
  if (
    trimmed === kimiConcurrentLimitMessage &&
    err.code == null &&
    kimiConcurrencyEnvelopeTypes.has(err.type)
  ) {
    return true;
  }
  const ids = [err.code, err.type];
  return (
    kimiBusyMessage.test(trimmed) &&
    ids.includes("concurrency_limit_exceeded") &&
    ids.every((id) => kimiTypedConcurrencyIds.has(id))
  );
}

export function isKimiRestrictionIdentifier(value: unknown): boolean {
  return typeof value === "string" && upstreamAccountRestrictions.has(value.trim().toLowerCase());
}

/** Only an explicit account-state field in the provider error envelope identifies this refusal. */
export function hasKimiAccountRestriction(body: unknown): boolean {
  const envelope = Array.isArray(body) && body.length === 1 ? body[0] : body;
  if (!isPlainRecord(envelope)) return false;
  if (isKimiConcurrency403Envelope(envelope)) return false;
  return [envelope, envelope.error].some((layer) => {
    if (!isPlainRecord(layer)) return false;
    return [layer.type, layer.error_type, layer.code, layer.error_code].some(
      isKimiRestrictionIdentifier
    );
  });
}

/**
 * Resolve Kimi 403 classification before generic apikey/OAuth fallbacks:
 * - transient concurrency 403 (`access_terminated_error` + concurrent limit message) -> `null`
 * - explicit account restriction across OAuth or API-key profiles -> `forbiddenType`
 * - otherwise -> `undefined` (continue generic classification)
 */
export function resolveKimi403Classification<T>(
  provider: unknown,
  body: unknown,
  forbiddenType: T
): T | null | undefined {
  if (!isKimiCodingProvider(provider)) return undefined;
  if (isKimiConcurrency403Envelope(body)) return null;
  if (hasKimiAccountRestriction(body)) return forbiddenType;
  return undefined;
}

/** OAuth and API-key profiles share a selection pool for the same Kimi Coding account ID. */
export function matchesSelectedKimiConnection(
  provider: unknown,
  connectionId: string,
  row: { id?: unknown; provider?: unknown } | null | undefined
): boolean {
  return (
    row?.id === connectionId && isKimiCodingProvider(provider) && isKimiCodingProvider(row.provider)
  );
}

/** A recorded upstream account restriction survives token refresh and quota checks. */
export function isKimiAccountRestricted(provider: unknown, testStatus: unknown): boolean {
  if (!isKimiCodingProvider(provider) || typeof testStatus !== "string") return false;
  const status = testStatus.trim().toLowerCase();
  return status === "banned" || status === "deactivated";
}

/** Operator intent is authoritative on older rows whose active flag disagrees with its marker. */
export function isKimiOperatorPaused(connection: {
  provider?: unknown;
  providerSpecificData?: unknown;
}) {
  if (!isKimiCodingProvider(connection.provider)) return false;
  const data = connection.providerSpecificData as Record<string, unknown> | null | undefined;
  return typeof data?.operatorDisabledAt === "string" && data.operatorDisabledAt.length > 0;
}
