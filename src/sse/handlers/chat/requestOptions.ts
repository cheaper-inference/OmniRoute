import * as log from "../../utils/logger";

/** The credential-selection flags a combo target may carry. */
export type ComboTargetSelectionFlags = {
  allowRateLimitedConnection?: boolean;
  allowModelLockedConnection?: boolean;
};

/** The combo target fields the availability check reads. */
export type ComboAvailabilityTarget = {
  allowRateLimitedConnection?: boolean;
  ignoreCachedQuotaExhaustion?: boolean;
  connectionId?: string | null;
  expandedConnection?: boolean;
  pinnedSessionAdmission?: boolean;
  stickyConnection?: boolean;
  allowedConnectionIds?: string[] | null;
  executionKey?: string | null;
  providerId?: string | null;
  trafficType?: "production" | "shadow";
};

/**
 * Credential-selection allowances a combo target may carry: a transiently
 * rate-limited provider, and the last target's same-model retry past the model
 * lock its own first failure created.
 */
export function comboTargetSelectionAllowances(target: ComboTargetSelectionFlags) {
  return {
    ...(target.allowRateLimitedConnection ? { allowRateLimitedConnections: true } : {}),
    ...(target.allowModelLockedConnection ? { allowModelLockedConnections: true } : {}),
  };
}

/** A combo target's traffic type: shadow targets meet the agent guard without recording state. */
export function trafficTypeOf(target: { trafficType?: "production" | "shadow" } | undefined) {
  return target?.trafficType;
}

/** A combo target's selection flags as the booleans handleSingleModelChat takes. */
export function comboTargetSelectionOptions(target?: ComboTargetSelectionFlags) {
  return {
    allowRateLimitedConnection: target?.allowRateLimitedConnection === true,
    allowModelLockedConnection: target?.allowModelLockedConnection === true,
  };
}

/** The combo's bounded cached-quota recovery flag as a credential-selection option. */
export function cachedQuotaRecoveryOption(target?: { ignoreCachedQuotaExhaustion?: boolean }) {
  return target?.ignoreCachedQuotaExhaustion ? { ignoreCachedQuotaExhaustion: true } : {};
}

export function logBreakerStateChange(name: string, from: string, to: string): void {
  log.info("CIRCUIT", `${name}: ${from} → ${to}`);
}
