import { FallbackBackend, getUpstreamProxyConfig } from "@/lib/db/upstreamProxy";

/**
 * Module-level cache for upstream proxy config (shared across all requests).
 * 10s TTL prevents per-request DB lookups while staying fresh enough for setting changes.
 */
type UpstreamProxyConfigCacheEntry = {
  mode: string;
  enabled: boolean;
  cliproxyapiModelMapping: Record<string, unknown> | null;
  // #dario: retry-leg backend when mode === "fallback".
  fallbackBackend: FallbackBackend;
  ts: number;
};

const _proxyConfigCache = new Map<string, UpstreamProxyConfigCacheEntry>();
const PROXY_CONFIG_CACHE_TTL = 10_000;

/**
 * Module-level cache for all combos data (shared across all requests).
 * Uses cached promises to prevent thundering herd — all concurrent callers
 * wait for the same underlying DB query while it's in flight.
 */
let _combosPromise: Promise<unknown[]> | null = null;
let _combosCacheTs = 0;
let _combosCacheVersionSnapshot = -1;
const COMBOS_CACHE_TTL = 10_000;

/** Accept both the stored name and the routed combo/name form. */
export async function getContextCombo(name: string) {
  const { getComboByName } = await import("@/lib/db/combos");
  const combo = await getComboByName(name);
  return !combo && name.startsWith("combo/") ? getComboByName(name.slice(6)) : combo;
}

export async function getCombosCached(): Promise<unknown[]> {
  const now = Date.now();
  const { getCombos } = await import("@/lib/db/combos");
  const { getCombosCacheVersion } = await import("@/lib/db/readCache");
  const version = getCombosCacheVersion();
  // A combo write (create/update/delete/reorder) bumps the shared version via
  // invalidateDbCache("combos"); when it no longer matches our snapshot we drop
  // the cached promise so the nested-combo expansion stops serving removed
  // targets/models within the 10s TTL window (#3147).
  if (version !== _combosCacheVersionSnapshot) {
    clearCombosCache();
  }
  if (_combosPromise && now - _combosCacheTs < COMBOS_CACHE_TTL) {
    return _combosPromise;
  }
  _combosCacheTs = now;
  _combosCacheVersionSnapshot = version;
  // A rejected read must not stay cached for the TTL: drop it so the next caller reads again.
  const pending = getCombos();
  _combosPromise = pending;
  pending.catch(() => {
    if (_combosPromise === pending) clearCombosCache();
  });
  return pending;
}

export function clearCombosCache() {
  _combosPromise = null;
  _combosCacheTs = 0;
  _combosCacheVersionSnapshot = -1;
}

export function clearUpstreamProxyConfigCache(providerId?: string) {
  if (providerId) {
    _proxyConfigCache.delete(providerId);
    return;
  }
  _proxyConfigCache.clear();
}

export async function getUpstreamProxyConfigCached(providerId: string) {
  const cached = _proxyConfigCache.get(providerId);
  if (cached && Date.now() - cached.ts < PROXY_CONFIG_CACHE_TTL) return cached;
  let failed = false;
  const cfg = await getUpstreamProxyConfig(providerId).catch((error) => {
    // Return the native default for this call only; caching it would route a provider that is set
    // to the upstream proxy straight to the provider for the whole TTL after one failed read.
    failed = true;
    console.warn(
      `[UPSTREAM_PROXY] config read failed for ${providerId}: ${
        error instanceof Error ? error.message : String(error)
      }`
    );
    return null;
  });
  const result: UpstreamProxyConfigCacheEntry = cfg
    ? {
        mode: cfg.mode,
        enabled: cfg.enabled,
        cliproxyapiModelMapping: cfg.cliproxyapiModelMapping ?? null,
        fallbackBackend: cfg.fallbackBackend,
        ts: Date.now(),
      }
    : {
        mode: "native" as const,
        enabled: false,
        cliproxyapiModelMapping: null,
        fallbackBackend: "cliproxyapi" as const,
        ts: Date.now(),
      };
  if (!failed) _proxyConfigCache.set(providerId, result);
  return result;
}
