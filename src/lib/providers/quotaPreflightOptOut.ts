export interface QuotaCheckOptOutState {
  /** `providerSpecificData.quotaPreflightEnabled === false` bypasses preflight cutoffs for all providers. */
  quotaPreflightDisabled: boolean;
  /** `providerSpecificData.limitPolicy.enabled === false` disables local limit-policy enforcement. */
  limitPolicyDisabled: boolean;
  /** True when either hidden quota-check opt-out flag is set. */
  hasAnyOptOut: boolean;
  /** Minimal `providerSpecificData` patch to re-enable active opt-out flags while preserving stored policy settings. */
  reenablePatch: Record<string, unknown>;
}

const CLEARABLE_QUOTA_CONTROL_KEYS = ["quotaPreflightEnabled", "limitPolicy"] as const;

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/**
 * Inspect whether a connection has hidden local quota opt-out flags stored in
 * `providerSpecificData` (`quotaPreflightEnabled: false` and/or `limitPolicy: { enabled: false }`).
 * Applies generically to every provider.
 */
export function getQuotaCheckOptOutState(providerSpecificData: unknown): QuotaCheckOptOutState {
  const psd = asRecord(providerSpecificData);
  const quotaPreflightDisabled = psd?.quotaPreflightEnabled === false;
  const limitPolicy = asRecord(psd?.limitPolicy);
  const limitPolicyDisabled = limitPolicy?.enabled === false;
  const reenablePatch: Record<string, unknown> = {};
  if (quotaPreflightDisabled) reenablePatch.quotaPreflightEnabled = null;
  if (limitPolicyDisabled && limitPolicy) {
    reenablePatch.limitPolicy = { ...limitPolicy, enabled: true };
  }
  return {
    quotaPreflightDisabled,
    limitPolicyDisabled,
    hasAnyOptOut: quotaPreflightDisabled || limitPolicyDisabled,
    reenablePatch,
  };
}

/**
 * True when an update payload includes at least one explicit numeric per-window
 * cutoff and the resulting merged threshold map is non-empty.
 */
export function hasExplicitQuotaThresholdNumbers(
  incoming: Record<string, number | null> | null | undefined,
  resolved: Record<string, number> | null | undefined
): boolean {
  if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) return false;
  if (!resolved || typeof resolved !== "object" || Array.isArray(resolved)) return false;
  return (
    Object.values(incoming).some((value) => typeof value === "number") &&
    Object.keys(resolved).length > 0
  );
}

/**
 * True when saving explicit non-empty `quotaWindowThresholds` should clear a stale
 * `providerSpecificData.quotaPreflightEnabled === false` flag so the saved cutoffs
 * take effect across all providers, while preserving explicit `quotaPreflightEnabled`
 * booleans sent in the same request (#2844, #15574, #23778).
 */
export function shouldClearStaleQuotaPreflightOptOut(params: {
  incomingWindowThresholds: Record<string, number | null> | null | undefined;
  resolvedWindowThresholds: Record<string, number> | null | undefined;
  incomingPsd: Record<string, unknown> | undefined;
  existingPsd: unknown;
}): boolean {
  const existing = asRecord(params.existingPsd);
  if (existing?.quotaPreflightEnabled !== false) return false;
  if (typeof params.incomingPsd?.quotaPreflightEnabled === "boolean") return false;
  return hasExplicitQuotaThresholdNumbers(
    params.incomingWindowThresholds,
    params.resolvedWindowThresholds
  );
}

/** Collect operator quota control keys explicitly cleared to `null` in an incoming PSD patch. */
export function collectExplicitlyClearedQuotaControls(
  incomingPsd: Record<string, unknown> | undefined
): string[] {
  if (!incomingPsd) return [];
  const cleared: string[] = [];
  for (const key of CLEARABLE_QUOTA_CONTROL_KEYS) {
    if (Object.hasOwn(incomingPsd, key) && incomingPsd[key] === null) {
      cleared.push(key);
    }
  }
  return cleared;
}
