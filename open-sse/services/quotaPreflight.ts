/**
 * quotaPreflight.ts — Feature 04
 * Quota Preflight & Troca Proativa de Conta
 *
 * Providers register quota fetchers via registerQuotaFetcher(). The caller
 * (`src/sse/services/auth.ts::getProviderCredentialsWithQuotaPreflight`) is
 * responsible for deciding WHEN to invoke preflight — calling it adds the
 * latency of an upstream usage fetch, so it should only run when there's
 * something to enforce (per-connection overrides, per-(provider, window)
 * defaults, or the legacy `quotaPreflightEnabled` flag).
 *
 * Threshold semantics are "minimum remaining %" — matching the dashboard's
 * quota bars, which show remaining (not used). A cutoff of 10 means "stop
 * using this connection when it has 10% or less remaining."
 *
 * `isQuotaPreflightEnabled` remains exported for back-compat so the caller
 * can honor the legacy flag, but `preflightQuota` itself no longer gates on
 * it — once you invoke preflight, it runs the fetcher and evaluates.
 */

import { isCompatibleProviderConnectionId } from "@/shared/utils/compatibleProviderId";
import { isRegisteredFeatureFlagEnabled } from "../utils/registeredFeatureFlag.ts";
import { quotaWindowBase } from "./quotaWindowBase.ts";
import { isClaudeExtraUsageAllowed } from "@/lib/providers/claudeExtraUsage";
import { isMistralPayAsYouGoAllowed } from "@/lib/providers/mistralPayAsYouGo";
import { isCodexQuotaFilteringDisabled } from "@/lib/providers/codexQuotaFiltering";
// #14359 — import the leaf, NOT "@/domain/quotaCache": quotaCache → usage.ts → usage/openrouter.ts →
// openrouterQuotaFetcher.ts → this file, so importing quotaCache here closes an ESM init cycle
// that deadlocks the esbuild MCP bundle (tests/unit/build/mcp-bundle-startup.test.ts).
import { isQuotaHealthy } from "@/domain/quotaCacheState";
import {
  hasCodexPaidCredits,
  isCodexPaidCreditsEnabled,
  type CodexPaidCredits,
} from "@/lib/providers/codexPaidCredits";
import { filterCodexQuotaWindows } from "./codexQuotaWindowPolicy.ts";
import {
  fetchNewApiAggregatorQuota,
  invalidateNewApiAggregatorQuotaCache,
} from "./newApiAggregatorQuotaFetcher.ts";
import {
  isAntigravityQuotaProvider,
  selectAntigravityQuotaWindowNames,
} from "./antigravityQuotaFamily.ts";

// Combo ordering reads this here so that it needs no open-sse -> src edge of its own.
export { isCodexPaidCreditsBacked } from "@/lib/providers/codexPaidCredits";

export interface PreflightQuotaResult {
  proceed: boolean;
  reason?: string;
  quotaPercent?: number;
  resetAt?: string | null;
  windowName?: string | null;
}

export interface QuotaCutoffScope {
  provider?: string | null;
  requestedModel?: string | null;
  providerSpecificData?: unknown;
  // #14359 — recent successful dispatch stands the cutoff down for this connection.
  connectionId?: string | null;
}

export interface QuotaWindowInfo {
  percentUsed: number;
  resetAt?: string | null;
  /** Raw counters, when the provider reports them per window. */
  used?: number;
  total?: number;
}

export interface QuotaInfo {
  /** Raw account plan identifier from the live usage fetch, when reported. */
  plan?: string;
  used: number;
  total: number;
  /** Worst-case percentUsed across all known windows (legacy, single-signal). */
  percentUsed: number;
  resetAt?: string | null;
  /**
   * Optional per-window breakdown. When present, preflight evaluates each
   * window against its own threshold (block if ANY window has dropped to or
   * below its min-remaining cutoff) instead of using `percentUsed`. Keys are
   * window names that match the quota keys surfaced by getUsageForProvider
   * (e.g. "session", "weekly", "monthly").
   */
  windows?: Record<string, QuotaWindowInfo>;
  /**
   * Structural, canonical window snapshots used by reset-aware / reset-window
   * scoring. Providers that expose time-based windows (5h, weekly, monthly)
   * populate these in addition to the provider-native `windows` map so the
   * scorer does not need to know every provider's key naming convention.
   */
  window5h?: QuotaWindowInfo;
  window7d?: QuotaWindowInfo;
  windowWeekly?: QuotaWindowInfo;
  windowMonthly?: QuotaWindowInfo;
  /** True when the upstream usage endpoint explicitly reports exhausted quota. */
  limitReached?: boolean;
  /** True on a cached snapshot served because the refresh failed; see usableQuotaSnapshot. */
  stale?: boolean;
  /** Separate from subscription percentages and banked quota-reset coupons. */
  paidCredits?: CodexPaidCredits;
  /**
   * True when the provider reports NO cap at all (every reported window is unlimited). It is
   * a real, known reading of full headroom, not a failed one: `null` from a quota fetcher
   * means "could not read it", so unlimited plans are marked here instead of returning null
   * (#15347). `percentUsed` is 0 on such a snapshot.
   */
  unlimited?: boolean;
}

export type QuotaFetcher = (
  connectionId: string,
  connection?: Record<string, unknown>
) => Promise<QuotaInfo | null>;

/**
 * Registry of named quota windows per provider. Used by the dashboard to
 * discover which inputs to render in the cutoffs modal. Providers without
 * multiple windows can skip registration — preflight falls back to the
 * single-signal `percentUsed` path in that case.
 */
const quotaWindowsRegistry = new Map<string, readonly string[]>();

export function registerQuotaWindows(provider: string, windows: readonly string[]): void {
  quotaWindowsRegistry.set(provider, [...windows]);
}

export function getQuotaWindows(provider: string): readonly string[] {
  return (
    quotaWindowsRegistry.get(provider) || quotaWindowsRegistry.get(provider.toLowerCase()) || []
  );
}

export function getAllProviderQuotaWindows(): Record<string, readonly string[]> {
  return Object.fromEntries(quotaWindowsRegistry);
}

// Thresholds use "minimum remaining %" semantics so the numbers match the
// dashboard's quota bars (which show remaining %). A cutoff of 2 means
// "block when only 2% remaining" (= 98% used). Warn fires earlier — at
// 20% remaining (= 80% used) by default.
const DEFAULT_MIN_REMAINING_PERCENT = 2;
const DEFAULT_WARN_REMAINING_PERCENT = 20;
const REMAINING_PERCENT_EPSILON = 1e-9;

const quotaFetcherRegistry = new Map<string, QuotaFetcher>();

export function registerQuotaFetcher(provider: string, fetcher: QuotaFetcher): void {
  quotaFetcherRegistry.set(provider, fetcher);
}

export function getRegisteredQuotaFetchers(): ReadonlyMap<string, QuotaFetcher> {
  return new Map(quotaFetcherRegistry);
}

export function getQuotaFetcher(provider: string): QuotaFetcher | undefined {
  return quotaFetcherRegistry.get(provider) || quotaFetcherRegistry.get(provider.toLowerCase());
}

/**
 * Per-provider cache invalidators used by the upstream-429 path. Each bespoke
 * quota fetcher registers here how to drop its cached snapshot for one
 * connection, under the same provider ids (aliases included) it passes to
 * `registerQuotaFetcher`. `invalidateQuotaCacheOnStatus` resolves the
 * invalidator per request; the generic quota cache stays the fallback for
 * providers without one.
 */
type QuotaCacheInvalidator = (connectionId: string) => void;

const quotaCacheInvalidatorRegistry = new Map<string, QuotaCacheInvalidator>();

export function registerQuotaCacheInvalidator(
  provider: string,
  invalidator: QuotaCacheInvalidator
): void {
  quotaCacheInvalidatorRegistry.set(provider, invalidator);
}

export function getQuotaCacheInvalidator(provider: string): QuotaCacheInvalidator | undefined {
  return (
    quotaCacheInvalidatorRegistry.get(provider) ||
    quotaCacheInvalidatorRegistry.get(provider.toLowerCase())
  );
}

/**
 * Per-provider read of the last cached quota snapshot, with no network call. Lets
 * preflight skip waiting for a refresh when the last reading is recent and far
 * from every cutoff (see `servableQuotaSnapshot`). Registered by bespoke fetchers
 * next to their invalidator; providers without one always fetch.
 */
export type QuotaCachePeek = (
  connectionId: string,
  connection?: Record<string, unknown>
) => { quota: QuotaInfo; fetchedAt: number } | null;

const quotaCachePeekRegistry = new Map<string, QuotaCachePeek>();

export function registerQuotaCachePeek(provider: string, peek: QuotaCachePeek): void {
  quotaCachePeekRegistry.set(provider, peek);
}

function getQuotaCachePeek(provider: string): QuotaCachePeek | undefined {
  return quotaCachePeekRegistry.get(provider) || quotaCachePeekRegistry.get(provider.toLowerCase());
}

const MAX_STALE_HEADROOM_PERCENT = 100;
const DEFAULT_STALE_MAX_AGE_MS = 120_000;
const MAX_STALE_MAX_AGE_MS = 15 * 60_000;

/**
 * Percentage points every window must stay ABOVE its own cutoff for preflight to
 * decide on the last cached reading instead of waiting for a refresh. 0 (default)
 * disables the shortcut: preflight waits for the fetcher exactly as before.
 */
export function resolveQuotaPreflightStaleHeadroomPercent(
  env: Record<string, string | undefined> = process.env
): number {
  const raw = env.OMNIROUTE_QUOTA_PREFLIGHT_STALE_HEADROOM_PERCENT?.trim();
  if (!raw) return 0;
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.min(n, MAX_STALE_HEADROOM_PERCENT);
}

/** Oldest cached reading the shortcut may use (default 120 s, capped at 15 min). */
export function resolveQuotaPreflightStaleMaxAgeMs(
  env: Record<string, string | undefined> = process.env
): number {
  const raw = env.OMNIROUTE_QUOTA_PREFLIGHT_STALE_MAX_AGE_MS?.trim();
  if (!raw) return DEFAULT_STALE_MAX_AGE_MS;
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return DEFAULT_STALE_MAX_AGE_MS;
  return Math.min(Math.round(n), MAX_STALE_MAX_AGE_MS);
}

/** Test-only: drop every entry so a suite cannot leak registrations. */
export function __resetQuotaCacheInvalidatorsForTests(): void {
  quotaCacheInvalidatorRegistry.clear();
}

/** Test-only: entry count, so a storage-size test can assert no growth. */
export function __quotaCacheInvalidatorCountForTests(): number {
  return quotaCacheInvalidatorRegistry.size;
}

export function isQuotaPreflightEnabled(connection: Record<string, unknown>): boolean {
  const psd = connection?.providerSpecificData as Record<string, unknown> | undefined;
  return psd?.quotaPreflightEnabled === true;
}

export interface PreflightQuotaThresholds {
  /**
   * Resolve the minimum-remaining cutoff (0-100 integer) for a given window
   * name. The connection is blocked when its remaining quota drops to this
   * value or below — e.g. returning 10 means "stop when only 10% remaining."
   * Resolution order, low-to-high precedence:
   *   global default → per-(provider, window) default → connection override
   * Window name is `null` when the underlying fetcher only exposes a single-
   * signal `percentUsed` (legacy path).
   */
  resolveMinRemainingPercent?: (window: string | null) => number;
  /**
   * Resolve the warning threshold (0-100 integer remaining %) for a window.
   * Warn fires when remaining quota drops to this value or below — should be
   * HIGHER than the min-remaining cutoff so warnings appear before the block
   * point.
   */
  resolveWarnRemainingPercent?: (window: string | null) => number;
  /** Whether this window's cutoff is an operator-configured policy, not the factory fallback. */
  isConfiguredCutoff?: (window: string | null) => boolean;
}

function resolveOrDefault(
  resolver: ((window: string | null) => number) | undefined,
  window: string | null,
  fallbackPercent: number
): number {
  if (!resolver) return fallbackPercent;
  const raw = resolver(window);
  if (typeof raw === "number" && Number.isFinite(raw) && raw >= 0 && raw <= 100) {
    return raw;
  }
  return fallbackPercent;
}

function remainingPercentFrom(percentUsed: number): number {
  return Math.max(0, (1 - percentUsed) * 100);
}

function hasQuotaWindowReset(resetAt: string | null | undefined): boolean {
  // Unknown or malformed resets cannot release a quota restriction.
  return !!resetAt && Date.parse(resetAt) <= Date.now();
}

function isRemainingAtOrBelowThreshold(
  remainingPercent: number,
  thresholdPercent: number
): boolean {
  return remainingPercent <= thresholdPercent + REMAINING_PERCENT_EPSILON;
}

function exhaustedResult(
  quotaPercent: number,
  resetAt: string | null,
  windowName?: string | null
): PreflightQuotaResult {
  return {
    proceed: false,
    reason: "quota_exhausted",
    quotaPercent,
    resetAt,
    windowName: windowName ?? null,
  };
}

export function windowsForScope(
  windows: NonNullable<QuotaInfo["windows"]>,
  scope?: QuotaCutoffScope
): NonNullable<QuotaInfo["windows"]> {
  if (scope?.provider === "codex") {
    return filterCodexQuotaWindows(windows, scope.providerSpecificData);
  }
  if (!scope?.requestedModel || !isAntigravityQuotaProvider(scope.provider ?? null)) {
    return windows;
  }
  const selected = selectAntigravityQuotaWindowNames(Object.keys(windows), scope.requestedModel);
  if (selected.length === 0) return windows;
  const scoped: NonNullable<QuotaInfo["windows"]> = {};
  for (const name of selected) {
    if (windows[name]) scoped[name] = windows[name];
  }
  return Object.keys(scoped).length > 0 ? scoped : windows;
}

function limitReachedResult(quota: QuotaInfo): PreflightQuotaResult {
  return exhaustedResult(
    Number.isFinite(quota.percentUsed) ? quota.percentUsed : 1,
    quota.resetAt ?? null
  );
}

function isEntryExhausted(
  windowName: string,
  percentUsed: number,
  thresholds?: PreflightQuotaThresholds
): boolean {
  const minRemainingPercent = resolveOrDefault(
    thresholds?.resolveMinRemainingPercent,
    windowName,
    DEFAULT_MIN_REMAINING_PERCENT
  );
  return isRemainingAtOrBelowThreshold(remainingPercentFrom(percentUsed), minRemainingPercent);
}

function evaluateQuotaGroup(
  entries: Array<[string, QuotaWindowInfo]>,
  thresholds?: PreflightQuotaThresholds
): {
  exhausted: boolean;
  worstPercent: number;
  worstWindow: string | null;
  worstResetAt: string | null;
} {
  let exhausted = true;
  let worstPercent = -1;
  let worstWindow: string | null = null;
  let worstResetAt: string | null = null;
  for (const [windowName, windowInfo] of entries) {
    if (hasQuotaWindowReset(windowInfo.resetAt)) {
      exhausted = false;
      continue;
    }
    if (!isEntryExhausted(windowName, windowInfo.percentUsed, thresholds)) {
      exhausted = false;
    }
    if (windowInfo.percentUsed > worstPercent) {
      worstPercent = windowInfo.percentUsed;
      worstWindow = windowName;
      worstResetAt = windowInfo.resetAt ?? null;
    }
  }
  return { exhausted, worstPercent: Math.max(0, worstPercent), worstWindow, worstResetAt };
}

export function groupQuotaWindowsByBase(
  windows: NonNullable<QuotaInfo["windows"]>
): Map<string, Array<[string, QuotaWindowInfo]>> {
  const groups = new Map<string, Array<[string, QuotaWindowInfo]>>();
  for (const [windowName, windowInfo] of Object.entries(windows)) {
    if (!Number.isFinite(windowInfo.percentUsed)) continue;
    const base = quotaWindowBase(windowName);
    const list = groups.get(base);
    if (list) list.push([windowName, windowInfo]);
    else groups.set(base, [[windowName, windowInfo]]);
  }
  return groups;
}

function quotaWindowCutoffResult(
  windows: NonNullable<QuotaInfo["windows"]>,
  thresholds?: PreflightQuotaThresholds
): PreflightQuotaResult | null {
  const groups = groupQuotaWindowsByBase(windows);
  if (groups.size === 0) return null;

  let worstExhaustedPercent = 0;
  let worstExhaustedWindow: string | null = null;
  let worstExhaustedResetAt: string | null = null;
  let hasExhaustedGroup = false;

  for (const entries of groups.values()) {
    const { exhausted, worstPercent, worstWindow, worstResetAt } = evaluateQuotaGroup(
      entries,
      thresholds
    );
    if (exhausted) {
      hasExhaustedGroup = true;
      if (worstPercent > worstExhaustedPercent || worstExhaustedWindow === null) {
        worstExhaustedPercent = worstPercent;
        worstExhaustedWindow = worstWindow;
        worstExhaustedResetAt = worstResetAt;
      }
    }
  }

  return hasExhaustedGroup
    ? exhaustedResult(worstExhaustedPercent, worstExhaustedResetAt, worstExhaustedWindow)
    : null;
}

function quotaPercentCutoffResult(
  quota: QuotaInfo,
  thresholds?: PreflightQuotaThresholds
): PreflightQuotaResult {
  if (!Number.isFinite(quota.percentUsed)) return { proceed: true };

  const minRemainingPercent = resolveOrDefault(
    thresholds?.resolveMinRemainingPercent,
    null,
    DEFAULT_MIN_REMAINING_PERCENT
  );
  const remainingPercent = remainingPercentFrom(quota.percentUsed);
  return isRemainingAtOrBelowThreshold(remainingPercent, minRemainingPercent)
    ? exhaustedResult(quota.percentUsed, quota.resetAt ?? null)
    : { proceed: true, quotaPercent: quota.percentUsed };
}

/**
 * Opt-in paid-credits short-circuit for evaluateQuotaCutoff, isolated so the
 * caller's cyclomatic/cognitive complexity stays under the ratchet limit.
 * Returns null when the gate does not apply (caller falls through to the
 * normal subscription-quota evaluation).
 */
function resolveCodexPaidCreditsGate(
  quota: QuotaInfo | null | undefined,
  scope?: QuotaCutoffScope
): PreflightQuotaResult | null {
  const paidCreditsEnabled = isCodexPaidCreditsEnabled(
    scope?.provider,
    scope?.providerSpecificData,
    scope?.requestedModel
  );
  if (!paidCreditsEnabled) return null;
  if (!quota) return { proceed: false, reason: "quota_unavailable" };
  if (hasCodexPaidCredits(quota.paidCredits)) {
    return { proceed: true, quotaPercent: quota.percentUsed };
  }
  return null;
}

/**
 * Per-window cutoff branch of evaluateQuotaCutoff, isolated so the caller's
 * cyclomatic complexity stays under the ratchet limit. Returns null when the
 * quota has no per-window data (caller falls through to the legacy path).
 */
function windowedQuotaCutoffResult(
  quota: QuotaInfo,
  thresholds: PreflightQuotaThresholds | undefined,
  scope: QuotaCutoffScope | undefined
): PreflightQuotaResult | null {
  const windows = quota.windows;
  if (!windows || Object.keys(windows).length === 0) return null;

  const scopedWindows = windowsForScope(windows, scope);
  const cutoff = quotaWindowCutoffResult(scopedWindows, thresholds);
  if (cutoff) return cutoff;
  if (isAntigravityQuotaProvider(scope?.provider ?? null) && scope?.requestedModel) {
    return { proceed: true, quotaPercent: quota.percentUsed };
  }
  // An aggregate signal cannot re-enable a Codex window explicitly removed by its toggle.
  if (
    quota.limitReached === true &&
    !hasQuotaWindowReset(quota.resetAt) &&
    !(scope?.provider === "codex" && scopedWindows !== windows)
  ) {
    return limitReachedResult(quota);
  }
  return { proceed: true, quotaPercent: quota.percentUsed };
}

/**
 * Pure cutoff evaluator used by routing paths that already fetched quota.
 * Mirrors preflightQuota threshold semantics without performing I/O or logging.
 */
function configuredWindows(
  windows: NonNullable<QuotaInfo["windows"]>,
  configured: (window: string | null) => boolean
): NonNullable<QuotaInfo["windows"]> {
  const groups = groupQuotaWindowsByBase(windows);
  const selected: NonNullable<QuotaInfo["windows"]> = {};
  for (const entries of groups.values()) {
    if (!entries.some(([name]) => configured(name))) continue;
    for (const [name, info] of entries) {
      selected[name] = info;
    }
  }
  return selected;
}

function healthyQuotaCutoffResult(
  quota: QuotaInfo,
  thresholds: PreflightQuotaThresholds | undefined,
  scope: QuotaCutoffScope | undefined
): PreflightQuotaResult {
  const configured = thresholds?.isConfiguredCutoff;
  if (!configured) return { proceed: true, quotaPercent: quota.percentUsed };
  const windows = quota.windows;
  if (windows && Object.keys(windows).length > 0) {
    const scoped = windowsForScope(windows, scope);
    const cutoff = quotaWindowCutoffResult(configuredWindows(scoped, configured), thresholds);
    return cutoff ?? { proceed: true, quotaPercent: quota.percentUsed };
  }
  return configured(null) && !hasQuotaWindowReset(quota.resetAt)
    ? quotaPercentCutoffResult(quota, thresholds)
    : { proceed: true, quotaPercent: quota.percentUsed };
}

/** Explicit local quota opt-outs leave billing eligibility to the upstream service. */
function leavesBillingToProvider(scope: QuotaCutoffScope | undefined): boolean {
  if (!scope) return false;
  const { provider, providerSpecificData } = scope;
  return (
    isClaudeExtraUsageAllowed(provider, providerSpecificData) ||
    isMistralPayAsYouGoAllowed(provider, providerSpecificData) ||
    isCodexQuotaFilteringDisabled(provider, providerSpecificData)
  );
}

function measuredQuotaCutoffResult(
  quota: QuotaInfo,
  thresholds: PreflightQuotaThresholds | undefined,
  scope: QuotaCutoffScope | undefined
): PreflightQuotaResult {
  if (leavesBillingToProvider(scope)) {
    return { proceed: true, quotaPercent: quota.percentUsed };
  }
  // #14359 — a recent success discounts default exhaustion hints. Explicit
  // cutoffs are still evaluated against their measured windows (#17879).
  if (scope?.connectionId && isQuotaHealthy(scope.connectionId)) {
    return healthyQuotaCutoffResult(quota, thresholds, scope);
  }

  const windowedResult = windowedQuotaCutoffResult(quota, thresholds, scope);
  if (windowedResult) return windowedResult;

  if (hasQuotaWindowReset(quota.resetAt)) {
    return { proceed: true, quotaPercent: quota.percentUsed };
  }
  if (quota.limitReached === true) return limitReachedResult(quota);
  return quotaPercentCutoffResult(quota, thresholds);
}

/**
 * A stale snapshot counts only while its own windows clear the cutoff. Past it the
 * quota is unknown: old data must not block an account that may have reset, and its
 * credits must not vouch for a window that is already spent.
 */
function usableQuotaSnapshot(
  quota: QuotaInfo | null | undefined,
  thresholds: PreflightQuotaThresholds | undefined,
  scope: QuotaCutoffScope | undefined
): QuotaInfo | null | undefined {
  if (!quota?.stale) return quota;
  return measuredQuotaCutoffResult(quota, thresholds, scope).proceed ? quota : null;
}

export function evaluateQuotaCutoff(
  quota: QuotaInfo | null | undefined,
  thresholds?: PreflightQuotaThresholds,
  scope?: QuotaCutoffScope
): PreflightQuotaResult {
  const usableQuota = usableQuotaSnapshot(quota, thresholds, scope);
  const paidCreditsGate = resolveCodexPaidCreditsGate(usableQuota, scope);
  if (paidCreditsGate) return paidCreditsGate;
  if (!usableQuota) return { proceed: true };
  return measuredQuotaCutoffResult(usableQuota, thresholds, scope);
}

/**
 * Resolve a dynamic quota fetcher for compatible-provider connections that
 * opt in to New-API / One-API / Sub2API aggregator balance detection.
 * Returns the fetcher when both the feature flag and the connection's
 * aggregator flag are true; otherwise returns undefined.
 */
export function resolveDynamicQuotaFetcher(
  provider: string,
  connection: Record<string, unknown>
): QuotaFetcher | undefined {
  // Dynamic dispatch only for compatible-provider connection IDs
  if (!isCompatibleProviderConnectionId(provider)) return undefined;

  // Connection must opt in via providerSpecificData.newApiAggregatorBalance
  const psd = connection?.providerSpecificData as Record<string, unknown> | undefined;
  if (!psd || psd.newApiAggregatorBalance !== true) return undefined;

  // Feature flag must be enabled
  if (!isRegisteredFeatureFlagEnabled("NEWAPI_AGGREGATOR_BALANCE")) return undefined;

  // The aggregator fetcher has no static registrar, so its invalidator is
  // registered on the first dynamic resolution — the same moment the fetcher's
  // cache can first be populated. Re-registering the same key is an overwrite.
  registerQuotaCacheInvalidator(provider, invalidateNewApiAggregatorQuotaCache);
  return fetchNewApiAggregatorQuota;
}

function readRecentQuotaSnapshot(
  provider: string,
  connectionId: string,
  connection: Record<string, unknown>,
  scope: QuotaCutoffScope,
  env: Record<string, string | undefined>
): { quota: QuotaInfo; now: number } | null {
  const peek = getQuotaCachePeek(provider);
  if (!peek) return null;
  if (isCodexPaidCreditsEnabled(provider, connection.providerSpecificData, scope.requestedModel))
    return null;

  let snapshot: ReturnType<QuotaCachePeek>;
  try {
    snapshot = peek(connectionId, connection);
  } catch {
    return null;
  }
  if (!snapshot) return null;
  const { quota, fetchedAt } = snapshot;
  const now = Date.now();
  if (!Number.isFinite(fetchedAt) || now - fetchedAt > resolveQuotaPreflightStaleMaxAgeMs(env))
    return null;
  return { quota, now };
}

function quotaWindowsHaveHeadroom(
  windows: NonNullable<QuotaInfo["windows"]>,
  thresholds: PreflightQuotaThresholds | undefined,
  headroom: number,
  now: number
): boolean {
  const entries = Object.entries(windows);
  if (entries.length === 0) return false;
  for (const [windowName, info] of entries) {
    if (!Number.isFinite(info.percentUsed)) return false;
    if (info.resetAt && new Date(info.resetAt).getTime() <= now) return false;
    const cutoff = resolveOrDefault(
      thresholds?.resolveMinRemainingPercent,
      windowName,
      DEFAULT_MIN_REMAINING_PERCENT
    );
    if (remainingPercentFrom(info.percentUsed) - cutoff < headroom) return false;
  }
  return true;
}

/**
 * The cached snapshot preflight may decide on without waiting, or null to fetch.
 * Only a real, recent, windowed reading qualifies, and only when EVERY scoped
 * window clears its own cutoff by the configured headroom, so a burst cannot
 * cross the cutoff between two refreshes unnoticed. Near a cutoff, on a stale
 * fallback, an exhausted or reset window, or a paid-credits decision, the
 * request still waits for a fresh read exactly as before.
 */
function servableQuotaSnapshot(
  provider: string,
  connectionId: string,
  connection: Record<string, unknown>,
  thresholds: PreflightQuotaThresholds | undefined,
  scope: QuotaCutoffScope,
  env: Record<string, string | undefined> = process.env
): QuotaInfo | null {
  const headroom = resolveQuotaPreflightStaleHeadroomPercent(env);
  if (headroom <= 0) return null;

  const snapshot = readRecentQuotaSnapshot(provider, connectionId, connection, scope, env);
  if (!snapshot) return null;
  const { quota, now } = snapshot;
  if (quota.stale || quota.limitReached || !quota.windows) return null;

  const windows = windowsForScope(quota.windows, scope);
  if (!quotaWindowsHaveHeadroom(windows, thresholds, headroom, now)) return null;
  return evaluateQuotaCutoff(quota, thresholds, scope).proceed ? quota : null;
}

/** Warn for each live window whose remaining quota is at or below its warn threshold. */
function warnApproachingWindowCutoffs(
  label: string,
  windows: NonNullable<QuotaInfo["windows"]>,
  thresholds?: PreflightQuotaThresholds
): void {
  for (const [windowName, windowInfo] of Object.entries(windows)) {
    // A window whose reset already passed is stale: it no longer approaches any cutoff.
    if (hasQuotaWindowReset(windowInfo.resetAt)) continue;
    const warnRemainingPercent = resolveOrDefault(
      thresholds?.resolveWarnRemainingPercent,
      windowName,
      DEFAULT_WARN_REMAINING_PERCENT
    );
    const remainingPercent = remainingPercentFrom(windowInfo.percentUsed);
    if (isRemainingAtOrBelowThreshold(remainingPercent, warnRemainingPercent)) {
      console.warn(
        `[QuotaPreflight] ${label} ${windowName}: ${remainingPercent.toFixed(1)}% remaining — approaching cutoff`
      );
    }
  }
}

export async function preflightQuota(
  provider: string,
  connectionId: string,
  connection: Record<string, unknown>,
  thresholds?: PreflightQuotaThresholds
): Promise<PreflightQuotaResult> {
  const requestedModel =
    typeof connection.requestedModel === "string" ? connection.requestedModel : null;
  const scope: QuotaCutoffScope = {
    provider,
    requestedModel,
    providerSpecificData: connection.providerSpecificData,
    connectionId,
  };
  // No legacy enable-flag gate here — the caller decides when to invoke us
  // (see file-level docstring). When there's no fetcher we proceed silently.
  let fetcher = getQuotaFetcher(provider);
  if (!fetcher) {
    // Dynamic fallback: for compatible-provider connections with the
    // aggregator flag + feature flag, use the generalized New-API fetcher.
    fetcher = resolveDynamicQuotaFetcher(provider, connection);
    if (!fetcher) {
      return evaluateQuotaCutoff(null, thresholds, scope);
    }
  }

  let quota = servableQuotaSnapshot(provider, connectionId, connection, thresholds, scope);
  if (quota) {
    // Decide now on the recent reading; refresh in the background so the next
    // request sees new data. The fetcher shares an in-flight read and keeps its
    // own TTL, so this adds no upstream calls when the snapshot is still fresh.
    void fetcher(connectionId, connection).catch(() => null);
  } else {
    try {
      quota = await fetcher(connectionId, connection);
    } catch {
      return evaluateQuotaCutoff(null, thresholds, scope);
    }
  }

  if (!quota) {
    return evaluateQuotaCutoff(null, thresholds, scope);
  }

  const windows = quota.windows;
  if (windows && Object.keys(windows).length > 0) {
    warnApproachingWindowCutoffs(
      `${provider}/${connectionId}`,
      windowsForScope(windows, scope),
      thresholds
    );
  }

  const decision = evaluateQuotaCutoff(quota, thresholds, scope);
  if (!decision.proceed) {
    const windowLabel = decision.windowName ? ` ${decision.windowName}` : "";
    const remaining = Number.isFinite(decision.quotaPercent)
      ? remainingPercentFrom(decision.quotaPercent as number).toFixed(1)
      : "?";
    console.info(
      `[QuotaPreflight] ${provider}/${connectionId}${windowLabel}: ${remaining}% remaining - switching`
    );
    return decision;
  }
  if (
    (windows && Object.keys(windows).length > 0) ||
    (isCodexPaidCreditsEnabled(provider, connection.providerSpecificData, requestedModel) &&
      hasCodexPaidCredits(quota.paidCredits))
  ) {
    return decision;
  }

  // Legacy single-signal warning; the evaluator already made the cutoff decision.
  if (Number.isFinite(quota.percentUsed) && !hasQuotaWindowReset(quota.resetAt)) {
    const warnRemainingPercent = resolveOrDefault(
      thresholds?.resolveWarnRemainingPercent,
      null,
      DEFAULT_WARN_REMAINING_PERCENT
    );
    const remainingPercent = remainingPercentFrom(quota.percentUsed);
    if (isRemainingAtOrBelowThreshold(remainingPercent, warnRemainingPercent)) {
      console.warn(
        `[QuotaPreflight] ${provider}/${connectionId}: ${remainingPercent.toFixed(1)}% remaining — approaching cutoff`
      );
    }
  }

  return decision;
}
