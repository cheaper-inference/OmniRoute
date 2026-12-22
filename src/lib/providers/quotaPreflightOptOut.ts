function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

export function getQuotaCheckOptOutState(providerSpecificData: unknown) {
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

export function shouldClearStaleQuotaPreflightOptOut(params: {
  incomingWindowThresholds: Record<string, number | null> | null | undefined;
  resolvedWindowThresholds: Record<string, number> | null | undefined;
  incomingPsd: Record<string, unknown> | undefined;
  existingPsd: unknown;
}): boolean {
  if (asRecord(params.existingPsd)?.quotaPreflightEnabled !== false) return false;
  if (typeof params.incomingPsd?.quotaPreflightEnabled === "boolean") return false;
  const incoming = asRecord(params.incomingWindowThresholds);
  const resolved = asRecord(params.resolvedWindowThresholds);
  return (
    !!incoming &&
    !!resolved &&
    Object.values(incoming).some((v) => typeof v === "number") &&
    Object.keys(resolved).length > 0
  );
}
