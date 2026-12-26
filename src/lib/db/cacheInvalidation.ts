/**
 * DB cache invalidation signal + TTL cache storage.
 *
 * Split out of readCache.ts so DB writers (settings, providers, combos,
 * core, apiKeys, ...) can invalidate caches and bump generation versions
 * without importing readCache — whose cached readers dynamically import
 * those same writers. That back-edge is what formed the db mega-SCC.
 *
 * This leaf owns the TTLCache instances and version counters. readCache.ts
 * registers its loader-backed invalidators here via
 * registerDbCacheInvalidators() and re-exports this module's public surface,
 * so existing `from "@/lib/db/readCache"` importers keep working unchanged.
 * Until readCache registers (no reader loaded yet), invalidations are
 * safe no-ops for the unregistered caches — there is nothing cached to bust.
 */
import { bumpAvailabilityCacheVersion } from "./stateReset";

type CacheEntry<T> = {
  value: T;
  expiresAt: number;
};

export class TTLCache<T> {
  private cache = new Map<string, CacheEntry<T>>();
  private pending = new Map<string, Promise<T>>();
  private readonly ttlMs: number;
  private readonly maxSize: number;

  constructor(ttlMs: number, maxSize?: number) {
    this.ttlMs = ttlMs;
    this.maxSize = maxSize ?? 0;
  }

  get(key: string): T | undefined {
    const entry = this.cache.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return undefined;
    }
    // LRU: move to end (most recently used)
    this.cache.delete(key);
    this.cache.set(key, entry);
    return entry.value;
  }

  set(key: string, value: T): void {
    // Evict LRU (first key in insertion order) when at capacity
    if (this.maxSize > 0 && this.cache.size >= this.maxSize && !this.cache.has(key)) {
      const oldest = this.cache.keys().next().value;
      if (oldest !== undefined) this.cache.delete(oldest);
    }
    this.cache.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }

  load(key: string, loader: () => Promise<T>): Promise<T> {
    const cached = this.get(key);
    if (cached !== undefined) return Promise.resolve(cached);
    const inFlight = this.pending.get(key);
    if (inFlight) return inFlight;

    const promise: Promise<T> = loader().then(
      (value) => {
        if (this.pending.get(key) === promise) {
          this.pending.delete(key);
          this.set(key, value);
        }
        return value;
      },
      (error: unknown) => {
        if (this.pending.get(key) === promise) this.pending.delete(key);
        throw error;
      }
    );
    this.pending.set(key, promise);
    return promise;
  }

  invalidate(key?: string): void {
    if (key) {
      this.cache.delete(key);
      this.pending.delete(key);
    } else {
      this.cache.clear();
      this.pending.clear();
    }
  }
}

// Cache with 5s TTL — short enough to pick up dashboard changes quickly,
// long enough to serve burst request bursts without hammering SQLite.
export const SETTINGS_TTL_MS = 5_000;
export const PRICING_TTL_MS = 30_000;
export const CONNECTIONS_TTL_MS = 5_000;

export const settingsCache = new TTLCache<Record<string, unknown>>(SETTINGS_TTL_MS);
export const pricingCache = new TTLCache<Record<string, unknown>>(PRICING_TTL_MS);
export const connectionsCache = new TTLCache<unknown[]>(CONNECTIONS_TTL_MS, 500);
export const rawConnectionsCache = new TTLCache<unknown[]>(CONNECTIONS_TTL_MS, 500);

export interface LKGPRecordCache {
  provider: string;
  connectionId?: string;
}

export const lkgpCache = new TTLCache<LKGPRecordCache | null>(SETTINGS_TTL_MS);
export const nodesCache = new TTLCache<(Record<string, unknown> | null)[]>(CONNECTIONS_TTL_MS);
export const connectionByIdCache = new TTLCache<unknown>(CONNECTIONS_TTL_MS, 10_000);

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
let combosCacheVersion = 0;

/**
 * Current combo-cache version. Cache layers snapshot this when they populate
 * and re-read it on every access; a change means the underlying combos were
 * written and the cached expansion must be refreshed.
 */
export function getCombosCacheVersion(): number {
  return combosCacheVersion;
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
let modelCatalogCacheVersion = 0;

/**
 * Current model-catalog-cache version. A change means catalog-backed state was
 * written and the next read must synchronously build the new generation.
 */
export function getModelCatalogCacheVersion(): number {
  return modelCatalogCacheVersion;
}

/** Invalidate only the unified model catalog response cache. */
export function invalidateModelCatalogCache(): void {
  modelCatalogCacheVersion++;
}

/**
 * Connection fields written by the chat path's error/cooldown machinery.
 * The unified model catalog builder consumes ONLY `isActive` and
 * `providerSpecificData.excludedModels` from a connection row (see
 * src/app/api/v1/models/catalog.ts and hasEligibleConnectionForModel) — none of
 * the fields below appear anywhere in the catalog build. Writing them is
 * high-frequency runtime bookkeeping (measured 2026-09-17: ~2.6 writes/min on a
 * live gateway — 429 cooldowns, markAccountUnavailable, clearAccountError), and
 * every one of those writes used to bump `modelCatalogCacheVersion` through
 * `invalidateDbCache("connections")`, dropping the memoized /v1/models body so
 * the endpoint paid its full ~7 s rebuild on nearly every call.
 */
const CONNECTION_RUNTIME_STATE_FIELDS = new Set([
  "testStatus",
  "lastError",
  "lastErrorAt",
  "lastErrorType",
  "lastErrorSource",
  "errorCode",
  "rateLimitedUntil",
  "backoffLevel",
]);

/**
 * True when an update touches ONLY runtime-state fields, i.e. fields that keep
 * account selection/cooldown state fresh but cannot change the catalog body.
 * Fail-closed by construction: an empty update or any field outside the set
 * (isActive, provider, priority, providerSpecificData, ...) returns false and
 * the caller falls back to the full catalog invalidation.
 */
export function isConnectionRuntimeStateUpdate(data: Record<string, unknown>): boolean {
  const keys = Object.keys(data);
  return keys.length > 0 && keys.every((key) => CONNECTION_RUNTIME_STATE_FIELDS.has(key));
}

export type UpdateOpts = { skipModelCatalog?: boolean };

export type DbCacheScope =
  "settings" | "pricing" | "connections" | "combos" | "nodes" | "model-capabilities";

/**
 * Invalidators owned by readCache (it holds the loader-backed caches).
 * Registered once at readCache module init; until then invalidation of the
 * unregistered scopes is a no-op because nothing has been cached yet.
 */
export interface DbCacheInvalidators {
  invalidateConnectionSpeedCache: (id?: string) => void;
  invalidateConnectionByIdCache: (id?: string) => void;
  invalidateLkgpCache: (pinKey?: string) => void;
}

let invalidators: DbCacheInvalidators | null = null;

export function registerDbCacheInvalidators(next: DbCacheInvalidators): void {
  invalidators = next;
}

/**
 * Invalidate one persisted LKGP pin by its `${comboName}:${modelId}` storage key,
 * or every cached LKGP pin when no key is provided. Used both when a target
 * fails (`clearLKGP`) and when its provider connection is deleted (#8887,
 * `deleteLKGPByConnectionIds`), so a stale pin cannot be served from memory
 * for the rest of the TTL window.
 */
/** Invalidate dashboard connection-speed telemetry (delegates to readCache's cache). */
export function invalidateConnectionSpeedCache(id?: string): void {
  invalidators?.invalidateConnectionSpeedCache(id);
}

export function invalidateCachedLKGP(pinKey?: string): void {
  invalidators?.invalidateLkgpCache(pinKey);
}

// ──────────────── Cached-reader loader registry ────────────────
//
// readCache's cached wrappers load through these registered functions instead
// of dynamically importing the owning modules (settings/providers/combos),
// which statically import readCache's cached readers — that closed the
// mega-SCC. Owners register at module init; until then readCache falls back
// to its previous dynamic imports so first-touch ordering is unchanged.
export interface DbReadCacheLoaders {
  getSettings: () => Promise<Record<string, unknown>>;
  getSavedRequestBodyLimitMb: () => number | null;
  getPricing: () => Promise<Record<string, unknown>>;
  getLKGP: (comboName: string, modelId: string) => Promise<LKGPRecordCache | null>;
  setLKGP: (
    comboName: string,
    modelId: string,
    providerId: string,
    connectionId?: string
  ) => Promise<void>;
  getProviderConnections: (filter?: Record<string, unknown>) => Promise<unknown[]>;
  getRawProviderConnections: (filter?: Record<string, unknown>) => Promise<unknown[]>;
  getProviderConnectionById: (id: string) => Promise<unknown>;
  getProviderNodes: (filter?: Record<string, unknown>) => Promise<unknown[]>;
  getComboByName: (name: string) => Promise<Record<string, unknown> | null>;
  resolveComboForModel: (model: string) => Promise<Record<string, unknown> | null>;
  getProxyForLevel: (level: string, id?: string | null) => Promise<unknown>;
}

let readCacheLoaders: Partial<DbReadCacheLoaders> = {};

export function registerDbReadCacheLoaders(next: Partial<DbReadCacheLoaders>): void {
  readCacheLoaders = { ...readCacheLoaders, ...next };
}

let ensureLoadersHook: (() => Promise<void>) | null = null;

/** Registered by readCache at init; see ensureDbReadCacheLoaders there. */
export function registerEnsureDbReadCacheLoaders(hook: () => Promise<void>): void {
  ensureLoadersHook = hook;
}

export function ensureDbReadCacheLoaders(): Promise<void> {
  if (ensureLoadersHook) return ensureLoadersHook();
  // readCache not loaded yet (e.g. proxies-only import graph): loading it
  // registers the hook + owner loaders. Dynamic import keeps this leaf
  // free of a static edge while preserving first-touch semantics.
  return import("./readCache").then(() => ensureDbReadCacheLoaders());
}

export function getDbReadCacheLoader<K extends keyof DbReadCacheLoaders>(
  key: K
): DbReadCacheLoaders[K] | undefined {
  return readCacheLoaders[key] as DbReadCacheLoaders[K] | undefined;
}

/**
 * Cache invalidation for `updateProviderConnection()`: runtime-state-only
 * updates (cooldowns, error fields) keep the connection read caches fresh
 * without dropping the memoized /v1/models catalog — the builder never reads
 * these fields. Anything else falls back to the full invalidation so config
 * edits stay immediately visible in the catalog.
 */
export function invalidateConnectionUpdate(
  id: string,
  data: Record<string, unknown>,
  opts?: UpdateOpts
): void {
  // #13389: a caller that vouches its write is catalog-irrelevant (OAuth token
  // rotation — credentials only, see updateProviderCredentials) opts in explicitly.
  if (opts?.skipModelCatalog || isConnectionRuntimeStateUpdate(data)) {
    invalidateDbCache("connections", id, { skipModelCatalog: true });
  } else {
    invalidateDbCache("connections");
  }
}

/**
 * Invalidate caches (call after writes to any of: settings, pricing,
 * connections, combos, nodes, model capability/context metadata).
 *
 * When scope is `"connections"` and an `id` is provided, only that
 * connection's by-ID cache entry is invalidated (the filter-keyed raw
 * cache must still be fully cleared since overlapping filter results
 * cannot be selectively invalidated).
 *
 * `skipModelCatalog` (#13389): the unified `/v1/models` builder
 * (`src/app/api/v1/models/catalog.ts`) never reads routing/health-only
 * connection fields — `backoffLevel`, `testStatus`, `rateLimitedUntil`,
 * `lastError*`, `errorCode` — only structural fields such as
 * `excludedModels` or enabled/disabled. A caller that only touched those
 * routing fields (e.g. `resetConnectionBackoff`) should still bust the
 * connections read cache but must NOT bump `modelCatalogCacheVersion`:
 * doing so was busting the entire `/v1/models` response cache on every
 * routine backoff auto-recovery during normal request routing, far more
 * often than the cache's own 60s TTL / 30s stale-while-revalidate window
 * intends, forcing frequent expensive cold rebuilds. Structural connection
 * writes (create/update/delete) must keep the default (omit this flag) so
 * the catalog still reflects them immediately.
 */
export function invalidateDbCache(
  scope?: DbCacheScope,
  id?: string,
  opts?: { skipModelCatalog?: boolean }
): void {
  if (!scope) invalidators?.invalidateConnectionSpeedCache();
  if (!scope || scope === "settings") {
    settingsCache.invalidate();
    bumpAvailabilityCacheVersion();
  }
  if (!scope || scope === "pricing") pricingCache.invalidate();
  if (!scope || scope === "connections") {
    connectionsCache.invalidate();
    rawConnectionsCache.invalidate();
    connectionByIdCache.invalidate(id);
    bumpAvailabilityCacheVersion();
  }
  if (!scope || scope === "nodes") nodesCache.invalidate();
  if (!scope || scope === "combos") combosCacheVersion++;
  if (opts?.skipModelCatalog) return;
  // Settings/connections/combos all feed the unified model catalog builder
  // (blockedProviders + hidePaidModels, provider connections + excludedModels,
  // combo definitions, respectively) — pricing does too, via isFreeModel().
  invalidateModelCatalogCache();
}
