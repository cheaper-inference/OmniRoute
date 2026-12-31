/**
 * Shared combo (model combo) handling with fallback support
 * Supports: priority, weighted, round-robin, random, least-used, cost-optimized,
 * reset-aware, reset-window, expiry-first, strict-random, auto, fill-first, p2c, lkgp,
 * context-optimized, context-relay, and fusion strategies
 */

import {
  errorResponse,
  errorResponseWithComboDiagnostics,
  isContextLengthRejection,
  parseUpstreamError,
  sanitizeErrorMessage,
} from "../utils/error.ts";
import { logger } from "../utils/logger.ts";
import { isProviderSafetyStopsEnabled } from "../utils/providerSafety.ts";
import { createChaosHeaderBarrier } from "./combo/chaosHeaderBarrier.ts";
import { runComboWithSafetyLatch } from "./combo/safetyStopLatch.ts";
import { runComboWithNoReplayLatch } from "./combo/noReplayLatch.ts";

import { recordComboFailure } from "./combo/failureTracker.ts";
import { buildRecoveryHint } from "./combo/pinRecovery.ts";
import { buildTargetTimeoutRunner } from "./combo/targetTimeoutRunner.ts";
import { resolveCandidateBudget } from "./combo/candidateBudget.ts";
import { costKey, resolvePoolCosts } from "./combo/candidateCost.ts";
import { getComboMetrics } from "./comboMetrics.ts";
import { qualityScoreFor } from "./routing/index.ts";
import {
  accountPreferenceRank,
  accountPreferenceAttemptConfig,
} from "./combo/accountPreferences.ts";
import { parseAutoConfig } from "./combo/autoConfig.ts";
import {
  resolveComboQueueDepth,
  isComboCooldownWaitEligible,
  resolveComboTargetTimeoutMsForCombo,
  hasExplicitComboTargetTimeout,
} from "./comboConfig.ts";
import { getModelTimeoutMs } from "../config/providerModels.ts";
import { getRegistryEntry } from "../config/providerRegistry.ts";
import { projectComboChatOptions } from "./combo/endpointCapabilities.ts";

import { getHiddenModelsByProvider } from "@/models";
import { getHiddenChatModels } from "../../src/lib/hiddenChatModels";

import { evaluateQuotaCutoff, getQuotaFetcher, type QuotaInfo } from "./quotaPreflight.ts";
import { resolveProviderId } from "../../src/shared/constants/providers.ts";
import { getQuotaFetchScope } from "./antigravityQuotaFamily.ts";
import { getCircuitBreaker } from "../../src/shared/utils/circuitBreaker";
import { parseModel } from "./model.ts";
import { resolveModelAlias } from "./modelDeprecation.ts";
import { rejectRetiredAutoComboCandidates } from "./modelLifecycle.ts";
import { createComboContext } from "./combo/context.ts";
import { phaseComboSetup } from "./combo/comboSetup.ts";
import { withComboServiceTier } from "./combo/comboServiceTier.ts";

import { projectAccountTier, type ProviderCandidate } from "./autoCombo/scoring.ts";

import { getSessionConnection } from "./sessionManager.ts";
import { getOAuthSessionAvailability } from "./oauthSessionOccupancy.ts";
import { releaseStickyPinOnFailure } from "./combo/sessionStickiness.ts";

import { lookupPositiveCap } from "./combo/concurrencyCaps.ts";
import { acquireQuotaShareConcurrencySlot } from "./combo/quotaShareConcurrency.ts";

import { resolveConnectionTimeoutMs } from "../handlers/chatCore/upstreamTimeouts.ts";
import { getCachedProviderConnectionById } from "../../src/lib/db/readCache.ts";

import { expandPromptCacheAffinityTargetsFromConnections } from "./combo/promptCacheAffinity.ts";

import { getCachedProviderPoolConnections } from "./providerConnectionPool.ts";
import {
  resolveResilienceSettings,
  type ResilienceSettings,
  type ComboCooldownWaitSettings,
} from "../../src/lib/resilience/settings";
import { RESET_WINDOW_NAMES } from "./combo/types.ts";
import type {
  SingleModelTarget,
  ComboLogger,
  HandleComboChatOptions,
  HandleSingleModel,
  ResolvedComboTarget,
  AutoProviderCandidate,
  HistoricalLatencyStatsEntry,
} from "./combo/types.ts";

import { validateResponseQuality } from "./combo/validateQuality.ts";
import { dispatchChaosFromCombo } from "./autoCombo/chaosEngine.ts";
import {
  MAX_GLOBAL_ATTEMPTS,
  MAX_GLOBAL_ATTEMPTS_HARD_CAP,
  clampComboDepth,
  clampGlobalAttempts,
  shouldSkipForPredictedTtft,
  shouldRecordProviderBreakerFailure,
  isRequestScopedUpstreamFailure,
  shouldSkipConnDisable,
  resolveDelayMs,
  quotaRemainingPercentFromQuota,
  getConnectionStatusQuotaCutoffReason,
  getPersistedConnectionCooldownSkipReason,
  resolvePersistedConnectionCooldownSkipReason,
  isContextOverflow400,
  isContextOverflowFailure,
  isParamValidation400,
  isModelScoped400,
} from "./combo/comboPredicates.ts";
export {
  getConnectionStatusQuotaCutoffReason,
  getPersistedConnectionCooldownSkipReason,
  resolvePersistedConnectionCooldownSkipReason,
  isContextOverflow400,
  isContextOverflowFailure,
  isParamValidation400,
  isModelScoped400,
};
import {
  applyNativeCodexTurnPin,
  canAutoResumeNativeCodexTurn,
  createPinnedModelUnavailableResponse,
  createPinnedModelRetryResponse,
  getNativeCodexTurnPin,
  describePinnedTargetsLock,
  releaseNativeCodexTurnPin,
  resolvePinnedTurnUnusable,
  resolvePinnedTargetsLockWaitMs,
} from "./combo/nativeCodexTurnPin.ts";
import { waitForCooldownAwareRetry } from "../../src/sse/services/cooldownAwareRetry.ts";
import {
  pinIsDurablyUnhealthy,
  tryFusionDispatch,
  tryPinnedModelDispatch,
  tryPipelineDispatch,
  tryRuntimeUnitDispatch,
} from "./combo/dispatchPrelude.ts";
import { resolveShadowTargets, scheduleShadowRouting } from "./combo/shadowRouting.ts";
import {
  filterTargetsByRequestCompatibility,
  resolveComboRuntimeUnits,
  resolveComboTargets,
} from "./combo/comboStructure.ts";
import {
  createInvocationId,
  finishComboTrace,
  getComboTrace,
  startComboTrace,
} from "./combo/decisionTrace.ts";
import {
  QUOTA_SOFT_DEPRIORITIZE_FACTOR,
  setCandidateQuotaSoftPenalty,
  _registerExecutionCandidates,
  _unregisterExecutionCandidates,
  nextExecutionCandidateToken,
  scoreAutoTargets,
  expandAutoComboCandidatePool,
  deriveSpeedTelemetry,
} from "./combo/autoStrategy.ts";
import {
  resolveResetWindowConfig,
  calculateAutoResetWindowAffinity,
  resolveAutoResetWindowConfig,
  type ResetWindowConfig,
} from "./combo/quotaScoring.ts";
import { fetchResetAwareQuotaWithCache, preScreenTargets } from "./combo/quotaStrategies.ts";
import { buildAutoQuotaThresholds } from "./combo/quotaExhaustionCutoff.ts";
import { withQuotaExhaustionClassification } from "./combo/quotaExhaustion.ts";
import { expandTargetsByFingerprints } from "./combo/fingerprintExpansion.ts";
import {
  expandTargetsWithinConnectionScope,
  groupConnectionsByProvider,
  normalizeAutoConnectionScope,
  permittedActiveConnections,
} from "./combo/autoConnectionScope.ts";
import { withComboFamilyBudget } from "./combo/familyRecoveryBudget.ts";
import { resolveComboTargetPipeline } from "./combo/targetResolution.ts";
import { dispatchWithCooldownRetry } from "./combo/comboAttemptLoop.ts";
import {
  resolveHeldTruncatedResponse,
  type HeldTruncatedState,
} from "./combo/truncatedStreamFailover.ts";
import { evaluateExecuteTargetGates } from "./combo/executeTargetGates.ts";
import { executeTargetAttempt } from "./combo/executeTargetAttempt.ts";
import {
  candidateMayAccept,
  extractEstimatedInputTokensFromOverflowText,
  isContextFallbackCostEligible,
  resolveTargetKnownContextLimit,
} from "./combo/executeTargetClassify.ts";
import type { AttemptLoopDeps, AttemptLoopState } from "./combo/attemptLoopTypes.ts";
import { clearStaleLKGP } from "./combo/staleLkgpClear.ts";
import { getStrategyTraits } from "./combo/strategyRegistry.ts";

// Native Codex auto-resume (#13180) rejection reasons that mean the turn either carries
// state unsafe to hand to an untested alternate model (pending tool calls, opaque
// provider-specific continuation state) or has already used its one allowed resume for
// this logical turn. These must terminate the turn rather than fall through to #13564's
// plain "release pin and route naturally" fallback. Every other reason (e.g. the request
// does not use the Responses-API input/messages shape #13180's eligibility check needs)
// falls through unchanged so non-native-turn-shaped Codex requests keep working exactly
// as before #13180.
const NATIVE_CODEX_AUTO_RESUME_UNSAFE_REASONS = new Set([
  "pending_tool_call",
  "unsafe_provider_state",
  "no_alternate_target",
  "no_healthy_alternate_target",
  "max_resumes_exceeded",
]);

export { RESET_WINDOW_NAMES, QUOTA_SOFT_DEPRIORITIZE_FACTOR, setCandidateQuotaSoftPenalty };
export { scoreAutoTargets, expandAutoComboCandidatePool };
export type { SingleModelTarget, ResolvedComboTarget };
export { validateResponseQuality };
export {
  clampComboDepth,
  clampGlobalAttempts,
  MAX_GLOBAL_ATTEMPTS,
  MAX_GLOBAL_ATTEMPTS_HARD_CAP,
  shouldSkipForPredictedTtft,
  shouldRecordProviderBreakerFailure,
  isRequestScopedUpstreamFailure,
  shouldSkipConnDisable,
};
export { resolveShadowTargets, scheduleShadowRouting };
export { preScreenTargets };
export { resolveComboRuntimeUnits, resolveComboTargets, filterTargetsByRequestCompatibility };
export {
  getComboFromData,
  getComboModelsFromData,
  resolveNestedComboModels,
  resolveNestedComboTargets,
  validateComboDAG,
} from "./combo/comboStructure.ts";

// The lock check is `until > now`; waking exactly at `until` can still read locked.
const PINNED_LOCK_WAIT_SLACK_MS = 50;

// releaseStickyPinOnFailure lives in ./combo/sessionStickiness.ts (with the
// sticky store it guards). Re-exported here so existing importers keep working.
export { releaseStickyPinOnFailure } from "./combo/sessionStickiness.ts";

// #11911 #919: non-blocking stale-pin clear whose failures log with combo context.
export { clearStaleLKGP };

const DEFAULT_MODEL_P95_MS: Record<string, number> = {
  "grok-4-fast-non-reasoning": 1143,
  "grok-4-1-fast-non-reasoning": 1244,
  "gemini-2.5-flash": 1238,
  "kimi-k2.5": 1646,
  "gpt-4o-mini": 2764,
  "claude-sonnet-4.6": 4000,
  "claude-opus-4.6": 6000,
  "deepseek-chat": 2000,
};
const MIN_HISTORY_SAMPLES = 10;
const AUTO_LATENCY_STATS_CACHE_MS = 10_000;
let autoLatencyStatsCache: {
  stats: Record<string, HistoricalLatencyStatsEntry>;
  expiresAt: number;
} | null = null;
let autoLatencyStatsInFlight: Promise<Record<string, HistoricalLatencyStatsEntry>> | null = null;

/** Test-only: forget the cached 24-hour latency stats read. */
export function resetAutoLatencyStatsCache(): void {
  autoLatencyStatsCache = null;
}

async function loadAutoLatencyStats(): Promise<Record<string, HistoricalLatencyStatsEntry>> {
  if (autoLatencyStatsCache && autoLatencyStatsCache.expiresAt > Date.now()) {
    return autoLatencyStatsCache.stats;
  }
  if (!autoLatencyStatsInFlight) {
    autoLatencyStatsInFlight = (async () => {
      const { getModelLatencyStats } = await import("../../src/lib/usageDb");
      return getModelLatencyStats({ windowHours: 24, minSamples: 3, maxRows: 10000 });
    })();
  }
  try {
    const stats = await autoLatencyStatsInFlight;
    autoLatencyStatsCache = { stats, expiresAt: Date.now() + AUTO_LATENCY_STATS_CACHE_MS };
    return stats;
  } finally {
    autoLatencyStatsInFlight = null;
  }
}

function calculateTargetContextAffinity(
  target: ResolvedComboTarget,
  sessionId: string | null | undefined
): number {
  const sessionConnectionId = getSessionConnection(sessionId || null);
  if (!sessionConnectionId) return 0.5;
  if (target.connectionId === sessionConnectionId) return 1;
  if (!target.connectionId) return 0.5;
  return 0.1;
}

export function poolMedianP95Ms(
  stats: Record<string, { p95LatencyMs?: unknown }>
): number | undefined {
  const vals = Object.values(stats)
    .map((st) => Number(st?.p95LatencyMs))
    .filter((v) => Number.isFinite(v) && v > 0)
    .sort((a, b) => a - b);
  return vals.length ? vals[(vals.length - 1) >> 1] : undefined;
}

const BOOTSTRAP_WARN_WINDOW_MS = 3600_000;
export type BootstrapSource = "table" | "pool-median" | "constant";
export const bootstrapSourceCounts: Record<BootstrapSource, number> = {
  table: 0,
  "pool-median": 0,
  constant: 0,
};
let bootstrapWarnedAt = 0;
export function resetBootstrapCounters(): void {
  bootstrapSourceCounts.table = 0;
  bootstrapSourceCounts["pool-median"] = 0;
  bootstrapSourceCounts.constant = 0;
  bootstrapWarnedAt = 0;
}
// Table lookup shared by the bootstrap provenance helpers below. Exact
// normalization only (no provider/ prefix strip): callers pass parsed.model,
// so stripping here would be dead code. Pricing strips prefixes; combo does not.
function lookupTable(model: string): number | undefined {
  return DEFAULT_MODEL_P95_MS[String(model || "").toLowerCase()];
}
// Single provenance authority: classifies a pre-resolved table value plus the
// pool median. bootstrapMs routes through it so the hot path performs
// exactly one table lookup on every call.
export function bootstrapSourceFromTable(
  table: number | undefined,
  poolMedian: number | undefined
): BootstrapSource {
  if (table !== undefined) return "table";
  if (poolMedian !== undefined) return "pool-median";
  return "constant";
}
export function bootstrapMs(model: string, poolMedian: number | undefined): number {
  const table = lookupTable(model);
  bootstrapSourceCounts[bootstrapSourceFromTable(table, poolMedian)]++;
  return table ?? poolMedian ?? 1500;
}

// Pure and testable without timers: the throttled 1h warn + cold-start exemption live here.
export function shouldWarnBootstrap(
  hits: number,
  total: number,
  hasStats: boolean,
  now: number,
  lastWarn: number
): boolean {
  if (!hasStats || total === 0) return false;
  if (hits / total <= 0.3) return false;
  return now - lastWarn >= BOOTSTRAP_WARN_WINDOW_MS;
}

// Deterministic on the module counters (not pure): reads bootstrapSourceCounts.
// Table hits stay in the denominator to preserve the 30% threshold semantics
// but out of the message — only estimates are reported.
export function formatBootstrapWarning(): string {
  const { table, "pool-median": pm, constant } = bootstrapSourceCounts;
  const total = table + pm + constant;
  const hits = pm + constant;
  return `[combo] bootstrap latency dominant (${hits}/${total}, pool-median: ${pm}, constant: ${constant}) — scoring runs on guesses`;
}

export function maybeWarnBootstrapDominant(hasStats: boolean): void {
  const { table, "pool-median": pm, constant } = bootstrapSourceCounts;
  if (
    !shouldWarnBootstrap(
      pm + constant,
      table + pm + constant,
      hasStats,
      Date.now(),
      bootstrapWarnedAt
    )
  )
    return;
  bootstrapWarnedAt = Date.now();
  console.warn(formatBootstrapWarning());
}

const scopeReadLog = logger("COMBO_AUTO");

export async function buildAutoCandidates(
  targets: ResolvedComboTarget[],
  comboName: string,
  sessionId: string | null | undefined = null,
  resetWindowConfig: ResetWindowConfig = resolveAutoResetWindowConfig(null),
  resilienceSettings: ResilienceSettings | null = null,
  apiKeyAllowedConnections: string[] | null = null,
  occupancySessionKey?: string | null
): Promise<AutoProviderCandidate[]> {
  const hiddenModelsMap = getHiddenModelsByProvider();
  const metrics = getComboMetrics(comboName);
  // Opt-in hard quota cutoff (default OFF). When disabled, candidates are never
  // dropped for low quota here — the soft quota penalty + connection cooldown still
  // apply, so auto-routing behavior is unchanged.
  const quotaCutoffEnabled =
    (resilienceSettings ?? resolveResilienceSettings(null))?.quotaPreflight?.enabled === true;
  const { getPricingForModel } = await import("@/lib/db/settings");
  const quotaPromises = new Map<string, Promise<unknown>>();
  let historicalLatencyStats: Record<string, HistoricalLatencyStatsEntry> = {};
  try {
    historicalLatencyStats = await loadAutoLatencyStats();
  } catch {
    // keep empty stats — auto-combo will use runtime + bootstrap signals
  }
  const poolMedian = poolMedianP95Ms(historicalLatencyStats);
  const hasStats = Object.keys(historicalLatencyStats).length > 0;

  const connectionPoolCounts = new Map<string, number>();
  const connectionsByProvider = new Map<string, Array<Record<string, unknown>>>();
  const connectionById = new Map<string, Record<string, unknown>>();
  const connectionScope = normalizeAutoConnectionScope(apiKeyAllowedConnections);
  let targetsForExpansion = targets;
  if (connectionScope) {
    try {
      const allConnections = (await getCachedProviderPoolConnections({
        isActive: true,
      })) as Array<Record<string, unknown>>;
      const permitted = permittedActiveConnections(allConnections, connectionScope);
      const grouped = groupConnectionsByProvider(permitted);
      for (const [provider, connections] of grouped) {
        connectionPoolCounts.set(provider, connections.length);
        connectionsByProvider.set(provider, connections);
        for (const connection of connections) connectionById.set(connection.id, connection);
      }
      targetsForExpansion = expandTargetsWithinConnectionScope(targets, grouped, connectionScope);
    } catch (error) {
      // Fail open like the unscoped branch below. The caller already bound `targets` to
      // permitted connections (expandAutoComboCandidatePool), and credential selection
      // enforces the key's allowlist again at dispatch, so this only keeps scoring alive.
      scopeReadLog.warn("Scoped auto candidates: active connection read failed; keeping targets", {
        scopeSize: connectionScope.size,
        error: sanitizeErrorMessage(error instanceof Error ? error.message : String(error)),
      });
    }
  } else {
    const uniqueProviders = Array.from(
      new Set(
        targets.map(
          (target) => target.provider || parseModel(target.modelStr).provider || "unknown"
        )
      )
    );
    await Promise.all(
      uniqueProviders.map(async (provider) => {
        try {
          const connections = (await getCachedProviderPoolConnections({
            provider,
            isActive: true,
          })) as Array<Record<string, unknown>>;
          const active = Array.isArray(connections) ? connections : [];
          connectionPoolCounts.set(provider, active.length);
          connectionsByProvider.set(provider, active);
          for (const connection of active) {
            if (connection && typeof connection === "object" && typeof connection.id === "string") {
              connectionById.set(connection.id, connection as Record<string, unknown>);
            }
          }
        } catch {
          connectionPoolCounts.set(provider, 0);
          connectionsByProvider.set(provider, []);
        }
      })
    );
  }

  const expandedTargets = expandPromptCacheAffinityTargetsFromConnections(
    targetsForExpansion,
    connectionsByProvider
  );

  // #5521: Expand fingerprint-based providers (mimocode, mcode, opencode) so each
  // fingerprint gets its own combo slot instead of being bundled into one connection.
  const fingerprintExpandedTargets = expandTargetsByFingerprints(
    expandedTargets,
    connectionById,
    (t) => {
      const parsed = parseModel(t.modelStr);
      return t.provider || parsed.provider || parsed.providerAlias || "unknown";
    }
  );

  const poolCosts = await resolvePoolCosts(
    fingerprintExpandedTargets.map((t) => {
      const parsed = parseModel(t.modelStr);
      return {
        provider: t.provider || parsed.provider || parsed.providerAlias || "unknown",
        model: parsed.model || t.modelStr,
      };
    }),
    getPricingForModel
  );

  const candidates = await Promise.all(
    fingerprintExpandedTargets.map(async (target) => {
      const modelStr = target.modelStr;
      const parsed = parseModel(modelStr);
      const provider = target.provider || parsed.provider || parsed.providerAlias || "unknown";
      const model = parsed.model || modelStr;
      const historicalKey = `${provider}/${model}`;
      const historicalModelMetric = historicalLatencyStats[historicalKey] || null;
      const historicalTotal = Number(historicalModelMetric?.totalRequests);
      const hasHistoricalSignal =
        Number.isFinite(historicalTotal) && historicalTotal >= MIN_HISTORY_SAMPLES;

      const costPer1MTokens = poolCosts.get(costKey(provider, model)) ?? 1;

      const modelMetric = metrics?.byModel?.[modelStr] || null;
      const avgLatency = Number(modelMetric?.avgLatencyMs);
      const successRate = Number(modelMetric?.successRate);
      const historicalP95Latency = Number(historicalModelMetric?.p95LatencyMs);
      const historicalStdDev = Number(historicalModelMetric?.latencyStdDev);
      const historicalSuccessRate = Number(historicalModelMetric?.successRate); // 0..1

      const measuredLatency = hasHistoricalSignal ? historicalP95Latency : avgLatency;
      const latencyAssumed = !(Number.isFinite(measuredLatency) && measuredLatency > 0);
      const p95LatencyMs = latencyAssumed ? bootstrapMs(model, poolMedian) : measuredLatency;

      const errorRate = hasHistoricalSignal
        ? Number.isFinite(historicalSuccessRate) &&
          historicalSuccessRate >= 0 &&
          historicalSuccessRate <= 1
          ? 1 - historicalSuccessRate
          : 0.05
        : Number.isFinite(successRate) && successRate >= 0 && successRate <= 100
          ? 1 - successRate / 100
          : 0.05;
      const latencyStdDev =
        hasHistoricalSignal && Number.isFinite(historicalStdDev) && historicalStdDev > 0
          ? Math.max(10, historicalStdDev)
          : Math.max(10, p95LatencyMs * 0.1);
      // #6875: surface TTFT/E2E-latency/tokens-per-second onto the candidate so the
      // existing speed-ranking factor (#6011, speedRanking.ts/routerStrategy.ts) picks
      // up real telemetry instead of falling back to the pool median. Additive only —
      // no scoring weights change here.
      const speedTelemetry = hasHistoricalSignal
        ? deriveSpeedTelemetry(historicalModelMetric)
        : undefined;

      const breakerStateRaw = getCircuitBreaker(provider)?.getStatus?.()?.state;
      const circuitBreakerState: ProviderCandidate["circuitBreakerState"] =
        breakerStateRaw === "OPEN" || breakerStateRaw === "HALF_OPEN" ? breakerStateRaw : "CLOSED";
      const contextAffinity = calculateTargetContextAffinity(target, sessionId);
      let resetWindowAffinity = 0.5;
      let quotaRemaining = 100;
      let quotaCutoffBlocked = false;
      let quotaCutoffReason: string | undefined;
      // #10877: `provider` here may be a legacy/user-facing alias spelling
      // (target.provider/parseModel output); canonicalize before the fetcher
      // registry lookup so aliased combo members still hit quota-aware scoring.
      const fetcher = getQuotaFetcher(resolveProviderId(provider));
      const connection = target.connectionId ? connectionById.get(target.connectionId) : undefined;
      const authType = typeof connection?.authType === "string" ? connection.authType : null;
      const sessionAvailability =
        authType === "oauth"
          ? getOAuthSessionAvailability(target.connectionId, occupancySessionKey ?? sessionId)
          : 1;
      // Gate the terminal-status cutoff behind the same opt-in as the quota-percent
      // cutoff (#4483): when quota cutoff is disabled, a connection in a terminal
      // testStatus must still fall through to normal connection-cooldown / model-lockout
      // handling instead of being hard-blocked here (which would surface a misleading
      // "below quota cutoff" 429 when every candidate is transiently unavailable).
      // The connection's terminal/transient status (credits_exhausted / rate_limited /
      // banned / expired / future-dated unavailable) is classified unconditionally.
      const connectionStatusReason = getConnectionStatusQuotaCutoffReason(connection);
      const statusCutoffReason = quotaCutoffEnabled ? connectionStatusReason : undefined;
      // #4540: when the HARD cutoff is OFF (default), a status-flagged connection is NOT
      // hard-blocked (that would surface a misleading "below quota cutoff" 429), but it
      // also must not score identically to a healthy provider. A no-fetcher exhausted
      // connection keeps quotaRemaining=100, so we tag a SOFT penalty applied at scoring
      // time (scoreAutoTargets → STATUS_SOFT_DEPRIORITIZE_FACTOR) instead.
      let statusPenalty = false;
      let statusPenaltyReason: string | undefined;
      let quotaUnreadable = false;
      if (statusCutoffReason) {
        quotaCutoffBlocked = true;
        quotaCutoffReason = statusCutoffReason;
        quotaRemaining = 0;
      } else if (connectionStatusReason) {
        statusPenalty = true;
        statusPenaltyReason = connectionStatusReason;
      }
      if (fetcher && target.connectionId) {
        const quotaScope = getQuotaFetchScope(provider, target.modelStr);
        const quotaKey = `${provider}:${target.connectionId}:${quotaScope}`;
        if (!quotaPromises.has(quotaKey)) {
          quotaPromises.set(
            quotaKey,
            fetchResetAwareQuotaWithCache({
              provider,
              connectionId: target.connectionId,
              connection: connection
                ? { ...connection, requestedModel: target.modelStr }
                : connection,
              fetcher,
              config: resetWindowConfig,
              log: {},
              comboName,
            })
          );
        }
        const quota = await quotaPromises.get(quotaKey)!;
        resetWindowAffinity = calculateAutoResetWindowAffinity(quota, resetWindowConfig);
        if (!quotaCutoffBlocked) {
          const remaining = quotaRemainingPercentFromQuota(quota, {
            provider,
            requestedModel: modelStr,
          });
          if (remaining === null) {
            // #15347: this provider HAS a quota fetcher but gave us nothing readable (failed
            // fetch, missing credentials, message-only or malformed payload). That is evidence
            // about the telemetry, not the provider, so it must not outrank providers that
            // reported a real percentage. Worst on the quota axis plus a soft penalty at
            // scoring time (like #4540), so it ranks strictly below any real reading without
            // being blocked or evicted. Unlimited plans report `unlimited: true` and score 100.
            quotaRemaining = 0;
            quotaUnreadable = true;
          } else {
            quotaRemaining = remaining;
          }
        }
        if (!quotaCutoffBlocked && quotaCutoffEnabled) {
          const cutoffDecision = evaluateQuotaCutoff(
            quota as QuotaInfo | null,
            buildAutoQuotaThresholds(provider, connection, resilienceSettings),
            {
              provider,
              requestedModel: modelStr,
              providerSpecificData: connection?.providerSpecificData,
            }
          );
          if (!cutoffDecision.proceed) {
            quotaCutoffBlocked = true;
            quotaCutoffReason = cutoffDecision.reason || "quota_exhausted";
          }
        }
      }

      return {
        stepId: target.stepId,
        executionKey: target.executionKey,
        modelStr,
        provider,
        model,
        quotaRemaining,
        quotaTotal: 100,
        circuitBreakerState,
        costPer1MTokens,
        p95LatencyMs,
        latencyAssumed,
        latencyStdDev,
        errorRate,
        ...speedTelemetry,
        accountTier: projectAccountTier(connection as Record<string, unknown> | undefined),
        quotaResetIntervalSecs: (() => {
          const tierConn = connection as Record<string, unknown> | undefined;
          const tierPsd = tierConn?.providerSpecificData as Record<string, unknown> | undefined;
          const rawInterval = tierConn?.quotaResetIntervalSecs ?? tierPsd?.quotaResetIntervalSecs;
          return typeof rawInterval === "number" && Number.isFinite(rawInterval) && rawInterval > 0
            ? rawInterval
            : 86400;
        })(),
        contextAffinity,
        sessionAvailability,
        resetWindowAffinity,
        quotaCutoffBlocked,
        quotaCutoffReason,
        statusPenalty,
        statusPenaltyReason,
        quotaUnreadable,
        connectionPoolSize: connectionPoolCounts.get(provider) ?? 1,
        connectionId: target.connectionId ?? undefined,
        authType,
        // Feedback-driven quality signal (routing quality tracker). Neutral 1.0
        // before enough samples accumulate — a cold model is never penalized.
        quality: qualityScoreFor(provider, model),
      };
    })
  );

  // Filter out candidates whose model is hidden by the user in the dashboard,
  // then drop retired and shut down models so auto-combo cannot pick them (#11625).
  maybeWarnBootstrapDominant(hasStats);
  return rejectRetiredAutoComboCandidates(
    candidates.filter((c) => {
      const hiddenModels = hiddenModelsMap.get(c.provider);
      return !hiddenModels?.has(c.model);
    }),
    (c) => {
      const bound = c.connectionId ? connectionById.get(c.connectionId) : undefined;
      return (bound ? [bound] : (connectionsByProvider.get(c.provider) ?? [])).map(
        (connection) =>
          (connection.providerSpecificData as Record<string, unknown> | undefined)?.baseUrl
      );
    },
    (c) => resolveModelAlias(c.model, c.provider)
  );
}

// Context-cache pin health gate — moved to combo/dispatchPrelude.ts alongside the
// pinned-model dispatch branch that consumes it. Re-exported so existing importers
// (tests/unit/combo-pin-health-gate.test.ts) keep resolving from combo.ts.
export { pinIsDurablyUnhealthy };

/**
 * Handle combo chat with fallback.
 * @param {Object} options
 * @param {Object} options.body - Request body
 * @param {Object} options.combo - Full combo object { name, models, strategy, config }
 * @param {Function} options.handleSingleModel - Function: (body, modelStr) => Promise<Response>
 * @param {Function} [options.isModelAvailable] - Optional pre-check: (modelStr) => Promise<boolean>
 * @param {Object} options.log - Logger object
 * @returns {Promise<Response>}
 */
// #2101 guard helpers: a 400 caused by context overflow or parameter validation
// is NOT body-specific — different combo targets have different context windows /
// output limits, so the request should fall through to the next target instead of
// being short-circuited. Exported as pure predicates so the guard is unit-testable.
/** @param {string} errorText */

/** @param {object} options */
/**
 * Resolves the per-target timeout ceiling for a combo target: when the target's
 * connection carries `providerSpecificData.timeoutMs`, re-runs
 * resolveComboTargetTimeoutMsForCombo with that timeout as the ceiling so the
 * combo's per-target timer follows the selected connection.
 * Returns undefined when the connection or its timeout is absent — the runner
 * then falls back to the setup-time comboTargetTimeoutMs.
 */
export async function resolveTargetTimeoutMsForTarget(
  config: Record<string, unknown> | null | undefined,
  strategy: string,
  comboCooldownWait: Pick<ComboCooldownWaitSettings, "enabled" | "budgetMs">,
  target?: SingleModelTarget,
  log?: Pick<ComboLogger, "debug"> | null
): Promise<number | undefined> {
  const connectionId = target && "connectionId" in target ? target.connectionId : null;
  if (!connectionId) return undefined;
  try {
    const connection = await getCachedProviderConnectionById(connectionId);
    if (!connection) return undefined;
    const timeoutMs = resolveConnectionTimeoutMs(connection.providerSpecificData);
    if (timeoutMs === undefined) return undefined;
    return resolveComboTargetTimeoutMsForCombo(config, timeoutMs, strategy, comboCooldownWait);
  } catch (err) {
    log?.debug?.(
      "COMBO",
      `resolveTargetTimeoutMsForTarget connection lookup failed: ${
        err instanceof Error ? err.message : String(err)
      }`
    );
    return undefined;
  }
}

/**
 * The target's declared budget for the first-output gate, in the order the upstream timeout uses
 * (getExecutorTimeoutMs): connection `providerSpecificData.timeoutMs` → registry per-model
 * `timeoutMs` → registry provider-level `timeoutMs`. The runner only lets it lengthen the wait,
 * and by at most DECLARED_FIRST_OUTPUT_WAIT_CAP_MS. Returns undefined when `targetTimeoutMs` is
 * set explicitly in the resolved combo config (the combo's own config or the global
 * comboDefaults; see hasExplicitComboTargetTimeout), since that budget stays authoritative, or
 * when nothing is declared.
 */
export async function resolveDeclaredTargetBudgetMs(
  config: Record<string, unknown> | null | undefined,
  target?: SingleModelTarget,
  log?: Pick<ComboLogger, "debug"> | null
): Promise<number | undefined> {
  if (hasExplicitComboTargetTimeout(config)) return undefined;
  if (!target || !("provider" in target) || !target.provider) return undefined;
  const connectionTimeoutMs = await lookupConnectionDeclaredTimeoutMs(target.connectionId, log);
  if (connectionTimeoutMs !== undefined) return connectionTimeoutMs;
  return resolveRegistryDeclaredTimeoutMs(target.provider, target.modelStr);
}

/** Connection-level `providerSpecificData.timeoutMs`; a failed lookup only logs and yields undefined. */
async function lookupConnectionDeclaredTimeoutMs(
  connectionId: string | null | undefined,
  log?: Pick<ComboLogger, "debug"> | null
): Promise<number | undefined> {
  if (!connectionId) return undefined;
  try {
    const connection = await getCachedProviderConnectionById(connectionId);
    return resolveConnectionTimeoutMs(connection?.providerSpecificData);
  } catch (err) {
    log?.debug?.(
      "COMBO",
      `resolveDeclaredTargetBudgetMs connection lookup failed: ${
        err instanceof Error ? err.message : String(err)
      }`
    );
    return undefined;
  }
}

/** Registry per-model `timeoutMs`, then the provider-level one. */
function resolveRegistryDeclaredTimeoutMs(provider: string, modelStr: string): number | undefined {
  const modelId = parseModel(modelStr).model || modelStr;
  const modelTimeoutMs = getModelTimeoutMs(provider, modelId);
  if (typeof modelTimeoutMs === "number" && modelTimeoutMs > 0) return modelTimeoutMs;
  const providerTimeoutMs = getRegistryEntry(provider)?.timeoutMs;
  return typeof providerTimeoutMs === "number" && providerTimeoutMs > 0
    ? providerTimeoutMs
    : undefined;
}

/**
 * #10681 egress: every combo response carries the opaque trace id in an
 * `X-OmniRoute-Combo-Trace` header so a post-incident lookup of the ordered
 * per-target decisions is possible; the finalized summary is also emitted as
 * one metadata-only log line for durability across restarts.
 */
export async function handleComboChat(
  requested: HandleComboChatOptions,
  scheduleTime = Date.now()
): Promise<Response> {
  const projected = projectComboChatOptions(requested, scheduleTime);
  if (projected instanceof Response) return projected;
  const { options, hasScheduleExclusions } = projected;
  const comboInvocationId = (options.combo as { traceInvocationId?: unknown } | null | undefined)
    ?.traceInvocationId;
  const traceInvocationId =
    options.invocationId ??
    (typeof comboInvocationId === "string" && comboInvocationId.length > 0
      ? comboInvocationId
      : createInvocationId());
  // PROVIDER_SAFETY_STOPS_TERMINAL (#17049, default off): latch explicit provider safety
  // stops as terminal for this invocation. Off, the combo runs exactly as before.
  // Custom JSON API nodes: a marked business response is final, never replayed elsewhere.
  const inner = (opts: HandleComboChatOptions) =>
    runComboWithNoReplayLatch(opts, (latchedOptions) =>
      handleComboChatInner({ ...latchedOptions, scheduleTime, hasScheduleExclusions })
    );
  let response: Response;
  try {
    response = isProviderSafetyStopsEnabled()
      ? await runComboWithSafetyLatch(
          { ...options, invocationId: traceInvocationId },
          traceInvocationId,
          inner
        )
      : await inner({ ...options, invocationId: traceInvocationId });
  } catch (error) {
    // A combo that throws would otherwise leave its trace unfinished: terminal null reads as
    // "still running". Record it as a server error and keep the error moving to the caller.
    try {
      logComboTrace(options, traceInvocationId, 500);
    } catch {
      // Bookkeeping must never replace the error that is already on its way out.
    }
    throw error;
  }
  response.headers.set("X-OmniRoute-Combo-Trace", traceInvocationId);
  logComboTrace(options, traceInvocationId, response.status);
  return response;
}

function logComboTrace(options: HandleComboChatOptions, traceInvocationId: string, status: number) {
  const trace = getComboTrace(traceInvocationId);
  // A failed set can still retry; only the final response determines terminal status.
  finishComboTrace(traceInvocationId, {
    status,
    errorClass: trace?.terminal?.errorClass,
  });
  options.log.info(
    "COMBO",
    `combo trace ${traceInvocationId} terminal=${JSON.stringify(trace?.terminal ?? null)} decisions=${trace?.decisions.length ?? 0}`
  );
}

/** Database prices for family-recovery budgets, injected into combo/familyRecoveryBudget.ts. */
async function getSettingsPricing(provider: string, model: string) {
  const { getPricingForModel } = await import("@/lib/db/settings");
  return getPricingForModel(provider, model);
}

async function handleComboChatInner({
  body,
  combo,
  handleSingleModel: dispatchSingleModel,
  isModelAvailable,
  log,
  settings,
  allCombos,
  relayOptions,
  signal,
  apiKeyAllowedConnections = null,
  nesting = null,
  hiddenModelsByProvider,
  clientManagedResponsesContext = false,
  perTargetAdmission = null,
  deferContextOverflowWhenCompressible = false,
  compressionExclusions,
  disableFallbackCompression = false,
  sourceFormat = null,
  endpointPath = null,
  requestHeaders = null,
  invocationId,
  endpointCapability = "chat",
  scheduleTime = Date.now(),
  hasScheduleExclusions = false,
}: HandleComboChatOptions): Promise<Response> {
  hiddenModelsByProvider ??= await getHiddenChatModels();
  const handleSingleModel = withComboServiceTier(dispatchSingleModel, combo);
  const comboCtx = createComboContext({ body, combo, settings, relayOptions, log });
  const {
    strategy,
    relayConfig,
    resilienceSettings,
    universalHandoffConfig,
    effectiveSessionId,
    pinnedModel,
    pinnedModelUsedAtMs,
    pinnedModelSinceMs,
    clientRequestedStream,
    config: setupConfig,
    comboTargetTimeoutMs,
    reasoningTokenBufferEnabled,
  } = phaseComboSetup(comboCtx);
  body = comboCtx.body;
  const autoConfig = strategy === "auto" ? parseAutoConfig(combo, []) : null;
  const hasAccountPreferences = Object.keys(autoConfig?.accountPreferences ?? {}).length > 0;
  const config = accountPreferenceAttemptConfig(
    disableFallbackCompression ? { ...setupConfig, fallbackCompressionMode: "off" } : setupConfig,
    hasAccountPreferences
  );

  // #10681: opaque per-invocation decision trace (safe routing metadata only).
  const traceInvocationId = invocationId ?? createInvocationId();
  startComboTrace(traceInvocationId, { strategy, comboName: combo.name });

  const preContentTransportRecovery =
    clientRequestedStream && resilienceSettings.streamRecovery.enabled === true;
  const guardedHandleSingleModel: HandleSingleModel = preContentTransportRecovery
    ? async (...dispatchArgs) =>
        signal?.aborted
          ? errorResponse(499, "Client disconnected")
          : handleSingleModel(...dispatchArgs)
    : handleSingleModel;
  const handleSingleModelWithTimeout = buildTargetTimeoutRunner({
    handleSingleModel: guardedHandleSingleModel,
    comboTargetTimeoutMs,
    resolveTargetTimeoutMs: (target) =>
      resolveTargetTimeoutMsForTarget(
        config,
        strategy,
        resilienceSettings.comboCooldownWait,
        target,
        log
      ),
    resolveDeclaredTargetBudgetMs: (target) => resolveDeclaredTargetBudgetMs(config, target, log),
    log,
  });

  // Dispatch prelude: context-cache pin → fusion → chaos → pipeline → nested
  // combo-ref execute mode → round-robin. Each branch either owns the request or
  // falls through to the target iteration loop below. Implementations live in
  // combo/dispatchPrelude.ts; only the chaos + round-robin hand-offs are short
  // enough to stay inline.
  if (pinnedModel && !hasAccountPreferences) {
    const pinnedDispatch = await tryPinnedModelDispatch({
      body,
      combo,
      pinnedModel,
      pinnedModelUsedAtMs,
      pinnedModelSinceMs,
      allCombos,
      config,
      clientRequestedStream,
      handleSingleModelWithTimeout,
      log,
      hiddenModelsByProvider,
      preContentTransportRecovery: resilienceSettings.streamRecovery.enabled === true,
      enforceComboMembership: hasScheduleExclusions,
      signal,
    });
    if (pinnedDispatch) return pinnedDispatch;
  }

  const cfg = config as Record<string, unknown>;
  const fusionDispatch = await tryFusionDispatch({
    body,
    combo,
    cfg,
    config,
    strategy,
    allCombos,
    nesting,
    handleSingleModel,
    handleSingleModelWithTimeout,
    isModelAvailable,
    log,
    settings,
    relayOptions,
    signal,
    apiKeyAllowedConnections,
    hiddenModelsByProvider,
    perTargetAdmission,
    deferContextOverflowWhenCompressible,
    compressionExclusions,
    sourceFormat,
    endpointPath,
    requestHeaders,
    runCombo: (nestedOptions) =>
      handleComboChat(
        { ...nestedOptions, endpointCapability, disableFallbackCompression },
        scheduleTime
      ),
  });
  if (fusionDispatch) return fusionDispatch;

  // Chaos mode (parallel multi-model dispatch): detection + dispatch live in
  // chaosEngine.ts (dispatchChaosFromCombo), returning null when not chaos-enabled.
  // Chaos otherwise commits a synthetic SSE 200 before its panel returns headers.
  // Only with PROVIDER_SAFETY_STOPS_TERMINAL (#17049); off, chaos dispatch is unchanged.
  const chaosHeaders =
    body.stream === true && isProviderSafetyStopsEnabled()
      ? createChaosHeaderBarrier(handleSingleModelWithTimeout, perTargetAdmission, signal)
      : null;
  const chaosBudget = autoConfig && resolveCandidateBudget(autoConfig, relayOptions);
  const chaosDispatch = hasAccountPreferences
    ? null
    : dispatchChaosFromCombo({
        cfg,
        comboModels: resolveComboTargets(
          combo,
          allCombos,
          clampComboDepth(config.maxComboDepth),
          hiddenModelsByProvider
        ).map((target) => target.modelStr),
        comboName: combo.name,
        body,
        strictBudgetCap:
          chaosBudget?.budgetFallback === "strict" ? chaosBudget.budgetCap : undefined,
        handleSingleModel: chaosHeaders?.handleSingleModel ?? handleSingleModelWithTimeout,
        log,
        perTargetAdmission: chaosHeaders?.perTargetAdmission ?? perTargetAdmission,
      });
  if (chaosDispatch) {
    const response = await chaosDispatch;
    await chaosHeaders?.wait();
    return response;
  }

  const pipelineDispatch = hasAccountPreferences
    ? null
    : await tryPipelineDispatch({
        body,
        combo,
        config,
        strategy,
        settings,
        apiKeyAllowedConnections,
        allCombos,
        handleSingleModelWithTimeout,
        log,
        hiddenModelsByProvider,
      });
  if (pipelineDispatch) return pipelineDispatch;
  const runtimeUnitDispatch = await tryRuntimeUnitDispatch({
    invocationId: traceInvocationId,
    body,
    combo,
    config,
    strategy,
    allCombos,
    nesting,
    handleSingleModel,
    handleSingleModelWithTimeout,
    isModelAvailable,
    log,
    settings,
    resilienceSettings,
    relayOptions,
    signal,
    apiKeyAllowedConnections,
    hiddenModelsByProvider,
    perTargetAdmission,
    deferContextOverflowWhenCompressible,
    compressionExclusions,
    sourceFormat,
    endpointPath,
    requestHeaders,
    runCombo: (nestedOptions) =>
      handleComboChat(
        { ...nestedOptions, endpointCapability, disableFallbackCompression },
        scheduleTime
      ),
  });
  if (runtimeUnitDispatch) return runtimeUnitDispatch;

  let activeNativeTurnPin = clientManagedResponsesContext
    ? getNativeCodexTurnPin(body, combo.name)
    : null;
  let isAutoResuming = false;
  // An explicit exclusion must not silently move a stateful turn to another account.
  if (
    strategy === "auto" &&
    activeNativeTurnPin &&
    accountPreferenceRank(
      activeNativeTurnPin.connectionId,
      parseAutoConfig(combo, []).accountPreferences
    ) === 3
  ) {
    return errorResponse(
      503,
      "The account bound to this turn is excluded by this combo. Start a new turn or remove the exclusion."
    );
  }

  // Route new round-robin turns to the specialized handler. A native Codex
  // continuation with an established provider/account pin must use the common
  // target pipeline below so it cannot rotate between tool rounds.
  if (getStrategyTraits(strategy).usesRoundRobinLoop && !activeNativeTurnPin) {
    const { handleRoundRobinCombo } = await import("./combo/roundRobinCombo.ts");
    const heldAttempt: HeldTruncatedState = {};
    const roundRobinResponse = await handleRoundRobinCombo({
      body,
      combo,
      invocationId: traceInvocationId,
      handleSingleModel: handleSingleModelWithTimeout,
      isModelAvailable,
      log,
      settings,
      allCombos,
      signal,
      apiKeyAllowedConnections,
      hiddenModelsByProvider,
      clientManagedResponsesContext,
      deferContextOverflowWhenCompressible,
      compressionExclusions,
      sourceFormat,
      endpointPath,
      requestHeaders,
      relayOptions,
      perTargetAdmission,
      heldAttempt,
      scheduleTime,
    });
    return resolveHeldTruncatedResponse(heldAttempt, roundRobinResponse);
  }

  // Native Codex turns must stay on their pinned target, but a pre-content
  // stream failure is safe to retry because no output reached the client.
  // Keep set retries disabled while preserving same-target retries.
  const maxRetries = config.maxRetries ?? 1;
  const maxSetRetries = activeNativeTurnPin ? 0 : (config.maxSetRetries ?? 0);
  const setRetryDelayMs = resolveDelayMs(config.setRetryDelayMs, 2000);

  // Own the registration before resolution can create any candidate references.
  const _candidateToken = strategy === "auto" ? nextExecutionCandidateToken(true) : undefined;
  try {
    const targetResolution = await resolveComboTargetPipeline({
      candidateToken: _candidateToken,
      body,
      combo,
      strategy,
      config,
      settings,
      allCombos,
      relayOptions,
      signal,
      nativeTurnPin: activeNativeTurnPin,
      deferContextOverflowWhenCompressible,
      sourceFormat,
      apiKeyAllowedConnections,
      log,
      resilienceSettings,
      isModelAvailable,
      handleSingleModelWithTimeout,
      buildAutoCandidates,
      hiddenModelsByProvider,
      traceInvocationId,
    });
    if ("earlyResponse" in targetResolution) return targetResolution.earlyResponse;
    const {
      stickyWeightedLimit,
      getWeightedStepKeyForTarget,
      preScreenMap,
      compatRejectedTargets,
    } = targetResolution;
    const _sticky = targetResolution.sticky;
    let orderedTargets = targetResolution.orderedTargets;
    const quotaCutoffResetWindowConfig = resolveResetWindowConfig(
      config as Record<string, unknown>
    );

    let pinnedLockWaitMs = 0;
    let pinnedContextFallbackPool: ResolvedComboTarget[] = [];
    if (activeNativeTurnPin) {
      const activeConnections = (await getCachedProviderPoolConnections({
        provider: resolveProviderId(activeNativeTurnPin.provider),
        isActive: true,
      })) as Array<Record<string, unknown>>;
      const activeConnectionIds = activeConnections
        .map((connection) => String(connection.id))
        .filter((id) => !apiKeyAllowedConnections?.length || apiKeyAllowedConnections.includes(id));
      const pinnedTargets = applyNativeCodexTurnPin(
        orderedTargets,
        activeNativeTurnPin,
        activeConnectionIds
      );
      if (pinnedTargets.length === 0) {
        // Pinned model no longer exists in the combo — release pin and fall through
        // to full combo routing so the turn can continue with a healthy model.
        releaseNativeCodexTurnPin(body as Record<string, unknown>, combo.name);
        log.warn(
          "COMBO",
          `Native Codex turn pin released: pinned model ${activeNativeTurnPin.modelStr} no longer in combo; falling back to full combo routing`
        );
      } else {
        const resumePin = activeNativeTurnPin; // narrowed non-null here; the closure loses it
        const evaluateAutoResume = () =>
          canAutoResumeNativeCodexTurn({
            body: body as Record<string, unknown>,
            comboName: combo.name,
            activePin: resumePin,
            allTargets: orderedTargets,
            resilienceSettings,
            quotaCutoffResetWindowConfig,
            isModelAvailable,
            log,
          });
        const pinCheck = await resolvePinnedTurnUnusable(
          {
            pinnedTargets,
            resilienceSettings,
            quotaCutoffResetWindowConfig,
            comboName: combo.name,
            body: body as Record<string, unknown>,
            log,
            isModelAvailable,
          },
          evaluateAutoResume
        );
        if (pinCheck.unusable) {
          const autoResumeEligibility = pinCheck.decision ?? (await evaluateAutoResume());

          if (autoResumeEligibility.eligible === true) {
            const selectedAlternate = autoResumeEligibility.selectedTarget;
            log.info(
              "COMBO",
              `Native Codex auto-resume eligible: previous provider/model=${activeNativeTurnPin.provider}/${activeNativeTurnPin.modelStr}, previous logical turn generation=${autoResumeEligibility.previousPin.generation ?? 0}, reason=model_scoped_unavailable`
            );
            log.info(
              "COMBO",
              `Native Codex auto-resume started: previous provider/model=${activeNativeTurnPin.provider}/${activeNativeTurnPin.modelStr}, target provider/model=${selectedAlternate.provider}/${selectedAlternate.modelStr}, target generation=${autoResumeEligibility.nextGeneration}`
            );
            const alternateTargets = orderedTargets.filter(
              (t) =>
                t.modelStr === selectedAlternate.modelStr &&
                t.provider === selectedAlternate.provider
            );
            orderedTargets = alternateTargets;
            activeNativeTurnPin = null;
            isAutoResuming = true;
          } else if (NATIVE_CODEX_AUTO_RESUME_UNSAFE_REASONS.has(autoResumeEligibility.reason)) {
            const retryResponse = createPinnedModelRetryResponse(pinnedTargets);
            if (retryResponse) {
              targetResolution.quotaShareRelease?.();
              log.warn("COMBO", "Pinned model temporarily unavailable; preserving turn for retry");
              return retryResponse;
            }
            // These specific rejection reasons mean the turn carries state (pending
            // tool calls, opaque provider-specific continuation state) or has
            // already exhausted its resume budget, so handing it to an untested
            // alternate model via natural combo routing (#13564's plain fallback)
            // would be unsafe or would violate #13180's "at most one auto-resume
            // per logical turn" bound. Terminate instead of falling through.
            targetResolution.quotaShareRelease?.();
            log.warn(
              "COMBO",
              `Native Codex turn cannot continue: pinned model ${activeNativeTurnPin.modelStr} is unavailable (model-scoped); auto-resume rejected (${autoResumeEligibility.reason}); model lock: ${describePinnedTargetsLock(pinnedTargets)}; preserving turn pin and terminating turn`
            );
            return createPinnedModelUnavailableResponse();
          } else {
            // Every other rejection reason (e.g. the request body does not carry
            // the Responses-API `input`/`messages` shape #13180's eligibility
            // check needs) means auto-resume simply cannot be evaluated — it says
            // nothing about the request being unsafe. Fall back to the plain
            // release-and-route-naturally behavior (#13564) so non-native-turn or
            // legacy-shaped Codex requests keep working exactly as before #13180.
            releaseNativeCodexTurnPin(body as Record<string, unknown>, combo.name);
            log.warn(
              "COMBO",
              `Native Codex turn pin released: pinned model ${activeNativeTurnPin.modelStr} model-scoped unavailable; auto-resume not eligible (${autoResumeEligibility.reason}); falling back to full combo routing`
            );
          }
        } else {
          pinnedContextFallbackPool = orderedTargets;
          orderedTargets = pinnedTargets;
          log.info(
            "COMBO",
            `Native Codex turn pinned to ${activeNativeTurnPin.modelStr} on connection ${activeNativeTurnPin.connectionId.slice(0, 8)}`
          );
          pinnedLockWaitMs = resolvePinnedTargetsLockWaitMs(pinnedTargets, resilienceSettings);
          if (pinnedLockWaitMs > 0) {
            log.info(
              "COMBO",
              `Native Codex turn pin: ${activeNativeTurnPin.modelStr} has a short transient lockout — waiting ${Math.ceil(pinnedLockWaitMs / 1000)}s before dispatch instead of terminating the turn`
            );
            const completed = await waitForCooldownAwareRetry(
              pinnedLockWaitMs + PINNED_LOCK_WAIT_SLACK_MS,
              signal
            );
            if (!completed) {
              targetResolution.quotaShareRelease?.();
              return errorResponse(499, "Request aborted");
            }
          }
        }
      }
    }

    // #5923 (Finding #4) — reset-window config for the shared per-target quota-
    // exhaustion cutoff below. The "auto" strategy already applies its own cutoff
    // via buildAutoCandidates/routableCandidates, so this only affects the other
    // 16 strategies (priority, weighted, etc.) that funnel through executeTarget.
    // (provider/model ids only) so a terminal combo failure can report the attempt
    // sequence alongside pool size + exhaustion reasons. Accumulates across set retries.
    const comboAttemptOrder: Array<{ provider: string; model: string }> = [];

    if (orderedTargets.length === 0) {
      // Surface a recovery hint + auto-clear the session pin after enough consecutive
      // no-target failures (silent-stop fix). Threshold of 3 prevents a one-off account
      // wipe from destroying the prompt-cache pin benefit on the next request.
      recordComboFailure(effectiveSessionId, combo.name);
      // #11371: same early-exit release as the pinned-turn path above.
      targetResolution.quotaShareRelease?.();
      // #23108: same client-visible 404; a protected parent reads it as quota exhaustion
      // only when spent quota emptied the pool.
      return withQuotaExhaustionClassification(
        errorResponseWithComboDiagnostics(
          404,
          "This model has no executable targets",
          {
            poolSize: 0,
            attempted: 0,
            excluded: [],
            attemptOrder: [],
            terminalReason: "no_executable_targets",
            recovery: buildRecoveryHint("no_executable_targets"),
          },
          { code: "model_not_found", type: "invalid_request_error" }
        ),
        targetResolution.emptyPoolQuotaExhausted
      );
    }

    if (!hasAccountPreferences)
      scheduleShadowRouting(
        combo,
        config,
        body,
        resolveShadowTargets(combo, config, allCombos, hiddenModelsByProvider, scheduleTime),
        handleSingleModel,
        isModelAvailable,
        strategy,
        log
      );

    const comboCooldownWaitEnabled = isComboCooldownWaitEligible(
      strategy,
      resilienceSettings.comboCooldownWait,
      config
    );
    const comboCooldownAttempt = { current: pinnedLockWaitMs > 0 ? 1 : 0 };
    const comboCooldownBudgetLeftMs = {
      current: Math.max(
        0,
        resilienceSettings.comboCooldownWait.budgetMs -
          (pinnedLockWaitMs > 0 ? pinnedLockWaitMs + PINNED_LOCK_WAIT_SLACK_MS : 0)
      ),
    };
    const comboTimeoutMs = config.comboTimeoutMs || 0;
    const comboStartTime = Date.now();

    const state: AttemptLoopState = {
      orderedTargets,
      fallbackCount: 0,
      deadlineFailures: 0,
      recordedAttempts: 0,
      comboErrors: [],
      lastError: null,
      lastStatus: null,
      earliestRetryAfter: null,
      comboExpired: false,
      exhaustedProviders: new Set(),
      exhaustedConnections: new Set(),
      transientRateLimitedProviders: new Set(),
      abortControllers: new Map(),
      dispatchedTargets: new Set(),
      targetFailureTrust: new Map(),
      comboAttemptOrder,
      skippedForCircuitOpen: false,
      earliestCircuitOpenRetryMs: 0,
      globalAttempts: 0,
      observedFailure: false,
      allObservedFailuresQuota: true,
      requestScopedFailureSeen: false,
      observeFailure(quotaExhausted, targetExecutionKey) {
        this.observedFailure = true;
        this.allObservedFailuresQuota &&= quotaExhausted;
        if (!targetExecutionKey) return;
        const trust = this.targetFailureTrust.get(targetExecutionKey) ?? {
          observedFailure: false,
          allObservedFailuresQuota: true,
        };
        trust.observedFailure = true;
        trust.allObservedFailuresQuota &&= quotaExhausted;
        this.targetFailureTrust.set(targetExecutionKey, trust);
      },
    };

    const deps: AttemptLoopDeps = {
      strategy,
      combo,
      config: config as AttemptLoopDeps["config"],
      log,
      settings: settings ?? null,
      resilienceSettings,
      sticky: _sticky,
      effectiveSessionId,
      preScreenMap,
      quotaCutoffResetWindowConfig,
      maxRetries,
      traceInvocationId,
      clientRequestedStream,
      handleSingleModelWithTimeout,
      requestHeaders,
      isModelAvailable,
      perTargetAdmission,
      signal,
      body: body as Record<string, unknown>,
      startTime: comboStartTime,
      releaseStickyPinOnFailure,
      clearStaleLKGP,
      clientManagedResponsesContext,
      nativeCodexAutoResume: isAutoResuming,
      reasoningTokenBufferEnabled,
      stickyWeightedLimit,
      getWeightedStepKeyForTarget,
      universalHandoffConfig,
      sourceFormat,
      relayOptions,
      relayConfig,
    };

    const extra = {
      maxSetRetries,
      setRetryDelayMs,
      comboTimeoutMs,
      comboStartTime,
      comboCooldownWaitEnabled,
      comboCooldownAttempt,
      comboCooldownBudgetLeftMs,
      evaluateGates: evaluateExecuteTargetGates,
      executeAttempt: executeTargetAttempt,
      compatRejectedTargets,
    };

    // FASE 2.1: acquire the per-connection concurrency slot for the selected
    // quota-share target once, around the whole dispatch (including any
    // cooldown-aware re-dispatch), so concurrent requests to one subscription
    // account are serialized through the connection's max_concurrent ceiling. The
    // cap is read fresh from the selected connection; a null cap (no limit) or a
    // saturated queue is a no-op (fail-open). Released in the finally below.
    let quotaShareConcurrencyRelease: (() => void) | null = null;
    const qsConnectionId = orderedTargets[0]?.connectionId;
    const qsLimitEnabled = resilienceSettings.quotaShareConcurrencyLimit.enabled;
    if (getStrategyTraits(strategy).quotaShareConcurrencySlot && qsLimitEnabled && qsConnectionId) {
      const qsCap = await lookupPositiveCap(qsConnectionId);
      quotaShareConcurrencyRelease = await acquireQuotaShareConcurrencySlot(
        orderedTargets[0],
        qsCap,
        {
          queueTimeoutMs: config.queueTimeoutMs ?? 30000,
          maxQueueSize: resolveComboQueueDepth(config),
        },
        log
      );
    }

    try {
      return resolveHeldTruncatedResponse(
        state,
        await withComboFamilyBudget(
          targetResolution.familyRecoveryBudget,
          async () => {
            const response = await dispatchWithCooldownRetry({ state, deps, extra });
            const pin = activeNativeTurnPin;
            if (!pin || !pinnedContextFallbackPool.length || response.status !== 400) {
              return response;
            }

            const { message, errorCode, errorType } = await parseUpstreamError(response.clone());
            if (!isContextLengthRejection(response.status, message, errorCode, errorType)) {
              return response;
            }

            // Use only the pool already admitted and ranked by the requested combo.
            const failedLimit = resolveTargetKnownContextLimit(pin);
            const inputTokens = extractEstimatedInputTokensFromOverflowText(message);
            const alternates = pinnedContextFallbackPool.filter(
              (target) =>
                (target.modelStr !== pin.modelStr || target.provider !== pin.provider) &&
                isContextFallbackCostEligible(combo.name, target) &&
                candidateMayAccept(resolveTargetKnownContextLimit(target), failedLimit, inputTokens)
            );
            const resume = await canAutoResumeNativeCodexTurn({
              body: deps.body,
              comboName: combo.name,
              activePin: pin,
              allTargets: alternates,
              resilienceSettings,
              quotaCutoffResetWindowConfig,
              isModelAvailable,
              log,
            });
            if (!resume.eligible) return response;
            if (signal?.aborted) {
              void response.body?.cancel().catch(() => {});
              return errorResponse(499, "Request aborted");
            }

            log.info(
              "COMBO",
              `Native Codex turn pin overflowed on ${pin.modelStr}; trying eligible combo targets`
            );
            state.orderedTargets = alternates;
            const attemptsBeforeFallback = state.comboAttemptOrder.length;
            const fallback = await dispatchWithCooldownRetry({
              state,
              deps: {
                ...deps,
                config: { ...deps.config, hedging: false },
                nativeCodexAutoResume: true,
                fallbackOffset: state.fallbackCount + 1,
              },
              extra: { ...extra, compatRejectedTargets: [] },
            });
            if (
              !fallback.ok &&
              fallback.status !== 499 &&
              state.comboAttemptOrder.length === attemptsBeforeFallback
            ) {
              void fallback.body?.cancel().catch(() => {});
              return response;
            }
            void response.body?.cancel().catch(() => {});
            return fallback;
          },
          getSettingsPricing,
          combo.name === "auto/cheap" || pinnedContextFallbackPool.length > 0
        )
      );
    } finally {
      quotaShareConcurrencyRelease?.();
      // #11371: release the in-flight slot quota-share ordering reserved for its
      // winner — the counter must not leak monotonically upward across requests.
      targetResolution.quotaShareRelease?.();
    }
  } finally {
    _unregisterExecutionCandidates([_candidateToken]);
  }
}
