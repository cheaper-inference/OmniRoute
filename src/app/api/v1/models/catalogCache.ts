/**
 * Response cache for `GET /v1/models`, extracted from catalog.ts.
 *
 * #6408 — concurrent catalog requests used to serialize (~1.2 s each × N). The
 * builder walks 8 registries and hits SQLite for connections, combos, custom
 * models and aliases; under Next.js's single-threaded App Router request
 * handling, N concurrent calls execute back-to-back and the Nth completes at
 * N × single-request latency. So identical concurrent requests are coalesced
 * onto one in-flight promise and the serialized body is memoized for a short
 * window.
 *
 * Auth rejection is NOT handled here and must stay in the caller: it depends on
 * live per-request state (dashboard cookie, API key) and must never be cached.
 */
import { createHmac } from "node:crypto";

import { after } from "next/server";
import { getCopilotRejectionCatalogVersion } from "@omniroute/open-sse/services/copilotModelRejections.ts";

import { getModelCatalogCacheVersion as getDatabaseCatalogVersion } from "@/lib/db/readCache";
import { isSyntheticApiKeyId } from "@/shared/constants/apiKeyIdentities";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { opaqueTokenFingerprint } from "@omniroute/open-sse/utils/opaqueTokenFingerprint.ts";

import {
  CATALOG_BODY_CHUNK_BYTES,
  catalogPageCacheKey,
  catalogStringResponse,
  parseCatalogPage,
} from "./catalogPagination";
import {
  guardLaunchCatalogBuild,
  launchCatalogCacheIdentity,
  type LaunchCatalogCacheIdentity,
} from "./catalogLaunchView";
import {
  extractCatalogApiKey,
  isCodexModelCatalogClient,
  wantsEmptyCodexModels,
} from "./catalogRequest";

/** Fingerprint an API key for the catalog memo Map. Never store the raw secret. */
export function fingerprintCatalogAuthKey(apiKey: string): string {
  if (!apiKey) return "";
  // Digest of the key's stored fingerprint (`opaqueTokenFingerprint`, what api_keys.key_hash
  // holds), so a launch session, which only knows its parent's stored fingerprint, derives
  // the very same value for its parent (fingerprintCatalogCredential).
  return fingerprintCatalogCredential(opaqueTokenFingerprint(apiKey));
}

/** The catalog memo-map digest of a credential's stored fingerprint. */
function fingerprintCatalogCredential(credentialFingerprint: string): string {
  // Memo-map cache key fingerprint, not a password/credential hash: keyed with a fixed
  // context label so it reads as a domain-separated digest rather than a bare password hash.
  return createHmac("sha256", "omniroute-catalog-cache-fingerprint-v1")
    .update(credentialFingerprint)
    .digest("hex")
    .slice(0, 16);
}

/**
 * Every API-key field the catalog build reads (`keyMeta.<field>` in the catalog*.ts
 * sources; a test scans for new ones). Keys equal in all of them, and in group
 * membership, get an identical catalog, so they can share one cache entry.
 */
export const CATALOG_KEY_SIGNATURE_FIELDS = [
  "allowAutoCombos",
  "allowCcDiscoveryAliases",
  "allowedCombos",
  "allowedConnections",
  "allowedModels",
  "allowedQuotas",
  "blockedModels",
  "catalogScope",
  "disableNonPublicModels",
  "forcedModel",
  "modelAccessMode",
] as const;

/**
 * Cache identity of the caller: a digest of its effective catalog permissions, so equal
 * keys share an entry. Env-key, self-loop and unknown keys, and any lookup failure, keep
 * a per-key fingerprint — sharing is only for database keys whose permissions we read.
 * Auth is already enforced by the caller; this only picks which cached body to replay.
 */
async function catalogKeyIdentity(
  request: Request,
  launch: LaunchCatalogCacheIdentity | null
): Promise<string> {
  const apiKey = extractCatalogApiKey(request) || "";
  if (!apiKey) return "";
  // A launch session (catalogLaunchView.ts) keeps its parent-credential identity wherever its
  // permissions are not read; the view suffix is appended by the caller.
  const fallback = () =>
    launch ? catalogAuthDimension(apiKey, launch.credential) : fingerprintCatalogAuthKey(apiKey);
  try {
    const { getApiKeyMetadata } = await import("@/lib/db/apiKeys");
    // For an active session this is the parent key's metadata, so a session and its parent key
    // (equal permissions) share one entry. A bearer the launch identity did not claim (a bare
    // x-api-key olx_ token) has a view the key cannot see, so it keeps its own entry.
    const meta = await getApiKeyMetadata(apiKey);
    if (!meta || isSyntheticApiKeyId(meta.id) || (meta.launchSession && !launch?.shared)) {
      return fallback();
    }
    const { getKeyGroupsForApiKey } = await import("@/lib/db/apiKeyGroups");
    const fields = CATALOG_KEY_SIGNATURE_FIELDS.map((field) => {
      const value = (meta as unknown as Record<string, unknown>)[field];
      return Array.isArray(value) ? [...value].sort() : (value ?? null);
    });
    const groups = getKeyGroupsForApiKey(meta.id, true)
      .map((group) => group.id)
      .sort();
    return `perm-${opaqueTokenFingerprint(JSON.stringify([fields, groups]))}`;
  } catch {
    return fallback();
  }
}

export type CachedCatalog = {
  /** Kept as UTF-8 bytes so a cache hit never re-encodes the catalog string. */
  body: Buffer;
  headers: Record<string, string>;
  status: number;
  expiresAt: number;
};

/** Payload shape returned by the builder the caller injects. */
export type CatalogPayload = {
  body: string;
  headers: Record<string, string>;
  status: number;
  cacheTTL: number;
};

/**
 * A client with a short discovery timeout (Claude Code allows 3 s) must never
 * wait on a full rebuild. Once a cached 200 expires it is still served
 * immediately for up to this long while a background refresh repopulates it.
 * Bounded so a refresh that keeps failing cannot pin an old catalog forever —
 * past this window callers fall back to waiting, same as a cold cache.
 */
export const CATALOG_STALE_WHILE_REVALIDATE_MS = 30_000;

/**
 * Schedules the stale-while-revalidate rebuild. Injected so the App Router route can
 * hand over Next's `after()` and a test can hand over a deterministic hook.
 *
 * The task returns a promise, so a scheduler that awaits it (as `after()` does) keeps
 * the runtime alive until the rebuild finishes.
 */
export type BackgroundRefreshScheduler = (task: () => Promise<unknown>) => void;

/**
 * Default scheduler: Next's `after()`, which runs the task once the response has been
 * flushed to the client.
 *
 * That flush guarantee is the whole point of #8728. The builder is overwhelmingly
 * synchronous under the single-threaded App Router, so a rebuild that starts before the
 * flush pins the event loop and the "served immediately" stale body only reaches the
 * client once the rebuild has finished — the stale path stops being cheap, which is what
 * it exists for. `setTimeout(…, 0)` defers by a macrotask but does not wait for the
 * flush, so it never delivered that guarantee.
 *
 * `after()` throws outside a Next request scope — the CLI/Electron server, unit tests —
 * so fall back to the macrotask there. Those callers have no response being flushed, so
 * the deferral is all they ever needed.
 */
export function defaultBackgroundRefreshScheduler(task: () => Promise<unknown>): void {
  try {
    after(task);
  } catch {
    setTimeout(() => {
      void task();
    }, 0);
  }
}

/**
 * Per-call knobs for `resolveCachedCatalogResponse`. The first two are cache-key
 * dimensions; the last two are injection points with production defaults.
 */
export type CatalogCacheOptions = {
  providerServices?: boolean;
  hideAutoCombos?: boolean;
  hideNoThinkVariants?: boolean;
  /** Public listing advertises only combos (`settings.exposeCombosOnly`). */
  exposeCombosOnly?: boolean;
  /** Lean catalog (`settings.leanCatalog`): auto/no-think/effort ids and dual prefixes dropped. */
  leanCatalog?: boolean;
  /** Provider label appended to provider rows' names (`settings.catalogProviderInName`). */
  providerInName?: boolean;
  /** Management-only build that keeps operator-hidden models (`/api/models/catalog`). */
  revealHidden?: boolean;
  /**
   * Overrides `CATALOG_STALE_WHILE_REVALIDATE_MS` for this call only.
   *
   * Deliberately NOT the module-level policy accessor #9199 removed: there is no
   * setter, no module state, and no production caller passes it, so the bound stays
   * fixed at 30 s for every real request and a failing refresh still cannot pin an old
   * catalog forever. It exists so a test can hold an entry in the stale branch while it
   * measures when the rebuild starts, instead of racing the real window.
   */
  getStaleWhileRevalidateMs?: () => number;
  /** Overrides `defaultBackgroundRefreshScheduler` for this call. */
  scheduleBackgroundRefresh?: BackgroundRefreshScheduler;
};

/**
 * Fallback memoization window; overridden by `settings.cache.modelCatalogCacheTtlMs`.
 *
 * This does NOT govern post-write freshness — `invalidateDbCache()` bumps
 * `modelCatalogCacheVersion` on every settings/connections/combos/pricing write and
 * `dropCatalogCacheIfStateChanged()` drops the whole cache the moment it moves, so a
 * write is reflected on the very next read regardless of this value. What it governs is
 * the "nothing was written" case, where replaying a body built seconds ago is precisely
 * the point of the cache.
 *
 * It was 1500 ms, which was shorter than a single build: measured 2026-07-28 on the
 * production VPS, the builder takes ~49 s for a 1.3 MB / 2645-model catalog. Any two
 * requests more than 1.5 s apart therefore both missed the fresh window, and the second
 * fell into stale-while-revalidate — which rebuilds via `setTimeout(…, 0)` and, because
 * the builder is overwhelmingly synchronous under the single-threaded App Router, pins
 * the event loop so even the "served immediately" stale body only reaches the client
 * once the rebuild finishes. Net effect: ~50 s on essentially every call.
 *
 * Held at 60 s to match the ceiling the settings schema already allows for the override
 * (`settingsSchemas.ts`, `.max(60000)`), so the default can never exceed what an
 * operator is permitted to configure.
 */
export const CATALOG_CACHE_TTL_MS_DEFAULT = 60_000;

/** Cold-path wait bound for a coalesced catalog rebuild (#12627). Override with CATALOG_BUILD_TIMEOUT_MS. */
export const CATALOG_BUILD_TIMEOUT_MS_DEFAULT = 8_000;

/**
 * The bound when there is no last-good list to serve. A full build can take longer than the
 * short bound on a slow host, and a 503 would leave the client with no models at all.
 */
const CATALOG_COLD_BUILD_TIMEOUT_MS_DEFAULT = 25_000;

function catalogBuildTimeoutMs(defaultMs = CATALOG_BUILD_TIMEOUT_MS_DEFAULT): number {
  const raw = process.env.CATALOG_BUILD_TIMEOUT_MS;
  if (!raw) return defaultMs;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n > 0 ? n : defaultMs;
}

/** How long one request waits for the build of `cacheKey`. */
function catalogBuildWaitMs(cacheKey: string): number {
  return catalogBuildTimeoutMs(
    catalogLastGood.get(cacheKey)
      ? CATALOG_BUILD_TIMEOUT_MS_DEFAULT
      : CATALOG_COLD_BUILD_TIMEOUT_MS_DEFAULT
  );
}

// Bound both maps independently: cursor/auth/filter combinations can create many keys.
// Oversized responses still reach the caller without being retained.
const CATALOG_CACHE_MAX_ENTRIES = 64;
const CATALOG_CACHE_MAX_BYTES = 16 * 1024 * 1024;

class BoundedCatalogCache {
  private items = new Map<string, { entry: CachedCatalog; bytes: number }>();
  private bytes = 0;

  get(key: string): CachedCatalog | undefined {
    const value = this.items.get(key);
    if (!value) return undefined;
    this.items.delete(key);
    this.items.set(key, value);
    return value.entry;
  }

  set(key: string, entry: CachedCatalog): void {
    // The body is a Buffer, so its length is its retained size. Key and header strings
    // count two bytes per UTF-16 code unit. Entry-count limits bound object/Map overhead.
    const bytes =
      entry.body.length +
      2 *
        (key.length +
          Object.entries(entry.headers).reduce(
            (total, [name, value]) => total + name.length + value.length,
            0
          ));
    if (bytes > CATALOG_CACHE_MAX_BYTES) return;
    // An oversized refresh must preserve an existing bounded last-good entry.
    this.delete(key);
    while (
      this.items.size >= CATALOG_CACHE_MAX_ENTRIES ||
      this.bytes + bytes > CATALOG_CACHE_MAX_BYTES
    ) {
      this.delete(this.items.keys().next().value!);
    }
    this.items.set(key, { entry, bytes });
    this.bytes += bytes;
  }

  private delete(key: string): void {
    const value = this.items.get(key);
    if (!value) return;
    this.bytes -= value.bytes;
    this.items.delete(key);
  }

  clear(): void {
    this.items.clear();
    this.bytes = 0;
  }

  pruneExpired(now: number, staleWindowMs: number): void {
    for (const [key, { entry }] of this.items) {
      const retention = entry.status === 200 ? Math.max(0, staleWindowMs) : 0;
      if (entry.expiresAt <= now && (entry.status !== 200 || now - entry.expiresAt > retention)) {
        this.delete(key);
      }
    }
  }

  *entries(): IterableIterator<[string, CachedCatalog]> {
    for (const [key, { entry }] of this.items) yield [key, entry];
  }

  stats(): { entries: number; bytes: number } {
    return { entries: this.items.size, bytes: this.bytes };
  }
}

// Last-good has no TTL: timeout fallback deliberately survives the fresh/SWR
// windows, until LRU pressure or a catalog generation change removes the entry.
const catalogLastGood = new BoundedCatalogCache();

export class CatalogBuildTimeoutError extends Error {
  constructor() {
    super("catalog_build_timeout");
    this.name = "CatalogBuildTimeoutError";
  }
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (label === "catalog_build_timeout") {
        reject(new CatalogBuildTimeoutError());
      } else {
        reject(new Error(label));
      }
    }, ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

const catalogCache = new BoundedCatalogCache();

/**
 * An in-flight build is bound to the catalog-state generation it started from
 * (`getModelCatalogCacheVersion()` at launch). After a write invalidates the
 * catalog, the generation moves on: a stale in-flight build must neither be
 * joined by new requests nor repopulate the now-current cache when it finishes.
 * It still resolves to its own original caller (that request legitimately waits
 * on it), just without being persisted.
 */
type InFlightBuild = {
  generation: string;
  promise: Promise<CachedCatalog>;
  lastKeptAt?: number;
  timeoutCount?: number;
  lastTimeoutCountedAt?: number;
};
const catalogInFlight = new Map<string, InFlightBuild>();

let _catalogBuilderRuns = 0;

function buildCatalogCacheKey(
  request: Request,
  catalogSettings?: CatalogCacheOptions,
  launch: LaunchCatalogCacheIdentity | null = launchCatalogCacheIdentity(request),
  identity?: string
): string {
  const url = new URL(request.url);
  const prefix = url.searchParams.get("prefix") || "";
  const apiKey = extractCatalogApiKey(request) || "";
  // Two bits: Codex client, and whether its body carries the `models` key.
  const isCodex = `${Number(isCodexModelCatalogClient(request))}${Number(wantsEmptyCodexModels(request))}`;
  const configuredOnly = url.searchParams.get("configuredOnly") === "true" ? "1" : "0";
  const hideAuto = catalogSettings?.hideAutoCombos ? "1" : "0";
  const hideNoThink = catalogSettings?.hideNoThinkVariants ? "1" : "0";
  const page = catalogPageCacheKey(parseCatalogPage(request));
  const options = catalogOptionSuffix(catalogSettings);
  const generated = url.searchParams.get("includeGenerated") === "true" ? "|generated" : "";
  // Launch session (`olx_` bearer, catalogLaunchView.ts): keyed on its PARENT credential, so
  // every session of a parent reuses the parent's build; the view suffix ("" without a view)
  // separates a session whose view narrows it. Null for every other bearer.
  const { auth, launchView } = catalogCacheKeyIdentity(apiKey, launch);
  return `${prefix}|${isCodex}|${identity ?? auth}|${configuredOnly}|${hideAuto}|${hideNoThink}|${page}${options}${generated}${launchView}`;
}

/** Append a suffix only for an enabled catalog option. */
function catalogOptionSuffix(catalogSettings?: CatalogCacheOptions): string {
  const reveal = catalogSettings?.revealHidden ? "|reveal" : "";
  const combosOnly = catalogSettings?.exposeCombosOnly ? "|combosOnly" : "";
  const lean = catalogSettings?.leanCatalog ? "|lean" : "";
  const providerInName = catalogSettings?.providerInName ? "|providerInName" : "";
  const services = catalogSettings?.providerServices ? "|providerServices" : "";
  return `${reveal}${combosOnly}${lean}${providerInName}${services}`;
}

/** The credential dimension plus the launch view suffix ("" without a launch session). */
function catalogCacheKeyIdentity(
  apiKey: string,
  launch: LaunchCatalogCacheIdentity | null
): { auth: string; launchView: string } {
  if (!launch) return { auth: catalogAuthDimension(apiKey), launchView: "" };
  return { auth: catalogAuthDimension(apiKey, launch.credential), launchView: launch.viewSuffix };
}

/**
 * The credential dimension of the cache key ("" without a credential). A launch session
 * passes its parent's stored fingerprint (`launchCredential`), which digests to exactly the
 * parent key's own `fingerprintCatalogAuthKey`, so it lands on the parent's entry.
 */
function catalogAuthDimension(apiKey: string, launchCredential?: string): string {
  if (!apiKey) return "";
  return launchCredential !== undefined
    ? fingerprintCatalogCredential(launchCredential)
    : fingerprintCatalogAuthKey(apiKey);
}

// Tracks the model-catalog cache version (src/lib/db/readCache.ts) as of the last
// cache access. invalidateDbCache() bumps that version on every settings/connections/
// combos/pricing write; when it moves on, every memoized entry here was built from
// state that no longer holds, so drop them all rather than keying by version (which
// would leak one Map entry per version forever instead of ever pruning old ones).
export function getModelCatalogCacheVersion(): string {
  return `${getDatabaseCatalogVersion()}:${getCopilotRejectionCatalogVersion()}`;
}
// Per-key cache keys (the pre-sharing form) already answered since the last invalidation. A shared
// entry is served stale only to these; a key never answered waits for a rebuild once the TTL has
// elapsed, as it did when every key had its own entry.
// shortcut: cleared at 1024 entries, so one rebuild wave without stale-while-revalidate; use an LRU if that shows up.
const catalogKeysAnswered = new Set<string>();
/** True when `ownKey` was answered before; records it. */
function markCatalogKeyAnswered(ownKey: string): boolean {
  const answeredBefore = catalogKeysAnswered.has(ownKey);
  if (catalogKeysAnswered.size >= 1024) catalogKeysAnswered.clear();
  catalogKeysAnswered.add(ownKey);
  return answeredBefore;
}

/** An expired 200 inside the stale window, for a key that was answered before. */
function canServeStale(
  cached: CachedCatalog | undefined,
  now: number,
  staleWindowMs: number,
  answeredBefore: boolean
): cached is CachedCatalog {
  return answeredBefore && cached?.status === 200 && now - cached.expiresAt <= staleWindowMs;
}

let lastSeenCatalogCacheVersion = getModelCatalogCacheVersion();
function dropCatalogCacheIfStateChanged(): void {
  const currentVersion = getModelCatalogCacheVersion();
  if (currentVersion === lastSeenCatalogCacheVersion) return;
  lastSeenCatalogCacheVersion = currentVersion;
  catalogCache.clear();
  catalogLastGood.clear();
  catalogKeysAnswered.clear();
  // Deliberately NOT clearing catalogInFlight: an in-flight build bound to the
  // previous generation is left to finish for its original caller, but the
  // generation check in the join path (below) keeps new requests from joining
  // it, and the generation check in storePayload keeps it from repopulating
  // the now-current cache. Clearing it here would just detach the entry while
  // the build still ran — wasted work with no correctness gain.
}

/**
 * Serve cached bytes with Content-Length and chunked delivery, like
 * `catalogStringResponse`, without encoding the body again. The Buffer is shared
 * and read-only: chunks are views over it.
 */
function catalogBytesResponse(bytes: Buffer, headers: Headers, status: number): Response {
  const merged = new Headers(headers);
  merged.set("content-type", "application/json");
  merged.set("content-length", String(bytes.length));
  // A small body is copied (<= 64 KiB) so no Response ever holds the shared cached Buffer.
  if (bytes.length <= CATALOG_BODY_CHUNK_BYTES)
    return new Response(new Uint8Array(bytes), { status, headers: merged });
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (let offset = 0; offset < bytes.length; offset += CATALOG_BODY_CHUNK_BYTES) {
        controller.enqueue(bytes.subarray(offset, offset + CATALOG_BODY_CHUNK_BYTES));
      }
      controller.close();
    },
  });
  return new Response(stream, { status, headers: merged });
}

// Header sources mix Title-Case keys (diagnostic/cors headers built by app code) with
// lower-case ones (payload headers captured via the Fetch `Headers` iterator). A plain
// object spread keeps both casings as distinct keys, and the `Response` constructor
// then *appends* rather than overwrites them, producing comma-joined duplicates (e.g.
// request-id echoing "foo, foo"). Merge through a real `Headers` so `.set()` overwrites
// case-insensitively. Earlier sources are the base; the caller passes diagnostics last
// so per-request fields reflect the current request, not whichever one filled the cache.
export function mergeCatalogHeaders(
  ...sources: Array<Record<string, string> | undefined>
): Headers {
  const merged = new Headers();
  for (const source of sources) {
    if (!source) continue;
    for (const [key, value] of Object.entries(source)) {
      merged.set(key, value);
    }
  }
  return merged;
}

/**
 * Persist a freshly built payload — but only when the build still belongs to the
 * current catalog-state generation. A build that started before a write
 * invalidation (its `buildGeneration` is older than `getModelCatalogCacheVersion()`)
 * returns its entry to its original caller but must NOT repopulate the cache: the
 * payload reflects pre-write state and caching it would serve stale data.
 */
function storePayload(
  cacheKey: string,
  payload: CatalogPayload,
  buildGeneration: string
): CachedCatalog {
  const entry: CachedCatalog = {
    body: Buffer.from(payload.body),
    headers: payload.headers,
    status: payload.status,
    expiresAt: Date.now() + payload.cacheTTL,
  };
  // cacheTTL <= 0: a degraded build (settings unreadable) is for its own caller only, never replayed.
  if (payload.cacheTTL > 0 && buildGeneration === getModelCatalogCacheVersion()) {
    catalogCache.set(cacheKey, entry);
    if (entry.status === 200) catalogLastGood.set(cacheKey, entry);
  }
  // Cross-generation orphan: return entry to its original caller unchanged,
  // persist neither cache nor lastGood.
  return entry;
}

/**
 * Kick off a background rebuild so an expired-but-stale-eligible entry can be
 * refreshed without the current request waiting on it. Reuses catalogInFlight —
 * no second coalescing mechanism — so a concurrent cold/stale request for the
 * same key joins this refresh instead of starting another.
 *
 * The builder runs through `schedule` so the stale response that triggered this call
 * is handed back — flushed to the client, under the production scheduler — before the
 * builder's synchronous prologue runs; the whole point of this path is that the caller
 * does not pay for the rebuild.
 *
 * The tracked promise **rejects** on failure. catalogInFlight is shared with the
 * cold path: a caller whose entry aged past the stale window skips the stale
 * branch and awaits whatever promise it finds here, and resolving with the stale
 * entry would hand it a body it was no longer entitled to while disguising a
 * build failure as a 200. The rejection is pre-handled so this path can never
 * raise an unhandledRejection; a failed refresh simply never overwrites the entry.
 */
function startBackgroundRefresh(
  cacheKey: string,
  request: Request,
  buildPayload: (request: Request) => Promise<CatalogPayload>,
  schedule: BackgroundRefreshScheduler
): void {
  if (catalogInFlight.has(cacheKey)) return; // a refresh for this key is already running

  const generation = getModelCatalogCacheVersion();
  const refreshPromise: Promise<CachedCatalog> = new Promise((resolve, reject) => {
    schedule(() =>
      runBuilder(buildPayload, request)
        .then((payload) => {
          resolve(storePayload(cacheKey, payload, generation));
        })
        .catch((err) => {
          console.error(
            `[catalog] Background stale-while-revalidate refresh failed for key "${cacheKey}":`,
            err
          );
          reject(err);
        })
    );
  });
  // Nobody on the stale path awaits this, so pre-handle the rejection; a cold-path
  // caller that joins it via catalogInFlight attaches its own handler and still
  // observes the failure.
  refreshPromise.catch(() => {});

  catalogInFlight.set(cacheKey, {
    generation,
    promise: refreshPromise,
    lastKeptAt: Date.now(),
    timeoutCount: 0,
  });
  refreshPromise
    .catch(() => {})
    .finally(() => {
      if (catalogInFlight.get(cacheKey)?.promise === refreshPromise)
        catalogInFlight.delete(cacheKey);
    });
}

function runBuilder(
  buildPayload: (request: Request) => Promise<CatalogPayload>,
  request: Request
): Promise<CatalogPayload> {
  _catalogBuilderRuns++;
  return buildPayload(request);
}

async function awaitCatalogInFlight(
  cacheKey: string,
  inflight: InFlightBuild,
  corsHeaders: Record<string, string>,
  diagnosticHeaders: Record<string, string>
): Promise<Response> {
  const boundMs = catalogBuildWaitMs(cacheKey);
  let payload: CachedCatalog;
  try {
    payload = await withTimeout(inflight.promise, boundMs, "catalog_build_timeout");
  } catch (err) {
    if (!(err instanceof CatalogBuildTimeoutError)) {
      if (catalogInFlight.get(cacheKey)?.promise === inflight.promise) {
        catalogInFlight.delete(cacheKey);
      }
      throw err;
    }
    const lastGood = catalogLastGood.get(cacheKey);
    if (lastGood) {
      return catalogBytesResponse(
        lastGood.body,
        mergeCatalogHeaders(corsHeaders, lastGood.headers, diagnosticHeaders, {
          "x-omniroute-catalog": "last-good",
        }),
        lastGood.status
      );
    }
    const shared = catalogInFlight.get(cacheKey);
    if (shared && shared.promise === inflight.promise) {
      const now = Date.now();
      // Concurrent waiters observe one expired build window. Counting each
      // waiter would replace a live build after just one busy timeout wave.
      if (
        shared.lastTimeoutCountedAt === undefined ||
        now - shared.lastTimeoutCountedAt >= boundMs
      ) {
        shared.timeoutCount = (shared.timeoutCount ?? 0) + 1;
        shared.lastTimeoutCountedAt = now;
      }
      shared.lastKeptAt = now;
    }
    const retryAfterSec = Math.max(1, Math.ceil((2 * catalogBuildTimeoutMs()) / 1000));
    const body = JSON.stringify(
      buildErrorBody(503, "catalog_build_timeout", undefined, {
        type: "service_unavailable",
      })
    );
    return catalogStringResponse(
      body,
      mergeCatalogHeaders(corsHeaders, diagnosticHeaders, {
        "x-omniroute-catalog": "build-timeout",
        "Retry-After": String(retryAfterSec),
      }),
      503
    );
  }
  return catalogBytesResponse(
    payload.body,
    mergeCatalogHeaders(corsHeaders, payload.headers, diagnosticHeaders),
    payload.status
  );
}

/**
 * Resolve the cached catalog response for `request`, building it through
 * `buildPayload` when there is nothing fresh to serve.
 *
 * Returns `null` when the caller must build and handle errors itself — i.e. the
 * in-flight build rejected — so the error-response shape stays in the caller.
 */
export async function resolveCachedCatalogResponse(
  request: Request,
  headerSources: { corsHeaders: Record<string, string>; diagnosticHeaders: Record<string, string> },
  buildPayload: (request: Request) => Promise<CatalogPayload>,
  catalogSettings?: CatalogCacheOptions
): Promise<Response> {
  const { corsHeaders, diagnosticHeaders } = headerSources;
  // The identity lookup awaits. A permission write during it moves the generation, and the
  // identity may then describe pre-write state: look it up again until the generation holds,
  // so nothing awaits between the generation check and the cache read. After 5 moves fall
  // back to the per-key fingerprint, which needs no await.
  const launch = launchCatalogCacheIdentity(request);
  let cacheKey: string | undefined;
  for (let attempt = 0; attempt < 5 && !cacheKey; attempt++) {
    dropCatalogCacheIfStateChanged();
    const generation = getModelCatalogCacheVersion();
    const key = buildCatalogCacheKey(
      request,
      catalogSettings,
      launch,
      await catalogKeyIdentity(request, launch)
    );
    if (generation === getModelCatalogCacheVersion()) cacheKey = key;
  }
  if (!cacheKey) {
    dropCatalogCacheIfStateChanged();
    cacheKey = buildCatalogCacheKey(request, catalogSettings, launch);
  }
  // A launch session shares its parent's entry, so a build it triggers must still be its
  // parent's catalog when it lands: refused (not stored, not joined) if the session changed.
  buildPayload = guardLaunchCatalogBuild(buildPayload, launch);
  const answeredBefore = markCatalogKeyAnswered(
    buildCatalogCacheKey(request, catalogSettings, launch)
  );
  const now = Date.now();
  const staleWindowMs =
    catalogSettings?.getStaleWhileRevalidateMs?.() ?? CATALOG_STALE_WHILE_REVALIDATE_MS;
  catalogCache.pruneExpired(now, staleWindowMs);
  const cached = catalogCache.get(cacheKey);

  if (cached && cached.expiresAt > now) {
    if (cached.status === 200) catalogLastGood.get(cacheKey);
    return catalogBytesResponse(
      cached.body,
      mergeCatalogHeaders(corsHeaders, cached.headers, diagnosticHeaders),
      cached.status
    );
  }

  // Stale-while-revalidate: an expired entry is still served immediately as long as
  // (a) it was a successful build — a cached error replayed as "stale" would mask an
  // intermittent failure behind a fake success forever — and (b) it is within the
  // staleness window, so a refresh that keeps failing eventually falls through to the
  // cold-path wait instead of pinning ancient data.
  if (canServeStale(cached, now, staleWindowMs, answeredBefore)) {
    catalogLastGood.get(cacheKey);
    startBackgroundRefresh(
      cacheKey,
      request,
      buildPayload,
      catalogSettings?.scheduleBackgroundRefresh ?? defaultBackgroundRefreshScheduler
    );
    return catalogBytesResponse(
      cached.body,
      mergeCatalogHeaders(corsHeaders, cached.headers, diagnosticHeaders),
      cached.status
    );
  }

  const currentGeneration = getModelCatalogCacheVersion();
  let inflight = catalogInFlight.get(cacheKey);
  // Only join an in-flight build from the CURRENT generation. A build bound to an
  // older (pre-write) generation reflects stale state, so a new request starts a
  // fresh build instead of joining it.
  const boundMs = catalogBuildWaitMs(cacheKey);
  const existing = inflight;
  const joinable =
    !!existing &&
    existing.generation === currentGeneration &&
    Date.now() - (existing.lastKeptAt ?? 0) <= 3 * boundMs &&
    (existing.timeoutCount ?? 0) < 3;
  if (!joinable) {
    const generation = currentGeneration;
    const promise = runBuilder(buildPayload, request).then((payload) =>
      storePayload(cacheKey, payload, generation)
    );
    inflight = { generation, promise, lastKeptAt: Date.now(), timeoutCount: 0 };
    catalogInFlight.set(cacheKey, inflight);
    // `.finally` derives a promise that rejects with the build's error, so it needs its own
    // handler (a refused launch build, LaunchSessionChangedError, rejects here); the caller
    // still observes the rejection through `inflight.promise`.
    promise
      .finally(() => {
        if (catalogInFlight.get(cacheKey)?.promise === promise) catalogInFlight.delete(cacheKey);
      })
      .catch(() => {});
  }

  return awaitCatalogInFlight(cacheKey, inflight, corsHeaders, diagnosticHeaders);
}

// ── Test hooks ───────────────────────────────────────────────────────────────
// Not part of the public API; do not read from app code.

/** Resets the builder counter and every cached/in-flight entry. */
export function __resetCatalogBuilderRunsForTest(): void {
  _catalogBuilderRuns = 0;
  catalogCache.clear();
  catalogInFlight.clear();
  catalogLastGood.clear();
  catalogKeysAnswered.clear();
  lastSeenCatalogCacheVersion = getModelCatalogCacheVersion();
}

/** Retained-byte accounting only; successful bodies may be shared across maps. */
export function __getCatalogCacheStatsForTest() {
  return { cache: catalogCache.stats(), lastGood: catalogLastGood.stats() };
}

/** Counts full builder executions — proves concurrent requests share one run (#6408). */
export function __getCatalogBuilderRunsForTest(): number {
  return _catalogBuilderRuns;
}

/**
 * Marks every cached entry as expired `msAgo` milliseconds ago instead of sleeping
 * out the real TTL. Pass more than CATALOG_STALE_WHILE_REVALIDATE_MS to simulate an
 * entry that has aged past the stale-serving window.
 */
export function __expireCatalogCacheForTest(msAgo = 1): void {
  const expiresAt = Date.now() - msAgo;
  for (const [key, entry] of [...catalogCache.entries()]) {
    catalogCache.set(key, { ...entry, expiresAt });
  }
}

/**
 * Seeds the entry a given request would read, for status/staleness combinations the
 * intentionally exception-resistant builder cannot be made to produce (e.g. a cached
 * non-200). Takes the Request so the cache-key format stays private to this module.
 */
export function __setCatalogCacheEntryForTest(
  request: Request,
  entry: Omit<CachedCatalog, "body"> & { body: string }
): void {
  catalogCache.set(buildCatalogCacheKey(request), { ...entry, body: Buffer.from(entry.body) });
}

/** Awaits any background refresh in flight, instead of guessing at a real-time sleep. */
export async function __flushCatalogBackgroundRefreshForTest(): Promise<void> {
  await Promise.all([...catalogInFlight.values()].map((entry) => entry.promise.catch(() => {})));
}

/**
 * Injects a synthetic in-flight rejection so the caller's catch branch (sanitized
 * error body) can be exercised deterministically — the builder core try/catches every
 * registry and DB read individually, so it is not a practical error-injection point.
 *
 * Deliberately does not self-clean the way production entries do: this promise is
 * already rejected at creation, so a cleanup callback would delete the map entry
 * within a microtask or two — before the caller's several-await auth check finishes —
 * silently swapping in a fresh cold build instead of the intended failure. The next
 * __resetCatalogBuilderRunsForTest() clears it.
 */
export function __forceCatalogInFlightRejectionForTest(request: Request, error: unknown): void {
  const rejected: Promise<CachedCatalog> = Promise.reject(error);
  rejected.catch(() => {}); // mark as handled — avoids an unhandledRejection warning
  // Bind to the current generation so the cold path still joins it (a stale
  // generation would be skipped as pre-write state and never awaited).
  catalogInFlight.set(buildCatalogCacheKey(request), {
    generation: getModelCatalogCacheVersion(),
    promise: rejected,
    lastKeptAt: Date.now(),
    timeoutCount: 0,
  });
}
