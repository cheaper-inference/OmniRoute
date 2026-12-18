/**
 * Combo dispatch prelude — the branches `handleComboChat` evaluates BEFORE it
 * falls through to target resolution and the sequential attempt loop.
 *
 * Each `try*Dispatch` helper returns a `Response` when it owns the request, or
 * `null` to fall through to the next branch (and ultimately to the normal combo
 * machinery). The branches live here because none of them iterate targets in
 * priority order or need the failover/retry/credential-gate machinery that
 * follows — they either short-circuit to one model (context-cache pin), fan out
 * and synthesize (fusion), thread output → input (pipeline), or dispatch
 * pre-resolved runtime units (nested combo-refs in `execute` mode).
 *
 * Extracted from combo.ts as a pure move (#3501). No behaviour change.
 */
import { cloneForQuality } from "./preContentTransportFailure.ts";
import { getCachedProviderPoolConnections } from "../providerConnectionPool.ts";
import { isModelLocked } from "../accountFallback.ts";
import { normalizeRoutingStrategy } from "../../../src/shared/constants/routingStrategies.ts";
import { getCircuitBreaker } from "../../../src/shared/utils/circuitBreaker";
import { fisherYatesShuffle, getNextFromDeck } from "../../../src/shared/utils/shuffleDeck";
import { handleFusionChat, type FusionTuning } from "../fusion.ts";
import { handleAgenticPipelineChat, type AgenticOrchestrationConfig } from "../agenticPipeline.ts";
import { getResolvedModelCapabilities } from "../modelCapabilities.ts";
import { hasMediaRequirements, nonImageMediaFailures } from "./mediaCompatibility.ts";
import { errorResponse, errorResponseWithComboDiagnostics } from "../../utils/error.ts";
import { parseModel } from "../model.ts";
import { handlePipelineChat, type PipelineStep } from "../pipeline.ts";
import {
  resolveOrderedComboQueueTimeoutMs,
  resolvePinnedComboQueueDepth,
  type resolveComboSetupConfig,
} from "../comboConfig.ts";
import { dispatchWithAccountQueueTurn, type AccountQueueTurn } from "./accountQueueTurn.ts";
import {
  PINNED_CONCURRENCY_TURN_TARGET,
  acquireTargetConcurrencyTurn,
  getTargetPoolFullReason,
  resolveTargetConcurrencyCandidates,
} from "./concurrencySpillover.ts";
import {
  clampComboDepth,
  clampGlobalAttempts,
  resolveDelayMs,
  isLocalProcessPressureResponse,
} from "./comboPredicates.ts";
import { readAttemptFailure } from "./attemptFailure.ts";
import {
  deriveRequestCompatibilityRequirements,
  isVisionIncompatibleTarget,
  resolveComboRuntimeUnits,
  resolveComboTargets,
} from "./comboStructure.ts";
import { isComboModelVisible } from "./comboVisibility.ts";
import { buildFusionHandleSingleModel, extractFusionPanelSpec } from "./fusionPanel.ts";
import { expandTargetsForAllStrategies } from "./connectionAwareExpansion.ts";
import { buildAllTargetsCoolingDownResponse, type PreDispatchExclusion } from "./pinRecovery.ts";
import {
  expandComboSystemPromptIfPresent,
  resolveTargetFingerprint,
} from "../comboAgentMiddleware.ts";
import {
  clampStickyWeightedTargetLimit,
  getStickyRoundRobinStartIndex,
  getStickyWeightedExecutionKey,
  recordStickyRoundRobinSuccess,
  recordStickyWeightedSuccess,
  resolveComboStickyRoundRobinLimit,
  rrCounters,
} from "./rrState.ts";
import { executeRuntimeUnitCombo } from "./runtimeUnits.ts";
import { resolveOccupancySessionKey } from "./promptCacheAffinity.ts";
import { orderJevRuntimeUnits } from "./jevRuntimeUnits.ts";
import type { JevResilienceSettings } from "./jevBlockChecker.ts";
import {
  releaseQualityClone,
  releaseRejectedQualityResponse,
  validateResponseQuality,
} from "./validateQuality.ts";
import { isTrustedEmptyTurn } from "./emptyTurnTrust.ts";
import { AGENTIC_STALL_COMBO_REASON, isAgenticStallComboAttempt } from "./agenticStallFailover.ts";
import { getStrategyTraits } from "./strategyRegistry.ts";
import type {
  ComboCollectionLike,
  ComboLike,
  ComboLogger,
  ComboNestingContext,
  HandleComboChatOptions,
  HandleSingleModel,
  IsModelAvailable,
  HiddenModelsByProvider,
  NestedComboMode,
  ResolvedComboTarget,
  ResolvedComboUnit,
  SingleModelTarget,
} from "./types.ts";
import type { PerTargetAdmissionHook } from "../admission/types.ts";

type ComboSetupConfig = ReturnType<typeof resolveComboSetupConfig>;
type RunCombo = (options: HandleComboChatOptions) => Promise<Response>;

/**
 * The subset of handleComboChat's own arguments that a recursing branch has to
 * hand back to it when it dispatches a nested combo-ref.
 */
type PreludeBaseOptionArgs = {
  invocationId?: string;
  body: Record<string, unknown>;
  combo: ComboLike;
  handleSingleModel: HandleSingleModel;
  isModelAvailable?: IsModelAvailable;
  log: ComboLogger;
  settings?: Record<string, unknown> | null;
  allCombos?: ComboCollectionLike;
  relayOptions?: HandleComboChatOptions["relayOptions"];
  signal?: AbortSignal | null;
  apiKeyAllowedConnections?: string[] | null;
  hiddenModelsByProvider?: HiddenModelsByProvider;
  clientManagedResponsesContext?: boolean;
  /** #9654 Wave 2: per-target lane-aware admission probe (see HandleComboChatOptions). */
  perTargetAdmission?: PerTargetAdmissionHook | null;
  /** #10225 — defer the hard context-overflow preflight when compression is enabled. */
  deferContextOverflowWhenCompressible?: boolean;
  /** Server-side compression exclusions (#8034). */
  compressionExclusions?: import("../compression/exclusions.ts").CompressionExclusions;
  /** #10503 — request-shape facts for the target-aware deferral check (see knownContextOverflow.ts). */
  sourceFormat?: string | null;
  endpointPath?: string | null;
  requestHeaders?: Headers | Record<string, unknown> | null;
};

/** Rebuild handleComboChat's option bag verbatim for a recursive dispatch. */
function buildBaseOptions(a: PreludeBaseOptionArgs): HandleComboChatOptions {
  return {
    body: a.body,
    combo: a.combo,
    handleSingleModel: a.handleSingleModel,
    isModelAvailable: a.isModelAvailable,
    log: a.log,
    settings: a.settings,
    allCombos: a.allCombos,
    relayOptions: a.relayOptions,
    signal: a.signal,
    apiKeyAllowedConnections: a.apiKeyAllowedConnections,
    hiddenModelsByProvider: a.hiddenModelsByProvider,
    invocationId: a.invocationId,
    clientManagedResponsesContext: a.clientManagedResponsesContext,
    perTargetAdmission: a.perTargetAdmission,
    deferContextOverflowWhenCompressible: a.deferContextOverflowWhenCompressible,
    compressionExclusions: a.compressionExclusions,
    sourceFormat: a.sourceFormat,
    endpointPath: a.endpointPath,
    requestHeaders: a.requestHeaders,
  };
}

const TERMINAL_PIN_STATUSES = new Set(["credits_exhausted", "banned", "expired"]);

/**
 * Pure decision: should a context-cache pin be DROPPED because its provider has
 * DURABLY fallen? A ccp pin keeps the prompt cache warm by bypassing the combo
 * strategy — but if the pinned provider is dead (credits exhausted / banned /
 * expired, circuit-open, repeated failures, or a long rate-limit) honoring the
 * pin pounds a dead account forever with no failover (laila throttle + credits
 * incidents, 2026-06-22). A brief transient cooldown is tolerated (pin kept) so
 * an unstable provider does not churn the pin every turn. Connection-level
 * `backoffLevel` already resets on success, so `backoffLevel >= K` ≈ K
 * consecutive failures — no per-session counter needed.
 *
 * Returns true ⇒ drop the pin and use the strategy. Pure + unit-testable.
 */
export function pinIsDurablyUnhealthy(
  circuitState: string | undefined,
  connections: Array<{
    testStatus?: string | null;
    backoffLevel?: number | null;
    rateLimitedUntil?: string | null;
  }>,
  now: number,
  opts: { backoffLevel?: number; graceMs?: number } = {}
): boolean {
  if (circuitState === "OPEN") return true;
  if (!Array.isArray(connections) || connections.length === 0) return true;
  const backoffThreshold = opts.backoffLevel ?? Number(process.env.PIN_DROP_BACKOFF_LEVEL || "2");
  const graceMs = opts.graceMs ?? Number(process.env.PIN_DROP_GRACE_MS || "20000");
  // The pin survives as long as AT LEAST ONE connection is healthy or only
  // briefly cooling down — failover only when every connection is durably down.
  const anyUsable = connections.some((c) => {
    const status = typeof c.testStatus === "string" ? c.testStatus : "";
    if (TERMINAL_PIN_STATUSES.has(status)) return false;
    if (Number(c.backoffLevel ?? 0) >= backoffThreshold) return false;
    const rl = c.rateLimitedUntil ? new Date(String(c.rateLimitedUntil)).getTime() : 0;
    if (Number.isFinite(rl) && rl - now > graceMs) return false;
    return true;
  });
  return !anyUsable;
}

/**
 * Async wrapper: resolve the pinned model's provider, read its circuit state and
 * active connections, and decide via {@link pinIsDurablyUnhealthy}. Fail-open
 * (return false) on any error so a lookup bug never drops a healthy pin.
 */
async function isPinnedModelDurablyUnhealthy(
  pinnedModel: string,
  boundConnectionIds?: readonly string[] | null
): Promise<boolean> {
  try {
    const provider = parseModel(pinnedModel).provider;
    if (!provider) return false;
    const circuitState = getCircuitBreaker(provider)?.getStatus?.()?.state;
    let connections = (await getCachedProviderPoolConnections({
      provider,
      isActive: true,
    })) as Array<{
      id?: string | null;
      testStatus?: string | null;
      backoffLevel?: number | null;
      rateLimitedUntil?: string | null;
    }>;
    // A pin bound to specific account(s) can only be served by those: judge the
    // pool the pin can actually use, not the whole provider. Otherwise a healthy
    // sibling account keeps a dead bound pin alive and every turn dead-ends in
    // the pinned dispatch (402 from handleNoCredentials) despite available
    // fallback targets. A bound id missing from the active pool counts as dead.
    if (Array.isArray(boundConnectionIds) && boundConnectionIds.length > 0) {
      const bound = new Set(boundConnectionIds);
      connections = connections.filter((c) => typeof c.id === "string" && bound.has(c.id));
    }
    return pinIsDurablyUnhealthy(circuitState, connections || [], Date.now());
  } catch {
    return false;
  }
}

const ORDERED_PIN_STRATEGIES = new Set(["priority", "fill-first"]);

// OpenAI in-memory prompt caching keeps a prefix for 5-10 minutes of inactivity; requests can
// opt into 24h retention with `prompt_cache_retention`. Anthropic's default (5 minutes) is shorter.
const PIN_CACHE_IDLE_RETENTION_MS = 10 * 60_000;
const PIN_CACHE_EXTENDED_RETENTION_MS = 24 * 60 * 60_000;
// Ceiling on how long a session may stay pinned to a fallback while a higher-priority target is
// ready, however warm the cache is: a busy session never idles past the window above, so without
// this it would stay on the (often paid) fallback for good.
export const PIN_FALLBACK_MAX_DWELL_MS = 30 * 60_000;

/**
 * Pure decision: has the provider-side prompt cache behind a pin expired? An unknown last-use
 * time counts as warm, so the cache is never given up on a guess.
 */
export function pinCacheExpired(
  body: Record<string, unknown> | null | undefined,
  pinnedModelUsedAtMs: number | null | undefined,
  now: number
): boolean {
  if (typeof pinnedModelUsedAtMs !== "number" || !Number.isFinite(pinnedModelUsedAtMs)) {
    return false;
  }
  const retentionMs =
    body?.prompt_cache_retention === "24h"
      ? PIN_CACHE_EXTENDED_RETENTION_MS
      : PIN_CACHE_IDLE_RETENTION_MS;
  return now - pinnedModelUsedAtMs > retentionMs;
}

/**
 * Pure decision: has the session been on its pinned fallback longer than
 * {@link PIN_FALLBACK_MAX_DWELL_MS}? An unknown start counts as within the ceiling.
 */
export function pinFallbackDwellExceeded(
  pinnedModelSinceMs: number | null | undefined,
  now: number
): boolean {
  if (typeof pinnedModelSinceMs !== "number" || !Number.isFinite(pinnedModelSinceMs)) return false;
  return now - pinnedModelSinceMs > PIN_FALLBACK_MAX_DWELL_MS;
}

/**
 * Pure decision: can this pool serve a request right now? Stricter than
 * {@link pinIsDurablyUnhealthy}: any active cooldown or backoff counts as not ready, so a
 * pin is only moved off a fallback when the higher-priority target is fully recovered.
 */
export function connectionsReadyNow(
  circuitState: string | undefined,
  connections: Array<{
    testStatus?: string | null;
    backoffLevel?: number | null;
    rateLimitedUntil?: string | null;
  }>,
  now: number
): boolean {
  if (circuitState === "OPEN") return false;
  return connections.some((c) => {
    const status = typeof c.testStatus === "string" ? c.testStatus : "";
    if (TERMINAL_PIN_STATUSES.has(status)) return false;
    if (Number(c.backoffLevel ?? 0) > 0) return false;
    const rl = c.rateLimitedUntil ? new Date(String(c.rateLimitedUntil)).getTime() : 0;
    return !(Number.isFinite(rl) && rl > now);
  });
}

function filterConnectionsByIds<T extends { id?: string | null }>(
  connections: T[],
  allowedIds?: readonly string[] | null
): T[] {
  if (!Array.isArray(allowedIds) || allowedIds.length === 0) return connections;
  const allowed = new Set(allowedIds);
  return connections.filter((c) => typeof c.id === "string" && allowed.has(c.id));
}

async function isHigherPriorityTargetReady(
  target: Pick<ResolvedComboTarget, "modelStr" | "connectionId" | "allowedConnectionIds">,
  apiKeyAllowedConnections?: readonly string[] | null
): Promise<boolean> {
  const { provider, model } = parseModel(target.modelStr);
  if (!provider) return false;
  const { allowedConnectionIds } = resolvePinnedConnectionBinding([target], target.modelStr);
  const rawConnections = (await getCachedProviderPoolConnections({
    provider,
    isActive: true,
  })) as Array<{
    id?: string | null;
    testStatus?: string | null;
    backoffLevel?: number | null;
    rateLimitedUntil?: string | null;
  }>;
  let connections = filterConnectionsByIds(rawConnections || [], allowedConnectionIds);
  connections = filterConnectionsByIds(connections, apiKeyAllowedConnections);
  connections = connections.filter(
    (c) => !(typeof c.id === "string" && isModelLocked(provider, c.id, model))
  );
  const now = Date.now();
  const circuitState = getCircuitBreaker(provider)?.getStatus?.()?.state;
  const readyConnections = connections.filter((c) => connectionsReadyNow(circuitState, [c], now));
  if (readyConnections.length === 0) return false;
  const readyConnectionIds = readyConnections
    .map((c) => (typeof c.id === "string" ? c.id.trim() : ""))
    .filter((id) => id.length > 0);
  const pool = await resolveTargetConcurrencyCandidates({
    provider,
    connectionId: target.connectionId,
    allowedConnectionIds: readyConnectionIds.length > 0 ? readyConnectionIds : allowedConnectionIds,
    apiKeyAllowedConnections,
    model,
    allowRateLimitedConnection: false,
  });
  return !(pool.gated && getTargetPoolFullReason(pool.candidates) !== null);
}

/**
 * In an operator-ordered combo the pin records whichever target served the last turn. When
 * that was a fallback (the primary was rate limited for one turn), honoring the pin keeps the
 * session on the fallback for good, even after the primary recovers. Returns the first
 * higher-priority target that is ready again, or null when the pin should stand.
 */
async function findReadyHigherPriorityTarget(
  comboTargets: ReadonlyArray<
    Pick<ResolvedComboTarget, "modelStr" | "connectionId" | "allowedConnectionIds">
  >,
  pinnedModel: string,
  apiKeyAllowedConnections?: readonly string[] | null
): Promise<string | null> {
  const pinIndex = comboTargets.findIndex((t) => t.modelStr === pinnedModel);
  if (pinIndex <= 0) return null;
  for (const target of comboTargets.slice(0, pinIndex)) {
    try {
      if (await isHigherPriorityTargetReady(target, apiKeyAllowedConnections)) {
        return target.modelStr;
      }
    } catch {
      continue;
    }
  }
  return null;
}

function shouldCheckHigherPriorityTargets(
  combo: ComboLike,
  body: Record<string, unknown>,
  pinnedModelUsedAtMs: number | null | undefined,
  pinnedModelSinceMs: number | null | undefined
): boolean {
  if (!ORDERED_PIN_STRATEGIES.has(normalizeRoutingStrategy(combo.strategy || "priority"))) {
    return false;
  }
  return (
    pinCacheExpired(body, pinnedModelUsedAtMs, Date.now()) ||
    pinFallbackDwellExceeded(pinnedModelSinceMs, Date.now())
  );
}

async function releaseFallbackPinIfTargetReady(
  comboTargets: readonly ResolvedComboTarget[],
  pinnedModel: string,
  log: ComboLogger,
  apiKeyAllowedConnections?: readonly string[] | null
): Promise<boolean> {
  const preferred = await findReadyHigherPriorityTarget(
    comboTargets,
    pinnedModel,
    apiKeyAllowedConnections
  );
  if (!preferred) return false;

  log.info(
    "COMBO",
    `Context pin ${pinnedModel} is a fallback whose prompt cache has expired or whose dwell ceiling passed, and ${preferred} is ready; following the combo order`
  );
  return true;
}

export function normalizeNestedComboMode(value: unknown): NestedComboMode {
  return value === "execute" ? "execute" : "flatten";
}

export function buildDefaultNesting(
  nesting: ComboNestingContext | null | undefined,
  comboName: string,
  config: ComboSetupConfig
): ComboNestingContext {
  return (
    nesting || {
      depth: 0,
      maxDepth: clampComboDepth(config.maxComboDepth),
      visitedComboNames: [comboName],
      rootComboName: comboName,
      // #11134: honor the operator-configured shared budget (clamped to the
      // hard cap) instead of the hardcoded MAX_GLOBAL_ATTEMPTS.
      attemptBudget: { count: 0, limit: clampGlobalAttempts(config.maxGlobalAttempts) },
    }
  );
}

/** True once the client went away while pre-content transport recovery is in charge. */
function recoveryAborted(recovery: boolean | undefined, signal?: AbortSignal | null): boolean {
  return recovery === true && signal?.aborted === true;
}

/**
 * Decide whether the honored pin's response is good enough to return as-is.
 * Returns the response to serve it, or null to fall through to the combo
 * strategy (200-but-empty, or a transient upstream status worth failing over).
 */
async function evaluatePinnedResponse(args: {
  body: Record<string, unknown>;
  pinnedResult: Response;
  pinnedModel: string;
  hasOtherTargets: boolean;
  clientRequestedStream: boolean;
  config: ComboSetupConfig;
  log: ComboLogger;
  preContentTransportRecovery?: boolean;
  signal?: AbortSignal | null;
}): Promise<Response | null> {
  const {
    body,
    pinnedResult,
    pinnedModel,
    hasOtherTargets,
    clientRequestedStream,
    config,
    log,
    preContentTransportRecovery,
    signal,
  } = args;
  if (pinnedResult.ok) {
    const pinnedClone = cloneForQuality(pinnedResult);
    const pinnedQuality = await validateResponseQuality(
      pinnedClone,
      clientRequestedStream,
      log,
      config.responseValidation,
      preContentTransportRecovery ? signal : null,
      await isTrustedEmptyTurn(parseModel(pinnedModel).provider, pinnedResult),
      preContentTransportRecovery
    );
    releaseQualityClone(pinnedClone, pinnedResult, pinnedQuality);
    if (recoveryAborted(preContentTransportRecovery, signal)) {
      void pinnedQuality.clonedResponse?.body?.cancel().catch(() => {});
      releaseRejectedQualityResponse(pinnedClone, pinnedResult);
      return errorResponse(499, "Client disconnected");
    }
    // #13954 (opt-in): a stalled pin gives the turn back to the combo strategy.
    const pinnedStalled =
      pinnedQuality.valid &&
      (await isAgenticStallComboAttempt({
        body,
        result: pinnedResult,
        modelStr: pinnedModel,
        hasNextTarget: hasOtherTargets,
        log,
      }));
    if (pinnedQuality.valid && !pinnedStalled) return pinnedResult;
    releaseRejectedQualityResponse(pinnedClone, pinnedResult);
    log.warn(
      "COMBO",
      `Pinned model ${pinnedModel} returned 200 but ${pinnedStalled ? AGENTIC_STALL_COMBO_REASON : `failed quality check: ${pinnedQuality.reason}`}, falling through to combo retry/fallback`
    );
    return null;
  }
  if (
    pinnedResult.status === 503 &&
    isLocalProcessPressureResponse(pinnedResult, (await readAttemptFailure(pinnedResult)).errorBody)
  )
    return pinnedResult;
  const pinnedStatus = pinnedResult.status || 500;
  // 402 must fall through like 401: handleNoCredentials() surfaces a
  // credits-exhausted account as 402 (#12441 kept 401 for expired/banned), and
  // the pinned dispatch is bound to the member's account(s) — returning 402
  // as-is would fail every following turn of the session while the combo loop
  // would skip the exhausted account and serve from a healthy target.
  if (![401, 402, 408, 429, 500, 502, 503, 504].includes(pinnedStatus)) {
    return pinnedResult;
  }
  log.warn(
    "COMBO",
    `Pinned model ${pinnedModel} failed (${pinnedStatus}), falling through to combo retry/fallback`
  );
  return null;
}

/**
 * The account binding a context-cache pin must keep. The pin only records the model string, so
 * without this the pinned dispatch ran with no connection at all and the provider-level selector
 * (session affinity / LRU) could serve a member bound to account A from account B of the same
 * provider. Mirrors the main loop: a single matching step keeps its `connectionId`; several steps
 * sharing the model string are limited to the union of their allowlists; any matching step
 * without a binding (dynamic account) leaves the whole provider pool open, as before.
 */
export function resolvePinnedConnectionBinding(
  comboTargets: ReadonlyArray<
    Pick<ResolvedComboTarget, "modelStr" | "connectionId" | "allowedConnectionIds">
  >,
  pinnedModel: string
): { connectionId?: string; allowedConnectionIds?: string[] } {
  const matches = comboTargets.filter((t) => t.modelStr === pinnedModel);
  if (matches.length === 0) return {};
  const allowed = new Set<string>();
  for (const target of matches) {
    const ids =
      Array.isArray(target.allowedConnectionIds) && target.allowedConnectionIds.length > 0
        ? target.allowedConnectionIds
        : target.connectionId
          ? [target.connectionId]
          : [];
    if (ids.length === 0) return {};
    for (const id of ids) allowed.add(id);
  }
  const allowedConnectionIds = [...allowed];
  const single = matches.length === 1 ? matches[0].connectionId : null;
  return single ? { connectionId: single, allowedConnectionIds } : { allowedConnectionIds };
}

/**
 * Dispatch to the honored pin and decide whether its response is served. Returns the response to
 * serve (including a 499 when the client went away), or null to fall through to the combo strategy.
 */
async function dispatchHonoredPin(args: {
  body: Record<string, unknown>;
  combo: ComboLike;
  pinnedModel: string;
  comboTargets: ReturnType<typeof resolveComboTargets>;
  connectionBinding: { connectionId?: string; allowedConnectionIds?: string[] };
  config: ComboSetupConfig;
  clientRequestedStream: boolean;
  handleSingleModelWithTimeout: HandleSingleModel;
  log: ComboLogger;
  preContentTransportRecovery: boolean;
  signal?: AbortSignal | null;
}): Promise<Response | null> {
  const {
    body,
    combo,
    pinnedModel,
    comboTargets,
    connectionBinding,
    config,
    clientRequestedStream,
    handleSingleModelWithTimeout,
    log,
    preContentTransportRecovery,
    signal,
  } = args;
  let pinnedResult: Response | null = null;
  try {
    // #5501: the combo system_message also expands on the pinned context path —
    // a session pin bypasses the main loop, so without this the template would
    // go literal from the second in-session request on. Target context comes
    // from the pinned model's resolved combo target when available.
    const pinnedTarget = comboTargets.find((t) => t.modelStr === pinnedModel);
    const pinnedBody = expandComboSystemPromptIfPresent(body, combo, {
      modelId: pinnedModel,
      providerId: pinnedTarget && pinnedTarget.provider !== "unknown" ? pinnedTarget.provider : "",
      account:
        typeof pinnedTarget?.label === "string" && pinnedTarget.label.trim().length > 0
          ? pinnedTarget.label.trim()
          : "",
      fingerprint: pinnedTarget ? (resolveTargetFingerprint(pinnedTarget) ?? "") : "",
    });
    if (recoveryAborted(preContentTransportRecovery, signal))
      return errorResponse(499, "Client disconnected");
    pinnedResult = await handleSingleModelWithTimeout(pinnedBody, pinnedModel, {
      ...connectionBinding,
      modelPinned: true,
    } as SingleModelTarget);
  } catch (pinErr) {
    if (recoveryAborted(preContentTransportRecovery, signal))
      return errorResponse(499, "Client disconnected");
    log.warn(
      "COMBO",
      `Pinned model ${pinnedModel} threw error: ${pinErr instanceof Error ? pinErr.message : String(pinErr)}, falling through to combo retry/fallback`
    );
  }
  if (recoveryAborted(preContentTransportRecovery, signal)) {
    if (pinnedResult) releaseRejectedQualityResponse(pinnedResult, pinnedResult);
    return errorResponse(499, "Client disconnected");
  }
  if (pinnedResult) {
    const accepted = await evaluatePinnedResponse({
      body,
      pinnedResult,
      pinnedModel,
      hasOtherTargets: comboTargets.length > 1,
      clientRequestedStream,
      config,
      log,
      preContentTransportRecovery,
      signal,
    });
    return accepted;
  }
  return null;
}

/** Without full combo data a pin is trusted, unless the caller (a schedule) enforces membership. */
function isPinnedModelInCombo(input: {
  haveFullCombos: boolean;
  enforceComboMembership?: boolean;
  comboTargets: ReadonlyArray<{ modelStr: string }>;
  pinnedModel: string;
}): boolean {
  if (!input.haveFullCombos && !input.enforceComboMembership) return true;
  return input.comboTargets.some((t) => t.modelStr === input.pinnedModel);
}

type PinnedConcurrencyWaitResult =
  | { kind: "proceed"; turn: AccountQueueTurn | undefined }
  | { kind: "abort"; response: Response }
  | { kind: "saturated" };

/**
 * #22421: pinned sessions already hold a warm KV/prompt cache on this target.
 * Wait in a bounded queue up to queueTimeoutMs to absorb brief contention rather
 * than churning the pin; only release and spill over if the wait expires or the
 * bounded queue fills.
 */
async function acquirePinnedConcurrencyTurn(args: {
  comboTargets: ResolvedComboTarget[];
  pinnedModel: string;
  pinnedBinding: ReturnType<typeof resolvePinnedConnectionBinding>;
  apiKeyAllowedConnections?: readonly string[] | null;
  config: ComboSetupConfig;
  signal?: AbortSignal | null;
  log: ComboLogger;
  onConcurrencySaturated?: () => void;
}): Promise<PinnedConcurrencyWaitResult> {
  const {
    comboTargets,
    pinnedModel,
    pinnedBinding,
    apiKeyAllowedConnections,
    config,
    signal,
    log,
    onConcurrencySaturated,
  } = args;
  const pinnedTarget = comboTargets.find((t) => t.modelStr === pinnedModel);
  const parsedPin = parseModel(pinnedModel);
  const pinnedProvider =
    (pinnedTarget?.provider && pinnedTarget.provider !== "unknown"
      ? pinnedTarget.provider
      : parsedPin.provider) || "";
  const pinnedPool = await resolveTargetConcurrencyCandidates({
    provider: pinnedProvider,
    connectionId: pinnedBinding.connectionId,
    allowedConnectionIds: pinnedBinding.allowedConnectionIds,
    apiKeyAllowedConnections,
    model: parsedPin.model || pinnedModel,
    allowRateLimitedConnection: false,
  });
  if (!pinnedPool.gated) return { kind: "proceed", turn: undefined };

  const queueTimeoutMs = resolveOrderedComboQueueTimeoutMs(config);
  const comboBudgetMs =
    typeof config.comboTimeoutMs === "number" && config.comboTimeoutMs > 0
      ? config.comboTimeoutMs
      : queueTimeoutMs;
  const effectiveWaitMs = Math.min(queueTimeoutMs, comboBudgetMs);
  const acquired = await acquireTargetConcurrencyTurn({
    targetExecutionKey: PINNED_CONCURRENCY_TURN_TARGET,
    candidates: pinnedPool.candidates,
    queueDepth: resolvePinnedComboQueueDepth(config),
    queueTimeoutMs: effectiveWaitMs,
    deadline: Date.now() + effectiveWaitMs,
    signal,
  });
  if (acquired.kind === "aborted") {
    return { kind: "abort", response: errorResponse(499, "Client disconnected") };
  }
  if (acquired.kind === "saturated") {
    log.warn(
      "COMBO",
      `Context-cache pin "${pinnedModel}" concurrency ${acquired.code === "SEMAPHORE_TIMEOUT" ? "timeout" : "queue full"} — releasing pin and spilling over to combo strategy`
    );
    onConcurrencySaturated?.();
    return { kind: "saturated" };
  }
  return { kind: "proceed", turn: acquired.turn };
}

type HonoredPinAttemptResult = { handled: true; response: Response | null } | { handled: false };

async function runHonoredPinAttempt(args: {
  body: Record<string, unknown>;
  combo: ComboLike;
  pinnedModel: string;
  comboTargets: ResolvedComboTarget[];
  pinnedBinding: ReturnType<typeof resolvePinnedConnectionBinding>;
  apiKeyAllowedConnections?: readonly string[] | null;
  config: ComboSetupConfig;
  clientRequestedStream: boolean;
  handleSingleModelWithTimeout: HandleSingleModel;
  log: ComboLogger;
  preContentTransportRecovery: boolean;
  signal?: AbortSignal | null;
  onConcurrencySaturated?: () => void;
}): Promise<HonoredPinAttemptResult> {
  const {
    body,
    combo,
    pinnedModel,
    comboTargets,
    pinnedBinding,
    apiKeyAllowedConnections,
    config,
    clientRequestedStream,
    handleSingleModelWithTimeout,
    log,
    preContentTransportRecovery,
    signal,
    onConcurrencySaturated,
  } = args;
  const pinnedWait = await acquirePinnedConcurrencyTurn({
    comboTargets,
    pinnedModel,
    pinnedBinding,
    apiKeyAllowedConnections,
    config,
    signal,
    log,
    onConcurrencySaturated,
  });
  if (pinnedWait.kind === "abort") return { handled: true, response: pinnedWait.response };
  if (pinnedWait.kind === "saturated") return { handled: true, response: null };

  const pinnedTurn = pinnedWait.turn;
  log.info(
    "COMBO",
    `Bypassing strategy — routing directly to pinned context model: ${pinnedModel}`
  );
  try {
    const honored = await dispatchWithAccountQueueTurn(
      pinnedTurn,
      PINNED_CONCURRENCY_TURN_TARGET,
      () =>
        dispatchHonoredPin({
          body,
          combo,
          pinnedModel,
          comboTargets,
          connectionBinding: pinnedBinding,
          config,
          clientRequestedStream,
          handleSingleModelWithTimeout,
          log,
          preContentTransportRecovery,
          signal,
        })
    );
    if (honored) return { handled: true, response: honored };
  } finally {
    pinnedTurn?.dispose();
  }
  return { handled: false };
}

/**
 * Context-cache pin routing (Fix #679). Returns the pinned model's response when
 * it is honored AND usable; returns null to fall through to the combo strategy.
 * Caller must only invoke this when a pin is present.
 */
export async function tryPinnedModelDispatch(args: {
  body: Record<string, unknown>;
  combo: ComboLike;
  pinnedModel: string;
  /** When the pinned model last served this session (epoch ms). */
  pinnedModelUsedAtMs?: number | null;
  /** When the session's current unbroken run on the pinned model began (epoch ms). */
  pinnedModelSinceMs?: number | null;
  allCombos?: ComboCollectionLike;
  config: ComboSetupConfig;
  clientRequestedStream: boolean;
  handleSingleModelWithTimeout: HandleSingleModel;
  log: ComboLogger;
  hiddenModelsByProvider?: HiddenModelsByProvider;
  apiKeyAllowedConnections?: string[] | null;
  preContentTransportRecovery?: boolean;
  enforceComboMembership?: boolean;
  signal?: AbortSignal | null;
  /** Invoked when the pinned target's bounded concurrency wait timed out or filled (#22421). */
  onConcurrencySaturated?: () => void;
}): Promise<Response | null> {
  const {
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
  } = args;
  // The pin is read from session_model_history (a PRIOR turn) and may name a
  // model that has since been removed from this combo, or a provider whose
  // credentials are gone. Without this guard a stale pin bypasses the strategy
  // and routes to a dead model forever — incident 2026-06-21: cli-claude-heavy
  // pinned to a deepseek connection with no active credentials → instant fail,
  // never falling through to the live targets; and combos re-pointed Opus→Sonnet
  // kept serving the old model. Validate the pin is still reachable in THIS
  // combo's resolved targets (refs flattened) before honoring it. Only validate
  // when allCombos is authoritative (non-empty) so we can resolve combo-refs;
  // the auto-combo redirect path passes an empty list and keeps prior behavior.
  const preContentTransportRecovery =
    clientRequestedStream && args.preContentTransportRecovery === true;
  const signal = args.signal;
  if (recoveryAborted(preContentTransportRecovery, signal))
    return errorResponse(499, "Client disconnected");
  const haveFullCombos = Array.isArray(allCombos) ? allCombos.length > 0 : !!allCombos;
  // Eagerly resolve the combo's targets once (used for the pin-validity check AND
  // #5501 template expansion). A non-authoritative allCombos (empty/missing)
  // resolves to the combo's direct targets only — same semantics as the original
  // `!haveFullCombos ||` short-circuit, without feeding `[]` to the nested resolver.
  // #5501 also needs these targets eagerly for the combo system_message expansion;
  // the release refactor threads `hiddenModelsByProvider` through the resolver so
  // hidden models stay filtered on both the pin-validity and expansion paths.
  const comboTargets = resolveComboTargets(
    combo,
    haveFullCombos ? allCombos : undefined,
    clampComboDepth(config.maxComboDepth),
    hiddenModelsByProvider
  );
  const pinInCombo = isPinnedModelInCombo({
    haveFullCombos,
    enforceComboMembership: args.enforceComboMembership,
    comboTargets,
    pinnedModel,
  });
  const pinRequirements = deriveRequestCompatibilityRequirements(body);
  if (hasMediaRequirements(pinRequirements)) {
    const pinCaps = getResolvedModelCapabilities(pinnedModel);
    const pinCandidate = comboTargets.find((t) => t.modelStr === pinnedModel);
    if (
      isVisionIncompatibleTarget(
        {
          provider: pinCaps.provider ?? "unknown",
          providerId: pinCaps.provider,
          modelStr: pinnedModel,
          connectionId: pinCandidate?.connectionId ?? null,
        },
        pinRequirements
      )
    ) {
      log.warn(
        "COMBO",
        "Context pin cannot read the current media; falling through to compatible targets"
      );
      return null;
    }
  }
  // A pin on a fallback outlives the failover that created it. Once its prompt cache has
  // expired (idle session) or the session has been on the fallback for the dwell ceiling (busy
  // session), an ordered combo goes back to its order.
  if (
    pinInCombo &&
    haveFullCombos &&
    shouldCheckHigherPriorityTargets(combo, body, pinnedModelUsedAtMs, pinnedModelSinceMs) &&
    (await releaseFallbackPinIfTargetReady(
      comboTargets,
      pinnedModel,
      log,
      args.apiKeyAllowedConnections
    ))
  ) {
    return null;
  }
  // Honor the pin only if it is still a combo target AND its provider is not
  // DURABLY down. Without the health gate a pin keeps routing a session to a
  // dead/credits-exhausted/throttled account forever (strategy bypassed, no
  // failover) — incident 2026-06-22: laila stuck on a throttled claude account
  // and credits_exhausted accounts never failing over. A transient cooldown is
  // tolerated (pin kept) so an unstable provider does not churn the pin.
  // The same binding the honored dispatch will use — the health gate must judge
  // exactly the account pool the pin can be served from.
  const pinnedBinding = resolvePinnedConnectionBinding(comboTargets, pinnedModel);
  const pinDurablyDown = pinInCombo
    ? await isPinnedModelDurablyUnhealthy(pinnedModel, pinnedBinding.allowedConnectionIds)
    : false;
  if (pinInCombo && !pinDurablyDown) {
    const attempt = await runHonoredPinAttempt({
      body,
      combo,
      pinnedModel,
      comboTargets,
      pinnedBinding,
      apiKeyAllowedConnections: args.apiKeyAllowedConnections,
      config,
      clientRequestedStream,
      handleSingleModelWithTimeout,
      log,
      preContentTransportRecovery,
      signal,
      onConcurrencySaturated: args.onConcurrencySaturated,
    });
    if (attempt.handled) return attempt.response;
    // Fall through to the target iteration loop below — retries and sibling
    // models will be tried via the normal combo machinery.
  }
  log.warn(
    "COMBO",
    pinInCombo
      ? `Context-cache pin "${pinnedModel}" provider durably unhealthy — dropping pin, using strategy`
      : `Stale context-cache pin "${pinnedModel}" not in combo "${combo.name}" targets — dropping pin, using strategy`
  );
  // Fall through to the normal target iteration loop below — the pin is
  // dropped, so the combo strategy picks the best available target.
  return null;
}

/**
 * Fusion strategy: parallel panel + judge synthesis. Handled here because it
 * neither iterates targets in order nor needs the failover/retry/credential
 * gate machinery that follows — it fans out, then synthesizes once.
 *
 * Also emits the #6455 misconfiguration warning for non-fusion combos that set
 * fusion-only config keys. Returns null for every non-fusion strategy.
 */
export async function tryFusionDispatch(args: {
  body: Record<string, unknown>;
  combo: ComboLike;
  cfg: Record<string, unknown>;
  config: ComboSetupConfig;
  strategy: string;
  allCombos?: ComboCollectionLike;
  nesting?: ComboNestingContext | null;
  handleSingleModel: HandleSingleModel;
  handleSingleModelWithTimeout: HandleSingleModel;
  isModelAvailable?: IsModelAvailable;
  log: ComboLogger;
  settings?: Record<string, unknown> | null;
  relayOptions?: HandleComboChatOptions["relayOptions"];
  signal?: AbortSignal | null;
  apiKeyAllowedConnections?: string[] | null;
  hiddenModelsByProvider?: HiddenModelsByProvider;
  perTargetAdmission?: PerTargetAdmissionHook | null;
  deferContextOverflowWhenCompressible?: boolean;
  compressionExclusions?: import("../compression/exclusions.ts").CompressionExclusions;
  sourceFormat?: string | null;
  endpointPath?: string | null;
  requestHeaders?: Headers | Record<string, unknown> | null;
  runCombo: RunCombo;
}): Promise<Response | null> {
  const { cfg, combo, config, strategy, log } = args;
  const configuredJudge = typeof cfg.judgeModel === "string" ? cfg.judgeModel : undefined;
  const judgeFusionRequirements = deriveRequestCompatibilityRequirements(args.body);
  // #3378: the judge stays in the original conversation (full history, including
  // any image_url blocks) — a judge whose vision support cannot be confirmed is
  // exactly as unsafe as an unconfirmed panel member (#8332). Drop it the same
  // way an operator-hidden judge is dropped below, so fusion falls back to a
  // (vision-confirmed) panel member instead of silently losing the image for
  // the synthesis step.
  const judgeCapabilities = configuredJudge ? getResolvedModelCapabilities(configuredJudge) : null;
  const judgeLacksConfirmedVision =
    !!configuredJudge &&
    ((judgeFusionRequirements.requiresVision && judgeCapabilities?.supportsVision !== true) ||
      nonImageMediaFailures(
        {
          provider: judgeCapabilities?.provider ?? "unknown",
          providerId: judgeCapabilities?.provider ?? null,
          modelStr: configuredJudge,
          connectionId: null,
        },
        judgeFusionRequirements
      ).length > 0);
  // The panel is filtered for hidden models by resolveComboTargets, but the
  // explicit judge is a bare string that never passes through it (#8878). Drop a
  // hidden judge so fusion falls back to a surviving panel member instead of
  // dispatching a model the operator hid.
  const judgeModel =
    configuredJudge &&
    !judgeLacksConfirmedVision &&
    isComboModelVisible(configuredJudge, null, args.hiddenModelsByProvider)
      ? configuredJudge
      : undefined;
  const fusionTuning =
    cfg.fusionTuning && typeof cfg.fusionTuning === "object"
      ? (cfg.fusionTuning as FusionTuning)
      : undefined;
  const isFusion = getStrategyTraits(strategy).dispatchPrelude === "fusion";
  if (!isFusion && (configuredJudge || fusionTuning)) {
    log.warn(
      "COMBO",
      `Combo "${combo.name}" sets config.judgeModel/fusionTuning but strategy is "${strategy}" — these fields are only consumed by the fusion strategy and will be ignored (#6455)`
    );
  }
  if (!isFusion) return null;

  let allResolvedFusionTargets = resolveComboTargets(
    combo,
    args.allCombos,
    clampComboDepth(config.maxComboDepth),
    args.hiddenModelsByProvider
  );
  // Connection-aware expansion is opt-in. The panel keeps the first vetted
  // connection for each step below, so expansion does not grow the panel.
  const expansionExclusions: PreDispatchExclusion[] = [];
  allResolvedFusionTargets = await expandTargetsForAllStrategies({
    strategy,
    targets: allResolvedFusionTargets,
    comboName: combo.name,
    config: combo.config,
    settings: args.settings as Record<string, unknown> | null | undefined,
    log,
    apiKeyAllowedConnectionIds: args.apiKeyAllowedConnections ?? null,
    exclusions: expansionExclusions,
  });
  // Preserve transient expansion failures before the empty-panel validation.
  if (allResolvedFusionTargets.length === 0) {
    const coolingDown = buildAllTargetsCoolingDownResponse(expansionExclusions);
    if (coolingDown) return coolingDown;
  }
  // #3378 (ported from upstream decolua/9router): every non-fusion combo
  // strategy runs candidates through filterTargetsByRequestCompatibility before
  // dispatch, which excludes a target whose vision support is explicitly false
  // for an image-bearing request (#17289 relaxed #8332: unknown metadata is now
  // tried after confirmed targets). Fusion resolved its panel via the
  // raw target list and skipped that filter entirely, so a panel member with an
  // unrecognized model id (capability lookup misses -> supportsVision !== true)
  // still received the unmodified image body while the panel silently lost a
  // "confirmed vision" voice. Fusion deliberately keeps the stricter #8332 rule
  // (isVisionIncompatibleTarget: unknown is excluded too): a panel fan-out has no
  // "last resort" tier, so the panel only receives targets with confirmed vision.
  const fusionRequirements = judgeFusionRequirements;
  const resolvedFusionTargets = hasMediaRequirements(fusionRequirements)
    ? allResolvedFusionTargets.filter(
        (target) => !isVisionIncompatibleTarget(target, fusionRequirements)
      )
    : allResolvedFusionTargets;
  if (hasMediaRequirements(fusionRequirements) && resolvedFusionTargets.length === 0) {
    log.warn(
      "COMBO",
      `Combo "${combo.name}" fusion panel has no target with confirmed vision support for this image request — every candidate was excluded (#3378)`
    );
    return errorResponseWithComboDiagnostics(
      400,
      fusionRequirements.requiresVision
        ? `No target in combo ${combo.name} has confirmed vision support for this image request`
        : `No target in combo ${combo.name} supports every required audio, video or file input`,
      {
        poolSize: allResolvedFusionTargets.length,
        attempted: 0,
        excluded: allResolvedFusionTargets.map((target) => ({
          provider: target.provider,
          model: target.modelStr,
          reason: fusionRequirements.requiresVision
            ? "vision"
            : nonImageMediaFailures(target, fusionRequirements).join("+"),
        })),
        attemptOrder: [],
        terminalReason: "capability_mismatch",
      },
      { code: "capability_mismatch", type: "invalid_request_error" }
    );
  }
  // Deduplicate targets by stepId / modelStr so panel size does not inflate
  // when models expand across multiple connections.
  const seenPanelKeys = new Set<string>();
  const distinctTargets: typeof resolvedFusionTargets = [];
  for (const target of resolvedFusionTargets) {
    const key = target.stepId ?? target.modelStr;
    if (!seenPanelKeys.has(key)) {
      seenPanelKeys.add(key);
      distinctTargets.push(target);
    }
  }
  const { panel: fusionPanel, comboRefUnits } = extractFusionPanelSpec(
    distinctTargets.map((target) => target.modelStr),
    combo.name,
    null
  );
  // Keep the panel spec's filtering and combo refs. Each model entry retains
  // the resolved target for its own step, even when steps share a model string.
  const panelEntries = new Set(fusionPanel);
  const fusionModels = distinctTargets
    .filter((target) => panelEntries.has(target.modelStr))
    .map((target) => (comboRefUnits.has(target.modelStr) ? target.modelStr : target));
  // Untyped like the existing `nestingContext` further down — `nesting` is
  // already `ComboNestingContext | null` per HandleComboChatOptions, no new
  // import needed.
  const fusionNesting = buildDefaultNesting(args.nesting, combo.name, config);
  const fusionHandleSingleModel =
    comboRefUnits.size > 0
      ? buildFusionHandleSingleModel({
          handleSingleModel: args.handleSingleModelWithTimeout,
          comboRefUnits,
          allCombos: args.allCombos,
          nesting: fusionNesting,
          baseOptions: buildBaseOptions(args),
          runCombo: args.runCombo,
        })
      : args.handleSingleModelWithTimeout;
  return handleFusionChat({
    body: args.body,
    models: fusionModels,
    handleSingleModel: fusionHandleSingleModel,
    log,
    comboName: combo.name,
    perTargetAdmission: args.perTargetAdmission,
    judgeModel,
    tuning: fusionTuning,
  });
}

/**
 * Pipeline strategy: sequential chain — each step's output feeds the next step's
 * input, only the final step's response is returned. Handled here because it
 * neither iterates targets as fallbacks nor needs the failover/retry machinery
 * below. The step list is `combo.models` (in order); an optional per-step
 * `prompt` is read off the target object (comboModelStepInputSchema.prompt).
 */
type PipelineDispatchArgs = {
  body: Record<string, unknown>;
  combo: ComboLike;
  config: ComboSetupConfig;
  strategy: string;
  settings?: Record<string, unknown> | null;
  apiKeyAllowedConnections?: string[] | null;
  allCombos?: ComboCollectionLike;
  handleSingleModelWithTimeout: HandleSingleModel;
  log: ComboLogger;
  hiddenModelsByProvider?: HiddenModelsByProvider;
};

/** Dispatch a configured pipeline through the shared target compatibility checks. */
export async function tryPipelineDispatch(args: PipelineDispatchArgs): Promise<Response | null> {
  const {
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
  } = args;
  if (getStrategyTraits(strategy).dispatchPrelude !== "pipeline") return null;
  const resolvedTargets = resolveComboTargets(
    combo,
    allCombos,
    clampComboDepth(config.maxComboDepth),
    hiddenModelsByProvider
  );
  const expansionExclusions: PreDispatchExclusion[] = [];
  const expanded = await expandTargetsForAllStrategies({
    strategy,
    targets: resolvedTargets,
    comboName: combo.name,
    config: combo.config,
    settings: settings as Record<string, unknown> | null | undefined,
    log,
    apiKeyAllowedConnectionIds: apiKeyAllowedConnections ?? null,
    exclusions: expansionExclusions,
  });
  // An empty configured chain keeps its existing validation error; a chain
  // emptied by cooldowns carries the same recovery contract as other combos.
  if (expanded.length === 0) {
    const coolingDown = buildAllTargetsCoolingDownResponse(expansionExclusions);
    if (coolingDown) return coolingDown;
  }
  // Pipeline: each stage is one step. If a step expanded to multiple connections,
  // keep the first healthy connection for that stage.
  const seenSteps = new Set<string>();
  const pipelineTargets: typeof expanded = [];
  for (const target of expanded) {
    const key = target.stepId ?? target.modelStr;
    if (!seenSteps.has(key)) {
      seenSteps.add(key);
      pipelineTargets.push(target);
    }
  }
  const pipelineSteps: PipelineStep[] = pipelineTargets.map((target) => ({
    target,
    prompt: target.prompt,
  }));
  const agenticConfig = (combo.config as Record<string, unknown> | null | undefined)
    ?.agenticOrchestration as AgenticOrchestrationConfig | undefined;
  if (agenticConfig?.enabled) {
    return handleAgenticPipelineChat({
      body,
      steps: pipelineSteps,
      handleSingleModel: handleSingleModelWithTimeout,
      log,
      comboName: combo.name,
      config: agenticConfig,
    });
  }
  return handlePipelineChat({
    body,
    steps: pipelineSteps,
    handleSingleModel: handleSingleModelWithTimeout,
    log,
    comboName: combo.name,
    maxRetries: config.maxRetries ?? 0,
    retryDelayMs: resolveDelayMs(config.retryDelayMs, 1000),
  });
}

type RuntimeUnitOrdering = {
  units: ResolvedComboUnit[];
  executionStrategy: string;
  /** Non-null only for round-robin — drives the post-success sticky recording. */
  stickyLimit: number | null;
  stickyTargets: ResolvedComboUnit[];
};

/**
 * Apply the selection strategy to the resolved runtime units. Each strategy
 * reorders (never filters) the unit list so executeRuntimeUnitCombo can walk it
 * as a priority list, and round-robin additionally advances the shared rr
 * counter when stickiness is off.
 */
async function orderRuntimeUnits(args: {
  strategy: string;
  executeModeUnits: ResolvedComboUnit[];
  combo: ComboLike;
  config: ComboSetupConfig;
  settings?: Record<string, unknown> | null;
}): Promise<RuntimeUnitOrdering> {
  const { strategy, executeModeUnits, combo, config, settings } = args;
  const { stickyPin, runtimeUnitOrder } = getStrategyTraits(strategy);
  let runtimeUnits = executeModeUnits;
  let unitExecutionStrategy = strategy;
  if (stickyPin === "weighted") {
    const stickyLimit = clampStickyWeightedTargetLimit(
      (config as Record<string, unknown>).stickyWeightedLimit
    );
    const stickyKey = getStickyWeightedExecutionKey(combo.name, stickyLimit);
    const stickyUnit = stickyKey
      ? runtimeUnits.find((unit) => unit.executionKey === stickyKey)
      : null;
    if (stickyUnit) {
      runtimeUnits = [
        stickyUnit,
        ...runtimeUnits.filter((unit) => unit.executionKey !== stickyUnit.executionKey),
      ];
      unitExecutionStrategy = "priority";
    }
  }
  if (runtimeUnitOrder === "shuffle") runtimeUnits = fisherYatesShuffle([...runtimeUnits]);
  if (runtimeUnitOrder === "deck") {
    const key = await getNextFromDeck(
      `combo:${combo.name}`,
      runtimeUnits.map((unit) => unit.executionKey)
    );
    const selected = runtimeUnits.find((unit) => unit.executionKey === key) || runtimeUnits[0];
    runtimeUnits = [
      selected,
      ...runtimeUnits.filter((unit) => unit.executionKey !== selected.executionKey),
    ];
  }
  let runtimeStickyLimit: number | null = null;
  let runtimeStickyTargets: ResolvedComboUnit[] = runtimeUnits;
  if (stickyPin === "round-robin") {
    const perComboStickyLimit = (config as Record<string, unknown>).stickyRoundRobinLimit;
    runtimeStickyLimit = resolveComboStickyRoundRobinLimit(
      perComboStickyLimit,
      settings as Record<string, unknown> | null
    );
    const { startIndex, counter } = getStickyRoundRobinStartIndex(
      combo.name,
      runtimeUnits,
      runtimeStickyLimit
    );
    if (runtimeStickyLimit <= 1) rrCounters.set(combo.name, counter + 1);
    runtimeUnits = runtimeUnits.map(
      (_, offset) => runtimeUnits[(startIndex + offset) % runtimeUnits.length]
    );
    runtimeStickyTargets = executeModeUnits;
  }
  return {
    units: runtimeUnits,
    executionStrategy: unitExecutionStrategy,
    stickyLimit: runtimeStickyLimit,
    stickyTargets: runtimeStickyTargets,
  };
}

/**
 * Nested combo-ref dispatch in `execute` mode: when the combo references other
 * combos as black-box units AND the strategy is one of the simple selection
 * strategies, the units are ordered here and handed to executeRuntimeUnitCombo
 * instead of being flattened into the normal target list.
 *
 * Returns null when the combo has no executable combo-ref, when the mode is
 * `flatten`, or when the strategy needs the full target machinery.
 */
type RuntimeUnitDispatchArgs = {
  invocationId?: string;
  body: Record<string, unknown>;
  combo: ComboLike;
  config: ComboSetupConfig;
  strategy: string;
  allCombos?: ComboCollectionLike;
  nesting?: ComboNestingContext | null;
  handleSingleModel: HandleSingleModel;
  handleSingleModelWithTimeout: HandleSingleModel;
  isModelAvailable?: IsModelAvailable;
  log: ComboLogger;
  settings?: Record<string, unknown> | null;
  /** Combo-setup resilience settings; the `jev` runtime-unit gates read them. */
  resilienceSettings: JevResilienceSettings;
  relayOptions?: HandleComboChatOptions["relayOptions"];
  signal?: AbortSignal | null;
  apiKeyAllowedConnections?: string[] | null;
  hiddenModelsByProvider?: HiddenModelsByProvider;
  perTargetAdmission?: PerTargetAdmissionHook | null;
  deferContextOverflowWhenCompressible?: boolean;
  compressionExclusions?: import("../compression/exclusions.ts").CompressionExclusions;
  sourceFormat?: string | null;
  endpointPath?: string | null;
  requestHeaders?: Headers | Record<string, unknown> | null;
  runCombo: RunCombo;
};

/**
 * Runtime-unit order for the strategy. `jev` (#15276) asks System One which units run
 * and keeps the operator's order for failover; every other strategy uses its own order.
 */
async function orderRuntimeUnitsForStrategy(
  args: RuntimeUnitDispatchArgs,
  executeModeUnits: ResolvedComboUnit[]
): Promise<RuntimeUnitOrdering | { earlyResponse: Response }> {
  const { body, combo, config, strategy, allCombos, log, settings } = args;
  if (strategy !== "jev") {
    return orderRuntimeUnits({ strategy, executeModeUnits, combo, config, settings });
  }
  const jevOrdering = await orderJevRuntimeUnits({
    units: executeModeUnits,
    occupancySessionKey: resolveOccupancySessionKey(args.relayOptions),
    body,
    comboName: combo.name,
    config,
    instructions: combo.config?.jevInstructions,
    settings,
    sourceFormat: args.sourceFormat,
    resilienceSettings: args.resilienceSettings,
    allCombos: allCombos ?? [],
    apiKeyAllowedConnections: args.apiKeyAllowedConnections,
    hiddenModelsByProvider: args.hiddenModelsByProvider,
    isModelAvailable: args.isModelAvailable,
    invocationId: args.invocationId,
    signal: args.signal,
    log,
  });
  if (jevOrdering.earlyResponse) return { earlyResponse: jevOrdering.earlyResponse };
  return {
    units: jevOrdering.units,
    executionStrategy: jevOrdering.executionStrategy,
    stickyLimit: null,
    stickyTargets: executeModeUnits,
  };
}

/** Dispatch a runtime unit after resolving its target and request compatibility. */
export async function tryRuntimeUnitDispatch(
  args: RuntimeUnitDispatchArgs
): Promise<Response | null> {
  const { body, combo, config, strategy, allCombos, log, settings } = args;
  const nestingContext = buildDefaultNesting(args.nesting, combo.name, config);
  // Jev's spec treats a combo-ref as one opaque choice; never flatten child targets
  // into the parent's choice set, even when a persisted combo predates execute mode.
  const nestedComboMode =
    strategy === "jev" ? "execute" : normalizeNestedComboMode(config.nestedComboMode);

  const executeModeUnits =
    nestedComboMode === "execute" && allCombos
      ? resolveComboRuntimeUnits(
          combo,
          allCombos,
          "execute",
          nestingContext.maxDepth,
          args.hiddenModelsByProvider
        )
      : [];
  const hasExecutableComboRef = executeModeUnits.some((unit) => unit.kind === "combo-ref");
  // Only the simple execute strategies (priority / round-robin / random / strict-random /
  // weighted / fill-first) support execute-mode runtime units — every other strategy has
  // `runtimeUnitOrder: "unsupported"` in the strategy registry.
  const runtimeUnitsSupported = getStrategyTraits(strategy).runtimeUnitOrder !== "unsupported";
  if (!hasExecutableComboRef || !runtimeUnitsSupported) return null;

  const ordering = await orderRuntimeUnitsForStrategy(args, executeModeUnits);
  if ("earlyResponse" in ordering) return ordering.earlyResponse;
  const {
    units: runtimeUnits,
    executionStrategy: unitExecutionStrategy,
    stickyLimit: runtimeStickyLimit,
    stickyTargets: runtimeStickyTargets,
  } = ordering;

  const execution = await executeRuntimeUnitCombo({
    body,
    combo,
    strategy: unitExecutionStrategy,
    effectiveComboStrategy: strategy,
    units: runtimeUnits,
    handleSingleModel: args.handleSingleModelWithTimeout,
    isModelAvailable: args.isModelAvailable,
    log,
    config,
    settings,
    allCombos,
    signal: args.signal,
    nesting: nestingContext,
    baseOptions: buildBaseOptions(args),
    runCombo: args.runCombo,
    hiddenModelsByProvider: args.hiddenModelsByProvider,
  });
  recordRuntimeUnitStickySuccess({
    strategy,
    combo,
    config,
    execution,
    stickyLimit: runtimeStickyLimit,
    stickyTargets: runtimeStickyTargets,
  });
  return execution.response;
}

/**
 * Pin the winning unit for the next request when the strategy is sticky-capable
 * and the dispatch actually succeeded. No-op for every other strategy.
 */
function recordRuntimeUnitStickySuccess(args: {
  strategy: string;
  combo: ComboLike;
  config: ComboSetupConfig;
  execution: { response: Response; unit: ResolvedComboUnit | null };
  stickyLimit: number | null;
  stickyTargets: ResolvedComboUnit[];
}): void {
  const { strategy, combo, config, execution, stickyLimit, stickyTargets } = args;
  const { stickyPin } = getStrategyTraits(strategy);
  if (stickyPin === "weighted" && execution.response.ok && execution.unit) {
    const weightedLimit = clampStickyWeightedTargetLimit(
      (config as Record<string, unknown>).stickyWeightedLimit
    );
    if (weightedLimit > 1)
      recordStickyWeightedSuccess(combo.name, execution.unit.executionKey, weightedLimit);
  }
  if (
    stickyPin === "round-robin" &&
    execution.response.ok &&
    execution.unit &&
    stickyLimit &&
    stickyLimit > 1
  ) {
    recordStickyRoundRobinSuccess(combo.name, execution.unit, stickyLimit, stickyTargets);
  }
}
