/**
 * Auto-combo scoring, intent extraction, request-tag routing, candidate-pool
 * expansion and the quota-soft execution-candidate registry — extracted from
 * combo.ts (Quality Gate v2 / Fase 9, combo split D8 — reduced).
 *
 * Logic is unchanged (byte-identical move); the moved public symbols
 * (QUOTA_SOFT_DEPRIORITIZE_FACTOR, setCandidateQuotaSoftPenalty, scoreAutoTargets,
 * expandAutoComboCandidatePool) are re-exported from combo.ts for backward
 * compatibility — including chatCore.ts's dynamic `import("../services/combo")`
 * which reads setCandidateQuotaSoftPenalty + QUOTA_SOFT_DEPRIORITIZE_FACTOR.
 *
 * The _activeExecutionCandidates registry Map MUST stay a single instance, so it
 * and its three mutators live together here.
 *
 * NOTE: buildAutoCandidates (and its private helper
 * calculateTargetContextAffinity) deliberately stay in
 * combo.ts — it is the sole user of the internal reset-window helpers
 * (resolveResetWindowConfig / fetchResetAwareQuotaWithCache /
 * calculateResetWindowAffinity), so keeping it there avoids a combo ⇄ autoStrategy
 * import cycle. This module never imports from the combo barrel.
 */

import { isRecord } from "./comboData.ts";
import { logger } from "../../utils/logger.ts";
import { sanitizeErrorMessage } from "../../utils/error.ts";
import type {
  AutoProviderCandidate,
  ComboLike,
  HistoricalLatencyStatsEntry,
  ResolvedComboTarget,
} from "./types.ts";
import { extractSessionAffinityKey, getProviderCredentials } from "@/sse/services/auth";
// Re-exported for the jev strategy's System One ask (jevAsk.ts): the strategy-ordering modules
// share this file's existing auth import instead of each adding an open-sse → src edge
// (boundary ratchet, quality-baseline.json).
export { getProviderCredentials };
import { isMicrosoftDesignerWebRetiredProviderId } from "@/shared/constants/designerWebRetirement";
import { isRuntimeRetiredProviderId } from "@/shared/constants/providerRetirement";
import { isCommonChatGptWebRetiredProviderId } from "@/shared/constants/chatgptWebRetirement";
import { filterChatSelectableModels } from "../modelEndpointPolicy.ts";
import { DEFAULT_INTENT_CONFIG, type IntentClassifierConfig } from "../intentClassifier.ts";
import { getTaskFitness } from "../autoCombo/taskFitness.ts";
import { stripHarnessWrappers } from "../specificityRules.ts";
import {
  calculateFactors,
  calculateScore,
  computePoolMaxima,
  type ProviderCandidate,
  type ScoringFactors,
  type ScoringWeights,
} from "../autoCombo/scoring.ts";
import type { RoutingHint } from "../manifestAdapter";
import { getCachedProviderPoolConnections } from "../providerConnectionPool.ts";
import {
  getNativeAutoComboCandidates,
  admitSyncedModelsByConnection,
  getActiveConnectionAdmissionRefs,
  getCustomModels,
  getHiddenModelsByProvider,
  getSyncedAvailableModelsByConnection,
  unionAdmittedModels,
} from "../../../src/lib/db/models";
import { getProviderModels } from "../../config/providerModels.ts";
import { isKnownToolCallOnlyModel } from "../autoCombo/toolCallOnlyFilter.ts";
import {
  canonicalAutoComboModelId,
  canonicalAutoComboProviderId,
  getRegistryEntry,
  hasNativeAutoComboInventory,
} from "../../config/providerRegistry.ts";
import {
  getConnectionRoutingTags,
  matchesRoutingTags,
  resolveRequestRoutingTags,
} from "../../../src/domain/tagRouter.ts";
import {
  type ActiveConnectionRecord,
  expandTargetsWithinConnectionScope,
  groupConnectionsByProvider,
  normalizeAutoConnectionScope,
  permittedActiveConnections,
  targetProvider,
} from "./autoConnectionScope.ts";

// Quota Share soft-policy deprioritization factor (B17).
// When a candidate has quotaSoftPenalty === true, its auto-combo score is
// multiplied by this factor so over-quota-soft keys are de-prioritized
// without being fully blocked (that is done by "hard" policy).
// Override via QUOTA_SOFT_DEPRIORITIZE_FACTOR env var (range 0..1, default 0.7).
export const QUOTA_SOFT_DEPRIORITIZE_FACTOR = Number(
  process.env.QUOTA_SOFT_DEPRIORITIZE_FACTOR ?? "0.7"
);

// #4540: Status soft-deprioritization factor.
// When the quota-preflight HARD cutoff is OFF (default), a candidate whose connection
// is in a terminal/transient unavailable status (credits_exhausted / rate_limited /
// banned / expired / future-dated unavailable) is NOT hard-blocked — instead its
// auto-combo score is multiplied by this factor so an exhausted provider ranks strictly
// below an otherwise-identical healthy one, without surfacing a misleading 429.
// Override via STATUS_SOFT_DEPRIORITIZE_FACTOR env var (range 0..1, default 0.5).
export const STATUS_SOFT_DEPRIORITIZE_FACTOR = Number(
  process.env.STATUS_SOFT_DEPRIORITIZE_FACTOR ?? "0.5"
);

// #15347: unreadable-quota soft-deprioritization factor.
// A candidate whose provider has a quota fetcher that returned nothing readable
// (quotaUnreadable) already scores 0 on the quota axis; this multiplier makes it strictly
// lower than even a real exhausted reading with otherwise identical factors, without
// blocking or evicting it. Routing then prefers providers whose usage we can actually see.
export const UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR = 0.5;

// G2: Module-level registry of active combo execution candidates.
// Populated by buildAutoCandidates registrations and aged out per execution (see below).
// This allows chatCore.ts to mark a candidate's quotaSoftPenalty flag so that
// subsequent scoring iterations (auto-combo fallback) deprioritize it.
type CandidateRef = { quotaSoftPenalty?: boolean };
type StepSets = Map<string, Set<CandidateRef>>;

/**
 * Execution key → one bucket per in-flight combo execution, keyed by an invocation token.
 *
 * The same combo step run by two requests produces identical execution keys, so a single slot
 * per (key, step) let one request overwrite the other. Each request owns its bucket and removes
 * exactly that bucket when it finishes, so:
 * - a live request's candidates stay reachable until it is done, whatever order requests finish in;
 * - dispatch owns its token before resolution and releases it in finally, even if resolution throws;
 * - unowned registrations have a timer-based orphan fallback. A running dispatch never expires.
 */
const _activeExecutionCandidates = new Map<string, Map<number, StepSets>>();
const _unownedCandidateTokens = new Map<
  number,
  { createdAt: number; timer: ReturnType<typeof setTimeout> }
>();
const EXECUTION_CANDIDATES_TTL_MS = 10 * 60 * 1000;
let _nextCandidateToken = 1;

/** A fresh invocation token. Dispatch owns its token until its finally runs. */
export function nextExecutionCandidateToken(owned = false): number {
  const token = _nextCandidateToken++;
  if (!owned) {
    const timer = setTimeout(
      () => removeExecutionCandidateToken(token),
      EXECUTION_CANDIDATES_TTL_MS
    );
    timer.unref();
    _unownedCandidateTokens.set(token, { createdAt: Date.now(), timer });
  }
  return token;
}

function removeExecutionCandidateToken(token: number): void {
  const unowned = _unownedCandidateTokens.get(token);
  if (unowned) clearTimeout(unowned.timer);
  _unownedCandidateTokens.delete(token);
  for (const [key, buckets] of _activeExecutionCandidates) {
    buckets.delete(token);
    if (buckets.size === 0) _activeExecutionCandidates.delete(key);
  }
}

function expireExecutionCandidates(nowMs: number = Date.now()): void {
  for (const [token, { createdAt }] of _unownedCandidateTokens) {
    if (nowMs - createdAt > EXECUTION_CANDIDATES_TTL_MS) removeExecutionCandidateToken(token);
  }
}

/** Test-only: expire buckets as if `nowMs` were the current time. */
export function __expireExecutionCandidatesForTests(nowMs: number): void {
  expireExecutionCandidates(nowMs);
}

/** Test-only: drop every registration. */
export function __clearExecutionCandidatesForTests(): void {
  _activeExecutionCandidates.clear();
  for (const { timer } of _unownedCandidateTokens.values()) clearTimeout(timer);
  _unownedCandidateTokens.clear();
}

/** Test-only: how many candidate references the registry retains right now. */
export function __executionCandidateRefsForTests(): number {
  let total = 0;
  for (const buckets of _activeExecutionCandidates.values()) {
    for (const byStep of buckets.values()) {
      for (const refs of byStep.values()) total += refs.size;
    }
  }
  return total;
}

/**
 * Mark a specific candidate (by comboExecutionKey + stepId) with soft quota penalty.
 * Called from chatCore.ts when enforceQuotaShare returns a "soft deprioritize" decision.
 * The flag is read on subsequent auto-combo scoring iterations (fallback chain)
 * within the same combo execution via scoreAutoTargets → QUOTA_SOFT_DEPRIORITIZE_FACTOR.
 *
 * Guards:
 * - null executionKey or stepId → no-op (non-combo or context not available).
 * - unknown executionKey → no-op (candidate not yet registered or already expired).
 * - Idempotent: calling twice with the same (key, stepId, true) is safe.
 */
export function setCandidateQuotaSoftPenalty(
  comboExecutionKey: string | null,
  comboStepId: string | null,
  penalty: boolean
): void {
  if (!comboExecutionKey || !comboStepId) return;
  const buckets = _activeExecutionCandidates.get(comboExecutionKey);
  if (!buckets) return;
  // Every in-flight request on this step gets the same penalty: they are the same combo step.
  for (const byStep of buckets.values()) {
    for (const candidate of byStep.get(comboStepId) ?? []) {
      candidate.quotaSoftPenalty = penalty;
    }
  }
}

/**
 * Register this execution's candidates so setCandidateQuotaSoftPenalty can locate them by
 * (executionKey, stepId). Each candidate object is stored by reference — mutations propagate
 * back to the array scoreAutoTargets reads.
 * @internal — only called within resolveAutoStrategy with the token that owns the buckets.
 */
export function _registerExecutionCandidates(
  candidates: Array<{ executionKey: string; stepId: string; quotaSoftPenalty?: boolean }>,
  token: number
): void {
  expireExecutionCandidates();
  for (const candidate of candidates) {
    if (!candidate.executionKey) continue;
    let buckets = _activeExecutionCandidates.get(candidate.executionKey);
    if (!buckets) {
      buckets = new Map();
      _activeExecutionCandidates.set(candidate.executionKey, buckets);
    }
    let byStep = buckets.get(token);
    if (!byStep) {
      byStep = new Map();
      buckets.set(token, byStep);
    }
    let refs = byStep.get(candidate.stepId);
    if (!refs) {
      refs = new Set();
      byStep.set(candidate.stepId, refs);
    }
    refs.add(candidate);
  }
}

/**
 * Release this execution's buckets. Only the owning token is removed, so another request that is
 * still running the same combo step keeps its candidates.
 * @internal — called after each handleComboChat iteration.
 */
export function _unregisterExecutionCandidates(tokens: Array<number | undefined>): void {
  for (const token of tokens) {
    if (typeof token !== "number") continue;
    removeExecutionCandidateToken(token);
  }
  expireExecutionCandidates();
}

function toTextContent(content: unknown): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .map((part) => {
      if (!isRecord(part)) return "";
      if (typeof part.text === "string") return part.text;
      return "";
    })
    .join("\n");
}

export function extractPromptForIntent(body: Record<string, unknown> | null | undefined): string {
  if (!body || typeof body !== "object") return "";

  const fromMessages = Array.isArray(body.messages)
    ? [...body.messages].reverse().find((m) => isRecord(m) && m.role === "user")
    : null;
  if (isRecord(fromMessages)) return stripHarnessWrappers(toTextContent(fromMessages.content));

  if (typeof body.input === "string") return stripHarnessWrappers(body.input);
  if (Array.isArray(body.input)) {
    const text = body.input
      .map((item) => {
        if (!isRecord(item)) return "";
        if (typeof item.content === "string") return item.content;
        if (typeof item.text === "string") return item.text;
        return "";
      })
      .filter(Boolean)
      .join("\n");
    if (text) return stripHarnessWrappers(text);
  }

  if (typeof body.prompt === "string") return stripHarnessWrappers(body.prompt);
  return "";
}

export function mapIntentToTaskType(intent: string): "coding" | "analysis" | "default" {
  switch (intent) {
    case "code":
      return "coding";
    case "reasoning":
      return "analysis";
    case "simple":
      return "default";
    case "medium":
    default:
      return "default";
  }
}

function toStringArray(input: unknown): string[] {
  if (Array.isArray(input)) {
    return input.map((v) => (typeof v === "string" ? v.trim() : "")).filter(Boolean);
  }
  if (typeof input === "string") {
    return input
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);
  }
  return [];
}

export function getIntentConfig(
  settings: Record<string, unknown> | null | undefined,
  combo: ComboLike
): IntentClassifierConfig {
  const resolvedSettings = settings || {};
  const comboAutoConfig = combo?.autoConfig || {};
  const comboConfigAuto = isRecord(combo?.config?.auto) ? combo.config.auto : {};
  const comboIntentConfig =
    (isRecord(comboAutoConfig.intentConfig) && comboAutoConfig.intentConfig) ||
    (isRecord(comboConfigAuto.intentConfig) && comboConfigAuto.intentConfig) ||
    (isRecord(combo?.config?.intentConfig) && combo.config.intentConfig) ||
    {};

  return {
    ...DEFAULT_INTENT_CONFIG,
    ...comboIntentConfig,
    ...(typeof resolvedSettings.intentDetectionEnabled === "boolean"
      ? { enabled: resolvedSettings.intentDetectionEnabled }
      : {}),
    ...(Number.isFinite(Number(resolvedSettings.intentSimpleMaxWords))
      ? { simpleMaxWords: Number(resolvedSettings.intentSimpleMaxWords) }
      : {}),
    ...(toStringArray(resolvedSettings.intentExtraCodeKeywords).length > 0
      ? { extraCodeKeywords: toStringArray(resolvedSettings.intentExtraCodeKeywords) }
      : {}),
    ...(toStringArray(resolvedSettings.intentExtraReasoningKeywords).length > 0
      ? { extraReasoningKeywords: toStringArray(resolvedSettings.intentExtraReasoningKeywords) }
      : {}),
    ...(toStringArray(resolvedSettings.intentExtraSimpleKeywords).length > 0
      ? { extraSimpleKeywords: toStringArray(resolvedSettings.intentExtraSimpleKeywords) }
      : {}),
  };
}

export async function applyRequestTagRouting(
  targets: ResolvedComboTarget[],
  body: Record<string, unknown> | null | undefined,
  log: { info?: (...args: unknown[]) => void; warn?: (...args: unknown[]) => void }
): Promise<ResolvedComboTarget[]> {
  const { tags, matchMode } = resolveRequestRoutingTags(body);
  if (tags.length === 0 || targets.length === 0) {
    return targets;
  }

  const providerIds = Array.from(
    new Set(targets.map((target) => target.providerId || target.provider))
  ).filter(
    (providerId): providerId is string => typeof providerId === "string" && providerId.length > 0
  );
  const providerConnections = new Map<string, Array<Record<string, unknown>>>();

  await Promise.all(
    providerIds.map(async (providerId) => {
      try {
        const connections = await getCachedProviderPoolConnections({
          provider: providerId,
          isActive: true,
        });
        providerConnections.set(
          providerId,
          Array.isArray(connections) ? (connections as Array<Record<string, unknown>>) : []
        );
      } catch (error) {
        log.warn?.(
          "COMBO",
          `Tag routing failed to load connections for provider=${providerId}: ${error instanceof Error ? error.message : String(error)}`
        );
        providerConnections.set(providerId, []);
      }
    })
  );

  const filteredTargets = targets.reduce<ResolvedComboTarget[]>((acc, target) => {
    const providerKey = target.providerId || target.provider;
    const candidateConnections =
      providerConnections.get(providerKey)?.filter((connection) => {
        const connectionId =
          typeof connection.id === "string" && connection.id.trim().length > 0
            ? connection.id
            : null;
        if (!connectionId) return false;
        if (target.connectionId) {
          return connectionId === target.connectionId;
        }
        return true;
      }) || [];

    const matchedConnectionIds = candidateConnections
      .filter((connection) =>
        matchesRoutingTags(
          getConnectionRoutingTags(connection.providerSpecificData),
          tags,
          matchMode
        )
      )
      .map((connection) => connection.id)
      .filter((connectionId): connectionId is string => typeof connectionId === "string");

    if (matchedConnectionIds.length === 0) {
      return acc;
    }

    if (target.connectionId) {
      acc.push(target);
      return acc;
    }

    // #3266: when a step already carries an account allowlist, intersect it with
    // the tag-matched connections (most-restrictive wins). An empty intersection
    // means no connection satisfies both constraints, so the target is dropped —
    // the same outcome the `matchedConnectionIds.length === 0` guard above yields.
    const tagMatched = Array.from(new Set(matchedConnectionIds));
    const stepAllow = Array.isArray(target.allowedConnectionIds)
      ? target.allowedConnectionIds.filter(
          (id): id is string => typeof id === "string" && id.length > 0
        )
      : null;
    const effectiveAllow =
      stepAllow && stepAllow.length > 0
        ? tagMatched.filter((id) => stepAllow.includes(id))
        : tagMatched;

    if (effectiveAllow.length === 0) {
      return acc;
    }

    acc.push({
      ...target,
      allowedConnectionIds: effectiveAllow,
    });
    return acc;
  }, []);

  if (filteredTargets.length === 0) {
    log.info?.(
      "COMBO",
      `Tag routing matched 0/${targets.length} targets for [${tags.join(", ")}] (${matchMode}); falling back to the full target set`
    );
    return targets;
  }

  log.info?.(
    "COMBO",
    `Tag routing matched ${filteredTargets.length}/${targets.length} targets for [${tags.join(", ")}] (${matchMode})`
  );
  return filteredTargets;
}

/** Resolve an expanded account to its original routing step and inherited context policy. */
function resolveScoredBaseTarget(
  candidate: AutoProviderCandidate,
  targetByExecutionKey: ReadonlyMap<string, ResolvedComboTarget>,
  targets: ResolvedComboTarget[]
): ResolvedComboTarget | undefined {
  const suffix = candidate.connectionId ? "@" + candidate.connectionId : "";
  const originalKey =
    suffix && candidate.executionKey.endsWith(suffix)
      ? candidate.executionKey.slice(0, -suffix.length)
      : candidate.executionKey;
  return (
    targetByExecutionKey.get(candidate.executionKey) ??
    targetByExecutionKey.get(originalKey) ??
    targets.find((target) => target.stepId === candidate.stepId) ??
    targets.find(
      (target) => target.provider === candidate.provider && target.modelStr === candidate.modelStr
    )
  );
}

export function scoreAutoTargets(
  targets: ResolvedComboTarget[],
  candidates: AutoProviderCandidate[],
  taskType: string | null,
  weights: ScoringWeights,
  manifestHint?: RoutingHint | null
) {
  const targetByExecutionKey = new Map(targets.map((target) => [target.executionKey, target]));
  const activeCandidates = candidates.filter((candidate) => candidate.quotaCutoffBlocked !== true);
  // Computed once per scoring pass, not per candidate — see computePoolMaxima's
  // doc comment (scoring.ts) for the O(n^2) OOM this avoids on large auto-combo
  // candidate pools (#OOM incident, zero-config auto combo expanding to 1000s
  // of provider/model targets).
  const poolMaxima = computePoolMaxima(activeCandidates as unknown as ProviderCandidate[]);

  return activeCandidates
    .map((candidate) => {
      const baseTarget = resolveScoredBaseTarget(candidate, targetByExecutionKey, targets);
      if (!baseTarget) return null;

      const target: ResolvedComboTarget = {
        ...baseTarget,
        stepId: candidate.stepId,
        executionKey: candidate.executionKey,
        modelStr: candidate.modelStr,
        provider: candidate.provider,
        connectionId: candidate.connectionId ?? baseTarget.connectionId,
      };
      const factors = calculateFactors(
        candidate as ProviderCandidate,
        activeCandidates as unknown as ProviderCandidate[],
        taskType ?? "general",
        getTaskFitness,
        manifestHint ?? undefined,
        poolMaxima
      );
      let score = calculateScore(factors, weights);
      // B17: Quota Share soft-policy deprioritization
      if ("quotaSoftPenalty" in candidate && candidate.quotaSoftPenalty === true) {
        score *= QUOTA_SOFT_DEPRIORITIZE_FACTOR;
      }
      // #4540: terminal/transient connection status soft penalty (no hard block).
      // A no-fetcher exhausted provider keeps quotaRemaining=100, so without this its
      // score would tie a healthy provider's. The penalty pushes it strictly below.
      if ("statusPenalty" in candidate && candidate.statusPenalty === true) {
        score *= STATUS_SOFT_DEPRIORITIZE_FACTOR;
      }
      // #15347: malformed quota snapshot — penalise, never block.
      if ("quotaUnreadable" in candidate && candidate.quotaUnreadable === true) {
        score *= UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR;
      }
      return {
        target,
        factors,
        score,
      };
    })
    .filter(
      (
        entry
      ): entry is {
        target: ResolvedComboTarget;
        factors: ScoringFactors;
        score: number;
      } => entry !== null
    )
    .sort((a, b) => b.score - a.score);
}

type AutoCustomModel = { id: string; supportedEndpoints?: readonly string[] };

function isValidAutoCustomModel(model: unknown): model is AutoCustomModel {
  if (!model || typeof model !== "object" || Array.isArray(model)) return false;
  const candidate = model as { id?: unknown; supportedEndpoints?: unknown };
  if (typeof candidate.id !== "string" || candidate.id.length === 0) return false;
  if (candidate.supportedEndpoints === undefined) return true;
  return (
    Array.isArray(candidate.supportedEndpoints) &&
    candidate.supportedEndpoints.every((endpoint) => typeof endpoint === "string")
  );
}

/**
 * `customModels` is an operator-writable key_value JSON blob: drop rows that are not
 * objects with a non-empty string `id` (and, when present, a string[] `supportedEndpoints`)
 * so one malformed row cannot abort the auto-pool expansion.
 */
function sanitizeAutoCustomModels(rawModels: unknown): AutoCustomModel[] {
  return Array.isArray(rawModels) ? rawModels.filter(isValidAutoCustomModel) : [];
}

async function expandNativeAutoComboPool(
  providerId: string,
  eligibleTargets: ResolvedComboTarget[],
  seenModelStrs: Set<string>,
  allConnections: ActiveConnectionRecord[]
): Promise<void> {
  try {
    const connections = allConnections.filter(
      (connection) =>
        typeof connection.provider === "string" &&
        typeof connection.id === "string" &&
        canonicalAutoComboProviderId(connection.provider) === providerId
    );
    for (const candidate of await getNativeAutoComboCandidates(
      providerId,
      connections,
      getProviderModels(providerId)
    )) {
      const modelStr = providerId + "/" + candidate.modelId;
      if (seenModelStrs.has(modelStr)) continue;
      seenModelStrs.add(modelStr);
      eligibleTargets.push({
        kind: "model",
        stepId: modelStr,
        executionKey: modelStr,
        provider: providerId,
        providerId,
        modelStr,
        weight: 1,
        connectionId: null,
        allowedConnectionIds: candidate.allowedConnectionIds,
        label: null,
      });
    }
  } catch {
    // Preserve explicit targets and continue other providers when native inventory is unreadable.
  }
}

async function providerAutoModelIds(
  providerId: string,
  hiddenModels: Set<string> | undefined
): Promise<string[]> {
  const [admitted, rawCustomModels] = await Promise.all([
    loadAdmittedSyncedModels(providerId),
    getCustomModels(providerId),
  ]);
  const syncedModelsRaw = admitted.models;
  const customModels = sanitizeAutoCustomModels(rawCustomModels);
  const syncedModels = filterChatSelectableModels(providerId, syncedModelsRaw);
  // Custom rows include speech / transcription / image models imported from a
  // media provider's local catalog or added by hand; they are not chat targets.
  const chatCustomModels = filterChatSelectableModels(providerId, customModels);
  const userVisibleIds = new Set<string>();
  for (const m of syncedModels) if (m.id && !hiddenModels?.has(m.id)) userVisibleIds.add(m.id);
  for (const m of chatCustomModels) if (m.id && !hiddenModels?.has(m.id)) userVisibleIds.add(m.id);
  // A provider whose custom rows are all non-chat still has user models, so it
  // must not fall back to its static chat catalog.
  const hasUserModels =
    admitted.freeOnlyExhausted ||
    userVisibleIds.size > 0 ||
    customModels.some((m: { id?: string }) => m.id && !hiddenModels?.has(m.id));
  const expandIds = hasUserModels
    ? Array.from(userVisibleIds)
    : getProviderModels(providerId).map((m) => m.id);
  return expandIds.filter((modelId) => !isKnownToolCallOnlyModel(providerId, modelId));
}

/**
 * For an auto-combo WITHOUT an explicit `candidatePool`, broaden the eligible
 * targets to every model of every active provider connection so the router has
 * the full pool to score over. Already-present `modelStr`s are not duplicated.
 *
 * Best-effort: if loading active connections or provider models throws, the
 * explicitly-resolved targets are returned unchanged (the combo still runs).
 * Exported for unit testing. Mutates and returns `eligibleTargets`.
 */
export async function expandAutoComboCandidatePool(
  eligibleTargets: ResolvedComboTarget[],
  combo: { autoConfig?: unknown; config?: unknown } | null | undefined,
  apiKeyAllowedConnectionIds: string[] | null = null
): Promise<ResolvedComboTarget[]> {
  const connectionScope = normalizeAutoConnectionScope(apiKeyAllowedConnectionIds);
  if (connectionScope) {
    return expandRestrictedAutoComboCandidatePool(eligibleTargets, combo, connectionScope);
  }

  for (let index = eligibleTargets.length - 1; index >= 0; index -= 1) {
    const target = eligibleTargets[index];
    if (isCommonChatGptWebRetiredProviderId(target.providerId || target.provider)) {
      eligibleTargets.splice(index, 1);
    }
  }

  // An operator-defined pool is final; never widen it with the active catalog:
  //  - explicit `candidatePool`;
  //  - #15546: `auto/subscription` promises plan-included capacity only. An empty
  //    pool must stay empty (fail closed) rather than widen to the paid catalog;
  //  - #COMBO-REF / populated `models[]`: the resolved eligibleTargets already
  //    represent the operator's intended pool (combo-ref entries, or the dashboard
  //    multi-model editor with strategy=auto). Expansion to every active provider's
  //    catalog would silently inject models the operator never approved. Only
  //    pure-auto combos (no pre-populated models[]) fall through to the
  //    full-catalog expansion so they can score every model.
  if (hasOperatorDefinedAutoPool(resolveLocalAutoConfig(combo), combo)) return eligibleTargets;

  try {
    const allConnections = await getCachedProviderPoolConnections({ isActive: true });
    const providerIds = [
      ...new Set(
        (allConnections as Array<{ provider?: unknown }>)
          .map((c) => c.provider)
          .filter(
            (p): p is string =>
              typeof p === "string" &&
              p.length > 0 &&
              !isRetiredAutoProviderId(p) &&
              !getRegistryEntry(p)?.manualRoutingOnly
          )
          .map(canonicalAutoComboProviderId)
      ),
    ];
    // Pre-build a Set of already-present modelStr values so candidate-pool
    // expansion doesn't turn into O(n^2) per provider. See #OOM incident
    // (zero-config auto combo expanding to 1000s of provider/model targets).
    const seenModelStrs = new Set(
      eligibleTargets.map((t) => canonicalAutoComboModelId(targetProvider(t), t.modelStr))
    );
    const hiddenModelsMap = getHiddenModelsByProvider();
    for (const providerId of providerIds) {
      if (hasNativeAutoComboInventory(providerId)) {
        await expandNativeAutoComboPool(
          providerId,
          eligibleTargets,
          seenModelStrs,
          allConnections as ActiveConnectionRecord[]
        );
        continue;
      }
      // #auto-pool-visible-only: when the operator has synced/custom models for
      // this provider, expand ONLY those (minus hidden); fall back to the static
      // catalog only when the user has none. This keeps catalog-only models
      // (e.g. openrouter/auto) out of pure-auto pools when the operator only
      // synced a subset (e.g. OpenRouter with importFreeModelsOnly).
      // #11088 (option 1): the synced store now persists non-chat models too —
      // chat combo pools must keep filtering them out at read time.
      // A free-only connection contributes only its free rows; a provider whose
      // free-only connections list no free model has nothing to expand.
      const expandIds = await providerAutoModelIds(providerId, hiddenModelsMap.get(providerId));
      for (const modelId of expandIds) {
        const modelStr = `${providerId}/${modelId}`;
        if (!seenModelStrs.has(modelStr)) {
          seenModelStrs.add(modelStr);
          eligibleTargets.push({
            kind: "model",
            stepId: modelStr,
            executionKey: modelStr,
            provider: providerId,
            providerId: providerId,
            modelStr,
            weight: 1,
            connectionId: null,
            label: null,
          });
        }
      }
    }
  } catch {
    // Best-effort candidate expansion only: if loading active connections or
    // provider models fails, fall back to the explicitly-resolved targets
    // rather than aborting the combo. The push above is the only mutation,
    // so a throw leaves eligibleTargets exactly as explicit resolution built it.
  }

  return eligibleTargets;
}

const autoPoolLog = logger("COMBO_AUTO");

type AutoComboLike = { autoConfig?: unknown; config?: unknown } | null | undefined;

function resolveLocalAutoConfig(combo: AutoComboLike): Record<string, unknown> {
  return (
    (combo?.autoConfig as Record<string, unknown> | undefined) ||
    (isRecord((combo?.config as Record<string, unknown>)?.auto)
      ? ((combo?.config as Record<string, unknown>).auto as Record<string, unknown>)
      : null) ||
    (combo?.config as Record<string, unknown> | undefined) ||
    {}
  );
}

function isRetiredAutoProviderId(providerId: unknown): boolean {
  return (
    isMicrosoftDesignerWebRetiredProviderId(providerId) ||
    isRuntimeRetiredProviderId(providerId) ||
    isCommonChatGptWebRetiredProviderId(providerId)
  );
}

/**
 * Resolve the active connections an API key may use, grouped by provider.
 * Returns `null` when the lookup fails: authorization scope is not a
 * best-effort optimization, so the caller must return no candidates instead of
 * falling back to an unscoped catalog target. The failure is logged (message
 * sanitized) so an empty pool is diagnosable rather than silent.
 */
async function loadPermittedConnectionsByProvider(
  connectionScope: ReadonlySet<string>
): Promise<Map<string, ActiveConnectionRecord[]> | null> {
  try {
    const allConnections = (await getCachedProviderPoolConnections({
      isActive: true,
    })) as Array<Record<string, unknown>>;
    const permitted = permittedActiveConnections(allConnections, connectionScope).filter(
      (connection) => !isRetiredAutoProviderId(connection.provider)
    );
    return groupConnectionsByProvider(permitted);
  } catch (error) {
    autoPoolLog.warn(
      "Restricted auto pool: active connection lookup failed; returning no candidates",
      {
        scopeSize: connectionScope.size,
        error: sanitizeErrorMessage(error instanceof Error ? error.message : String(error)),
      }
    );
    return null;
  }
}

/**
 * A provider's synced models as the pools may use them: a free-only connection
 * contributes only its free rows, and `freeOnlyExhausted` says the provider's
 * free-only connections list no free model (so a pool must not fall back to
 * the static catalog).
 */
async function loadAdmittedSyncedModels(providerId: string) {
  const [syncedByConnection, admissionRefs] = await Promise.all([
    getSyncedAvailableModelsByConnection(providerId),
    getActiveConnectionAdmissionRefs(providerId),
  ]);
  const admitted = admitSyncedModelsByConnection(providerId, syncedByConnection, admissionRefs);
  return { models: unionAdmittedModels(admitted), freeOnlyExhausted: admitted.freeOnlyExhausted };
}

/** Chat-selectable, non-hidden model ids a restricted provider contributes to the pool. */
async function resolveRestrictedProviderModelIds(
  providerId: string,
  hiddenModels: ReadonlySet<string> | undefined
): Promise<string[]> {
  const [admitted, customModelsRaw] = await Promise.all([
    loadAdmittedSyncedModels(providerId),
    getCustomModels(providerId),
  ]);
  const syncedModels = filterChatSelectableModels(providerId, admitted.models);
  const customModels = filterChatSelectableModels(
    providerId,
    Array.isArray(customModelsRaw)
      ? customModelsRaw.filter(
          (model): model is { id: string; supportedEndpoints?: string[] } =>
            isRecord(model) && typeof model.id === "string" && model.id.length > 0
        )
      : []
  );
  const userVisibleIds = new Set<string>();
  for (const model of [...syncedModels, ...customModels]) {
    if (model.id && !hiddenModels?.has(model.id)) userVisibleIds.add(model.id);
  }
  const modelIds =
    userVisibleIds.size > 0 || admitted.freeOnlyExhausted
      ? Array.from(userVisibleIds)
      : filterChatSelectableModels(providerId, getProviderModels(providerId))
          .map((model) => model.id)
          .filter((modelId) => !hiddenModels?.has(modelId));
  return modelIds.filter((modelId) => !isKnownToolCallOnlyModel(providerId, modelId));
}

function pushConnectionBoundTargets(
  scopedTargets: ResolvedComboTarget[],
  seenTargets: Set<string>,
  providerId: string,
  modelIds: readonly string[],
  providerConnections: readonly ActiveConnectionRecord[]
): void {
  for (const modelId of modelIds) {
    const modelStr = `${providerId}/${modelId}`;
    for (const connection of providerConnections) {
      const identity = `${modelStr}\0${connection.id}`;
      if (seenTargets.has(identity)) continue;
      seenTargets.add(identity);
      scopedTargets.push({
        kind: "model",
        stepId: modelStr,
        executionKey: `${modelStr}@${connection.id}`,
        provider: providerId,
        providerId,
        modelStr,
        weight: 1,
        connectionId: connection.id,
        allowedConnectionIds: [connection.id],
        authType: typeof connection.authType === "string" ? connection.authType : null,
        label: null,
      });
    }
  }
}

/**
 * True when the combo's own configuration already defines the candidate pool,
 * so the full active-provider catalog must NOT be appended: an explicit
 * `candidatePool`, a `failClosedWhenEmpty` pool (#15546: `auto/subscription`
 * promises plan-included capacity only and fails closed when empty), or a
 * populated `models[]`.
 */
function hasOperatorDefinedAutoPool(
  localAutoConfig: Record<string, unknown>,
  combo: AutoComboLike
): boolean {
  if (Array.isArray(localAutoConfig.candidatePool) && localAutoConfig.candidatePool.length > 0) {
    return true;
  }
  if (localAutoConfig.failClosedWhenEmpty === true) return true;
  const explicitModels = (combo as Record<string, unknown> | null | undefined)?.models;
  return Array.isArray(explicitModels) && explicitModels.length > 0;
}

async function expandRestrictedAutoComboCandidatePool(
  eligibleTargets: ResolvedComboTarget[],
  combo: AutoComboLike,
  connectionScope: ReadonlySet<string>
): Promise<ResolvedComboTarget[]> {
  const connectionsByProvider = await loadPermittedConnectionsByProvider(connectionScope);
  if (!connectionsByProvider) return [];

  const nonRetiredTargets = eligibleTargets.filter(
    (target) => !isRetiredAutoProviderId(target.providerId || target.provider)
  );
  const scopedTargets = expandTargetsWithinConnectionScope(
    nonRetiredTargets,
    connectionsByProvider,
    connectionScope
  );
  if (hasOperatorDefinedAutoPool(resolveLocalAutoConfig(combo), combo)) return scopedTargets;

  const seenTargets = new Set(
    scopedTargets.map(
      (target) =>
        canonicalAutoComboModelId(targetProvider(target), target.modelStr) +
        "\0" +
        (target.connectionId ?? "")
    )
  );
  const hiddenModelsMap = getHiddenModelsByProvider();
  for (const [providerId, providerConnections] of connectionsByProvider) {
    if (getRegistryEntry(providerId)?.manualRoutingOnly) continue;
    try {
      if (hasNativeAutoComboInventory(providerId)) {
        for (const candidate of await getNativeAutoComboCandidates(
          providerId,
          providerConnections,
          getProviderModels(providerId)
        )) {
          const allowed = new Set(candidate.allowedConnectionIds);
          pushConnectionBoundTargets(
            scopedTargets,
            seenTargets,
            providerId,
            [candidate.modelId],
            providerConnections.filter((connection) => allowed.has(connection.id))
          );
        }
        continue;
      }
      const modelIds = await resolveRestrictedProviderModelIds(
        providerId,
        hiddenModelsMap.get(providerId)
      );
      pushConnectionBoundTargets(
        scopedTargets,
        seenTargets,
        providerId,
        modelIds,
        providerConnections
      );
    } catch {
      // One provider's model inventory is best-effort. The already-scoped
      // explicit targets and every other permitted provider remain available.
      continue;
    }
  }
  return scopedTargets;
}

/**
 * Derive a STABLE per-conversation session key for combo context-cache pinning when
 * the client did not provide an explicit session id (#3825).
 *
 * Most OpenAI-compatible clients send no session id, so the server-side pin added by
 * #3399 (gated on `relayOptions?.sessionId`) never engaged → combos rotated every turn,
 * causing upstream prompt-cache misses, cold high-reasoning starts and intermittent
 * 504s. We reuse `extractSessionAffinityKey(body)` (the same conversation fingerprint
 * used for codex failover affinity), which hashes the first user/system message — stable
 * across turns of the same conversation and identical on turn 2 of a continued chat.
 *
 * Returns null when no stable fingerprint is available (e.g. empty body), in which case
 * the caller falls back to NO pinning — preserving prior behavior rather than guessing.
 */
export function deriveComboSessionKey(body: Record<string, unknown>): string | null {
  try {
    return extractSessionAffinityKey(body) ?? null;
  } catch {
    return null;
  }
}

/**
 * Surface TTFT/E2E-latency/tokens-per-second from a historical latency-stats
 * entry onto an AutoProviderCandidate's speed-telemetry fields (#6875). Pure
 * projection — only positive, finite numbers pass through; anything else is
 * omitted so the existing speed-ranking factor (speedRanking.ts, #6011) falls
 * back to its own pool-median default instead of scoring on a bad 0/NaN.
 */
export function deriveSpeedTelemetry(
  metric: HistoricalLatencyStatsEntry | null
): Pick<AutoProviderCandidate, "avgTtftMs" | "avgE2ELatencyMs" | "avgTokensPerSecond"> {
  const positive = (value: unknown): number | undefined =>
    typeof value === "number" && Number.isFinite(value) && value > 0 ? value : undefined;

  return {
    avgTtftMs: positive(metric?.avgTtftMs),
    avgE2ELatencyMs: positive(metric?.avgE2ELatencyMs),
    avgTokensPerSecond: positive(metric?.avgTokensPerSecond),
  };
}
