/**
 * Shared dispatchability predicate for input-limit compression deferral (#23843).
 *
 * A target only counts as an alternative that still fits a request when it has
 * not already been dispatched or skipped, is not behind an open breaker,
 * provider/connection cooldown, model lockout, or persisted cooldown, and (when
 * a probe is available) is currently available. Keeping one predicate across
 * the attempt-loop, round-robin and execute-mode gates prevents one path from
 * crediting an unusable sibling and skipping the last compressible target.
 */
import { isModelLocked } from "../accountFallback.ts";
import { isProviderInCooldown } from "../providerCooldownTracker.ts";
import { parseModel } from "../model.ts";
import { getCachedProviderConnectionById } from "../providerConnectionPool.ts";
import {
  requestScopedReplayKey,
  resolvePersistedConnectionCooldownSkipReason,
} from "./comboPredicates.ts";
import { isTargetDecidedInTrace, type InputLimitCandidate } from "./inputLimitGate.ts";
import type { IsModelAvailable, ResolvedComboTarget } from "./types.ts";

type ProviderCooldownSettings = NonNullable<Parameters<typeof isProviderInCooldown>[2]>;

export interface InputLimitCandidateDispatchabilityOptions {
  resilienceSettings: ProviderCooldownSettings;
  traceInvocationId?: string | null;
  dispatchedTargets?: ReadonlySet<string>;
  excludedExecutionKeys?: ReadonlySet<string>;
  rejectedModelKeys?: ReadonlySet<string>;
  isCircuitOpen?: (candidate: ResolvedComboTarget) => boolean;
  isExhausted?: (candidate: ResolvedComboTarget) => boolean;
  isModelAvailable?: IsModelAvailable;
  /** Extra caller-specific pre-dispatch exclusions (for example a concurrency cap). */
  isAdditionalBlocked?: (candidate: ResolvedComboTarget) => boolean | Promise<boolean>;
}

export function createInputLimitCandidateDispatchability(
  options: InputLimitCandidateDispatchabilityOptions
): (candidate: InputLimitCandidate) => Promise<boolean> {
  return async (candidate: InputLimitCandidate): Promise<boolean> => {
    if (candidate.kind && candidate.kind !== "model") return false;
    if (!candidate.modelStr) return false;
    if (candidate.executionKey) {
      if (options.dispatchedTargets?.has(candidate.executionKey)) return false;
      if (options.excludedExecutionKeys?.has(candidate.executionKey)) return false;
    }
    if (isTargetDecidedInTrace(options.traceInvocationId, candidate)) return false;
    if (options.rejectedModelKeys?.has(requestScopedReplayKey(candidate.modelStr))) {
      return false;
    }

    const target = candidate as ResolvedComboTarget;
    const provider = target.provider || target.providerId || null;
    const connectionId = target.connectionId;
    if (provider && options.isCircuitOpen?.(target)) return false;
    if (
      provider &&
      provider !== "unknown" &&
      options.resilienceSettings.providerCooldown.enabled &&
      (isProviderInCooldown(provider, connectionId ?? undefined, options.resilienceSettings) ||
        isProviderInCooldown(provider, undefined, options.resilienceSettings))
    ) {
      return false;
    }
    const rawModel = parseModel(candidate.modelStr).model || candidate.modelStr;
    if (provider && rawModel && isModelLocked(provider, connectionId || "", rawModel)) {
      return false;
    }
    if (options.isExhausted?.(target)) return false;
    if (connectionId) {
      const persistedSkip = await resolvePersistedConnectionCooldownSkipReason(
        target,
        (id) => getCachedProviderConnectionById(id),
        false
      );
      if (persistedSkip) return false;
    }
    if (options.isModelAvailable) {
      const available = await options.isModelAvailable(candidate.modelStr, target);
      if (available !== true) return false;
    }
    if (options.isAdditionalBlocked && (await options.isAdditionalBlocked(target))) {
      return false;
    }
    return true;
  };
}
