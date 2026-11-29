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

export function isKimiRestrictionIdentifier(value: unknown): boolean {
  return typeof value === "string" && upstreamAccountRestrictions.has(value.trim().toLowerCase());
}

/** Only an explicit account-state field in the provider error envelope identifies this refusal. */
export function hasKimiAccountRestriction(body: unknown): boolean {
  const envelope = Array.isArray(body) && body.length === 1 ? body[0] : body;
  if (!envelope || typeof envelope !== "object" || Array.isArray(envelope)) return false;
  const top = envelope as Record<string, unknown>;
  return [top, top.error].some((layer) => {
    if (!layer || typeof layer !== "object" || Array.isArray(layer)) return false;
    const record = layer as Record<string, unknown>;
    return [record.type, record.error_type, record.code, record.error_code].some(
      isKimiRestrictionIdentifier
    );
  });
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
