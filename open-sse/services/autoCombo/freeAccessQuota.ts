/**
 * Live wiring for STRICT_ZERO_COST's quota-based branch.
 *
 * Reuses the existing `getUsageForProvider()` (`open-sse/services/usage.ts`)
 * instead of building a second quota system — this module only adds a short
 * TTL cache in front of it (so a Telegram-scale request rate never triggers a
 * live billing-API call per candidate per request) and an invalidation hook
 * for the resilience layer to call the moment a 402/403/quota-exhausted
 * response is observed (`accountFallback.ts`).
 *
 * The cache is intentionally synchronous to read: `resolveFreeAccessState()`
 * never awaits. A cache miss returns `undefined` (→ UNKNOWN → excluded,
 * fail-closed) and kicks off a background refresh for the *next* read —
 * nothing here can make `strictZeroCostFilter.ts`'s pool build block on a
 * network call.
 */
import {
  getUsageForProvider,
  USAGE_FETCHER_PROVIDERS,
  type UsageFetcherProvider,
} from "./../usage.ts";
import { isDisplayOnlyQuota } from "@omniroute/open-sse/services/usage/quota.ts";
import { getCachedProviderConnections } from "@/lib/db/readCache";
import { providerHasFreeModels } from "@/shared/utils/freeModels";
import { defaultLogger as log } from "@omniroute/open-sse/utils/logger";
import { getRegisteredCredentialRefresher } from "@omniroute/open-sse/utils/registeredCredentialRefresher.ts";
import type { FreeAccessOverage, FreeAccessState, QuotaWindow } from "./strictZeroCostFilter";
import { isOAuthTokenExpired } from "./oauthCredential";
import { DEFAULT_EXIT_CUTOFF_PERCENT, isStateStaleForReset } from "./subscriptionLadder";
import {
  CONNECTION_BILLING_CATALOG,
  type LiveOverageSwitch,
} from "@omniroute/open-sse/config/connectionBillingCatalog.ts";

const USAGE_FETCHER_PROVIDER_SET = new Set<string>(USAGE_FETCHER_PROVIDERS);

/** Default cache TTL, reused verbatim from the already-shipped
 * `settings.autoRefreshProviderQuotaInterval` (180s default,
 * `src/lib/db/settings.ts`) instead of inventing a new number. */
export const FALLBACK_TTL_MS = 180_000;

/** Cold-cache thundering-herd guard: after a process restart every candidate
 * in a pool build is a simultaneous cache miss, which without a cap would
 * fire one `getUsageForProvider()` call per distinct (provider, connection)
 * pair in the same tick. Capping concurrent background refreshes spreads
 * that burst out — a skipped refresh here just means this candidate stays
 * UNKNOWN (excluded, fail-closed) until a later pool build tries again, never
 * a correctness issue. */
const MAX_CONCURRENT_REFRESHES = 4;

/** Entries older than this are pruned outright even if nothing ever triggers
 * a fresh refresh for that exact key again (e.g. the connection was deleted
 * and no candidate references it anymore, so a normal stale-triggered
 * refresh — which self-heals inside one TTL window — never fires). A sweep,
 * not a timer: piggybacks on `resolveFreeAccessState` calls so this module
 * never owns its own background interval. */
const HARD_EVICTION_AGE_MS = FALLBACK_TTL_MS * 20; // 1 hour at the default TTL
const SWEEP_EVERY_N_CALLS = 200;

/** A token renewal that failed is left alone this long, however many requests ask for it. */
const RENEWAL_RETRY_MS = 60_000;

interface CacheEntry {
  state: FreeAccessState;
  fetchedAtMs: number;
}

export interface FreeAccessKey {
  provider: string;
  connectionId: string;
}

// Keyed by `${provider}::${connectionId}` — module-level, process-lifetime
// cache. Cleared per-entry by `invalidateFreeAccessState`, on a failed
// refresh, or by the periodic sweep below; never wholesale.
const cache = new Map<string, CacheEntry>();
const inFlight = new Map<string, Promise<void>>();
const failedRenewals = new Map<string, number>();
let resolveCallCount = 0;

function cacheKey(provider: string, connectionId: string): string {
  return `${provider}::${connectionId}`;
}

// `getSettings()` is async (DB-backed); reading it synchronously here isn't
// possible without changing `resolveFreeAccessState`'s synchronous contract.
// Using the fallback unconditionally is equivalent in practice: it's the same
// number as `settings.autoRefreshProviderQuotaInterval`'s own default
// (`src/lib/db/settings.ts`), and `strictZeroCostFilter.ts`'s own
// `maxStateAgeMs` (passed the real, live setting from `virtualFactory.ts`)
// is the check that actually gates staleness for the STRICT_ZERO_COST
// decision — this cache TTL only bounds how long a background refresh is
// skipped, a looser, non-safety-critical concern.
function ttlMs(): number {
  return FALLBACK_TTL_MS;
}

/** Opportunistic sweep of very stale entries, run every N calls instead of on
 * a timer. Cheap (a single Map iteration) and only ever removes entries no
 * live candidate can plausibly still be waiting on. */
function sweepIfDue(): void {
  resolveCallCount += 1;
  if (resolveCallCount % SWEEP_EVERY_N_CALLS !== 0) return;
  const now = Date.now();
  for (const [key, entry] of cache) {
    if (now - entry.fetchedAtMs > HARD_EVICTION_AGE_MS) cache.delete(key);
  }
  for (const [key, failedAtMs] of failedRenewals) {
    if (now - failedAtMs > RENEWAL_RETRY_MS) failedRenewals.delete(key);
  }
}

/** What is left of one quota window, or null when the provider gives no number for it. */
function percentLeft(window: Record<string, unknown>): number | null {
  const { remainingPercentage, total, remaining } = window;
  if (typeof remainingPercentage === "number") return remainingPercentage;
  if (typeof total !== "number" || typeof remaining !== "number" || total <= 0) return null;
  return (100 * remaining) / total;
}

/**
 * Best-effort, provider-agnostic extraction of "how much free allowance is
 * left" from whatever shape `getUsageForProvider()` returns for this
 * provider today. Adapters were written for a human-readable quota display,
 * not for this filter, so their payloads are heterogeneous; this function
 * recognizes the two shapes already used by other read paths in this
 * codebase (`quotas.*.remainingPercentage` / `.total`+`.remaining`, mirroring
 * `quota_omniroute.py`'s own parsing) and returns `null` — never a guess —
 * for anything else. `null` is treated as "not proven safe" by the filter.
 */
function extractRemainingAllowance(usage: unknown, opts?: { isFreeTier?: boolean }): number | null {
  if (!usage || typeof usage !== "object") return null;
  const quotas = (usage as Record<string, unknown>).quotas;
  if (!quotas || typeof quotas !== "object") return null;

  let worstPercent: number | null = null;
  let sawUnlimited = false;
  for (const raw of Object.values(quotas as Record<string, unknown>)) {
    if (!raw || typeof raw !== "object") continue;
    const q = raw as Record<string, unknown>;
    if (isDisplayOnlyQuota(q)) continue;
    if (q.unlimited === true) {
      sawUnlimited = true;
      continue;
    }
    const pct = percentLeft(q);
    if (pct === null) continue;
    worstPercent = worstPercent === null ? pct : Math.min(worstPercent, pct);
  }
  if (worstPercent === null && sawUnlimited && opts?.isFreeTier === true) return 100;
  return worstPercent; // percentage points; the filter's threshold is compared against this unit
}

function toRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/** The windows that limit an account, or undefined when the provider names one date for all. */
function extractWindows(usage: unknown): QuotaWindow[] | undefined {
  const answer = toRecord(usage);
  if (typeof answer?.resetAt === "string") return undefined;
  return Object.values(toRecord(answer?.quotas) ?? {}).flatMap((raw) => {
    const window = toRecord(raw);
    if (!window || window.unlimited === true || isDisplayOnlyQuota(window)) return [];
    const left = percentLeft(window);
    const resetAt = typeof window.resetAt === "string" ? window.resetAt : null;
    return left === null ? [] : [{ percentLeft: left, resetAt }];
  });
}

/**
 * When the last window at or below the cutoff resets. Null when one of them gives no date, or
 * gives one that already passed.
 */
function lastReset(windows: readonly QuotaWindow[], cutoffPercent: number): string | null {
  const resets = windows
    .filter((window) => window.percentLeft <= cutoffPercent)
    .map((window) => Date.parse(window.resetAt ?? ""));
  if (resets.length === 0 || !resets.every((time) => time > Date.now())) return null;
  return new Date(Math.max(...resets)).toISOString();
}

/** When a used-up account is back: the provider's own answer, or the last window to reset. */
function extractResetAt(usage: unknown): string | null {
  const windows = extractWindows(usage);
  if (windows) return lastReset(windows, DEFAULT_EXIT_CUTOFF_PERCENT);
  return toRecord(usage)?.resetAt as string;
}

/** When an account is back for a route that refuses what is at or below `cutoffPercent`. */
export function quotaBackAt(
  state: FreeAccessState | undefined,
  cutoffPercent: number
): string | null {
  if (state?.windows) return lastReset(state.windows, cutoffPercent);
  return state?.resetAt ?? null;
}

/**
 * Fail-closed overage tri-state from one provider's usage payload (#20061).
 * The per-account past-plan switch each curated provider exposes is named on
 * its `CONNECTION_BILLING_CATALOG` entry (`liveOverageSwitch`) — this file
 * carries no provider literals, the same catalog indirection
 * `connectionBilling.ts` uses:
 *
 * - `autoTopUp`: with an available rule and an explicit zero prepaid balance
 *   (`billing.extraCreditsMinorUnits`), `enabled=false` proves hard-stop and
 *   `enabled=true` meters. A failed rule read or missing, unreadable, or
 *   nonzero prepaid balance leaves overage unknown.
 * - `extraUsageStatus`: `billing.extraUsageStatus` — `"disabled"` proves
 *   Extra Usage is OFF (hard-stop); `"enabled"` meters. `"frozen"` /
 *   `"unavailable"` (incl. the no-wallet-evidence default in `kimi.ts`)
 *   → unknown.
 *
 * Anything else — absent payload, unrecognized shape, an unknown provider —
 * is `unknown`. It is only ever consulted to upgrade a catalog entry whose
 * overage is already `unknown`; it can never make a `meters-to-paid` entry
 * safe, nor admit an uncurated provider.
 */
const LIVE_OVERAGE_SWITCH_BY_PROVIDER = new Map<string, LiveOverageSwitch>(
  CONNECTION_BILLING_CATALOG.flatMap((entry) =>
    entry.liveOverageSwitch ? [[entry.provider, entry.liveOverageSwitch] as const] : []
  )
);

function overageFromAutoTopUp(billing: Record<string, unknown>): FreeAccessOverage {
  const autoTopUp = toRecord(billing.autoTopUp);
  if (autoTopUp?.available !== true) return "unknown";
  if (billing.extraCreditsMinorUnits !== 0) return "unknown";
  return autoTopUp.enabled === false
    ? "hard-stop"
    : autoTopUp.enabled === true
      ? "meters-to-paid"
      : "unknown";
}

function overageFromExtraUsageStatus(billing: Record<string, unknown>): FreeAccessOverage {
  if (billing.extraUsageStatus === "disabled") return "hard-stop";
  if (billing.extraUsageStatus === "enabled") return "meters-to-paid";
  return "unknown";
}

export function extractOverageState(provider: string, usage: unknown): FreeAccessOverage {
  const billing = toRecord(toRecord(usage)?.billing);
  if (!billing) return "unknown";
  switch (LIVE_OVERAGE_SWITCH_BY_PROVIDER.get(provider)) {
    case "autoTopUp":
      return overageFromAutoTopUp(billing);
    case "extraUsageStatus":
      return overageFromExtraUsageStatus(billing);
    default:
      return "unknown";
  }
}

async function findConnection({ provider, connectionId }: FreeAccessKey) {
  const connections = await getCachedProviderConnections();
  return connections.find(
    (c): c is Record<string, unknown> =>
      !!c &&
      typeof c === "object" &&
      (c as Record<string, unknown>).id === connectionId &&
      (c as Record<string, unknown>).provider === provider
  );
}

/** No quota reader renews a token, so nothing can be read with one that expired. */
const needsNewToken = (connection: Record<string, unknown>) =>
  !connection.apiKey && isOAuthTokenExpired(connection);

/** Renews an expired token the way the account's own next request would. */
async function renewExpiredToken(account: FreeAccessKey): Promise<void> {
  const { provider, connectionId } = account;
  const key = cacheKey(provider, connectionId);
  if (Date.now() - (failedRenewals.get(key) ?? 0) < RENEWAL_RETRY_MS) return;
  try {
    const connection = await findConnection(account);
    const renew = getRegisteredCredentialRefresher();
    if (!connection || !renew || !needsNewToken(connection)) return;
    const accessToken = connection.accessToken as string;
    const expiresAt = (connection.tokenExpiresAt || connection.expiresAt) as string;
    const credentials = { ...connection, connectionId, accessToken, expiresAt };
    const renewed = await renew(provider, credentials);
    if (renewed.accessToken === accessToken) failedRenewals.set(key, Date.now());
  } catch (err) {
    failedRenewals.set(key, Date.now());
    log.warn("AUTO", "Could not renew the token needed to read this quota", {
      provider,
      err: err instanceof Error ? err.message : String(err),
    });
  }
}

async function readUsage(key: string, account: FreeAccessKey): Promise<void> {
  const { provider } = account;
  try {
    const connection = await findConnection(account);
    if (!connection) {
      cache.delete(key);
      return;
    }
    // Reading anyway would store an empty answer for a whole TTL.
    if (needsNewToken(connection)) return;
    const usage = await getUsageForProvider(
      connection as unknown as Parameters<typeof getUsageForProvider>[0],
      { forceRefresh: false }
    );
    const remaining = extractRemainingAllowance(usage, {
      isFreeTier: providerHasFreeModels(provider),
    });
    const state: FreeAccessState = {
      status: remaining === null ? "UNKNOWN" : remaining > 0 ? "SAFE" : "EXHAUSTED",
      remainingFreeAllowance: remaining,
      overage: extractOverageState(provider, usage),
      resetAt: extractResetAt(usage),
      windows: extractWindows(usage),
      checkedAt: new Date().toISOString(),
    };
    cache.set(key, { state, fetchedAtMs: Date.now() });
  } catch (err) {
    // A failed lookup must never leave a stale SAFE entry behind — drop it so
    // the next read is a clean cache miss (UNKNOWN), not a lucky reuse.
    cache.delete(key);
    log.warn("AUTO", "STRICT_ZERO_COST: usage refresh failed, treating as UNKNOWN", {
      provider,
      err: err instanceof Error ? err.message : String(err),
    });
  }
}

/** Reads one account's quota into the cache, or joins the read of it that is already running. */
function refresh(account: FreeAccessKey): Promise<void> {
  const key = cacheKey(account.provider, account.connectionId);
  let read = inFlight.get(key);
  if (!read) {
    read = readUsage(key, account).finally(() => inFlight.delete(key));
    inFlight.set(key, read);
  }
  return read;
}

/**
 * Reads the quota of these accounts, a few at a time, until `enough` says so, every read ended
 * or the time is up. A read still running by then ends on its own and serves a later request.
 * An expired token is renewed first; the background reads below never do that. An account whose
 * reading arrives in the meantime, by one of those or for another request, is not read again.
 */
export function readFreeAccessStates(
  accounts: readonly FreeAccessKey[],
  enough: () => boolean,
  timeoutMs: number
): Promise<void> {
  const startedAt = Date.now();
  const arrived = ({ provider, connectionId }: FreeAccessKey) =>
    (cache.get(cacheKey(provider, connectionId))?.fetchedAtMs ?? 0) >= startedAt;
  return new Promise((resolve) => {
    const queue = [...accounts];
    const stop = () => {
      queue.length = 0;
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(stop, timeoutMs);
    const work = async () => {
      while (!enough()) {
        const account = queue.shift();
        if (!account) return;
        await renewExpiredToken(account);
        if (!arrived(account)) await refresh(account);
      }
      stop();
    };
    void Promise.all(Array.from({ length: MAX_CONCURRENT_REFRESHES }, work)).then(stop);
  });
}

export function hasQuotaReader(provider: string): boolean {
  return USAGE_FETCHER_PROVIDER_SET.has(provider as UsageFetcherProvider);
}

/** The reading `resolveFreeAccessState` would return right now, without starting a new one. */
export function peekFreeAccessState(
  provider: string,
  connectionId: string
): FreeAccessState | undefined {
  const entry = cache.get(cacheKey(provider, connectionId));
  // Subscription-first routing (decision 3): an entry whose own `resetAt` has
  // already passed describes a quota window that no longer exists, so it is
  // stale REGARDLESS of its age. Without this, a plan that refilled at
  // midnight keeps reading EXHAUSTED until the TTL happens to lapse, and
  // routing stays on paid rungs for no reason. See `subscriptionLadder.ts`.
  if (!entry || isStateStaleForReset(entry.state)) return undefined;
  return Date.now() - entry.fetchedAtMs <= ttlMs() ? entry.state : undefined;
}

/**
 * Synchronous read for `strictZeroCostFilter.ts`. Returns `undefined` when
 * there's no usage adapter for this provider at all (a permanent UNKNOWN, no
 * point ever refreshing), or on a cold/stale cache — in both cases a
 * background refresh is kicked off (fire-and-forget, subject to the
 * concurrency cap above) so a *later* read can benefit, but this call itself
 * never blocks or throws.
 */
export function resolveFreeAccessState(
  provider: string,
  connectionId: string | undefined
): FreeAccessState | undefined {
  sweepIfDue();
  if (!hasQuotaReader(provider)) return undefined;
  if (!connectionId) return undefined;

  const state = peekFreeAccessState(provider, connectionId);
  // Past the cap this account waits for a later read — see MAX_CONCURRENT_REFRESHES.
  if (!state && inFlight.size < MAX_CONCURRENT_REFRESHES) {
    void refresh({ provider, connectionId });
  }
  return state;
}

/** Called by `accountFallback.ts` the moment a 402/403/quota-exhausted
 * response is classified for a connection — drops the cached entry
 * immediately instead of waiting out the TTL, so the very next candidate-pool
 * build reads a clean cache miss (UNKNOWN) rather than a stale SAFE. */
export function invalidateFreeAccessState(provider: string, connectionId: string): void {
  cache.delete(cacheKey(provider, connectionId));
}

export const __testing = {
  cache,
  extractRemainingAllowance,
  extractResetAt,
  extractOverageState,
  sweepIfDue,
};
