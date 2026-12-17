/**
 * genericQuotaFetcher.ts — Generic preflight quota fetcher
 *
 * Wraps the existing per-provider usage fetchers in `usage.ts` so that any
 * provider with a `getUsageForProvider` implementation gets per-window
 * preflight enforcement automatically. This is the bridge between the
 * dashboard's "Provider Limits" data (which already supports ~16 providers)
 * and the quotaPreflight system (which previously only had Codex).
 *
 * For providers that ship their own custom QuotaFetcher (Codex, CROF,
 * DeepSeek, Bailian Coding Plan, etc.) the registrar skips them — their
 * bespoke fetchers stay in charge.
 *
 * Each provider's first successful response also populates the static
 * `registerQuotaWindows` registry so other callers (UI window catalog,
 * tests) can discover which windows that provider exposes.
 */

import { toNumberOrNull } from "../utils/numeric.ts";

import { hasOllamaPurchasedCredits } from "./ollamaPurchasedCredits.ts";
import { quotaWindowBase } from "./quotaWindowBase.ts";
import type { getUsageForProvider } from "./usage.ts";
import { USAGE_FETCHER_PROVIDERS } from "./usage/fetcherProviders.ts";
import {
  getQuotaCacheInvalidator,
  getQuotaFetcher,
  registerQuotaFetcher,
  registerQuotaWindows,
  type QuotaFetcher,
  type QuotaInfo,
} from "./quotaPreflight.ts";
import {
  antigravityFamilyWindowNames,
  antigravityRemainingPercentage,
  getAntigravityQuotaFamily,
  getQuotaFetchScope,
  hasMeasuredWindows,
  isAntigravityQuotaProvider,
  selectAntigravityQuotaWindowNames,
} from "./antigravityQuotaFamily.ts";
import { boundedMap } from "../../src/lib/quota/boundedMap.ts";

type UsageFetcher = (
  connection: Parameters<typeof getUsageForProvider>[0],
  options?: { forceRefresh?: boolean; quotaOnly?: boolean }
) => Promise<unknown>;

let usageFetcherOverride: UsageFetcher | null = null;

// 60s — matches Codex's TTL. Long enough to avoid hammering upstream usage
// endpoints on every routing decision, short enough that a near-exhausted
// account is skipped within one minute of crossing its threshold.
const CACHE_TTL_MS = 60_000;
/** Drop unused force-refresh flags once inner provider caches (60s–5min) have expired. */
const PENDING_FORCE_REFRESH_TTL_MS = CACHE_TTL_MS * 5;
/** Object identity distinguishes two invalidations in the same millisecond. */
type RefreshStamp = { at: number };
const pendingForceRefresh = new Map<string, RefreshStamp>();
/** key → last connection-wide failure while force-refresh was pending. */
const pendingForceRefreshMiss = new Map<string, number>();

/** Test-only: inject the usage dispatcher; pass null to restore. */
export function __setGenericUsageFetcherForTests(fetcher: UsageFetcher | null): void {
  usageFetcherOverride = fetcher;
}

/** Test-only: backdate a pending force-refresh so TTL expiry is unit-testable. */
export function __agePendingForceRefreshForTests(
  provider: string,
  connectionId: string,
  ageMs: number
): void {
  pendingForceRefresh.set(connectionKey(provider, connectionId), { at: Date.now() - ageMs });
}

/** Test-only: backdate a convert-null miss so the 60s hammer-guard is unit-testable. */
export function __agePendingForceRefreshMissForTests(
  provider: string,
  connectionId: string,
  ageMs: number
): void {
  pendingForceRefreshMiss.set(connectionKey(provider, connectionId), Date.now() - ageMs);
}

/** Test-only: drop all wrapper/flag maps so tests cannot leak across ids. */
export function __resetGenericQuotaFetcherForTests(): void {
  cache.clear();
  pendingForceRefresh.clear();
  pendingForceRefreshMiss.clear();
}

// One entry per (provider, connection, scope). An eviction costs one extra quota read.
const cache = boundedMap<QuotaInfo | null>("quota-fetcher-cache", 4096, "ttl", CACHE_TTL_MS);

function connectionKey(provider: string, connectionId: string): string {
  return `${provider.trim()}::${connectionId.trim()}`;
}

function quotaCacheScope(provider: string, requestedModel?: string | null): string {
  return getQuotaFetchScope(provider, requestedModel);
}

function cacheKey(provider: string, connectionId: string, requestedModel?: string | null): string {
  return `${connectionKey(provider, connectionId)}::${quotaCacheScope(provider, requestedModel)}`;
}

function dropExpiredPendingForceRefresh(key: string, now: number): boolean {
  const stamp = pendingForceRefresh.get(key);
  if (!stamp) return true;
  if (now - stamp.at > PENDING_FORCE_REFRESH_TTL_MS) {
    pendingForceRefresh.delete(key);
    pendingForceRefreshMiss.delete(key);
    return true;
  }
  return false;
}

function isPendingForceRefresh(key: string, now: number = Date.now()): boolean {
  return !dropExpiredPendingForceRefresh(key, now);
}

function markPendingForceRefreshMiss(key: string, stamp: RefreshStamp | undefined): void {
  if (stamp && stamp === pendingForceRefresh.get(key) && isPendingForceRefresh(key)) {
    pendingForceRefreshMiss.set(key, Date.now());
  }
}

function cachedQuotaIfFresh(
  key: string,
  forceRefresh: boolean,
  now: number
): QuotaInfo | null | undefined {
  // Invalidation drops all scopes. A new scoped miss can cool while siblings still need refresh.
  const hit = cache.get(key, now);
  return forceRefresh && hit !== null ? undefined : hit;
}

function isForceRefreshMissCooling(key: string, forceRefresh: boolean, now: number): boolean {
  if (!forceRefresh) return false;
  const missedAt = pendingForceRefreshMiss.get(key);
  return missedAt !== undefined && now - missedAt < CACHE_TTL_MS;
}

/** True when a concurrent 429 re-stamped a still-live flag during fetchUsage. */
function isConcurrentForceRefresh(key: string, refreshStamp: RefreshStamp | undefined): boolean {
  const currentStamp = pendingForceRefresh.get(key);
  if (currentStamp === refreshStamp) return false;
  return currentStamp !== undefined && Date.now() - currentStamp.at <= PENDING_FORCE_REFRESH_TTL_MS;
}

function recordUnmeasurableQuotaRead(
  usage: unknown,
  provider: string,
  key: string,
  forceKey: string,
  refreshStamp: RefreshStamp | undefined
): void {
  if (isConcurrentForceRefresh(forceKey, refreshStamp)) return;
  if (!hasOllamaPurchasedCredits(usage, provider)) {
    if (!refreshStamp || refreshStamp !== pendingForceRefresh.get(forceKey)) return;
    const reading = quotaUsageRecord(usage, provider);
    const quotas = reading?.quotas;
    if (
      isAntigravityQuotaProvider(provider) &&
      key !== `${forceKey}::*` &&
      !reading?.message &&
      quotas &&
      typeof quotas === "object" &&
      !Array.isArray(quotas) &&
      Object.keys(quotas).length > 0
    ) {
      // A valid report can omit this family without saying anything about its siblings.
      cache.set(key, null);
    } else {
      markPendingForceRefreshMiss(forceKey, refreshStamp);
    }
    return;
  }
  pendingForceRefresh.delete(forceKey);
  pendingForceRefreshMiss.delete(forceKey);
  // Cache the successful observation without inventing a quota or clearing the window catalog.
  cache.set(key, null);
}

// 5min — same TTL as the original reap (CACHE_TTL_MS * 5). Expiry lazy on read
// (boundedMap ttl policy); this timer only keeps the sweep of
// pendingForceRefresh (5-min TTL, no systematic lazy read) + an opportunistic purge
// of stale cache entries along the way (get auto-purges).
const _cacheCleanup = setInterval(() => {
  const now = Date.now();
  for (const key of cache.keys()) {
    cache.get(key);
  }
  for (const key of pendingForceRefresh.keys()) {
    dropExpiredPendingForceRefresh(key, now);
  }
}, 5 * 60_000);
if (typeof _cacheCleanup === "object" && "unref" in _cacheCleanup) {
  (_cacheCleanup as { unref?: () => void }).unref?.();
}

/**
 * Compute percentUsed (0-1) for a single quota entry. Prefers the explicit
 * remainingPercentage / used / total fields surfaced by per-provider
 * fetchers (see `usage.ts`). Returns null when the entry is unlimited or
 * doesn't expose enough data to compute a percent — preflight ignores
 * those windows.
 */
function percentUsedForQuota(entry: unknown, measured: boolean): number | null {
  if (!entry || typeof entry !== "object") return null;
  const q = entry as Record<string, unknown>;
  if (measured) {
    const remaining = antigravityRemainingPercentage(q);
    return remaining === null ? null : (100 - remaining) / 100;
  }
  if (q.unlimited === true) return null;
  // Upstream explicitly told us it did not report this window's fraction
  // (e.g. Antigravity per-model quota with no usage data yet). Treat as
  // unknown rather than defaulting remainingPercentage:0 into "100% used" —
  // otherwise one unreported model falsely exhausts the whole connection.
  if (q.fractionReported === false) return null;

  const remainingPercentage = toNumberOrNull(q.remainingPercentage);
  if (remainingPercentage !== null) {
    // remainingPercentage is 0-100 in the usage.ts contract.
    const used = (100 - Math.max(0, Math.min(100, remainingPercentage))) / 100;
    return used;
  }

  const used = toNumberOrNull(q.used);
  const total = toNumberOrNull(q.total);
  if (used !== null && total !== null && total > 0) {
    return Math.max(0, Math.min(1, used / total));
  }

  return null;
}

function resetAtForQuota(entry: unknown): string | null {
  if (!entry || typeof entry !== "object") return null;
  const q = entry as Record<string, unknown>;
  return typeof q.resetAt === "string" ? q.resetAt : null;
}

interface ConnectionInputs {
  id?: string;
  provider?: string;
  accessToken?: string;
  apiKey?: string;
  providerSpecificData?: Record<string, unknown>;
  projectId?: string;
  email?: string;
}

/**
 * Reshape a raw `getUsageForProvider` response into the preflight `QuotaInfo`
 * contract. Returns `null` if there are no measurable windows (all unlimited
 * / shape-unknown / missing). Exported for unit testing — the production path
 * is `fetchGenericQuota`, which adds caching + the upstream call.
 */
type UsageToQuotaContext = {
  requestedModel?: string | null;
  provider?: string | null;
};

function aggregateGroupedQuotaValues(
  windows: Record<string, { percentUsed: number; resetAt: string | null }>
): { percentUsed: number; resetAt: string | null } {
  const effectiveByBase = new Map<string, { percentUsed: number; resetAt: string | null }>();
  for (const [key, entry] of Object.entries(windows)) {
    const base = quotaWindowBase(key);
    const cur = effectiveByBase.get(base);
    if (!cur || entry.percentUsed < cur.percentUsed) {
      effectiveByBase.set(base, { percentUsed: entry.percentUsed, resetAt: entry.resetAt ?? null });
    }
  }
  let worst: { percentUsed: number; resetAt: string | null } | undefined;
  for (const entry of effectiveByBase.values()) {
    if (!worst || entry.percentUsed > worst.percentUsed) worst = entry;
  }
  return worst ?? { percentUsed: 0, resetAt: null };
}

function quotaUsageRecord(
  usage: unknown,
  provider?: string | null
): Record<string, unknown> | null {
  if (!usage || typeof usage !== "object") return null;
  const record = usage as Record<string, unknown>;
  return hasOllamaPurchasedCredits(record, provider) ? null : record;
}

function collectQuotaWindows(quotas: Record<string, unknown>, scoped: string[], measured: boolean) {
  const windows: Record<string, { percentUsed: number; resetAt: string | null }> = {};
  const now = Date.now();
  for (const name of scoped) {
    const entry = quotas[name];
    const percentUsed = percentUsedForQuota(entry, measured);
    if (percentUsed === null) continue;
    const resetAt = resetAtForQuota(entry);
    if (measured && resetAt && Date.parse(resetAt) <= now) continue;
    windows[name] = { percentUsed, resetAt };
  }
  return windows;
}

export function convertUsageToQuotaInfo(
  usage: unknown,
  context: UsageToQuotaContext = {}
): QuotaInfo | null {
  const usageRecord = quotaUsageRecord(usage, context.provider);
  if (!usageRecord) return null;
  if (
    typeof usageRecord.message === "string" &&
    (!usageRecord.quotas || typeof usageRecord.quotas !== "object")
  ) {
    // Provider explicitly told us it couldn't fetch (auth expired, etc.).
    // Fail open — let the request proceed and surface the failure through
    // its normal error path.
    return null;
  }

  const quotasObj = usageRecord.quotas;
  if (!quotasObj || typeof quotasObj !== "object" || Array.isArray(quotasObj)) {
    return null;
  }

  const quotas = quotasObj as Record<string, unknown>;
  const measured = hasMeasuredWindows(context.provider);
  const names = Object.keys(quotas);
  const scoped =
    isAntigravityQuotaProvider(context.provider) && context.requestedModel
      ? scopedAntigravityNames(names, context.requestedModel)
      : names;
  const windows = collectQuotaWindows(quotas, scoped, measured);

  if (Object.keys(windows).length === 0) {
    if (measured) return null;
    // #15347: every reported window is unlimited. That is a known reading (the provider
    // has no cap), not a failed one, so it must not look like the `null` of a failed read.
    const reportsUnlimited = Object.values(quotasObj as Record<string, unknown>).some(
      (entry) =>
        !!entry &&
        typeof entry === "object" &&
        (entry as { unlimited?: unknown }).unlimited === true
    );
    return reportsUnlimited ? { used: 0, total: 0, percentUsed: 0, unlimited: true } : null;
  }

  const normalized = normalizeQuotaWindows(windows);
  const { percentUsed, resetAt } = aggregateGroupedQuotaValues(windows);
  const bootstrap = usageRecord.bootstrap as Record<string, unknown> | null | undefined;
  const plan = [
    bootstrap?.user_rate_limit_tier,
    bootstrap?.organization_rate_limit_tier,
    usageRecord.plan,
  ]
    .filter((value): value is string => typeof value === "string")
    .map((value) => value.trim())
    .find((value) => value.length > 0);

  return {
    ...(plan ? { plan } : {}),
    used: 0,
    total: 0,
    percentUsed,
    resetAt,
    windows,
    ...normalized,
    limitReached: percentUsed >= 1 - 1e-9,
  };
}

/** A family read is shared, but the score and reset deadline belong to one target. */
export function quotaForScoring(quota: unknown, provider: string, requestedModel: string): unknown {
  if (!isAntigravityQuotaProvider(provider) || !quota || typeof quota !== "object") return quota;
  const reading = quota as QuotaInfo;
  if (!reading.windows || !Object.keys(reading.windows).length) return quota;
  const now = Date.now();
  const usableEntries = Object.entries(reading.windows).filter(([, window]) => {
    const resetMs = window?.resetAt ? Date.parse(window.resetAt) : NaN;
    return (
      window &&
      Number.isFinite(window.percentUsed) &&
      window.percentUsed >= 0 &&
      window.percentUsed <= 1 &&
      (!Number.isFinite(resetMs) || resetMs > now)
    );
  });
  const selectedNames = new Set(
    scopedAntigravityNames(
      usableEntries.map(([key]) => key),
      requestedModel
    )
  );
  const scoped = Object.fromEntries(usableEntries.filter(([key]) => selectedNames.has(key)));
  if (!Object.keys(scoped).length) return null;
  const windows = Object.fromEntries(
    Object.entries(scoped).map(([key, window]) => [
      key,
      { percentUsed: window.percentUsed, resetAt: window.resetAt ?? null },
    ])
  );
  const { percentUsed, resetAt } = aggregateGroupedQuotaValues(windows);
  return {
    plan: reading.plan,
    stale: reading.stale,
    percentUsed,
    resetAt,
    windows,
    ...normalizeQuotaWindows(windows),
    limitReached: percentUsed >= 1 - 1e-9,
  };
}

function scopedAntigravityNames(names: string[], model: string): string[] {
  const family = getAntigravityQuotaFamily(model);
  return family === "other"
    ? selectAntigravityQuotaWindowNames(names, model)
    : antigravityFamilyWindowNames(names, family);
}

const TIME_WINDOW_KEYS = new Set([
  "session",
  "weekly",
  "daily",
  "monthly",
  "session (5h)",
  "weekly (7d)",
  "code_5h",
  "code_7d",
  "AFPFiveHour",
  "AFPWeekly",
  "AFPDaily",
  "AFPMonthly",
]);

function normalizeQuotaWindows(
  windows: Record<string, { percentUsed: number; resetAt: string | null }>
): Record<string, { percentUsed: number; resetAt: string | null }> {
  const normalized: Record<string, { percentUsed: number; resetAt: string | null }> = {};

  // Explicit time windows (canonical and legacy aliases).
  const fiveHourWindow = windows["session (5h)"] || windows["session"] || windows.code_5h;
  if (fiveHourWindow && !normalized.window5h) {
    normalized.window5h = fiveHourWindow;
  }
  const sevenDayWindow = windows["weekly (7d)"] || windows["weekly"] || windows.code_7d;
  if (sevenDayWindow && !normalized.window7d) {
    normalized.window7d = sevenDayWindow;
  }

  // Antigravity-style per-model windows: pick worst only inside requested family.
  const modelWindows = Object.entries(windows).filter(
    ([key]) =>
      key !== "credits" &&
      !key.endsWith("_weekly") &&
      !key.startsWith("window") &&
      !key.includes("(5h)") &&
      !key.includes("(7d)") &&
      !TIME_WINDOW_KEYS.has(key)
  );
  if (modelWindows.length > 0 && !normalized.window5h) {
    const worst = modelWindows.reduce((a, b) => (a[1].percentUsed > b[1].percentUsed ? a : b));
    normalized.window5h = worst[1];
  }

  // Antigravity-style weekly buckets: pick worst only inside requested family.
  const weeklyWindows = Object.entries(windows).filter(([key]) => key.endsWith("_weekly"));
  if (weeklyWindows.length > 0 && !normalized.window7d) {
    const worst = weeklyWindows.reduce((a, b) => (a[1].percentUsed > b[1].percentUsed ? a : b));
    normalized.window7d = worst[1];
  }

  return normalized;
}

function resolveQuotaRequest(connectionId: string, connection?: Record<string, unknown>) {
  if (!connection) return null;
  const provider = typeof connection.provider === "string" ? connection.provider.trim() : "";
  if (!provider) return null;
  if (
    provider === "agy-acp" &&
    [connection.id, connection.connectionId].some((id) => id != null && id !== connectionId)
  )
    return null;
  const conn: ConnectionInputs =
    provider === "agy-acp" ? { ...connection, id: connectionId } : connection;

  const requestedModel =
    typeof connection.requestedModel === "string" ? connection.requestedModel : undefined;
  const scope = cacheKey(provider, connectionId, requestedModel);
  const home = conn.providerSpecificData?.agyHome;
  const key =
    isAntigravityQuotaProvider(provider) && typeof home === "string" ? `${scope}::${home}` : scope;
  return { provider, conn, requestedModel, key };
}

function hasResetWindow(provider: string, hit: QuotaInfo | null, now: number): boolean {
  return (
    isAntigravityQuotaProvider(provider) &&
    Object.values(hit?.windows ?? {}).some(
      (window) => window.resetAt && Date.parse(window.resetAt) <= now
    )
  );
}

/**
 * Fetch quota for a connection by delegating to the appropriate
 * provider-specific usage fetcher and reshaping its output into the
 * preflight `QuotaInfo` contract (with a `windows` map for per-window
 * threshold evaluation).
 */
export const fetchGenericQuota: QuotaFetcher = async (connectionId, connection) => {
  const request = resolveQuotaRequest(connectionId, connection);
  if (!request) return null;
  const { provider, conn, requestedModel, key } = request;
  const forceKey = connectionKey(provider, connectionId);
  const now = Date.now();
  let forceRefresh = isPendingForceRefresh(forceKey, now);
  const hit = cachedQuotaIfFresh(key, forceRefresh, now);
  if (hit !== undefined) {
    if (!hasResetWindow(provider, hit, now)) return hit;
    invalidateGenericQuotaCache(provider, connectionId);
    forceRefresh = true;
  }
  // convert-null / throw keep the force-refresh flag (agy inner caches are
  // still stale) but must not hammer those endpoints on every routing tick.
  if (isForceRefreshMissCooling(forceKey, forceRefresh, now)) return null;

  // Capture before await: a 429 during fetchUsage re-stamps this; writing
  // the pre-429 snapshot would wipe that flag and recache stale quota.
  const refreshStamp = pendingForceRefresh.get(forceKey);

  let usage: unknown;
  try {
    const fetchUsage = usageFetcherOverride ?? (await import("./usage.ts")).getUsageForProvider;
    const options = forceRefresh ? { forceRefresh, quotaOnly: true } : {};
    usage = await fetchUsage(conn as Parameters<typeof getUsageForProvider>[0], options);
  } catch {
    markPendingForceRefreshMiss(forceKey, refreshStamp);
    return null;
  }

  const quota = convertUsageToQuotaInfo(usage, { provider, requestedModel });
  if (!quota) {
    recordUnmeasurableQuotaRead(usage, provider, key, forceKey, refreshStamp);
    return null;
  }

  // Concurrent 429 re-stamped a still-live flag — do not recache the
  // pre-429 snapshot. A vanished or expired stamp is not a 429.
  if (isConcurrentForceRefresh(forceKey, refreshStamp)) {
    return quota;
  }

  pendingForceRefresh.delete(forceKey);
  pendingForceRefreshMiss.delete(forceKey);

  // Refresh the static window catalog from the unscoped usage payload so a
  // family-scoped request cannot hide sibling-family dashboard controls.
  const unscopedQuota = convertUsageToQuotaInfo(usage, { provider });
  registerQuotaWindows(provider, Object.keys(unscopedQuota?.windows || quota.windows || {}));

  cache.set(key, quota);
  return quota;
};

/**
 * Force-invalidate the cache for a connection — call after the connection
 * receives an upstream 429 / quota-reset event so the next preflight gets
 * fresh data instead of a 60s stale window.
 */
export function invalidateGenericQuotaCache(provider: string, connectionId: string): void {
  const forceKey = connectionKey(provider, connectionId);
  const prefix = `${forceKey}::`;
  for (const key of cache.keys()) {
    if (key.startsWith(prefix)) cache.delete(key);
  }
  // Next fetch must bypass provider-inner usage caches (agy retrieveUserQuota /
  // weekly are 60s–5min). Without this, dropping the 60s wrapper recaches stale.
  // TTL matches those inner caches: after 5min the flag is a no-op.
  pendingForceRefresh.set(forceKey, { at: Date.now() });
  pendingForceRefreshMiss.delete(forceKey);
}

/**
 * Drop the provider's cached quota snapshot after an upstream 429 so the next
 * preflight reads fresh usage instead of serving a stale snapshot. A bespoke
 * fetcher drops its own cache through the invalidator it registered for the
 * provider; providers served by the generic wrapper keep the generic cache drop.
 * Probe-origin failures must not mutate routing caches (#9817).
 */
export function invalidateQuotaCacheOnStatus(args: {
  provider: string | null | undefined;
  connectionId: string | null | undefined;
  status: number;
  isolateProbe?: boolean;
}): boolean {
  if (args.isolateProbe === true) return false; // undefined from callers that omit isolateProbe must still invalidate
  if (args.status !== 429) return false;
  const provider = typeof args.provider === "string" ? args.provider.trim() : "";
  const connectionId = typeof args.connectionId === "string" ? args.connectionId.trim() : "";
  if (!provider || !connectionId) return false;
  const invalidator = getQuotaCacheInvalidator(provider);
  if (invalidator) invalidator(connectionId);
  else invalidateGenericQuotaCache(provider, connectionId);
  return true;
}

/**
 * Register the generic fetcher for every provider that has a usage
 * implementation. Providers with bespoke fetchers (Codex, CROF, DeepSeek,
 * Bailian Coding Plan) MUST be registered before this runs so the defensive
 * `getQuotaFetcher` check below preserves them — see `src/sse/handlers/chat.ts`
 * for the registration order. Idempotent: re-running this is a no-op.
 */
export function registerGenericQuotaFetchers(): void {
  for (const provider of USAGE_FETCHER_PROVIDERS) {
    if (getQuotaFetcher(provider)) continue; // bespoke fetcher already registered — leave it alone
    registerQuotaFetcher(provider, fetchGenericQuota);
  }
}

export const __testing = {
  setUsageFetcher(fetcher: UsageFetcher): void {
    usageFetcherOverride = fetcher;
  },
  resetUsageFetcher(): void {
    usageFetcherOverride = null;
  },
  clearCache(): void {
    cache.clear();
  },
};
