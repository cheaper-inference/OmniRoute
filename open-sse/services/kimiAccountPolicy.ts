export function isKimiCodingProvider(provider: unknown): boolean {
  return provider === "kimi-coding" || provider === "kimi-coding-apikey";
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
