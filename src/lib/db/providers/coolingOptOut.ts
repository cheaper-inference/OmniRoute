/**
 * db/providers/coolingOptOut.ts — `providerSpecificData.disableCooling` (#2997).
 *
 * An operator who opts a connection out of cooling expects it to stay routable
 * through every TRANSIENT failure. Terminal states (banned / expired /
 * credits_exhausted / deactivated) still take it out: they need an operator.
 *
 * Writers of transient state are many (auth, chatCore failure handlers, quota
 * preflight, egress-IP siblings, …), so the persisted fields are normalised at
 * the single merge point of every connection update instead of at each writer.
 */

type JsonRecord = Record<string, unknown>;

/** testStatus values that are routing-transient, never operator-terminal. */
const TRANSIENT_TEST_STATUSES = new Set(["unavailable", "rate_limited"]);

/**
 * Blocks that are operator POLICY, not cooling: the Claude "block extra usage"
 * guard (src/lib/providers/claudeExtraUsage.ts) parks the account so it does not
 * start billing overage. disableCooling must not turn into a spend switch.
 */
const POLICY_BLOCK_ERROR_SOURCES = new Set(["extra_usage"]);

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

export function hasCoolingOptOut(providerSpecificData: unknown): boolean {
  return asRecord(providerSpecificData).disableCooling === true;
}

/**
 * Drop transient cooling from a merged connection record when the connection
 * opted out. Mutates and returns `merged`. lastError/errorCode stay so the
 * operator still sees what failed.
 */
export function stripTransientCoolingForOptOut<T extends JsonRecord>(merged: T): T {
  if (!hasCoolingOptOut(merged.providerSpecificData)) return merged;
  const record = merged as JsonRecord;
  if (
    typeof record.lastErrorSource === "string" &&
    POLICY_BLOCK_ERROR_SOURCES.has(record.lastErrorSource)
  ) {
    return merged;
  }
  if (record.rateLimitedUntil !== undefined && record.rateLimitedUntil !== null) {
    record.rateLimitedUntil = null;
  }
  if (typeof record.testStatus === "string" && TRANSIENT_TEST_STATUSES.has(record.testStatus)) {
    record.testStatus = "active";
  }
  if (typeof record.backoffLevel === "number" && record.backoffLevel !== 0) {
    record.backoffLevel = 0;
  }
  return merged;
}
