/**
 * DB Read Cache — In-memory TTL cache for hot read paths.
 *
 * SQLite reads are already fast since better-sqlite3 is synchronous and
 * memory-mapped. However, some functions (getSettings, getPricing,
 * getProviderConnections) are called on every request by multiple callers.
 * A short TTL cache (5s) eliminates redundant I/O without staling data for
 * long enough to matter (settings changes are applied within one cache cycle).
 *
 * Usage:
 *   import { dbCache } from '@/lib/db/readCache';
 *   const settings = await dbCache.getSettings();
 */

import { registerSettingsReader } from "@omniroute/open-sse/utils/registeredSettingsReader.ts";
import { onUsageRecorded } from "@/lib/usage/usageEvents";
import type { ConnectionSpeedStats } from "@/lib/usage/usageHistory/helpers";
import type { ProviderConnectionRecord } from "./providers/lazyConnectionView";
import {
  CONNECTIONS_TTL_MS,
  TTLCache,
  connectionsCache,
  connectionByIdCache as connectionByIdCacheLeaf,
  getCombosCacheVersion,
  lkgpCache,
  nodesCache,
  pricingCache,
  rawConnectionsCache,
  getDbReadCacheLoader,
  registerDbCacheInvalidators,
  registerEnsureDbReadCacheLoaders,
  settingsCache,
} from "./cacheInvalidation";

// Dashboard-only derived telemetry. Real usage writes invalidate just the changed
// account; the analytics-sized TTL is a fallback for external writers, not the
// normal refresh cadence. Null results are cached too (idle/new accounts).
const connectionSpeedCache = new TTLCache<ConnectionSpeedStats | null>(60_000, 10_000);

let loadersEnsured: Promise<void> | null = null;

/**
 * Import loader-owning modules once so their registrations land before first
 * dispatch. Lives here (not in cacheInvalidation) to keep the leaf free of
 * owner edges: owners -> leaf, readCache -> owners (dynamic, first touch).
 */
function ensureDbReadCacheLoaders(): Promise<void> {
  if (!loadersEnsured) {
    loadersEnsured = (async () => {
      await Promise.all([
        import("@/lib/db/settings"),
        import("@/lib/db/settings/pricing"),
        import("@/lib/db/providers"),
        import("@/lib/db/combos"),
        import("@/lib/db/modelComboMappings"),
      ]);
    })();
  }
  return loadersEnsured;
}

export function readCachedConnectionSpeed(
  id: string,
  load: () => ConnectionSpeedStats | null
): ConnectionSpeedStats | null {
  const cached = connectionSpeedCache.get(id);
  if (cached !== undefined) return cached;
  const value = load(); // failures are not cached
  connectionSpeedCache.set(id, value);
  return value;
}

export function invalidateConnectionSpeedCache(id?: string): void {
  connectionSpeedCache.invalidate(id);
}

onUsageRecorded((_provider, id) => invalidateConnectionSpeedCache(id));

/**
 * Cached wrapper for getSettings.
 * Invalidated on every updateSettings() call.
 */
export async function getCachedSettings(): Promise<Record<string, unknown>> {
  return settingsCache.load("settings", async () => {
    await ensureDbReadCacheLoaders();
    const loader = getDbReadCacheLoader("getSettings");
    if (!loader) throw new Error("DB read-cache loader not registered: getSettings");
    return loader();
  });
}

/**
 * getCachedSettings() plus `savedMaxBodySizeMb`, for the request body limit checks. It shares the
 * settings cache, so a saved limit applies as soon as updateSettings() invalidates it.
 */
export async function getCachedBodySizeSettings(): Promise<Record<string, unknown>> {
  return settingsCache.load("bodySizeSettings", async () => {
    await ensureDbReadCacheLoaders();
    const getSettingsLoader = getDbReadCacheLoader("getSettings");
    const getSavedLoader = getDbReadCacheLoader("getSavedRequestBodyLimitMb");
    if (!getSettingsLoader || !getSavedLoader)
      throw new Error(
        "DB read-cache loaders not registered: getSettings/getSavedRequestBodyLimitMb"
      );
    return { ...(await getSettingsLoader()), savedMaxBodySizeMb: getSavedLoader() };
  });
}

/**
 * Cached wrapper for getPricing.
 * Longer TTL since pricing rarely changes mid-session.
 */
export async function getCachedPricing(): Promise<Record<string, unknown>> {
  return pricingCache.load("pricing", async () => {
    await ensureDbReadCacheLoaders();
    const loader = getDbReadCacheLoader("getPricing");
    if (!loader) throw new Error("DB read-cache loader not registered: getPricing");
    return loader();
  });
}
/**
 * Cached wrapper for getProviderConnections.
 * Used in request hot-paths (usageStats, callLogs, usageHistory, catalog, virtualFactory).
 * Now caches ALL query variants (filtered and unfiltered) for 5s.
 */
export async function getCachedProviderConnections(
  filter?: Record<string, unknown>
): Promise<unknown[]> {
  const cacheKey = filter && Object.keys(filter).length > 0 ? JSON.stringify(filter) : "all";

  return connectionsCache.load(cacheKey, async () => {
    await ensureDbReadCacheLoaders();
    const loader = getDbReadCacheLoader("getProviderConnections");
    if (!loader) throw new Error("DB read-cache loader not registered: getProviderConnections");
    return loader(filter);
  });
}

/**
 * Cached wrapper for getRawProviderConnections.
 * Same 5s TTL as the encrypted variant but preserves ciphertext fields
 * for lazy decryption — used by the auth selection hot path where 10k+
 * connections are filtered to find the winner but only 1 row needs
 * credential decryption.
 */
export async function getCachedRawProviderConnections(
  filter?: Record<string, unknown>
): Promise<unknown[]> {
  const key = JSON.stringify(filter ?? {});
  return rawConnectionsCache.load(key, async () => {
    await ensureDbReadCacheLoaders();
    const loader = getDbReadCacheLoader("getRawProviderConnections");
    if (!loader) throw new Error("DB read-cache loader not registered: getRawProviderConnections");
    return loader(filter);
  });
}

const connectionByIdCache =
  connectionByIdCacheLeaf as unknown as TTLCache<ProviderConnectionRecord | null>;

/**
 * Cached wrapper for getProviderConnectionById.
 * Keyed by connection ID, shared 5s TTL.
 * Invalidated on every provider_connections write.
 */
export async function getCachedProviderConnectionById(
  id: string
): Promise<ProviderConnectionRecord | null> {
  if (!id) return null;
  return connectionByIdCache.load(id, async () => {
    await ensureDbReadCacheLoaders();
    const loader = getDbReadCacheLoader("getProviderConnectionById");
    if (!loader) throw new Error("DB read-cache loader not registered: getProviderConnectionById");
    return (await loader(id)) as ProviderConnectionRecord | null;
  });
}

/**
 * Cached wrapper for getProviderNodes.
 * Keyed by JSON-serialized filter, shared 5s TTL.
 * Invalidated on every provider_nodes write.
 */
export async function getCachedProviderNodes(
  filter?: Record<string, unknown>
): Promise<(Record<string, unknown> | null)[]> {
  const cacheKey = filter ? JSON.stringify(filter) : "all";
  return nodesCache.load(cacheKey, async () => {
    await ensureDbReadCacheLoaders();
    const loader = getDbReadCacheLoader("getProviderNodes");
    if (!loader) throw new Error("DB read-cache loader not registered: getProviderNodes");
    return (await loader(filter)) as (Record<string, unknown> | null)[];
  });
}

// ──────────────── LKGP Cache Wrappers ────────────────

interface LKGPRecordCache {
  provider: string;
  connectionId?: string;
}

export async function getCachedLKGP(
  comboName: string,
  modelId: string
): Promise<LKGPRecordCache | null> {
  const cacheKey = `lkgp:${comboName}:${modelId}`;
  return lkgpCache.load(cacheKey, async () => {
    await ensureDbReadCacheLoaders();
    const loader = getDbReadCacheLoader("getLKGP");
    if (!loader) throw new Error("DB read-cache loader not registered: getLKGP");
    return loader(comboName, modelId);
  });
}

export async function setCachedLKGP(
  comboName: string,
  modelId: string,
  providerId: string,
  connectionId?: string
): Promise<void> {
  await ensureDbReadCacheLoaders();
  const setLoader = getDbReadCacheLoader("setLKGP");
  if (!setLoader) throw new Error("DB read-cache loader not registered: setLKGP");
  await setLoader(comboName, modelId, providerId, connectionId);
  lkgpCache.invalidate(`lkgp:${comboName}:${modelId}`);
}

// ──────────────── Combo Cache Invalidation Signal ────────────────
//
// The nested-combo expansion caches live in request handlers
// (`src/sse/handlers/chat.ts` getCombosCachedForChat and
// `open-sse/handlers/chatCore.ts` getCombosCached), each with a 10s TTL. A db
// module must NOT import a request handler (that would create an import cycle),
// so instead those caches consult this monotonically-incrementing version.
// Combo writes call `invalidateDbCache("combos")`, which bumps the version;
// the handlers compare the version they were populated at against the current
// one and treat a mismatch as a cache miss — so combo edits take effect
// immediately instead of after the 10s window (#3147).

// ──────────────── Combo Name / Mapping Read Cache ────────────────
//
// apiKeyPolicy.resolveRequestedComboName and model.ts.getCombo issue up to 3
// getComboByName queries per request, and resolveComboForModel runs for every
// non-combo model. Entries are keyed by combosCacheVersion, so combo or
// mapping writes (invalidateDbCache("combos")) bust them immediately — same
// contract as the handler-level caches above. 10s TTL mirrors
// getCombosCachedForChat.
const COMBO_LOOKUP_TTL_MS = 10_000;
const comboByNameCache = new TTLCache<Record<string, unknown> | null>(COMBO_LOOKUP_TTL_MS, 500);
const comboForModelCache = new TTLCache<Record<string, unknown> | null>(COMBO_LOOKUP_TTL_MS, 500);

/** Cached getComboByName — version-keyed, so combo writes take effect at once. */
export async function getCachedComboByName(name: string): Promise<Record<string, unknown> | null> {
  const key = `${getCombosCacheVersion()}:${name}`;
  return comboByNameCache.load(key, async () => {
    await ensureDbReadCacheLoaders();
    const loader = getDbReadCacheLoader("getComboByName");
    if (!loader) throw new Error("DB read-cache loader not registered: getComboByName");
    return loader(name);
  });
}

/** Cached resolveComboForModel — same version-keyed contract as above. */
export async function getCachedComboForModel(
  model: string
): Promise<Record<string, unknown> | null> {
  const key = `${getCombosCacheVersion()}:${model}`;
  return comboForModelCache.load(key, async () => {
    await ensureDbReadCacheLoaders();
    const loader = getDbReadCacheLoader("resolveComboForModel");
    if (!loader) throw new Error("DB read-cache loader not registered: resolveComboForModel");
    return loader(model);
  });
}

// ──────────────── Model Catalog Cache Invalidation Signal ────────────────
//
// #6408 added a request-shape-keyed (prefix/isCodex/apiKey/configuredOnly) TTL
// cache around the unified /v1/models builder (src/app/api/v1/models/catalog.ts)
// to coalesce concurrent/bursty GETs. That cache key does not vary with the
// underlying DB state the builder reads (connections, settings, combos), so
// writes need an explicit invalidation signal. Same import-cycle
// constraint as combosCacheVersion above (a db module must not import the route
// module): catalogCache.ts compares this version on every access and builder
// completion, then hard-invalidates snapshots and old-generation work when it moves.

// ──────────────── Leaf registration + compatibility re-exports ────────────────
//
// Cache storage, version counters, and invalidateDbCache live in
// ./cacheInvalidation.ts so DB writers never import this module. This file
// registers its loader-backed invalidators there and re-exports the leaf
// surface so existing `@/lib/db/readCache` importers keep working.
registerEnsureDbReadCacheLoaders(ensureDbReadCacheLoaders);
registerDbCacheInvalidators({
  invalidateConnectionSpeedCache,
  invalidateConnectionByIdCache: () => {},
  invalidateLkgpCache: (pinKey) => lkgpCache.invalidate(pinKey ? `lkgp:${pinKey}` : undefined),
});

export {
  getCombosCacheVersion,
  getModelCatalogCacheVersion,
  invalidateCachedLKGP,
  invalidateConnectionUpdate,
  invalidateDbCache,
  invalidateModelCatalogCache,
  isConnectionRuntimeStateUpdate,
  type UpdateOpts,
} from "./cacheInvalidation";

// Lets open-sse read cached settings without importing src/ (boundary ratchet).
registerSettingsReader(getCachedSettings);
