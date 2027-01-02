/**
 * Stateful + async reset-aware / reset-window quota strategies for combo routing.
 *
 * Holds the per-connection quota snapshot cache and helpers
 * that read/write them and the strategy orderers. Extracted byte-identically
 * from combo.ts (QG v2 Fase 9 T5 D7b) — the larger, stateful half of the
 * reset-aware quota block. The pure scoring/window-math half lives in
 * ./quotaScoring.ts and is imported here.
 *
 * State cohesion: `resetAwareQuotaCache` and
 * `MAX_RESET_AWARE_CACHE` MUST remain single instances defined once here,
 * alongside their only readers/writers (`fetchResetAwareQuotaWithCache`).
 * Connection lists go through `getCachedProviderPoolConnections` (5s TTL,
 * invalidated on connection writes). Do not add a second connection cache.
 *
 * Cross-module state: the tie-band round-robin in orderTargetsByResetAwareQuota
 * and orderTargetsByResetWindow shares the same rrCounters Map from ./rrState.ts
 * (D7a) so reset-aware tie rotation stays consistent with round-robin routing.
 *
 * @changes
 * - [2026-07-24] [Composer] - Exclude Antigravity accounts without stored projectId from reset-aware pool
 * - [2026-07-24] [Composer] - Skip quota-exhausted and rate-limited connections in reset-aware expansion
 *
 * Pure leaf: this module never imports from the combo barrel.
 */

import {
  getRuntimeProviderProfile,
  cooldownUntilMs,
  isAccountUnavailable,
  type ProviderProfile,
} from "../accountFallback.ts";
import { PRE_SCREEN_CONCURRENCY } from "../comboConfig.ts";
import { getQuotaFetcher, isCodexPaidCreditsBacked, type QuotaInfo } from "../quotaPreflight.ts";
import { getCircuitBreaker } from "../../../src/shared/utils/circuitBreaker";
import { getCachedProviderPoolConnections } from "../providerConnectionPool.ts";
import { advanceRrCounter, MAX_RR_COUNTERS, rrCounters } from "./rrState.ts";
import type { PreDispatchExclusion } from "./pinRecovery.ts";
import {
  combineOpenPoolVerdicts,
  createPoolGaps,
  excludeSpentQuotaTargets,
  isQuotaParked,
  isUnexplainedAbsence,
  recordPoolOmissions,
  unpinnedOmissions,
  type OpenPoolVerdict,
  type PoolGaps,
} from "./quotaPoolAccounting.ts";
import { parseModel } from "../model.ts";
import type { ResolvedComboTarget, IsModelAvailable } from "./types.ts";
import {
  resolveResetAwareConfig,
  resolveResetWindowConfig,
  getResetAwareProvider,
  scoreResetAwareQuota,
  getResetAwareRemainingPercent,
  getResetWindowRemainingMs,
  resolveExpiryFirstConfig,
  scoreExpiryFirstQuota,
  type QuotaFetchCacheConfig,
} from "./quotaScoring.ts";
import { secureRandomFloat, secureRandomInt } from "../../../src/shared/utils/secureRandom.ts";
import { rankByHeadroom, type HeadroomSaturation } from "./headroomRanking.ts";
import { resolveQuotaWeightedScoring, scoreQuotaPace } from "./quotaPaceScoring.ts";
import { resolvePlanCapacity } from "./quotaPlanCapacity.ts";
import { isRecord } from "./comboData.ts";
import { getInflight, reserveInflight } from "./quotaShareInflight.ts";
import { preferAntigravityConnectionsWithStoredProject } from "../antigravityProjectPersist.ts";
import { getQuotaFetchScope, quotaWindowNamesForScope } from "../antigravityQuotaFamily.ts";
import { getCodexQuotaWindowFilterForModel } from "../../config/codexQuotaScopes.ts";
import {
  getQuotaSnapshotFetchedAt,
  getQuotaWeightedRemainingPercent,
  isQuotaExhaustedForRequest,
  getQuotaCache,
  isQuotaRefusalMarked,
} from "../../../src/domain/quotaCache.ts";

export { isQuotaExhaustedForRequest };

export type SyncedAvailableModelEntry = string | { id?: unknown; name?: unknown; model?: unknown };

export type SyncedAvailableModelsReader = (
  providerId: string
) => Promise<Record<string, SyncedAvailableModelEntry[]> | null | undefined>;

let syncedAvailableModelsReader: SyncedAvailableModelsReader | null = null;

export function registerSyncedAvailableModelsReader(
  reader: SyncedAvailableModelsReader | null
): void {
  syncedAvailableModelsReader = reader;
}

function normalizeSyncedModelId(modelId: string): string {
  let normalized = modelId.trim().toLowerCase();
  if (!normalized) return "";
  if (normalized.endsWith("[1m]")) {
    normalized = normalized.slice(0, -4).trim();
  }
  const slashIdx = normalized.indexOf("/");
  if (slashIdx !== -1) {
    normalized = normalized.slice(slashIdx + 1).trim();
  }
  return normalized;
}

function extractSyncedModelEntryName(entry: unknown): string {
  if (typeof entry === "string") return entry;
  if (!isRecord(entry)) return "";
  if (typeof entry.id === "string") return entry.id;
  if (typeof entry.name === "string") return entry.name;
  if (typeof entry.model === "string") return entry.model;
  return "";
}

function extractSyncedModelSet(entries: unknown): Set<string> | null {
  if (!Array.isArray(entries) || entries.length === 0) return null;
  const set = new Set<string>();
  for (const entry of entries) {
    const normalized = normalizeSyncedModelId(extractSyncedModelEntryName(entry));
    if (normalized) set.add(normalized);
  }
  return set.size > 0 ? set : null;
}

function getSyncedProviderKeys(provider: string): string[] {
  return provider === "agy" || provider === "antigravity" ? ["agy", "antigravity"] : [provider];
}

async function mergeSyncedModelsFromReader(
  key: string,
  result: Map<string, Set<string>>
): Promise<void> {
  if (!syncedAvailableModelsReader) return;
  try {
    const byConn = await syncedAvailableModelsReader(key);
    if (!byConn || typeof byConn !== "object") return;
    for (const [connId, entries] of Object.entries(byConn)) {
      if (result.has(connId)) continue;
      const modelSet = extractSyncedModelSet(entries);
      if (modelSet) result.set(connId, modelSet);
    }
  } catch {
    // Fail open if synced model inventory cannot be read.
  }
}

async function loadSyncedModelsByConnectionForProvider(
  provider: string,
  cache: Map<string, Map<string, Set<string>>>
): Promise<Map<string, Set<string>>> {
  const cached = cache.get(provider);
  if (cached) return cached;

  const result = new Map<string, Set<string>>();
  cache.set(provider, result);
  if (!syncedAvailableModelsReader) return result;

  for (const key of getSyncedProviderKeys(provider)) {
    await mergeSyncedModelsFromReader(key, result);
  }
  return result;
}

function resolveSyncedProviderKey(target: ResolvedComboTarget): string | null {
  const targetProvider = getResetAwareProvider(target);
  const rawProvider = (target.providerId || target.provider || "").toLowerCase();
  if (rawProvider === "agy") return "agy";
  if (targetProvider === "antigravity" || targetProvider === "agy") return targetProvider;
  return rawProvider === "antigravity" ? "antigravity" : null;
}

async function buildSyncedModelExclusionSet(
  target: ResolvedComboTarget,
  connectionIds: string[],
  poolIds: Set<unknown>,
  syncedModelsCache: Map<string, Map<string, Set<string>>>
): Promise<Set<string> | null> {
  const syncedProviderKey = resolveSyncedProviderKey(target);
  if (!syncedProviderKey) return null;
  const syncedByConn = await loadSyncedModelsByConnectionForProvider(
    syncedProviderKey,
    syncedModelsCache
  );
  const requestedModel = normalizeSyncedModelId(
    parseModel(target.modelStr).model || target.modelStr || ""
  );
  if (!requestedModel) return null;
  const anyAdvertises = connectionIds.some(
    (id) => poolIds.has(id) && syncedByConn.get(id)?.has(requestedModel)
  );
  if (!anyAdvertises) return null;
  const excluded = new Set<string>();
  for (const id of connectionIds) {
    const advertised = syncedByConn.get(id);
    if (advertised && advertised.size > 0 && !advertised.has(requestedModel)) {
      excluded.add(id);
    }
  }
  return excluded;
}

/**
 * How long a stored quota snapshot stays good enough to be counted as confident
 * headroom by the quota-weighted A pool.
 *
 * Matches the background refresh cadence for active accounts (quotaCache's
 * ACTIVE_TTL_MS), doubled to absorb one missed refresh tick. Past that the
 * snapshot says "unknown", not "empty": the connection drops to the B pool and
 * is still routed to when nothing fresher has room.
 */
export const QUOTA_WEIGHTED_MAX_SNAPSHOT_AGE_MS = 10 * 60 * 1000;

const RESET_AWARE_QUOTA_FETCH_CONCURRENCY = 5;
const HEADROOM_SATURATION_FETCH_CONCURRENCY = 5;

const MAX_RESET_AWARE_CACHE = 200;

const resetAwareQuotaCache = new Map<
  string,
  { fetchedAt: number; quota: unknown; refreshPromise: Promise<unknown> | null }
>();

async function getQuotaAwareConnectionsForTarget(
  target: ResolvedComboTarget,
  connectionCache: Map<string, Array<Record<string, unknown>>>,
  connectionLoadPromises: Map<string, Promise<Array<Record<string, unknown>>>>,
  comboName: string,
  log: { warn?: (...args: unknown[]) => void },
  poolGaps?: PoolGaps
) {
  const provider = getResetAwareProvider(target);
  if (!provider || !getQuotaFetcher(provider)) return [];
  if (!connectionCache.has(provider)) {
    if (!connectionLoadPromises.has(provider)) {
      connectionLoadPromises.set(
        provider,
        (async () => {
          try {
            const connections = await getCachedProviderPoolConnections({
              provider,
              isActive: true,
            });
            let activeConnections = Array.isArray(connections)
              ? (connections as Array<Record<string, unknown>>).filter(
                  (connection) =>
                    connection.isActive !== false &&
                    String(connection.testStatus || "")
                      .trim()
                      .toLowerCase() !== "banned"
                )
              : [];
            if (provider === "antigravity" || provider === "agy") {
              const preferred = preferAntigravityConnectionsWithStoredProject(activeConnections);
              recordPoolOmissions(poolGaps, provider, activeConnections, preferred);
              activeConnections = preferred;
            }
            return activeConnections;
          } catch (error) {
            log.warn?.("COMBO", "Reset-aware failed to load quota-aware connections.", {
              comboName,
              err: error,
              operation: "getProviderConnections",
              provider,
            });
            poolGaps?.loadFailures.add(provider);
            return [];
          }
        })()
      );
    }

    const connections = await connectionLoadPromises.get(provider)!;
    connectionCache.set(provider, connections);
  }
  return connectionCache.get(provider) || [];
}

function normalizeConnectionIds(value: unknown): string[] | null {
  if (!Array.isArray(value)) return null;
  const ids = value.filter(
    (connectionId): connectionId is string =>
      typeof connectionId === "string" && connectionId.trim().length > 0
  );
  return ids.length > 0 ? ids : null;
}

function filterAllowedConnectionIds(
  connectionIds: string[],
  apiKeyAllowedConnectionIds: string[] | null | undefined
): string[] {
  const allowedIds = normalizeConnectionIds(apiKeyAllowedConnectionIds);
  if (!allowedIds) return connectionIds;
  const allowedSet = new Set(allowedIds);
  return connectionIds.filter((connectionId) => allowedSet.has(connectionId));
}

function getTargetConnectionIds(
  target: ResolvedComboTarget,
  connections: Array<Record<string, unknown>>
): string[] {
  let connectionIds: string[];
  if (target.connectionId) {
    return [target.connectionId];
  }

  if (Array.isArray(target.allowedConnectionIds) && target.allowedConnectionIds.length > 0) {
    return target.allowedConnectionIds.filter(
      (connectionId): connectionId is string =>
        typeof connectionId === "string" && connectionId.trim().length > 0
    );
  }

  connectionIds = connections
    .map((connection) => (typeof connection.id === "string" ? connection.id : null))
    .filter((connectionId): connectionId is string => !!connectionId);
  return connectionIds;
}

/**
 * Exported for the connection-aware expansion pipeline stage
 * (connectionAwareExpansion.ts) so quota-aware combo strategies can share the
 * A-group per-connection expander without duplicating its logic.
 * Exclusions stay request-scoped so callers can distinguish a cooling pool
 * from a missing model without admitting a cooling account.
 *
 * #23295: the expander also counts at the door. Every account that enters (in scope
 * for this API key and model) must leave as an expanded target, a recorded
 * exclusion or a quota drop; `unexplainedDrops` counts the rest (failed lookup,
 * terminal status, account missing from the pool, any future silent `continue`),
 * so a caller never mistakes an incomplete pool for a quota-exhausted one.
 */
export async function expandTargetsByQuotaAwareConnections(
  targets: ResolvedComboTarget[],
  comboName: string,
  log: { warn?: (...args: unknown[]) => void },
  apiKeyAllowedConnectionIds?: string[] | null,
  opts?: { skipExhaustionFilter?: boolean }
): Promise<{
  connectionById: Map<string, Record<string, unknown>>;
  expandedTargets: ResolvedComboTarget[];
  exclusions: PreDispatchExclusion[];
  /** Accounts dropped because their quota is spent (including quota-parked cooldowns). */
  quotaDroppedTargets: ResolvedComboTarget[];
  /** Accounts that entered and left without an expansion, a recorded exclusion or a quota drop. */
  unexplainedDrops: number;
}> {
  const connectionCache = new Map<string, Array<Record<string, unknown>>>();
  const connectionLoadPromises = new Map<string, Promise<Array<Record<string, unknown>>>>();
  const syncedModelsCache = new Map<string, Map<string, Set<string>>>();
  const connectionById = new Map<string, Record<string, unknown>>();
  const expandedTargets: ResolvedComboTarget[] = [];
  const exclusions: PreDispatchExclusion[] = [];
  const quotaDroppedTargets: ResolvedComboTarget[] = [];
  const poolGaps = createPoolGaps();
  let entered = 0;
  let explained = 0;

  const targetsWithConnections = await Promise.all(
    targets.map(async (target) => ({
      connections: await getQuotaAwareConnectionsForTarget(
        target,
        connectionCache,
        connectionLoadPromises,
        comboName,
        log,
        poolGaps
      ),
      target,
    }))
  );

  for (const { target, connections } of targetsWithConnections) {
    for (const connection of connections) {
      if (typeof connection.id === "string") connectionById.set(connection.id, connection);
    }

    const unrestrictedConnectionIds = getTargetConnectionIds(target, connections);
    const connectionIds = filterAllowedConnectionIds(
      unrestrictedConnectionIds,
      apiKeyAllowedConnectionIds
    );
    const targetProvider = getResetAwareProvider(target);
    // Active accounts a preference left out of an unpinned pool are unexplained exits,
    // unless they do not serve this model (checked once the pool is known).
    const omittedIds = targetProvider
      ? filterAllowedConnectionIds(
          unpinnedOmissions(target, poolGaps, targetProvider),
          apiKeyAllowedConnectionIds
        )
      : [];
    if (connectionIds.length === 0) {
      entered += omittedIds.length;
      if (targetProvider && getQuotaFetcher(targetProvider)) {
        // No active account in scope is an empty pool, not a failure; only a pool
        // that could not be read leaves this target unexplained.
        if (poolGaps.loadFailures.has(targetProvider)) entered += 1;
        continue;
      }
      if (
        unrestrictedConnectionIds.length > 0 &&
        normalizeConnectionIds(apiKeyAllowedConnectionIds)
      ) {
        continue;
      }
      expandedTargets.push(target);
      continue;
    }

    const poolIds = new Set(connections.map((connection) => connection.id));
    // Omitted accounts join the synced-model check; only pool accounts decide whether
    // the synced lists are trusted, so an unreadable pool still filters nothing.
    const syncedExcludedIds = await buildSyncedModelExclusionSet(
      target,
      [...connectionIds, ...omittedIds],
      poolIds,
      syncedModelsCache
    );
    entered += omittedIds.filter((id) => !syncedExcludedIds?.has(id)).length;

    entered += connectionIds.length;
    for (const connectionId of connectionIds) {
      const provider = getResetAwareProvider(target);
      const connection = connectionById.get(connectionId);
      if (syncedExcludedIds?.has(connectionId)) {
        // The account does not serve this model: out of scope, not a failure.
        explained += 1;
        continue;
      }
      if (provider && getQuotaFetcher(provider) && !poolIds.has(connectionId)) {
        // Inactive, banned or deleted accounts are outside the pool whether the step
        // pins them or not; an unreadable pool or a preference omission leaves them
        // unexplained.
        if (!isUnexplainedAbsence(poolGaps, provider, connectionId)) explained += 1;
        continue;
      }
      const quotaExhausted = Boolean(
        provider &&
        isQuotaExhaustedForRequest(
          connectionId,
          provider,
          target.modelStr || null,
          connection?.providerSpecificData
        )
      );
      if (
        connection &&
        typeof connection.rateLimitedUntil === "string" &&
        isAccountUnavailable(connection.rateLimitedUntil)
      ) {
        const status = String(connection.testStatus || "")
          .trim()
          .toLowerCase();
        // Terminal or exhausted accounts do not recover merely because this
        // timer expires. ACL and pool membership were already checked above.
        if (
          !quotaExhausted &&
          !["banned", "deactivated", "expired", "credits_exhausted"].includes(status)
        ) {
          exclusions.push({
            provider: target.provider,
            model: parseModel(target.modelStr).model || target.modelStr,
            reason: "connection_cooldown",
            // Use the same ISO/numeric-epoch normalization as the cooldown gate,
            // and bound persisted timestamps like parsed upstream retry hints.
            retryAfterMs: Math.max(
              1,
              Math.min(
                cooldownUntilMs(connection.rateLimitedUntil) - Date.now(),
                24 * 60 * 60 * 1000
              )
            ),
          });
          explained += 1;
        } else if (isQuotaParked(status, quotaExhausted)) {
          quotaDroppedTargets.push(target);
          explained += 1;
        }
        // Any other terminal status leaves unexplained: it is not a quota or a timer.
        continue;
      }
      if (!opts?.skipExhaustionFilter && quotaExhausted) {
        quotaDroppedTargets.push(target);
        explained += 1;
        continue;
      }
      expandedTargets.push({
        ...target,
        connectionId,
        ...(target.connectionId === connectionId ? {} : { expandedConnection: true }),
        executionKey:
          target.connectionId === connectionId
            ? target.executionKey
            : `${target.executionKey}@${connectionId}`,
      });
      explained += 1;
    }
  }

  return {
    connectionById,
    expandedTargets,
    exclusions,
    quotaDroppedTargets,
    unexplainedDrops: entered - explained,
  };
}

async function scoreQuotaAwareTargets<TScore extends object>({
  comboName,
  config,
  connectionById,
  expandedTargets,
  log,
  scoreQuota,
}: {
  comboName: string;
  config: QuotaFetchCacheConfig;
  connectionById: Map<string, Record<string, unknown>>;
  expandedTargets: ResolvedComboTarget[];
  log: { warn?: (...args: unknown[]) => void };
  scoreQuota: (
    quota: unknown,
    target: ResolvedComboTarget,
    connection?: Record<string, unknown>
  ) => TScore;
}): Promise<Array<{ target: ResolvedComboTarget; index: number } & TScore>> {
  const quotaPromises = new Map<string, Promise<unknown>>();

  return mapWithConcurrency(
    expandedTargets,
    RESET_AWARE_QUOTA_FETCH_CONCURRENCY,
    async (target, index) => {
      let quota: unknown = null;
      const provider = getResetAwareProvider(target);
      const fetcher = provider ? getQuotaFetcher(provider) : null;
      const connection = target.connectionId ? connectionById.get(target.connectionId) : undefined;
      if (fetcher && provider && target.connectionId) {
        const quotaKey = `${provider}:${target.connectionId}:${getQuotaFetchScope(provider, target.modelStr)}`;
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
              config,
              log,
              comboName,
            })
          );
        }
        quota = await quotaPromises.get(quotaKey)!;
      }

      return { target, index, ...scoreQuota(quota, target, connection) };
    }
  );
}

function rotateLeadingTies<T extends { target: ResolvedComboTarget }>(
  sortedTargets: T[],
  tiedTargets: T[],
  key: string
): T[] {
  let orderedTiedTargets = tiedTargets;
  if (tiedTargets.length > 1) {
    const counter = rrCounters.get(key) || 0;
    if (!rrCounters.has(key) && rrCounters.size >= MAX_RR_COUNTERS) {
      const oldest = rrCounters.keys().next().value;
      if (oldest !== undefined) rrCounters.delete(oldest);
    }
    advanceRrCounter(key, counter + 1);
    const startIndex = counter % tiedTargets.length;
    orderedTiedTargets = [...tiedTargets.slice(startIndex), ...tiedTargets.slice(0, startIndex)];
  }

  const tiedExecutionKeys = new Set(orderedTiedTargets.map((entry) => entry.target.executionKey));
  return [
    ...orderedTiedTargets,
    ...sortedTargets.filter((entry) => !tiedExecutionKeys.has(entry.target.executionKey)),
  ];
}

/** Finds the target already serving this conversation among the expanded accounts. */
export type HeldTargetLookup = (
  targets: ResolvedComboTarget[]
) => Promise<ResolvedComboTarget | null>;

/**
 * Rotating tied models would change a conversation's model on every request and lose its prompt
 * cache. While the model that served it is still tied with the leader, one of its accounts leads;
 * once it ranks below the tie band, the rank decides again.
 */
async function leadWithHeldModel(
  orderedTargets: ResolvedComboTarget[],
  tiedCount: number,
  findHeldTarget?: HeldTargetLookup
): Promise<ResolvedComboTarget[]> {
  if (tiedCount < 2 || !findHeldTarget) return orderedTargets;
  const held = await findHeldTarget(orderedTargets);
  if (!held) return orderedTargets;
  // rotateLeadingTies puts the tied targets first, so only that part can take the lead.
  const index = orderedTargets
    .slice(0, tiedCount)
    .findIndex((target) => target.modelStr === held.modelStr);
  if (index <= 0) return orderedTargets;
  return [
    orderedTargets[index],
    ...orderedTargets.slice(0, index),
    ...orderedTargets.slice(index + 1),
  ];
}

async function mapWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  mapper: (item: T, index: number) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let nextIndex = 0;
  const workerCount = Math.max(1, Math.min(concurrency, items.length));

  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      while (nextIndex < items.length) {
        const currentIndex = nextIndex++;
        results[currentIndex] = await mapper(items[currentIndex], currentIndex);
      }
    })
  );

  return results;
}

export async function fetchResetAwareQuotaWithCache({
  provider,
  connectionId,
  connection,
  fetcher,
  config,
  log,
  comboName,
}: {
  provider: string;
  connectionId: string;
  connection?: Record<string, unknown>;
  fetcher: (connectionId: string, connection?: Record<string, unknown>) => Promise<unknown>;
  config: QuotaFetchCacheConfig;
  log: { debug?: (...args: unknown[]) => void; warn?: (...args: unknown[]) => void };
  comboName: string;
}): Promise<unknown> {
  const requestedModel =
    typeof connection?.requestedModel === "string" ? connection.requestedModel : null;
  const cacheScope = getQuotaFetchScope(provider, requestedModel);
  const cacheKey = `${provider}:${connectionId}:${cacheScope}`;
  const ttlMs = config.quotaCacheTtlMs;
  const maxStaleMs = config.quotaCacheMaxStaleMs;
  const now = Date.now();
  const cached = resetAwareQuotaCache.get(cacheKey);

  if (ttlMs <= 0 && maxStaleMs <= 0) {
    try {
      return await fetcher(connectionId, connection);
    } catch (error) {
      log.warn?.("COMBO", "Reset-aware quota fetch failed.", {
        comboName,
        connectionId,
        err: error,
        operation: "quotaFetch",
        provider,
      });
      return null;
    }
  }

  const refresh = () => {
    const existing = resetAwareQuotaCache.get(cacheKey);
    if (existing?.refreshPromise != null) return existing.refreshPromise;

    const refreshPromise = fetcher(connectionId, connection)
      .then((quota) => {
        if (quota) {
          if (
            !resetAwareQuotaCache.has(cacheKey) &&
            resetAwareQuotaCache.size >= MAX_RESET_AWARE_CACHE
          ) {
            const oldest = resetAwareQuotaCache.keys().next().value;
            if (oldest !== undefined) resetAwareQuotaCache.delete(oldest);
          }
          resetAwareQuotaCache.set(cacheKey, {
            quota,
            fetchedAt: Date.now(),
            refreshPromise: null,
          });
        } else {
          resetAwareQuotaCache.delete(cacheKey);
        }
        return quota;
      })
      .catch((error) => {
        const previous = resetAwareQuotaCache.get(cacheKey);
        if (previous) {
          if (
            !resetAwareQuotaCache.has(cacheKey) &&
            resetAwareQuotaCache.size >= MAX_RESET_AWARE_CACHE
          ) {
            const oldest = resetAwareQuotaCache.keys().next().value;
            if (oldest !== undefined) resetAwareQuotaCache.delete(oldest);
          }
          resetAwareQuotaCache.set(cacheKey, { ...previous, refreshPromise: null });
        }
        log.warn?.("COMBO", "Reset-aware quota fetch failed.", {
          comboName,
          connectionId,
          err: error,
          operation: "quotaFetch",
          provider,
        });
        return null;
      });

    if (!resetAwareQuotaCache.has(cacheKey) && resetAwareQuotaCache.size >= MAX_RESET_AWARE_CACHE) {
      const oldest = resetAwareQuotaCache.keys().next().value;
      if (oldest !== undefined) resetAwareQuotaCache.delete(oldest);
    }
    resetAwareQuotaCache.set(cacheKey, {
      quota: existing?.quota ?? cached?.quota ?? null,
      fetchedAt: existing?.fetchedAt ?? cached?.fetchedAt ?? 0,
      refreshPromise,
    });
    return refreshPromise;
  };

  if (ttlMs > 0 && cached) {
    const age = now - cached.fetchedAt;
    if (age <= ttlMs) return cached.quota;
    if (maxStaleMs > 0 && age <= ttlMs + maxStaleMs) {
      void refresh();
      return cached.quota;
    }
  }

  return refresh();
}

export type PreScreenResult = { profile: ProviderProfile | null; available: boolean };

export async function preScreenTargets(
  targets: ResolvedComboTarget[],
  isModelAvailable?: IsModelAvailable | null
): Promise<Map<string, PreScreenResult>> {
  if (targets.length === 0) {
    return new Map();
  }

  const results = await mapWithConcurrency(
    targets,
    PRE_SCREEN_CONCURRENCY,
    async (target): Promise<{ key: string; result: PreScreenResult }> => {
      const profile = await getRuntimeProviderProfile(target.provider).catch(() => null);

      const breaker = getCircuitBreaker(target.provider);
      if (breaker.getStatus().state === "OPEN") {
        return { key: target.executionKey, result: { profile, available: false } };
      }

      let available = true;
      if (isModelAvailable) {
        // IsModelAvailable may return a sync boolean or a Promise; Promise.resolve
        // normalizes both so the .catch() never runs against a bare boolean.
        available =
          (await Promise.resolve(isModelAvailable(target.modelStr, target)).catch(() => true)) ===
          true;
      }
      return { key: target.executionKey, result: { profile, available } };
    }
  );

  const map = new Map<string, PreScreenResult>();
  for (const { key, result } of results) {
    map.set(key, result);
  }
  return map;
}

export async function orderTargetsByResetAwareQuota(
  targets: ResolvedComboTarget[],
  comboName: string,
  configSource: Record<string, unknown> | null | undefined,
  log: { warn?: (...args: unknown[]) => void },
  apiKeyAllowedConnectionIds?: string[] | null,
  exclusions?: PreDispatchExclusion[],
  findHeldTarget?: HeldTargetLookup
) {
  if (targets.length === 0) return targets;

  const config = resolveResetAwareConfig(configSource);
  const {
    connectionById,
    expandedTargets,
    exclusions: expansionExclusions,
  } = await expandTargetsByQuotaAwareConnections(
    targets,
    comboName,
    log,
    apiKeyAllowedConnectionIds
  );
  exclusions?.push(...expansionExclusions);

  const scoredTargets = await scoreQuotaAwareTargets({
    comboName,
    config,
    connectionById,
    expandedTargets,
    log,
    scoreQuota: (quota) => ({ score: scoreResetAwareQuota(quota, config).score }),
  });

  scoredTargets.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.index - b.index;
  });

  const bestScore = scoredTargets[0]?.score ?? 0;
  const tiedTargets = scoredTargets.filter((entry) => bestScore - entry.score <= config.tieBand);
  const orderedTargets = rotateLeadingTies(
    scoredTargets,
    tiedTargets,
    `reset-aware:${comboName}`
  ).map((entry) => entry.target);
  return leadWithHeldModel(orderedTargets, tiedTargets.length, findHeldTarget);
}

export async function orderTargetsByResetWindow(
  targets: ResolvedComboTarget[],
  comboName: string,
  configSource: Record<string, unknown> | null | undefined,
  log: { warn?: (...args: unknown[]) => void },
  apiKeyAllowedConnectionIds?: string[] | null,
  exclusions?: PreDispatchExclusion[]
) {
  if (targets.length === 0) return targets;

  const config = resolveResetWindowConfig(configSource);
  const {
    connectionById,
    expandedTargets,
    exclusions: expansionExclusions,
  } = await expandTargetsByQuotaAwareConnections(
    targets,
    comboName,
    log,
    apiKeyAllowedConnectionIds
  );
  exclusions?.push(...expansionExclusions);

  // One `now` snapshot for the whole ranking: quota fetches run concurrently and
  // can take seconds, so re-reading the clock per target would compare remaining
  // times measured against different instants (#9330).
  const now = Date.now();
  const scoredTargets = await scoreQuotaAwareTargets({
    comboName,
    config,
    connectionById,
    expandedTargets,
    log,
    scoreQuota: (quota) => ({
      remainingMs: getResetWindowRemainingMs(quota, config.windows, now),
    }),
  });

  // Ascending: the account whose quota resets SOONEST goes first. Targets with
  // no known reset (Infinity) fall to the back, ordered by combo priority.
  scoredTargets.sort((a, b) => {
    if (a.remainingMs !== b.remainingMs) return a.remainingMs - b.remainingMs;
    return a.index - b.index;
  });

  const bestRemainingMs = scoredTargets[0]?.remainingMs ?? Infinity;
  if (!Number.isFinite(bestRemainingMs) || config.tieBandMs <= 0) {
    return scoredTargets.map((entry) => entry.target);
  }

  const tiedTargets = scoredTargets.filter(
    (entry) => entry.remainingMs - bestRemainingMs <= config.tieBandMs
  );
  if (tiedTargets.length <= 1) return scoredTargets.map((entry) => entry.target);

  return rotateLeadingTies(scoredTargets, tiedTargets, `reset-window:${comboName}`).map(
    (entry) => entry.target
  );
}

type CachedQuotaRow = {
  remainingPercentage?: number;
  resetAt?: string | null;
  fractionReported?: boolean;
};

/**
 * Local coercion for a cached remaining-percentage value. open-sse must not
 * import from src/, so this mirrors src/shared/utils/numeric.ts `toNumber(v, NaN)`:
 * numbers pass through, non-empty strings are parsed, anything else is NaN.
 * Non-finite results are rejected by the caller's Number.isFinite guard.
 */
function coerceRemainingPercent(v: unknown): number {
  if (typeof v === "number") return v;
  if (typeof v === "string" && v.trim().length > 0) return Number(v.trim());
  return Number.NaN;
}

/**
 * Model-scoped quota view for one combo target. Mirrors the conversion in
 * buildConnectionQuotaWindowsView but (a) filters windows to the family the
 * requested model actually spends — the same scoping the health gate applies —
 * and (b) skips windows whose fraction upstream never reported
 * (fractionReported === false), which are unknown, NOT exhausted.
 * Returns null when nothing usable remains, so the caller can tell "no
 * telemetry" apart from "telemetry says empty".
 */
export function buildScopedExpiryQuotaView(
  connectionId: string,
  provider: string | null | undefined,
  modelStr: string | null | undefined
): Record<string, unknown> | null {
  const quotas = (getQuotaCache(connectionId) as { quotas?: Record<string, CachedQuotaRow> } | null)
    ?.quotas;
  if (!quotas) return null;

  let names = quotaWindowNamesForScope(Object.keys(quotas), {
    provider,
    requestedModel: modelStr,
  });
  if (provider === "codex") {
    const filter = getCodexQuotaWindowFilterForModel(modelStr);
    if (filter) names = names.filter(filter);
    // Codex reserve_* display-only rows never reach the cache, so no extra
    // filter is needed here.
  }

  const windows: Record<string, { percentUsed: number; resetAt: string | null }> = {};
  for (const name of names) {
    const quota = quotas[name];
    if (quota?.fractionReported === false) continue; // unknown, not exhausted
    const remainingPercent = coerceRemainingPercent(quota?.remainingPercentage);
    if (!Number.isFinite(remainingPercent)) continue;
    windows[name.toLowerCase()] = {
      percentUsed: Math.min(1, Math.max(0, 1 - remainingPercent / 100)),
      resetAt:
        typeof quota?.resetAt === "string" && quota.resetAt.trim().length > 0
          ? quota.resetAt
          : null,
    };
  }
  return Object.keys(windows).length > 0 ? { windows } : null;
}

/**
 * Orders combo targets for `expiry-first`: the account whose quota is closest
 * to being thrown away goes first. Quota source is the domain quota cache only
 * — no fetcher calls, no network I/O, no TTL knobs; staleness is owned by
 * whatever populates the cache, the same trust the provider-level strategy and
 * the dashboard already place in it.
 */
export async function orderTargetsByExpiryFirst(
  targets: ResolvedComboTarget[],
  comboName: string,
  configSource: Record<string, unknown> | null | undefined,
  log: { warn?: (...args: unknown[]) => void },
  apiKeyAllowedConnectionIds?: string[] | null
) {
  if (targets.length === 0) return targets;

  // Reuse the expander for its filtering only (isActive / testStatus /
  // allowlist / rate-limit / quota-exhaustion). Its connectionById map carries
  // full connection records, giving the projection each target's provider.
  const { connectionById, expandedTargets } = await expandTargetsByQuotaAwareConnections(
    targets,
    comboName,
    log,
    apiKeyAllowedConnectionIds
  );
  if (expandedTargets.length === 0) return expandedTargets;

  const expiryConfig = resolveExpiryFirstConfig(configSource);
  // One `now` anchor per ordering pass, matching the reset-window sibling.
  const now = Date.now();

  const scoredTargets = expandedTargets.map((target, index) => {
    const connection = target.connectionId ? connectionById.get(target.connectionId) : undefined;
    // connectionById only fills for providers with a registered quota fetcher;
    // the step's own provider string carries the same scope otherwise.
    const provider =
      connection && typeof connection.provider === "string"
        ? connection.provider
        : target.provider || null;
    return {
      target,
      index,
      score: target.connectionId
        ? scoreExpiryFirstQuota(
            buildScopedExpiryQuotaView(target.connectionId, provider, target.modelStr),
            expiryConfig,
            now
          ).score
        : 0,
    };
  });

  scoredTargets.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.index - b.index;
  });

  const bestScore = scoredTargets[0]?.score ?? 0;
  if (bestScore <= 0) {
    // Everything scored zero — keep the expanded (priority) order, no
    // rotation. Matches the provider level.
    return expandedTargets;
  }
  // Relative tie band: the score is a rate (usable/hours), not a 0-1 value, so
  // an absolute band would silently disable rotation at high urgency and tie
  // the whole pool at low urgency. The score > 0 guard keeps exhausted /
  // no-telemetry targets out of the rotation even at tieBandPercent = 100.
  const tiedTargets = scoredTargets.filter(
    (entry) => entry.score > 0 && (bestScore - entry.score) / bestScore <= expiryConfig.tieBand
  );
  return rotateLeadingTies(scoredTargets, tiedTargets, `expiry-first:${comboName}`).map(
    (entry) => entry.target
  );
}

/**
 * Lazily resolve getSaturation from the cross-workspace quota module. Kept as a
 * dynamic import (matching chatCore's `@/lib/quota/saturationSignals` import) so
 * this open-sse leaf has no static edge into `src/lib/quota`, and so the seam
 * stays injectable for tests via __setHeadroomSaturationFetcherForTests.
 */
type SaturationFetcher = (
  connectionId: string,
  provider: string,
  dim: { unit: "percent"; window: "5h" | "weekly" },
  connection?: Record<string, unknown>
) => Promise<number>;

let _headroomSaturationFetcherOverride: SaturationFetcher | null = null;

/** Test-only: inject the getSaturation fetcher; pass null to restore default. */
export function __setHeadroomSaturationFetcherForTests(fetcher: SaturationFetcher | null): void {
  _headroomSaturationFetcherOverride = fetcher;
}

async function resolveHeadroomSaturationFetcher(): Promise<SaturationFetcher> {
  if (_headroomSaturationFetcherOverride) return _headroomSaturationFetcherOverride;
  const mod = await import("../../../src/lib/quota/saturationSignals");
  return mod.getSaturation as SaturationFetcher;
}

/**
 * Headroom-aware ordering: prefer the connection with the MOST free capacity,
 * where headroom = 1 − max(util_5h, util_7d). The per-connection 5h / weekly
 * saturation comes from getSaturation (src/lib/quota/saturationSignals.ts); the
 * pure ranking is delegated to rankByHeadroom (./headroomRanking.ts).
 *
 * Targets are first expanded across their candidate connections (same machinery
 * as reset-aware / reset-window), saturation is fetched once per unique
 * connection with bounded concurrency, and the resulting order puts the freest
 * connection first. Fail-open throughout: getSaturation already returns 0 on
 * error (full headroom), and any unexpected failure leaves the target order
 * unchanged. Ties preserve priority order (stable).
 */
export async function orderTargetsByHeadroom(
  targets: ResolvedComboTarget[],
  comboName: string,
  log: { warn?: (...args: unknown[]) => void },
  apiKeyAllowedConnectionIds?: string[] | null,
  exclusions?: PreDispatchExclusion[]
): Promise<ResolvedComboTarget[]> {
  if (targets.length <= 1) return targets;

  try {
    const {
      expandedTargets,
      connectionById,
      exclusions: expansionExclusions,
    } = await expandTargetsByQuotaAwareConnections(
      targets,
      comboName,
      log,
      apiKeyAllowedConnectionIds
    );
    exclusions?.push(...expansionExclusions);

    if (expandedTargets.length <= 1) return expandedTargets;

    const getSaturation = await resolveHeadroomSaturationFetcher();

    // Fetch saturation once per unique provider:connection (5h + weekly).
    const satByConnection = new Map<string, Promise<HeadroomSaturation>>();
    const connKey = (target: ResolvedComboTarget) => `${target.provider}:${target.connectionId}`;

    await mapWithConcurrency(
      expandedTargets,
      HEADROOM_SATURATION_FETCH_CONCURRENCY,
      async (target) => {
        if (!target.connectionId) return;
        const key = connKey(target);
        if (satByConnection.has(key)) return;
        // #6379: thread the loaded connection snapshot (with decrypted
        // credentials) through to getSaturation so provider-specific fetchers
        // that need credentials (e.g. Codex's fetchCodexQuota) can actually
        // read them, instead of failing open to 0 for every candidate and
        // leaving headroom ranking unable to tell accounts apart.
        const connection = connectionById.get(target.connectionId);
        const connectionId = target.connectionId;
        const provider = target.provider;
        satByConnection.set(
          key,
          (async () => {
            const [util5h, util7d] = await Promise.all([
              getSaturation(connectionId, provider, { unit: "percent", window: "5h" }, connection),
              getSaturation(
                connectionId,
                provider,
                { unit: "percent", window: "weekly" },
                connection
              ),
            ]);
            return { util5h, util7d } satisfies HeadroomSaturation;
          })()
        );
        await satByConnection.get(key);
      }
    );

    // Resolve the per-connection saturation, keyed by the per-target executionKey
    // for the pure ranker. Targets without a connection get full headroom.
    const satByExecutionKey = new Map<string, HeadroomSaturation>();
    for (const target of expandedTargets) {
      if (!target.connectionId) continue;
      const sat = await satByConnection.get(connKey(target));
      if (sat) satByExecutionKey.set(target.executionKey, sat);
    }

    return rankByHeadroom(expandedTargets, satByExecutionKey, (target) => target.executionKey);
  } catch (err) {
    log.warn?.(
      { err: (err as Error)?.message, comboName },
      "headroom ordering failed — keeping target order"
    );
    return targets;
  }
}

export type QuotaWeightedScored = {
  target: ResolvedComboTarget;
  index: number;
  score: number;
  remainingPercent: number;
  capacity?: number;
  /**
   * Codex opted into paid credits and the balance can absorb this request.
   * A used-up subscription window does not make such a target dead: the
   * preflight already lets it through, so ordering must not drop it either.
   */
  paidCreditsBacked?: boolean;
  /** Credit balance behind a paid-credits target, used as its draw weight. */
  paidCreditsBalance?: number | null;
};

function scoreQuotaWeighted(
  quota: unknown,
  target: ResolvedComboTarget,
  config: ReturnType<typeof resolveResetAwareConfig>,
  scoring: "leftover" | "pace",
  scoreNow: number
): Pick<QuotaWeightedScored, "score" | "remainingPercent" | "capacity"> {
  if (scoring !== "pace") {
    return {
      score: scoreResetAwareQuota(quota, config).score,
      remainingPercent: getResetAwareRemainingPercent(quota),
    };
  }
  const capacity = resolvePlanCapacity(
    getResetAwareProvider(target),
    isRecord(quota) ? quota.plan : undefined
  );
  return {
    score: scoreQuotaPace(quota, config, scoreNow).score * capacity,
    remainingPercent: getResetAwareRemainingPercent(quota),
    capacity,
  };
}

/**
 * Draw weight for a credit-backed target whose subscription window is spent,
 * or null when the entry does not qualify. A spent window scores 0, which would
 * collapse a credit-backed pool into a uniform draw; the balance is the only
 * capacity signal left.
 */
function paidCreditsDrawWeight(entry: QuotaWeightedScored): number | null {
  if (entry.paidCreditsBacked !== true) return null;
  if (entry.remainingPercent > 0) return null;
  const balance = entry.paidCreditsBalance;
  if (typeof balance !== "number" || !Number.isFinite(balance)) return 1;
  return balance > 0 ? balance : 1;
}

export function getQuotaWeightedDrawWeight(entry: QuotaWeightedScored): number {
  const load = getInflight(entry.target.connectionId ?? "");
  const creditsWeight = paidCreditsDrawWeight(entry);
  if (creditsWeight !== null) return creditsWeight / (1 + load);
  // Only pace entries carry capacity; leftover retains its exact historical divisor.
  if (entry.capacity !== undefined) {
    return Math.max(0, entry.score) / (1 + load / entry.capacity);
  }
  return Math.max(0, entry.score) / (1 + load);
}

/**
 * Weighted draw over positive scores. `r` is in `[0, sum(w))`. First
 * cumulative weight strictly greater than `r` wins (half-open). Zero or
 * negative weights are skipped so `r === 0` cannot land on a zero-weight
 * leading slot. Returns null when every weight is non-positive.
 */
export function pickWeightedIndex(weights: number[], r: number): number | null {
  const positive: Array<{ i: number; w: number }> = [];
  let sum = 0;
  for (let i = 0; i < weights.length; i++) {
    const w = weights[i];
    if (w > 0) {
      positive.push({ i, w });
      sum += w;
    }
  }
  if (positive.length === 0 || sum === 0) return null;
  let acc = 0;
  for (const item of positive) {
    acc += item.w;
    if (acc > r) return item.i;
  }
  return positive[positive.length - 1].i;
}

function sortByScoreThenIndex(a: QuotaWeightedScored, b: QuotaWeightedScored): number {
  if (b.score !== a.score) return b.score - a.score;
  return a.index - b.index;
}

function sortByDrawWeightThenIndex(a: QuotaWeightedScored, b: QuotaWeightedScored): number {
  const difference = getQuotaWeightedDrawWeight(b) - getQuotaWeightedDrawWeight(a);
  return difference !== 0 ? difference : a.index - b.index;
}

function resolveQuotaWeightedFloor(
  configSource: Record<string, unknown> | null | undefined
): number {
  // Number(null) and Number("") are both 0, so an unset or blank key would
  // switch the floor off instead of taking the default. Only a value that is
  // actually a number, or a non-empty numeric string, gets to move it.
  const configured = configSource?.quotaWeightedFloorPercent;
  const raw =
    typeof configured === "number" || (typeof configured === "string" && configured.trim() !== "")
      ? Number(configured)
      : Number.NaN;
  return Number.isFinite(raw) ? Math.max(0, Math.min(100, raw)) : 1;
}

/**
 * Quota-weighted score for one target, carrying the paid-credits facts the
 * ordering needs. Kept out of the orderer so its body stays readable.
 */
function scoreQuotaWeightedWithCredits(
  quota: unknown,
  target: ResolvedComboTarget,
  connection: Record<string, unknown> | undefined,
  config: Parameters<typeof scoreQuotaWeighted>[2],
  scoring: Parameters<typeof scoreQuotaWeighted>[3],
  scoreNow: number
): Omit<QuotaWeightedScored, "target" | "index"> {
  const credits = (quota as Pick<QuotaInfo, "paidCredits"> | null)?.paidCredits;
  return {
    ...scoreQuotaWeighted(quota, target, config, scoring, scoreNow),
    paidCreditsBacked: isCodexPaidCreditsBacked(
      getResetAwareProvider(target),
      connection?.providerSpecificData,
      target.modelStr,
      credits
    ),
    paidCreditsBalance: credits?.balance ?? null,
  };
}

/**
 * The live snapshot outranks the freshly-scored fetch on two counts: a 402
 * recorded against this connection zeroes it, and an observation older than the
 * staleness bound is not confident enough to sit in the A pool. The balance
 * comes from a cached fetch, so a later upstream refusal outranks it too.
 */
function overlayQuotaSnapshot<
  T extends {
    target: { connectionId?: string | null; modelStr: string };
    remainingPercent: number;
    paidCreditsBacked?: boolean;
  },
>(scored: T[]): (T & { stale: boolean })[] {
  const now = Date.now();
  return scored.map((entry) => {
    const connectionId = entry.target.connectionId ?? "";
    const marked = connectionId
      ? getQuotaWeightedRemainingPercent(connectionId, entry.target.modelStr)
      : null;
    const fetchedAt = connectionId ? getQuotaSnapshotFetchedAt(connectionId) : null;
    return {
      ...entry,
      remainingPercent: marked === 0 ? 0 : entry.remainingPercent,
      paidCreditsBacked: entry.paidCreditsBacked === true && !isQuotaRefusalMarked(connectionId),
      stale: fetchedAt !== null && now - fetchedAt > QUOTA_WEIGHTED_MAX_SNAPSHOT_AGE_MS,
    };
  });
}

type OpenPoolConfig = ReturnType<typeof resolveResetAwareConfig>;
type OpenPoolScope = { stepIds: Set<string> | null; apiIds: Set<string> | null };

const OPEN_POOL_TERMINAL_STATUSES = new Set([
  "banned",
  "expired",
  "credits_exhausted",
  "deactivated",
]);

/** Index the provider's active quota-aware pool by connection id (empty on load failure). */
async function loadOpenPoolIndex(
  provider: string,
  comboName: string,
  log: { warn?: (...args: unknown[]) => void }
): Promise<Map<string, Record<string, unknown>>> {
  const index = new Map<string, Record<string, unknown>>();
  try {
    const connections = await getCachedProviderPoolConnections({
      provider,
      isActive: true,
    });
    for (const value of connections) {
      if (isRecord(value) && typeof value.id === "string") index.set(value.id, value);
    }
  } catch (error) {
    index.clear();
    log.warn?.("COMBO", "Reset-aware failed to load quota-aware connections.", {
      comboName,
      err: error,
      operation: "getProviderConnections",
      provider,
    });
  }
  return index;
}

/** Quota already cached for this connection, if still fresh or within the stale window. */
function readOpenPoolCachedQuota(
  provider: string,
  connectionId: string,
  modelStr: string,
  config: OpenPoolConfig
): unknown {
  if (!getQuotaFetcher(provider)) return null;
  const cached = resetAwareQuotaCache.get(
    `${provider}:${connectionId}:${getQuotaFetchScope(provider, modelStr)}`
  );
  if (!cached) return null;
  const age = Date.now() - cached.fetchedAt;
  if (!(config.quotaCacheTtlMs > 0)) return null;
  if (age <= config.quotaCacheTtlMs) return cached.quota;
  const withinStale =
    config.quotaCacheMaxStaleMs > 0 && age <= config.quotaCacheTtlMs + config.quotaCacheMaxStaleMs;
  return withinStale ? cached.quota : null;
}

function classifyOpenPoolConnection(
  value: Record<string, unknown> | undefined,
  target: ResolvedComboTarget,
  provider: string,
  scope: OpenPoolScope,
  config: OpenPoolConfig
): OpenPoolVerdict {
  if (!value || value.isActive === false) return "blocked";
  const id = value.id as string;
  if (scope.stepIds && !scope.stepIds.has(id)) return "out_of_scope";
  if (scope.apiIds && !scope.apiIds.has(id)) return "out_of_scope";
  const status = String(value.testStatus || "")
    .trim()
    .toLowerCase();
  if (status === "credits_exhausted") return "spent";
  if (OPEN_POOL_TERMINAL_STATUSES.has(status)) return "blocked";

  const scratchTarget = { ...target, connectionId: id };
  const quota = readOpenPoolCachedQuota(provider, id, target.modelStr, config);
  const [entry] = overlayQuotaSnapshot([
    {
      target: scratchTarget,
      ...scoreQuotaWeightedWithCredits(quota, scratchTarget, value, config, "leftover", 0),
    },
  ]);
  return entry.remainingPercent > 0 || entry.paidCreditsBacked === true ? "eligible" : "spent";
}

/**
 * An OPEN provider is temporary only when its real, permitted account pool
 * still contains a quota-eligible target. Classification must not fetch quota
 * or reserve a probe while the provider cannot dispatch.
 */
function createOpenTargetClassifier(
  comboName: string,
  config: OpenPoolConfig,
  log: { warn?: (...args: unknown[]) => void },
  apiKeyAllowedConnectionIds?: string[] | null
): (target: ResolvedComboTarget) => Promise<OpenPoolVerdict> {
  const poolIndexes = new Map<string, Promise<Map<string, Record<string, unknown>>>>();
  const normalizedApiIds = normalizeConnectionIds(apiKeyAllowedConnectionIds);
  const apiIds = normalizedApiIds ? new Set(normalizedApiIds) : null;
  const stepSets = new Map<string[], Set<string> | null>();

  return async (target) => {
    const provider = getResetAwareProvider(target);
    if (!provider) return "blocked";
    if (!poolIndexes.has(provider)) {
      poolIndexes.set(provider, loadOpenPoolIndex(provider, comboName, log));
    }
    const connections = await poolIndexes.get(provider)!;
    const allowed = target.allowedConnectionIds;
    if (Array.isArray(allowed) && !stepSets.has(allowed)) {
      const ids = normalizeConnectionIds(allowed);
      stepSets.set(allowed, ids ? new Set(ids) : null);
    }
    const stepIds = Array.isArray(allowed) ? (stepSets.get(allowed) ?? null) : null;
    const scope: OpenPoolScope = { stepIds, apiIds };
    const classify = (value: Record<string, unknown> | undefined) =>
      classifyOpenPoolConnection(value, target, provider, scope, config);

    if (target.connectionId) {
      return combineOpenPoolVerdicts([classify(connections.get(target.connectionId))]);
    }
    const verdicts: OpenPoolVerdict[] = [];
    for (const connection of connections.values()) {
      const verdict = classify(connection);
      // One eligible account settles the pool; skip the rest of the quota reads.
      if (verdict === "eligible") return verdict;
      verdicts.push(verdict);
    }
    return combineOpenPoolVerdicts(verdicts);
  };
}

/**
 * Keep every target whose provider breaker is not OPEN. An OPEN target whose pool still
 * has an eligible account is recorded as a temporary `circuit_open` exclusion instead of
 * silently disappearing; ineligible OPEN targets are dropped without a new exclusion.
 * #23295: a dropped target whose account is quota-spent or out of scope counts as explained
 * (still with no new exclusion); every other drop is counted in `unexplainedDrops`.
 */
async function filterOpenCircuitTargets(
  expandedTargets: ResolvedComboTarget[],
  classifyOpenTarget: (target: ResolvedComboTarget) => Promise<OpenPoolVerdict>,
  exclusions?: PreDispatchExclusion[]
): Promise<{ liveTargets: ResolvedComboTarget[]; unexplainedDrops: number }> {
  const liveTargets: ResolvedComboTarget[] = [];
  let explained = 0;
  for (const target of expandedTargets) {
    const breaker = getCircuitBreaker(target.provider);
    if (breaker.getStatus().state !== "OPEN") {
      liveTargets.push(target);
      continue;
    }
    const verdict = await classifyOpenTarget(target);
    // Pool loading yields: a recovered provider must retain its original target.
    const status = breaker.getStatus();
    if (status.state !== "OPEN") {
      liveTargets.push(target);
    } else if (verdict === "eligible") {
      exclusions?.push({
        provider: target.provider,
        model: parseModel(target.modelStr).model || target.modelStr,
        reason: "circuit_open",
        retryAfterMs: status.retryAfterMs,
      });
      explained += 1;
    } else if (verdict === "spent" || verdict === "out_of_scope") {
      explained += 1;
    }
  }
  return {
    liveTargets,
    unexplainedDrops: expandedTargets.length - liveTargets.length - explained,
  };
}

// The draw reserves an in-flight slot; its release travels beside the returned
// list so the signature stays a plain target list.
const quotaWeightedReleases = new WeakMap<ResolvedComboTarget[], () => void>();

/** The release for the slot reserved by the draw that produced `orderedTargets`, or null. */
export function getQuotaWeightedInflightRelease(
  orderedTargets: ResolvedComboTarget[]
): (() => void) | null {
  return quotaWeightedReleases.get(orderedTargets) ?? null;
}

/**
 * The quota-weighted candidate pool: per-connection expansion, then the OPEN-breaker
 * filter. Exclusions go to the caller's list; `unexplainedDrops` sums both stages (#23295).
 */
async function collectQuotaWeightedPool(
  targets: ResolvedComboTarget[],
  comboName: string,
  config: OpenPoolConfig,
  log: { warn?: (...args: unknown[]) => void },
  apiKeyAllowedConnectionIds: string[] | null | undefined,
  exclusions: PreDispatchExclusion[] | undefined
) {
  const expansion = await expandTargetsByQuotaAwareConnections(
    targets,
    comboName,
    log,
    apiKeyAllowedConnectionIds,
    { skipExhaustionFilter: true }
  );
  exclusions?.push(...expansion.exclusions);
  const openCircuit = await filterOpenCircuitTargets(
    expansion.expandedTargets,
    createOpenTargetClassifier(comboName, config, log, apiKeyAllowedConnectionIds),
    exclusions
  );
  return {
    connectionById: expansion.connectionById,
    liveTargets: openCircuit.liveTargets,
    quotaDroppedTargets: expansion.quotaDroppedTargets,
    unexplainedDrops: expansion.unexplainedDrops + openCircuit.unexplainedDrops,
  };
}

export async function orderTargetsByQuotaWeighted(
  targets: ResolvedComboTarget[],
  comboName: string,
  configSource: Record<string, unknown> | null | undefined,
  log: { warn?: (...args: unknown[]) => void },
  apiKeyAllowedConnectionIds?: string[] | null,
  exclusions?: PreDispatchExclusion[]
): Promise<ResolvedComboTarget[]> {
  if (targets.length === 0) return targets;

  const config = resolveResetAwareConfig(configSource);
  const { connectionById, liveTargets, quotaDroppedTargets, unexplainedDrops } =
    await collectQuotaWeightedPool(
      targets,
      comboName,
      config,
      log,
      apiKeyAllowedConnectionIds,
      exclusions
    );

  const scoring = resolveQuotaWeightedScoring(configSource);
  // Pace compares every target against one instant, even if quota fetches finish apart.
  // Do not read an extra clock in leftover mode: preserve its existing scoring path.
  const scoreNow = scoring === "pace" ? Date.now() : 0;
  const scoredTargets = await scoreQuotaAwareTargets({
    comboName,
    config,
    connectionById,
    expandedTargets: liveTargets,
    log,
    scoreQuota: (quota, target, connection) =>
      scoreQuotaWeightedWithCredits(quota, target, connection, config, scoring, scoreNow),
  });

  const withSnapshot = overlayQuotaSnapshot(scoredTargets);

  // A used-up subscription window drops a target only when nothing can absorb
  // the request. Codex accounts with paid credits still serve it, and the
  // preflight already lets them through — dropping them here is what turned a
  // credit-backed combo into "no executable targets". They stay out of A and B
  // because paid credits are the last resort: their weight is a balance, which
  // would win any draw against a score, whatever the floor or staleness. Every
  // other provider keeps the old behaviour: a spent window drops it.
  const eligible = withSnapshot.filter((entry) => entry.remainingPercent > 0);
  const creditsOnly = withSnapshot.filter(
    (entry) => entry.remainingPercent <= 0 && entry.paidCreditsBacked
  );
  const floor = resolveQuotaWeightedFloor(configSource);
  const hasRoom = (entry: (typeof eligible)[number]) =>
    floor === 0 ? true : entry.remainingPercent > floor;
  // A holds only connections we both believe have room AND observed recently.
  const poolA = eligible.filter((entry) => hasRoom(entry) && !entry.stale);
  const poolB = eligible.filter((entry) => !hasRoom(entry) || entry.stale);
  const fromCredits = poolA.length === 0 && poolB.length === 0;
  const selected = fromCredits ? creditsOnly : poolA.length > 0 ? poolA : poolB;
  if (selected.length === 0) {
    return excludeSpentQuotaTargets(
      [...withSnapshot.map((entry) => entry.target), ...quotaDroppedTargets],
      unexplainedDrops,
      exclusions
    );
  }

  const weights = selected.map(getQuotaWeightedDrawWeight);
  const sum = weights.reduce((acc, w) => acc + w, 0);
  let pickIndex: number | null = null;
  if (sum > 0) {
    pickIndex = pickWeightedIndex(weights, secureRandomFloat() * sum);
  }
  if (pickIndex === null) {
    pickIndex = secureRandomInt(selected.length);
  }

  const winner = selected[pickIndex];
  // Reserve in this same synchronous turn so a second in-process request
  // cannot observe inflight=0 on the same account. JS is single-threaded;
  // yielding between pick and increment is what lets two pipelines collide.
  const winnerId = winner.target.connectionId ?? "";
  const release = reserveInflight(winnerId);
  const unusedSelected = selected
    .filter((_, i) => i !== pickIndex)
    .slice()
    .sort(fromCredits ? sortByDrawWeightThenIndex : sortByScoreThenIndex);
  const fromA = poolA.length > 0;
  const unusedB = fromA ? poolB.slice().sort(sortByScoreThenIndex) : [];
  const unusedCredits = fromCredits ? [] : creditsOnly.slice().sort(sortByDrawWeightThenIndex);

  const ordered = [winner, ...unusedSelected, ...unusedB, ...unusedCredits].map(
    (entry) => entry.target
  );
  if (winnerId) quotaWeightedReleases.set(ordered, release);
  return ordered;
}
