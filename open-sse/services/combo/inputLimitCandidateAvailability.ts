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

function isCandidateTrackedAsUnusable(
  options: InputLimitCandidateDispatchabilityOptions,
  candidate: InputLimitCandidate,
  modelStr: string
): boolean {
  if (options.rejectedModelKeys?.has(requestScopedReplayKey(modelStr))) return true;
  if (!candidate.executionKey) return false;
  return Boolean(
    options.dispatchedTargets?.has(candidate.executionKey) ||
    options.excludedExecutionKeys?.has(candidate.executionKey)
  );
}

function isProviderCooldownActive(
  options: InputLimitCandidateDispatchabilityOptions,
  provider: string | null,
  connectionId?: string | null
): boolean {
  if (!provider || provider === "unknown") return false;
  const settings = options.resilienceSettings;
  if (!settings.providerCooldown.enabled) return false;
  return (
    isProviderInCooldown(provider, connectionId ?? undefined, settings) ||
    isProviderInCooldown(provider, undefined, settings)
  );
}

function isBlockedByLocalResilience(
  options: InputLimitCandidateDispatchabilityOptions,
  target: ResolvedComboTarget,
  provider: string | null,
  rawModel: string
): boolean {
  if (provider && options.isCircuitOpen?.(target)) return true;
  if (provider && isProviderCooldownActive(options, provider, target.connectionId)) return true;
  if (provider && rawModel && isModelLocked(provider, target.connectionId || "", rawModel)) {
    return true;
  }
  return Boolean(options.isExhausted?.(target));
}

async function isCandidateBlockedByDownstreamState(
  options: InputLimitCandidateDispatchabilityOptions,
  target: ResolvedComboTarget,
  modelStr: string
): Promise<boolean> {
  if (target.connectionId) {
    const persistedSkip = await resolvePersistedConnectionCooldownSkipReason(
      target,
      (id) => getCachedProviderConnectionById(id),
      false
    );
    if (persistedSkip) return true;
  }
  if (options.isModelAvailable) {
    const available = await options.isModelAvailable(modelStr, target);
    if (available !== true) return true;
  }
  if (options.isAdditionalBlocked && (await options.isAdditionalBlocked(target))) return true;
  return false;
}

export function createInputLimitCandidateDispatchability(
  options: InputLimitCandidateDispatchabilityOptions
): (candidate: InputLimitCandidate) => Promise<boolean> {
  return async (candidate: InputLimitCandidate): Promise<boolean> => {
    if (candidate.kind && candidate.kind !== "model") return false;
    const modelStr = candidate.modelStr;
    if (!modelStr) return false;
    if (isCandidateTrackedAsUnusable(options, candidate, modelStr)) return false;
    if (isTargetDecidedInTrace(options.traceInvocationId, candidate)) return false;

    const target = candidate as ResolvedComboTarget;
    const provider = target.provider || target.providerId || null;
    const rawModel = parseModel(modelStr).model || modelStr;
    if (isBlockedByLocalResilience(options, target, provider, rawModel)) return false;
    return !(await isCandidateBlockedByDownstreamState(options, target, modelStr));
  };
}
