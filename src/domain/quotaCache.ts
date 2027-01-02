/**
 * Quota Cache — Domain Layer
 *
 * In-memory cache of provider quota data per connectionId.
 * Populated by:
 *   - Dashboard usage endpoint (GET /api/usage/[connectionId])
 *   - 429 responses marking account as exhausted
 *
 * Background refresh runs every 1 minute:
 *   - Active accounts (quota > 0%): refetch every 5 minutes
 *   - Exhausted accounts: refetch every 5 minutes (or immediately after resetAt passes)
 *
 * @changes
 * - [2026-07-24] [Composer] - Scope Antigravity per-model exhaustion to exact model + family weekly windows
 *
 * @module domain/quotaCache
 */

import {
  captureCodexConnectionFence,
  runWithCodexConnectionFence,
  mayWriteCodexConnection,
  readCodexQuotaOwner,
  withCodexConnectionWrite,
} from "@/lib/db/codexConnectionFences";
import { hasOllamaPurchasedCredits } from "@omniroute/open-sse/services/ollamaPurchasedCredits.ts";
import { getCachedProviderConnectionById } from "@/lib/db/readCache";
import { isCompleteUsageReading } from "@/lib/usage/usageReading";
import { resolveProxyForConnection } from "@/lib/db/settings";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";
import { safePercentage } from "@/shared/utils/formatting";
import {
  isAntigravityFamilyAggregateAdvisoryEnabled,
  isFeatureFlagEnabled,
  isQuotaWindowBoundedParkEnabled,
} from "@/shared/utils/featureFlags";
import { getLatestQuotaSnapshotsForConnection } from "@/lib/db/quotaSnapshots";
import { runQuotaSnapshotCleanup } from "./quotaSnapshotCleanup";
import {
  CODEX_SPARK_QUOTA_SESSION,
  CODEX_SPARK_QUOTA_WEEKLY,
  getCodexQuotaWindowFilterForModel,
  omitCodexDisplayOnlyQuotas,
} from "@omniroute/open-sse/config/codexQuotaScopes.ts";
import {
  createCodexAccountPool,
  getCodexChildQuotaHydration,
  resolveCodexAccount,
  type CodexPersistedQuotaState,
} from "@omniroute/open-sse/services/codexAccount/index.ts";
import { selectAntigravityQuotaWindowNames } from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import { isClaudeExtraUsageBypassingQuota } from "./claudeExtraUsageCap";
import { omitDisplayOnlyQuotas } from "@omniroute/open-sse/services/usage/quota.ts";
import { filterCodexQuotaWindows } from "@omniroute/open-sse/services/codexQuotaWindowPolicy.ts";
import { isCodexQuotaFilteringDisabled } from "@/lib/providers/codexQuotaFiltering";
import { supportsProviderQuota } from "@/shared/utils/providerQuotaVisibility";
import { resolveProviderId } from "@/shared/constants/providers";
import {
  claudeQuotaMatchesModel,
  isActiveClaudeExhaustion,
  isBlockingClaudeQuota,
  isExplicitClaudeQuota429Text,
  isClaudeQuotaMetadata,
} from "@omniroute/open-sse/services/usage/claudeQuota.ts";
import { readClaudeUsageLimitConfig } from "@omniroute/open-sse/services/claudeLowPriority.ts";
import { isClaudeModelCreditEntitlementText } from "@omniroute/open-sse/services/quotaTextCooldowns.ts";
import type { ClaudeQuotaMetadata } from "@omniroute/open-sse/services/usage/quota.ts";
import {
  getReadViewBoundedParkEnabled,
  getReadViewCodexOwner,
  getRequestQuotaCacheState as getState,
  hasReadViewSnapshotMiss,
  markReadViewSnapshotMiss,
} from "./quotaCacheReadView";
import { bumpAvailabilityCacheVersion } from "@/lib/db/stateReset";
import {
  BLOCKING_CONNECTION_SCOPED_CLAUDE_QUOTA,
  CONNECTION_SCOPED_CLAUDE_QUOTA,
  HEADROOM_MODEL_SCOPED_CLAUDE_QUOTA,
  MODEL_SCOPED_CLAUDE_CREDIT_ENTITLEMENT,
  decisionForLatestClaudeReset,
  hasProvenClaudeAccountHeadroom,
  isOverageOnlyClaudeRejection,
  type ClaudeQuotaScopeDecision,
  type ClaudeResponseHeaders,
} from "./quotaCacheClaudeScope";
// Cooldown helper lives in ./quotaCacheClaudeScope; keep the public path.
export { resolveClaudeQuotaCooldownMs } from "./quotaCacheClaudeScope";
import {
  ACTIVE_TTL_MS,
  EXHAUSTED_MAX_PARK_MS,
  parseDate,
  type QuotaCacheEntry,
  type QuotaInfo,
  unmarkQuotaHealthy,
  isQuotaHealthy,
  isStaleSampleWithoutReset,
  isStaleCodexReading,
} from "./quotaCacheState";
import { isCodexPaidCreditsEnabled } from "@/lib/providers/codexPaidCredits";
import { isMistralPayAsYouGoAllowed } from "@/lib/providers/mistralPayAsYouGo";
import { updateQuotaBurnMetrics } from "./quotaBurnMetrics";
import { shouldSkipIdleAntigravityPoll } from "./antigravityQuotaPollGate";
import { getLastServedRequestAt } from "@/lib/db/connectionLocalUsage";
import {
  persistQuotaWindowSnapshots,
  retireUnreportedQuotaWindows,
} from "./quotaSnapshotPersistence";

// Keep markQuotaHealthy's public import path; the remaining leaf state stays internal.
export { markQuotaHealthy } from "./quotaCacheState";
// Snapshot-persistence helpers live in ./quotaSnapshotPersistence; keep the public path.
export { quotaSnapshotChanged } from "./quotaSnapshotPersistence";

export { normalizeQuotas, isExhausted, earliestResetAt, capParkWindow };
// ─── Types ──────────────────────────────────────────────────────────────────

interface QuotaWindowStatus {
  remainingPercentage: number;
  usedPercentage: number;
  resetAt: string | null;
  reachedThreshold: boolean;
  /** The cached reset time has passed: the usage numbers are from the previous window. */
  windowExpired?: boolean;
  displayName?: string;
  windowSeconds?: number | null;
}

export interface QuotaWindowObservation {
  usedPercentage: number;
  resetAt: string | null;
  observedAt: string | null;
}

// ─── Constants ──────────────────────────────────────────────────────────────

const EXHAUSTED_TTL_MS = 5 * 60 * 1000; // 5 minutes for 429-sourced entries (no resetAt)
const EXHAUSTED_REFRESH_MS = 5 * 60 * 1000; // 5 minutes: recheck exhausted accounts (aligned with TTL)
const REFRESH_INTERVAL_MS = 60 * 1000; // Background tick every 1 minute
// Two ticks of lead: with one, the read starts on the tick where the entry expires and ends too late.
const ACTIVE_REFRESH_MS = ACTIVE_TTL_MS - 2 * REFRESH_INTERVAL_MS;
export const DEFAULT_QUOTA_THRESHOLD_PERCENT = 99;

// ─── State ──────────────────────────────────────────────────────────────────
//
// Shared `globalThis` state (#8065) and the #14359 healthy override live in the
// dependency-free leaf `./quotaCacheState` so `open-sse/services/quotaPreflight.ts`
// can read the override without importing this module (see the import note there).

const MAX_CONCURRENT_REFRESHES = 5;

// ─── #14359 park window + healthy override ──────────────────────────────────

// #14359 — cap the park deadline at `anchorMs + EXHAUSTED_MAX_PARK_MS`; unparseable passes through (fixed EXHAUSTED_TTL applies).
function capParkWindow(resetAt: string | null, anchorMs: number): string | null {
  if (!resetAt) return resetAt;
  const ms = parseDate(resetAt);
  if (ms === null) return resetAt;
  if (ms > anchorMs + EXHAUSTED_MAX_PARK_MS) {
    return new Date(anchorMs + EXHAUSTED_MAX_PARK_MS).toISOString();
  }
  return resetAt;
}

// #14359 — keep the prior deadline while the exhausted streak continues, so the quota monitor's rewrites cannot re-anchor the park.
function preserveParkDeadline(
  resetAt: string | null,
  prior: QuotaCacheEntry | null | undefined
): string | null {
  if (prior?.exhausted && prior.nextResetAt) {
    const priorMs = parseDate(prior.nextResetAt);
    if (priorMs !== null && priorMs > Date.now()) return prior.nextResetAt;
  }
  return capParkWindow(resetAt, Date.now());
}

// ─── Helpers ────────────────────────────────────────────────────────────────

function isExhausted(quotas: Record<string, QuotaInfo>): boolean {
  const entries = Object.values(quotas).filter((q) => q.fractionReported !== false);
  if (entries.length === 0) return false;
  // Informational/unknown windows neither exhaust an account nor override a
  // real exhausted window. In particular, spend telemetry is not a quota.
  return entries.every((q) => q.remainingPercentage <= 0);
}

/**
 * T08 — Auto-advance quota window.
 * If we know the window duration, advance past the expired window(s) to
 * avoid blocking requests when the quota reset already happened but the
 * background refresh hasn't run yet.
 */
function advancedWindowResetAt(entry: QuotaCacheEntry, now: number): { exhausted: false } | null {
  if (!entry.nextResetAt) return null;

  const resetMs = parseDate(entry.nextResetAt);
  if (resetMs === null) return null;

  // If the window's resetAt is in the past, the quota has been renewed.
  // Eagerly mark as available so requests don't wait for the 5-min TTL.
  if (resetMs <= now) {
    return { exhausted: false };
  }

  return null;
}

function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, value));
}

function normalizeWindowKey(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function resolveQuotaWindow(
  quotas: Record<string, QuotaInfo>,
  windowName: string
): QuotaInfo | null {
  const direct = quotas[windowName];
  if (direct) return direct;

  const normalizedTarget = normalizeWindowKey(windowName);
  if (!normalizedTarget) return null;

  const prefixMatches: Array<{ key: string; quota: QuotaInfo }> = [];
  for (const [key, quota] of Object.entries(quotas)) {
    const normalizedKey = normalizeWindowKey(key);
    if (!normalizedKey) continue;
    if (normalizedKey === normalizedTarget) return quota;
    // Support canonical selection of generic windows from labeled windows,
    // e.g. "weekly" from "weekly (7d)" or "session" from "session (5h)".
    if (normalizedKey.startsWith(`${normalizedTarget} `)) {
      prefixMatches.push({ key, quota });
    }
  }

  // Deterministic fallback: choose the lexicographically first matching key.
  if (prefixMatches.length > 0) {
    prefixMatches.sort((a, b) => a.key.localeCompare(b.key));
    return prefixMatches[0].quota;
  }

  return null;
}

function earliestResetAt(quotas: Record<string, QuotaInfo>): string | null {
  let earliest: string | null = null;
  let earliestMs = Infinity;
  for (const q of Object.values(quotas)) {
    if (!q.resetAt) continue;
    const ms = parseDate(q.resetAt);
    if (ms !== null && ms < earliestMs) {
      earliestMs = ms;
      earliest = q.resetAt;
    }
  }
  return earliest;
}

/** The latest reset of the given windows, or null when one of them has no known reset. */
function latestResetAt(quotas: QuotaInfo[]): string | null {
  let latest: string | null = null;
  let latestMs = -Infinity;
  for (const q of quotas) {
    const ms = q.resetAt ? parseDate(q.resetAt) : null;
    if (ms === null) return null;
    if (ms > latestMs) {
      latestMs = ms;
      latest = q.resetAt;
    }
  }
  return latest;
}

function pickWindows(quotas: Record<string, QuotaInfo>, names: string[]) {
  return Object.fromEntries(
    names.filter((name) => quotas[name]).map((name) => [name, quotas[name]])
  );
}

// Antigravity blocks while any selected window is at its threshold: all of them must reset.
function antigravityRecoveryResetAt(
  connectionId: string,
  entry: QuotaCacheEntry,
  requestedModel: string
): string | null {
  const blocking = selectAntigravityQuotaWindowNames(Object.keys(entry.quotas), requestedModel, {
    modelOnly: isAntigravityFamilyAggregateAdvisoryEnabled(),
  }).filter(
    (name) =>
      getQuotaWindowStatus(connectionId, name, ANTIGRAVITY_EXHAUSTION_THRESHOLD_PERCENT)
        ?.reachedThreshold
  );
  return blocking.length > 0 ? latestResetAt(blocking.map((name) => entry.quotas[name])) : null;
}

// Codex blocks only while every window in the request's scope is exhausted: one reset is enough.
function codexRecoveryResetAt(
  connectionId: string,
  entry: QuotaCacheEntry,
  requestedModel: string | null,
  providerSpecificData?: unknown
): string | null {
  const windows = filterCodexQuotaWindows(entry.quotas, providerSpecificData);
  const inScope = requestedModel ? getCodexQuotaWindowFilterForModel(requestedModel) : null;
  const exhausted = Object.keys(windows).filter(
    (name) =>
      (!inScope || inScope(name)) && getQuotaWindowStatus(connectionId, name, 100)?.reachedThreshold
  );
  return earliestResetAt(pickWindows(entry.quotas, exhausted));
}

/**
 * #23838 — when the windows that block this request reset. Unlike `nextResetAt`, this is not
 * capped by the #14359 park window, so it tells when the quota itself comes back. Each provider
 * family follows its own admission rule; Claude returns null because its preflight reset already
 * names the blocking window.
 */
export function getExhaustedQuotaWindowResetAt(
  connectionId: string,
  provider: string,
  requestedModel: string | null = null,
  providerSpecificData?: unknown
): string | null {
  const entry = getQuotaCache(connectionId);
  if (!entry || resolveProviderId(provider) === "claude") return null;
  if (provider === "codex") {
    return codexRecoveryResetAt(connectionId, entry, requestedModel, providerSpecificData);
  }
  if ((provider === "antigravity" || provider === "agy") && requestedModel) {
    return antigravityRecoveryResetAt(connectionId, entry, requestedModel);
  }
  // Standard providers block while every reported window is exhausted: one reset is enough.
  const exhausted = Object.keys(entry.quotas).filter(
    (name) =>
      entry.quotas[name].fractionReported !== false && entry.quotas[name].remainingPercentage <= 0
  );
  return earliestResetAt(pickWindows(entry.quotas, exhausted));
}

function normalizeQuotas(rawQuotas: Record<string, unknown>): Record<string, QuotaInfo> {
  const result: Record<string, QuotaInfo> = {};
  for (const [key, q] of Object.entries(rawQuotas)) {
    if (q && typeof q === "object") {
      const quota = q as Record<string, unknown>;
      const windowSeconds =
        typeof quota.windowSeconds === "number" && Number.isFinite(quota.windowSeconds)
          ? quota.windowSeconds
          : typeof quota.window_seconds === "number" && Number.isFinite(quota.window_seconds)
            ? quota.window_seconds
            : null;
      const percentage = safePercentage(quota.remainingPercentage);
      const total = safePercentage(quota.total);
      const used = quota.used == null ? 0 : safePercentage(quota.used);
      const boundedPercentage =
        total !== undefined && total > 0 && used !== undefined
          ? Math.round(((total - used) / total) * 100)
          : undefined;
      const fractionReported =
        quota.fractionReported !== false &&
        quota.unlimited !== true &&
        (percentage !== undefined || boundedPercentage !== undefined);
      result[key] = {
        // #10095 — thread through the "did upstream actually report this
        // window's fraction" signal (see UsageQuota in usage/quota.ts).
        remainingPercentage: fractionReported ? (percentage ?? boundedPercentage!) : 0,
        resetAt: typeof quota.resetAt === "string" ? quota.resetAt : null,
        fractionReported: fractionReported ? undefined : false,
        ...(typeof quota.displayName === "string" && quota.displayName.trim()
          ? { displayName: quota.displayName.trim() }
          : {}),
        ...(windowSeconds != null ? { windowSeconds } : {}),
        ...(isClaudeQuotaMetadata(quota.claudeQuota)
          ? { claudeQuota: { ...quota.claudeQuota } }
          : {}),
        ...(typeof quota.creditsUsed === "number" && Number.isFinite(quota.creditsUsed)
          ? { creditsUsed: quota.creditsUsed }
          : {}),
      };
    }
  }
  return result;
}

export function normalizeConnectionQuotas(rawQuotas: Record<string, unknown>, provider: string) {
  const quotas = normalizeQuotas(omitDisplayOnlyQuotas(rawQuotas));
  // Preserve unknown aggregate headroom through snapshots; raw usage retains the plan fraction.
  if (hasOllamaPurchasedCredits({ quotas: rawQuotas }, provider)) {
    for (const quota of Object.values(quotas)) quota.fractionReported = false;
  }
  return quotas;
}

// ─── Public API ─────────────────────────────────────────────────────────────

/**
 * #17000 — opt-in (QUOTA_WINDOW_BOUNDED_PARK, default off): the per-window policy honours the
 * bounded park (#14359) the account-level check already applies — a passed park deadline, or an
 * observation older than EXHAUSTED_MAX_PARK_MS, stops excluding the account until a fresh fetch.
 * Off (or an unreadable flag store): the window keeps blocking on its cached percentage.
 */
function isWindowParkReleased(entry: QuotaCacheEntry, now: number): boolean {
  if (!getReadViewBoundedParkEnabled(isQuotaWindowBoundedParkEnabled)) return false;
  return (
    advancedWindowResetAt(entry, now) !== null || now - entry.fetchedAt >= EXHAUSTED_MAX_PARK_MS
  );
}

export function __clearForTests() {
  getState().cache.clear();
  noSnapshotUntil.clear();
  bumpAvailabilityCacheVersion();
}

// Automatic exhaustion is not the operator's optional usage cutoff — but Antigravity's
// own remaining-fraction math can land a fully-used window at e.g. 0.0000017% instead
// of an exact 0 (floating-point noise), so the "fully depleted" line sits a hair below
// 100% used rather than exactly at it. This must stay far below the smallest boundary
// `agy-quota-exhaustion-threshold.test.ts` asserts is NOT automatic exhaustion (1%
// remaining / 99% used), or genuinely-usable low-quota accounts get skipped.
const ANTIGRAVITY_EXHAUSTION_THRESHOLD_PERCENT = 99.999;

function isAntigravityQuotaExhausted(
  connectionId: string,
  entry: QuotaCacheEntry,
  requestedModel: string | null
): boolean {
  if (!requestedModel) return entry.exhausted;
  const quotaNames = Object.keys(entry.quotas || {});
  if (quotaNames.length === 0) return entry.exhausted;
  const matchingWindows = selectAntigravityQuotaWindowNames(quotaNames, requestedModel, {
    modelOnly: isAntigravityFamilyAggregateAdvisoryEnabled(),
  });
  return (
    matchingWindows.length > 0 &&
    matchingWindows.some(
      (windowName) =>
        getQuotaWindowStatus(connectionId, windowName, ANTIGRAVITY_EXHAUSTION_THRESHOLD_PERCENT)
          ?.reachedThreshold
    )
  );
}

function remainingPercent(usage: unknown, limit: unknown): number | null {
  const used = Number(usage);
  const total = Number(limit);
  if (!Number.isFinite(used) || !Number.isFinite(total) || total <= 0) return null;
  return clampPercent(((total - used) / total) * 100);
}

/**
 * Each persisted window carries its own observation time; the state's top-level time belongs to
 * its newest window and would make an older, omitted window look fresh.
 */
function persistedWindowObservedAt(
  quotaState: CodexPersistedQuotaState,
  window: "5h" | "7d",
  fallback: number
): number {
  const own = quotaState.observedAtByWindow?.[window];
  return (own ? parseDate(own) : null) ?? fallback;
}

/** The cache already holds newer evidence about this window than the persisted fact. */
function persistedWindowSuperseded(
  entry: QuotaCacheEntry,
  prior: QuotaInfo | undefined,
  windowObservedAt: number
): boolean {
  // A newer unknown fraction is not competing evidence against a reported observation.
  if (prior) {
    return (
      prior.fractionReported !== false && (prior.observedAt ?? entry.fetchedAt) >= windowObservedAt
    );
  }
  // A newer complete reading without this window means the plan no longer has it.
  return entry.completeAt !== undefined && entry.completeAt >= windowObservedAt;
}

function mergeCodexPersistedQuota(
  entry: QuotaCacheEntry,
  scope: "codex" | "spark",
  quotaState: CodexPersistedQuotaState,
  observedAt: number,
  exhaustedWindow: "5h" | "7d" | null
): boolean {
  const sessionKey = scope === "spark" ? CODEX_SPARK_QUOTA_SESSION : "session";
  const weeklyKey = scope === "spark" ? CODEX_SPARK_QUOTA_WEEKLY : "weekly";
  const sessionRemaining = remainingPercent(quotaState.usage5h, quotaState.limit5h);
  const weeklyRemaining = remainingPercent(quotaState.usage7d, quotaState.limit7d);
  let changed = false;
  for (const [key, remaining, resetAt, window] of [
    [sessionKey, sessionRemaining, quotaState.resetAt5h, "5h"],
    [weeklyKey, weeklyRemaining, quotaState.resetAt7d, "7d"],
  ] as const) {
    if (remaining === null) continue;
    const windowObservedAt = persistedWindowObservedAt(quotaState, window, observedAt);
    if (persistedWindowSuperseded(entry, entry.quotas[key], windowObservedAt)) continue;
    entry.quotas[key] = {
      remainingPercentage: exhaustedWindow === window ? 0 : remaining,
      resetAt: resetAt ?? null,
      observedAt: windowObservedAt,
    };
    changed = true;
  }
  return changed;
}

/** Overlay one Codex child's persisted quota facts into the existing request cache. */
export function hydrateCodexQuotaCacheForRequest(
  connection: {
    id: string;
    provider: string;
    providerSpecificData?: Readonly<Record<string, unknown>> | null;
  },
  requestedModel: string | null
): void {
  if (connection.provider !== "codex" || !requestedModel?.trim()) return;
  const pool = createCodexAccountPool({
    id: connection.id,
    provider: connection.provider,
    providerSpecificData: connection.providerSpecificData ?? {},
  });
  const account = resolveCodexAccount(pool, requestedModel);
  if (account.kind !== "child") return;
  const hydration = getCodexChildQuotaHydration(account);
  if (!hydration.quotaState) return;
  const observedAt = hydration.quotaState.observedAt
    ? parseDate(hydration.quotaState.observedAt)
    : null;
  // Undated/future metadata is not a fresh observation and cannot supersede known facts.
  if (observedAt === null || observedAt > Date.now()) return;

  const { cache } = getState();
  const entry = getQuotaCache(connection.id) ||
    hydrateQuotaCacheFromSnapshots(connection.id) || {
      connectionId: connection.id,
      provider: connection.provider,
      quotas: {},
      modelQuotas: {},
      fetchedAt: observedAt,
      exhausted: false,
      nextResetAt: null,
    };
  // A real windowless 429 must not be replaced by older persisted quota metadata.
  if (entry.exhausted && Object.keys(entry.quotas).length === 0 && entry.fetchedAt >= observedAt)
    return;
  if (
    !mergeCodexPersistedQuota(
      entry,
      hydration.scope,
      hydration.quotaState,
      observedAt,
      hydration.exhaustedWindow
    )
  )
    return;
  entry.exhausted = isExhausted(entry.quotas);
  entry.nextResetAt = entry.exhausted
    ? capParkWindow(earliestResetAt(entry.quotas), observedAt)
    : null;
  tagCodexOwnerEpoch(entry);
  cache.set(connection.id, entry);
}

function isCodexQuotaExhausted(
  connectionId: string,
  entry: QuotaCacheEntry,
  requestedModel: string | null,
  // Optional: callers without the connection's settings keep the default (all windows tracked).
  providerSpecificData?: unknown
): boolean {
  const quotaNames = Object.keys(entry.quotas || {});
  if (quotaNames.length === 0) {
    const age = Date.now() - entry.fetchedAt;
    return entry.exhausted && age >= 0 && age < EXHAUSTED_TTL_MS;
  }
  // Windows the operator switched off for this connection never count toward exhaustion.
  const windows = filterCodexQuotaWindows(entry.quotas, providerSpecificData);
  const filterWindow = requestedModel ? getCodexQuotaWindowFilterForModel(requestedModel) : null;
  const statuses = Object.keys(windows)
    .filter((windowName) => !requestedModel || filterWindow?.(windowName))
    // Exhaustion is distinct from the operator-configured early quota cutoff.
    .map((windowName) => getQuotaWindowStatus(connectionId, windowName, 100))
    .filter((status) => status !== null);
  return statuses.length > 0 && statuses.every((status) => status.reachedThreshold);
}

function isStandardQuotaExhausted(entry: QuotaCacheEntry, now: number): boolean {
  if (!entry.exhausted) return false;
  const age = now - entry.fetchedAt;
  if (!entry.nextResetAt && age > EXHAUSTED_TTL_MS) return false;
  return true;
}

function isClaudeQuotaExhaustedForRequest(
  entry: QuotaCacheEntry,
  requestedModel: string | null,
  now: number,
  providerSpecificData?: unknown
): boolean {
  const usageLimitConfig = readClaudeUsageLimitConfig(providerSpecificData);
  const sessionRecoveryEnabled =
    usageLimitConfig.lowPriorityMode || usageLimitConfig.autoLimitReset;
  const globalWindows = Object.values(entry.quotas).filter(
    (quota): quota is QuotaInfo & { claudeQuota: ClaudeQuotaMetadata } =>
      quota.claudeQuota !== undefined && quota.claudeQuota.kind !== "weekly_scoped"
  );
  const scopedWindows = Object.values(entry.modelQuotas).filter(
    (quota): quota is QuotaInfo & { claudeQuota: ClaudeQuotaMetadata } =>
      quota.claudeQuota?.kind === "weekly_scoped"
  );
  if (globalWindows.length === 0 && scopedWindows.length === 0) {
    return isStandardQuotaExhausted(entry, now);
  }
  if (
    globalWindows.some(
      (quota) =>
        isActiveClaudeExhaustion(quota, now) &&
        (quota.claudeQuota.kind !== "session" || !sessionRecoveryEnabled)
    )
  ) {
    return true;
  }
  if (!requestedModel) return isStandardQuotaExhausted(entry, now);
  return scopedWindows.some(
    (quota) =>
      isActiveClaudeExhaustion(quota, now) &&
      claudeQuotaMatchesModel(quota.claudeQuota, requestedModel)
  );
}

export function getCachedClaudeQuotaScopeDecision(input: {
  connectionId: string | null | undefined;
  provider: string | null | undefined;
  status: number;
  errorText: string;
  model: string | null | undefined;
  /** Headers of the 429 itself: they stand in for usage windows that are missing or stale. */
  headers?: ClaudeResponseHeaders | null;
  nowMs?: number;
}): ClaudeQuotaScopeDecision {
  const canonicalProvider = input.provider ? resolveProviderId(input.provider) : input.provider;
  if (
    canonicalProvider !== "claude" ||
    input.status !== 429 ||
    !input.connectionId ||
    !input.model ||
    !isExplicitClaudeQuota429Text(input.errorText)
  ) {
    return CONNECTION_SCOPED_CLAUDE_QUOTA;
  }

  const requestedModel = input.model;
  const modelCreditEntitlement = isClaudeModelCreditEntitlementText(input.errorText);
  const now = input.nowMs ?? Date.now();
  const entry = getState().cache.get(input.connectionId);
  if (
    !entry ||
    resolveProviderId(entry.provider) !== canonicalProvider ||
    now - entry.fetchedAt >= ACTIVE_TTL_MS
  ) {
    if (modelCreditEntitlement) return MODEL_SCOPED_CLAUDE_CREDIT_ENTITLEMENT;
    return isOverageOnlyClaudeRejection(input.headers)
      ? HEADROOM_MODEL_SCOPED_CLAUDE_QUOTA
      : CONNECTION_SCOPED_CLAUDE_QUOTA;
  }

  const globalWindows = Object.values(entry.quotas).filter(
    (quota): quota is QuotaInfo & { claudeQuota: ClaudeQuotaMetadata } =>
      quota.claudeQuota !== undefined && quota.claudeQuota.kind !== "weekly_scoped"
  );
  const blockingGlobalWindows = globalWindows.filter(isBlockingClaudeQuota);
  if (blockingGlobalWindows.length > 0) {
    return (
      decisionForLatestClaudeReset(blockingGlobalWindows, "connection", now) ??
      BLOCKING_CONNECTION_SCOPED_CLAUDE_QUOTA
    );
  }

  const scopedWindows = Object.values(entry.modelQuotas).filter(
    (quota): quota is QuotaInfo & { claudeQuota: ClaudeQuotaMetadata } =>
      quota.claudeQuota?.kind === "weekly_scoped" && isBlockingClaudeQuota(quota)
  );
  const matchingWindows = scopedWindows.filter((quota) =>
    claudeQuotaMatchesModel(quota.claudeQuota, requestedModel)
  );
  if (matchingWindows.length > 0) {
    return (
      decisionForLatestClaudeReset(matchingWindows, "model", now) ??
      (modelCreditEntitlement
        ? MODEL_SCOPED_CLAUDE_CREDIT_ENTITLEMENT
        : BLOCKING_CONNECTION_SCOPED_CLAUDE_QUOTA)
    );
  }

  // Model-credit entitlement is stronger scope evidence than another
  // model's cached quota, but cannot supersede a proven global blocker.
  if (modelCreditEntitlement) return MODEL_SCOPED_CLAUDE_CREDIT_ENTITLEMENT;

  if (scopedWindows.length > 0) {
    return (
      decisionForLatestClaudeReset(scopedWindows, "connection", now) ??
      BLOCKING_CONNECTION_SCOPED_CLAUDE_QUOTA
    );
  }

  if (
    hasProvenClaudeAccountHeadroom(globalWindows) ||
    isOverageOnlyClaudeRejection(input.headers)
  ) {
    return HEADROOM_MODEL_SCOPED_CLAUDE_QUOTA;
  }

  return CONNECTION_SCOPED_CLAUDE_QUOTA;
}

export function getClaudeQuotaPreflightResetAt(
  connectionId: string,
  requestedModel: string | null,
  providerSpecificData?: unknown
): string | null {
  const entry = getState().cache.get(connectionId);
  if (!entry || resolveProviderId(entry.provider) !== "claude") return null;
  const now = Date.now();
  const config = readClaudeUsageLimitConfig(providerSpecificData);
  const sessionRecoveryEnabled = config.lowPriorityMode || config.autoLimitReset;
  const windows = [
    ...Object.values(entry.quotas).filter(
      (quota) =>
        quota.claudeQuota &&
        quota.claudeQuota.kind !== "weekly_scoped" &&
        (quota.claudeQuota.kind !== "session" || !sessionRecoveryEnabled)
    ),
    ...Object.values(entry.modelQuotas).filter(
      (quota) =>
        requestedModel &&
        quota.claudeQuota?.kind === "weekly_scoped" &&
        claudeQuotaMatchesModel(quota.claudeQuota, requestedModel)
    ),
  ].filter((quota) => isActiveClaudeExhaustion(quota, now));
  // All blocking windows on this account must reset before it can serve this model.
  // The caller then chooses the earliest available account, not the cache park TTL.
  return decisionForLatestClaudeReset(windows, "connection", now)?.resetAt ?? null;
}

/** Request-time overrides that make cached quota windows irrelevant for this request. */
function isQuotaFilterBypassed(
  connectionId: string,
  provider: string,
  requestedModel: string | null,
  providerSpecificData: unknown
): boolean {
  if (provider === "codex") getQuotaCache(connectionId); // expire a replaced owner's override
  if (isQuotaHealthy(connectionId)) return true;
  if (isCodexQuotaFilteringDisabled(provider, providerSpecificData)) return true;
  if (isClaudeExtraUsageBypassingQuota(connectionId, provider, providerSpecificData)) return true;
  if (isMistralPayAsYouGoAllowed(provider, providerSpecificData)) return true;
  // Subscription snapshots cannot decide paid-credit eligibility. The mandatory
  // Codex preflight checks the credit balance before dispatch; cooldowns remain separate.
  return isCodexPaidCreditsEnabled(provider, providerSpecificData, requestedModel);
}

export function isQuotaExhaustedForRequest(
  connectionId: string,
  provider: string,
  requestedModel: string | null = null,
  providerSpecificData?: unknown
): boolean {
  if (isQuotaFilterBypassed(connectionId, provider, requestedModel, providerSpecificData))
    return false;
  const entry = getQuotaCache(connectionId) || hydrateQuotaCacheFromSnapshots(connectionId);
  if (!entry) return false;

  // Codex releases stale windows independently; another scope's reset cannot clear this one.
  if (provider === "codex") {
    return isCodexQuotaExhausted(connectionId, entry, requestedModel, providerSpecificData);
  }

  const now = Date.now();
  const advanced = advancedWindowResetAt(entry, now);
  if (advanced) {
    entry.exhausted = false;
    return false;
  }

  if (provider === "antigravity" || provider === "agy") {
    if (Object.keys(entry.quotas || {}).length === 0) {
      return isStandardQuotaExhausted(entry, now);
    }
    return isAntigravityQuotaExhausted(connectionId, entry, requestedModel);
  }

  if (resolveProviderId(provider) === "claude") {
    return isClaudeQuotaExhaustedForRequest(entry, requestedModel, now, providerSpecificData);
  }

  // Standard (non-per-model-quota) providers: check connection-wide aggregate
  return isStandardQuotaExhausted(entry, now);
}

/**
 * Subscription-window exhaustion of a Codex account, ignoring its paid-credit opt-in and
 * recent successes (those may have been paid with credits). Routing uses it to keep
 * credit-only accounts behind accounts that still have subscription quota.
 */
export function isCodexSubscriptionExhaustedForRequest(
  connectionId: string,
  requestedModel: string | null = null
): boolean {
  const entry = getState().cache.get(connectionId) || hydrateQuotaCacheFromSnapshots(connectionId);
  if (!entry) return false;
  if (advancedWindowResetAt(entry, Date.now())) return false;
  return isCodexQuotaExhausted(connectionId, entry, requestedModel);
}

/**
 * Store quota data for a connection (called by usage endpoint and background refresh).
 */

/**
 * Unknown Codex telemetry must not erase or redate a still-fresh reported fact.
 * Returns the windows whose previous observation was kept.
 */
function retainFreshCodexObservations(
  connectionId: string,
  quotas: Record<string, QuotaInfo>,
  prior: QuotaCacheEntry | null,
  observedAt: number
): Set<string> {
  const retained = new Set<string>();
  for (const [windowKey, quota] of Object.entries(quotas)) {
    const previous = prior?.quotas[windowKey];
    if (
      quota.fractionReported === false &&
      prior &&
      previous &&
      getQuotaWindowObservation(connectionId, windowKey) !== null
    ) {
      // Unknown telemetry cannot clear a reported fact or renew its observation clock.
      quotas[windowKey] = { ...previous, observedAt: previous.observedAt ?? prior.fetchedAt };
      retained.add(windowKey);
    } else {
      quota.observedAt = observedAt;
    }
  }
  return retained;
}

/**
 * A telemetry-only refresh is not evidence that a real upstream 429 has recovered.
 * Keep its original timestamp so it can still expire normally.
 */
function isTelemetryOnlyRefresh(
  prior: QuotaCacheEntry | null,
  quotas: Record<string, QuotaInfo>,
  modelQuotas: Record<string, QuotaInfo>
): boolean {
  return (
    !!prior?.exhausted &&
    Object.keys(prior.quotas).length === 0 &&
    isStandardQuotaExhausted(prior, Date.now()) &&
    Object.keys(modelQuotas).length === 0 &&
    Object.values(quotas).every((q) => q.fractionReported === false)
  );
}

/**
 * Record a usage reading. `complete` marks fresh evidence of every window the account has now
 * (`isCompleteUsageReading`): windows known earlier but absent from it are retired, in memory
 * and in the snapshots a restart rehydrates. Other readings only update the windows they carry.
 */
export function setQuotaCache(
  connectionId: string,
  provider: string,
  reportedQuotas: Record<string, unknown>,
  rawModelQuotas: Record<string, unknown> = {},
  options: { complete?: boolean; observedAt?: number } = {}
) {
  if (provider === "codex") {
    withCodexConnectionWrite(connectionId, () =>
      setQuotaCacheInner(connectionId, provider, reportedQuotas, rawModelQuotas, options)
    );
    return;
  }
  setQuotaCacheInner(connectionId, provider, reportedQuotas, rawModelQuotas, options);
}
/** Prior entry for snapshot dedupe; Codex also rehydrates owner-matching snapshots. */
function priorQuotaEntry(connectionId: string, provider: string): QuotaCacheEntry | null {
  return (
    getQuotaCache(connectionId) ||
    (provider === "codex" ? hydrateQuotaCacheFromSnapshots(connectionId) : null)
  );
}

/** Tag a Codex entry with its opaque durable owner epoch; returns the epoch, if any. */
function tagCodexOwnerEpoch(entry: QuotaCacheEntry): string | null {
  const owner = entry.provider === "codex" ? readCodexQuotaOwner(entry.connectionId) : null;
  if (owner) entry.codexOwnerEpoch = owner.epoch;
  return owner?.epoch ?? null;
}

function setQuotaCacheInner(
  connectionId: string,
  provider: string,
  reportedQuotas: Record<string, unknown>,
  rawModelQuotas: Record<string, unknown>,
  options: { complete?: boolean; observedAt?: number }
) {
  // Display-only rows (Codex reserve pool, Kilo coding plans) must never drive routing/exhaustion.
  const rawQuotas = omitDisplayOnlyQuotas(
    provider === "codex" ? omitCodexDisplayOnlyQuotas(reportedQuotas) : reportedQuotas
  );
  const quotas = normalizeConnectionQuotas(rawQuotas, provider);
  const modelQuotas = normalizeQuotas(rawModelQuotas);
  // #4438 — capture the prior entry BEFORE overwriting the cache so we can skip
  // redundant snapshot writes for idle connections whose quota didn't change.
  const prior = priorQuotaEntry(connectionId, provider);
  const observedAt = options.observedAt ?? Date.now();
  // Polls are dated at dispatch, not completion: newer inference evidence wins.
  if (isStaleCodexReading(provider, prior, options.observedAt)) return;
  const retainedCodexWindows =
    provider === "codex"
      ? retainFreshCodexObservations(connectionId, quotas, prior, observedAt)
      : new Set<string>();
  const exhausted = isExhausted(quotas);
  if (isTelemetryOnlyRefresh(prior, quotas, modelQuotas)) return;
  noSnapshotUntil.delete(connectionId);
  const entry: QuotaCacheEntry = {
    connectionId,
    provider,
    quotas,
    modelQuotas,
    fetchedAt: observedAt,
    exhausted,
    // #14359 — cap the park; keep the prior deadline while the streak continues (monitor rewrites must not extend it).
    nextResetAt: exhausted ? preserveParkDeadline(earliestResetAt(quotas), prior) : null,
    burnMetrics: updateQuotaBurnMetrics(
      prior?.quotas,
      prior?.fetchedAt,
      prior?.burnMetrics,
      quotas,
      Date.now()
    ),
  };
  const codexOwnerEpoch = tagCodexOwnerEpoch(entry);
  getState().cache.set(connectionId, entry);
  bumpAvailabilityCacheVersion();

  if (entry && rawQuotas) {
    persistQuotaWindowSnapshots(
      connectionId,
      provider,
      entry,
      rawQuotas,
      quotas,
      prior,
      retainedCodexWindows,
      codexOwnerEpoch
    );
  }
  recordCompleteReading(entry, prior, options.complete === true);
}

/**
 * An attested-complete reading lists every window the account has: date it, so older persisted
 * facts about windows it omits cannot come back, and retire those windows' snapshots.
 */
function recordCompleteReading(
  entry: QuotaCacheEntry,
  prior: QuotaCacheEntry | null,
  complete: boolean
): void {
  if (!complete) return;
  entry.completeAt = entry.fetchedAt;
  retireUnreportedQuotaWindows(entry.connectionId, entry.provider, entry.quotas, prior);
}
/**
 * Get cached quota entry (returns null if not cached).
 */
export function getQuotaCache(connectionId: string): QuotaCacheEntry | null {
  const entry = getState().cache.get(connectionId);
  if (!entry) return null;
  if (entry.provider === "codex") {
    const owner = getReadViewCodexOwner(connectionId, () => readCodexQuotaOwner(connectionId));
    if (owner && (entry.codexOwnerEpoch ? entry.codexOwnerEpoch !== owner.epoch : owner.replaced)) {
      getState().cache.delete(connectionId);
      unmarkQuotaHealthy(connectionId);
      return null;
    }
  }
  return entry;
}

/**
 * Cached quota entry, hydrated from `quota_snapshots` on a miss (#5015). Account
 * ranking reads through this so an evicted entry is not mistaken for "no
 * telemetry" (#18541).
 */
export function getQuotaCacheOrSnapshot(connectionId: string): QuotaCacheEntry | null {
  return hydrateQuotaCacheFromSnapshots(connectionId);
}

function codexSnapshotMatchesOwner(
  snapshot: ReturnType<typeof getLatestQuotaSnapshotsForConnection>[number],
  owner: NonNullable<ReturnType<typeof readCodexQuotaOwner>>
): boolean {
  const raw = (snapshot as unknown as { rawData?: unknown }).rawData ?? snapshot.raw_data;
  let metadata: { codexOwnerEpoch?: string } = {};
  try {
    metadata = typeof raw === "string" ? JSON.parse(raw) : ((raw ?? {}) as typeof metadata);
  } catch {
    /* legacy snapshot */
  }
  return metadata.codexOwnerEpoch ? metadata.codexOwnerEpoch === owner.epoch : !owner.replaced;
}

function parseSnapshotMetadata(rawData: unknown): {
  fractionReported?: false;
  displayName?: string;
  windowSeconds?: number;
} {
  try {
    const metadata = typeof rawData === "string" ? JSON.parse(rawData) : rawData;
    const fractionReported = metadata?.fractionReported === false ? (false as const) : undefined;
    const rawName = typeof metadata?.displayName === "string" ? metadata.displayName.trim() : "";
    const rawWindow = metadata?.windowSeconds;
    const windowSeconds =
      typeof rawWindow === "number" && Number.isFinite(rawWindow) && rawWindow > 0
        ? rawWindow
        : undefined;
    return {
      ...(fractionReported === false ? { fractionReported } : {}),
      ...(rawName ? { displayName: rawName } : {}),
      ...(windowSeconds !== undefined ? { windowSeconds } : {}),
    };
  } catch {
    // Legacy snapshots need not contain JSON metadata.
    return {};
  }
}

// Connections whose last lookup found no snapshot rows, mapped to the time that verdict expires.
// Credential selection asks about every candidate on every request; without this a pool with no
// snapshots repeats the same empty query per candidate. setQuotaCache drops the verdict when it
// records a reading. shortcut: module state, so a second bundle chunk (#8065) keeps its own copy
// for at most NO_SNAPSHOT_TTL_MS; the shared cache entry is checked first and covers fresh writes.
const NO_SNAPSHOT_TTL_MS = 30_000;
const NO_SNAPSHOT_MAX_ENTRIES = 5_000;
const noSnapshotUntil = new Map<string, number>();

function rememberNoSnapshot(connectionId: string): void {
  if (noSnapshotUntil.size >= NO_SNAPSHOT_MAX_ENTRIES) noSnapshotUntil.clear();
  noSnapshotUntil.set(connectionId, Date.now() + NO_SNAPSHOT_TTL_MS);
}

function buildQuotaEntryFromSnapshots(
  connectionId: string,
  snapshots: ReturnType<typeof getLatestQuotaSnapshotsForConnection>,
  codexOwner: ReturnType<typeof readCodexQuotaOwner>
): QuotaCacheEntry | null {
  const quotas: Record<string, QuotaInfo> = {};
  let provider = "";
  let fetchedAt = 0;
  let windowDurationMs: number | null = null;

  for (const snapshot of snapshots) {
    const camelSnapshot = snapshot as unknown as {
      windowKey?: string;
      remainingPercentage?: number | null;
      nextResetAt?: string | null;
      windowDurationMs?: number | null;
      createdAt?: string;
      rawData?: string | { fractionReported?: boolean } | null;
    };
    const windowKey = camelSnapshot.windowKey ?? snapshot.window_key;
    if (!windowKey) continue;
    provider = provider || snapshot.provider || "";
    const { displayName, windowSeconds, fractionReported } = parseSnapshotMetadata(
      camelSnapshot.rawData ?? snapshot.raw_data
    );
    // Older Vertex spend snapshots are local counters, not provider limits.
    const isLegacyVertexSpend =
      (provider === "vertex" || provider === "vertex-partner") && windowKey === "spend";
    const createdAtVal = camelSnapshot.createdAt ?? snapshot.created_at;
    const createdAtMs = createdAtVal ? parseDate(createdAtVal) : null;
    quotas[windowKey] = {
      ...(provider === "codex" ? { observedAt: createdAtMs ?? 0 } : {}),
      remainingPercentage: clampPercent(
        Number(camelSnapshot.remainingPercentage ?? snapshot.remaining_percentage ?? 0)
      ),
      resetAt: camelSnapshot.nextResetAt ?? snapshot.next_reset_at ?? null,
      fractionReported: isLegacyVertexSpend ? false : fractionReported,
      ...(displayName ? { displayName } : {}),
      ...(windowSeconds !== undefined ? { windowSeconds } : {}),
    };
    const snapshotWindowDurationMs =
      camelSnapshot.windowDurationMs ?? snapshot.window_duration_ms ?? null;
    if (snapshotWindowDurationMs && snapshotWindowDurationMs > 0) {
      windowDurationMs = snapshotWindowDurationMs;
    }
    if (createdAtMs !== null) fetchedAt = Math.max(fetchedAt, createdAtMs);
  }

  if (Object.keys(quotas).length === 0) return null;
  const exhausted = isExhausted(quotas);
  const effectiveFetchedAt = fetchedAt || Date.now();
  const entry: QuotaCacheEntry = {
    connectionId,
    provider,
    quotas,
    modelQuotas: {},
    fetchedAt: effectiveFetchedAt,
    exhausted,
    // #14359 — cap the hydrated park relative to the snapshot's observation time.
    nextResetAt: exhausted ? capParkWindow(earliestResetAt(quotas), effectiveFetchedAt) : null,
    windowDurationMs,
  };
  if (codexOwner) entry.codexOwnerEpoch = codexOwner.epoch;
  return entry;
}

function hydrateQuotaCacheFromSnapshots(connectionId: string): QuotaCacheEntry | null {
  const { cache } = getState();
  const cached = getQuotaCache(connectionId);
  if (cached) return cached;
  if ((noSnapshotUntil.get(connectionId) ?? 0) > Date.now()) return null;
  if (hasReadViewSnapshotMiss(connectionId)) return null;
  const codexOwner = getReadViewCodexOwner(connectionId, () => readCodexQuotaOwner(connectionId));

  let snapshots;
  try {
    snapshots = getLatestQuotaSnapshotsForConnection(connectionId);
  } catch {
    return null;
  }
  // Remember only a query that found no rows at all, not a Codex owner filter that emptied the list.
  if (!snapshots.length) rememberNoSnapshot(connectionId);
  if (codexOwner) {
    snapshots = snapshots.filter((snapshot) => codexSnapshotMatchesOwner(snapshot, codexOwner));
  }
  const entry = snapshots.length
    ? buildQuotaEntryFromSnapshots(connectionId, snapshots, codexOwner)
    : null;
  if (!entry) {
    markReadViewSnapshotMiss(connectionId);
    return null;
  }
  cache.set(connectionId, entry);
  return entry;
}

/**
 * Check if an account's quota is exhausted based on cached data.
 * Returns false if no cache entry exists (unknown = assume available).
 */
export function isAccountQuotaExhausted(connectionId: string): boolean {
  getQuotaCache(connectionId); // expire a replaced owner's healthy override too
  // #14359 — mirror of the request-time predicate: honour the healthy override.
  if (isQuotaHealthy(connectionId)) return false;
  const entry = getQuotaCache(connectionId) || hydrateQuotaCacheFromSnapshots(connectionId);
  if (!entry) return false;
  if (entry.provider === "codex") return isCodexQuotaExhausted(connectionId, entry, null);
  if (!entry.exhausted) return false;

  const now = Date.now();

  // T08 — Auto window advance: if resetAt is in the past, eagerly treat as not exhausted.
  // This prevents stale exhaustion blocking when background refresh hasn't run yet.
  const advanced = advancedWindowResetAt(entry, now);
  if (advanced) {
    // Optimistically clear the exhausted flag so we unblock requests immediately.
    // The next background refresh will update with the real quota state.
    entry.exhausted = false;
    return false;
  }

  // Exhausted entries without resetAt expire after fixed TTL
  const age = now - entry.fetchedAt;
  if (!entry.nextResetAt && age > EXHAUSTED_TTL_MS) return false;

  return true;
}

/**
 * Return quota window status for a connection (e.g., session/weekly).
 * Returns null when no cache or no window data is available.
 */
export function getQuotaWindowStatus(
  connectionId: string,
  windowName: string,
  thresholdPercent = DEFAULT_QUOTA_THRESHOLD_PERCENT
): QuotaWindowStatus | null {
  const entry = getQuotaCache(connectionId) || hydrateQuotaCacheFromSnapshots(connectionId);
  if (!entry) return null;

  const now = Date.now();

  const window = resolveQuotaWindow(entry.quotas, windowName);
  if (!window) return null;
  const observedAt = window.observedAt ?? entry.fetchedAt;
  // Expired Codex evidence is unknown, not a healthy override or proof of a reset.
  if (
    entry.provider === "codex" &&
    (!Number.isFinite(observedAt) || observedAt > now || now - observedAt >= ACTIVE_TTL_MS)
  )
    return null;

  const remainingPercentage = clampPercent(window.remainingPercentage);
  const usedPercentage = clampPercent(100 - remainingPercentage);

  let resetAt = window.resetAt || null;
  let windowExpired = false;
  if (resetAt) {
    const resetMs = parseDate(resetAt);
    if (resetMs !== null && resetMs <= now) {
      resetAt = null;
      windowExpired = true;
    }
  }

  // Codex already expires each window by its own age/reset; a sibling's park is unrelated.
  return {
    remainingPercentage,
    usedPercentage,
    resetAt,
    // If reset time has already passed, avoid stale cached percentages blocking selection.
    // #10095 — a window whose fraction upstream never reported is "unknown",
    // not "0% remaining"; never let it reach the exhaustion threshold.
    // #17000 — opt-in (QUOTA_WINDOW_BOUNDED_PARK): a passed park deadline or an observation
    // older than the park cap no longer reaches the threshold.
    reachedThreshold:
      windowExpired ||
      window.fractionReported === false ||
      isStaleSampleWithoutReset(remainingPercentage, observedAt, resetAt, now) ||
      (entry.provider !== "codex" && isWindowParkReleased(entry, now))
        ? false
        : remainingPercentage <= 0
          ? true
          : usedPercentage >= thresholdPercent,
    ...(windowExpired ? { windowExpired: true } : {}),
    ...(window.displayName ? { displayName: window.displayName } : {}),
    ...(window.windowSeconds != null ? { windowSeconds: window.windowSeconds } : {}),
  };
}

/** Return the display-safe observation behind the routing decision for one quota window. */
export function getQuotaWindowObservation(
  connectionId: string,
  windowName: string
): QuotaWindowObservation | null {
  const entry = getQuotaCache(connectionId) || hydrateQuotaCacheFromSnapshots(connectionId);
  if (!entry) return null;

  const window = resolveQuotaWindow(entry.quotas, windowName);
  if (!window || window.fractionReported === false) return null;

  const status = getQuotaWindowStatus(connectionId, windowName);
  if (!status) return null;
  const observedDate = new Date(window.observedAt ?? entry.fetchedAt);

  return {
    usedPercentage: status.usedPercentage,
    resetAt: status.resetAt,
    observedAt: Number.isFinite(observedDate.getTime()) ? observedDate.toISOString() : null,
  };
}

/**
 * Mark an account as out of credits from a 402/403-class balance response.
 *
 * Upstream refusing the request for balance is authoritative: it outranks
 * whatever remaining percentage the last snapshot happened to hold, which may
 * be hours old. Without this, a connection that answered 402 (or a 403
 * AUTHZ_INSUFFICIENT_BALANCE / "Insufficient account balance") keeps its stale
 * non-zero remaining and the next quota-weighted / fill-first draw can pick it
 * again.
 *
 * The entry is kept (never deactivated or deleted) — credits come back, and a
 * later successful refresh or window reset clears the flag through the same
 * paths that clear a 429 mark.
 */
export function markAccountExhaustedFromCredits(connectionId: string, provider: string) {
  markAccountExhaustedFrom429(connectionId, provider);
}

/**
 * Remaining headroom the quota-weighted strategy should credit this connection
 * with, as a percentage. Returns 0 once the connection is known exhausted so a
 * 402-marked account cannot be weighted back into the draw.
 */
export function getQuotaWeightedRemainingPercent(
  connectionId: string,
  requestedModel: string | null = null
): number | null {
  const entry = getQuotaCache(connectionId) || hydrateQuotaCacheFromSnapshots(connectionId);
  if (!entry) return null;
  if (isAccountQuotaExhausted(connectionId)) return 0;

  const provider = entry.provider;
  const names = Object.keys(entry.quotas);
  const codexWindowFilter =
    requestedModel && provider === "codex"
      ? getCodexQuotaWindowFilterForModel(requestedModel)
      : undefined;
  const scoped =
    requestedModel && (provider === "antigravity" || provider === "agy")
      ? selectAntigravityQuotaWindowNames(names, requestedModel)
      : codexWindowFilter
        ? names.filter(codexWindowFilter)
        : names;
  if (requestedModel && scoped.length === 0) return null;

  const now = Date.now();
  const remaining = scoped
    .map((name) => entry.quotas[name])
    .filter((quota) => quota && quota.fractionReported !== false)
    // #23295: a window whose reset already passed has renewed; its stored reading is
    // not evidence of spent quota, so it must not override a fresh fetch.
    .filter((quota) => !isWindowReset(quota.resetAt, now))
    .map((quota) => clampPercent(quota.remainingPercentage));
  if (remaining.length === 0) return null;
  return Math.min(...remaining);
}

function isWindowReset(resetAt: string | null, now: number): boolean {
  const resetMs = resetAt ? parseDate(resetAt) : null;
  return resetMs !== null && resetMs <= now;
}

/**
 * True while a windowless mark from an upstream refusal (a 402/403 balance answer or a
 * long-window 429) stands. A spent window also reads 0 from
 * getQuotaWeightedRemainingPercent, so routing that lets paid credits outlive a spent
 * window needs this to tell the two apart. A later usage reading replaces the mark.
 */
export function isQuotaRefusalMarked(connectionId: string): boolean {
  const entry = getState().cache.get(connectionId);
  if (!entry || Object.keys(entry.quotas).length > 0) return false;
  return isAccountQuotaExhausted(connectionId);
}

/** Epoch-ms of the observation backing this connection's snapshot, if any. */
export function getQuotaSnapshotFetchedAt(connectionId: string): number | null {
  const entry = getQuotaCache(connectionId) || hydrateQuotaCacheFromSnapshots(connectionId);
  return entry ? entry.fetchedAt : null;
}

/**
 * Mark an account as quota-exhausted from a 429 response (no quota data available).
 * Uses 5-minute fixed TTL since we don't know the actual resetAt.
 */
export function markAccountExhaustedFrom429(connectionId: string, provider: string) {
  if (provider === "codex" && !mayWriteCodexConnection(connectionId)) return;
  const owner = provider === "codex" ? readCodexQuotaOwner(connectionId) : null;
  // #14359 — a real upstream 429 is authoritative: drop any healthy override.
  unmarkQuotaHealthy(connectionId);
  getState().cache.set(connectionId, {
    connectionId,
    provider,
    quotas: {},
    modelQuotas: {},
    fetchedAt: Date.now(),
    exhausted: true,
    nextResetAt: null,
    ...(owner ? { codexOwnerEpoch: owner.epoch } : {}),
  });
  bumpAvailabilityCacheVersion();
}

// ─── Background Refresh ─────────────────────────────────────────────────────

/** Off by default: API-key connections stay out of the background quota refresh (#22007). */
export const APIKEY_QUOTA_REFRESH_FLAG = "APIKEY_QUOTA_REFRESH_ENABLED";

export function isQuotaRefreshableConnection(
  connection: Record<string, unknown> | null | undefined
): boolean {
  if (!connection || !connection.isActive) return false;
  if (connection.authType === "oauth") return true;
  if (!isFeatureFlagEnabled(APIKEY_QUOTA_REFRESH_FLAG)) return false;
  if (
    (connection.authType === "apikey" || connection.authType === "api_key") &&
    typeof connection.provider === "string" &&
    supportsProviderQuota(connection.provider, connection)
  ) {
    return true;
  }
  return false;
}

/**
 * A refused read (a message and no window) or a repeated old answer is no reading: keep the known
 * windows and their age. `checkedAt` keeps the normal interval before the next read.
 * Refused reads keep the windows only up to the park limit, or a per-window limit would hold the
 * account until the window resets. An API key without any quota also answers with a message and no
 * window: that one counts.
 */
function isNewReading(
  entry: QuotaCacheEntry,
  usage: Record<string, unknown>,
  authType: unknown
): boolean {
  const now = Date.now();
  const empty = !!usage.message && Object.keys(usage.quotas as object).length === 0;
  const withinPark = now - entry.fetchedAt < EXHAUSTED_MAX_PARK_MS;
  const refused = empty && authType === "oauth" && withinPark;
  if (!usage._stale && !refused) return true;
  entry.checkedAt = now;
  return false;
}

async function refreshEntry(entry: QuotaCacheEntry) {
  const { cache, refreshingSet } = getState();
  if (refreshingSet.has(entry.connectionId)) return;
  refreshingSet.add(entry.connectionId);

  try {
    const connection = await getCachedProviderConnectionById(entry.connectionId);
    if (!connection || !isQuotaRefreshableConnection(connection)) {
      cache.delete(entry.connectionId);
      bumpAvailabilityCacheVersion();
      return;
    }

    // Antigravity/agy: no background quota read for an account that has served no request lately.
    if (
      shouldSkipIdleAntigravityPoll(
        connection as { provider?: string; lastUsedAt?: string },
        entry,
        Date.now(),
        () => getLastServedRequestAt(entry.connectionId)
      )
    ) {
      return;
    }
    const fence =
      connection.provider === "codex"
        ? captureCodexConnectionFence(connection, entry.connectionId)
        : null;
    const proxyInfo = await resolveProxyForConnection(entry.connectionId);
    const getUsage = (await import("@omniroute/open-sse/services/usage.ts")).getUsageForProvider;
    const usage = await runWithProxyContext(proxyInfo?.proxy || null, () => getUsage(connection));

    if (usage?.quotas && isNewReading(entry, usage, connection.authType)) {
      runWithCodexConnectionFence(
        fence,
        () =>
          setQuotaCache(
            entry.connectionId,
            entry.provider,
            usage.quotas,
            usage.modelQuotas && typeof usage.modelQuotas === "object" ? usage.modelQuotas : {},
            { complete: isCompleteUsageReading(usage) }
          ),
        true
      );
    }
  } catch (err) {
    console.warn(
      `[QuotaCache] Refresh failed for ${entry.connectionId.slice(0, 8)}:`,
      (err as any)?.message || err
    );
  } finally {
    refreshingSet.delete(entry.connectionId);
  }
}

function needsRefresh(entry: QuotaCacheEntry, now: number): boolean {
  if (entry.checkedAt && now - entry.checkedAt < ACTIVE_TTL_MS) return false;
  const age = now - entry.fetchedAt;
  if (entry.exhausted) {
    if (entry.nextResetAt) {
      const resetMs = parseDate(entry.nextResetAt);
      if (resetMs !== null && resetMs <= now) return true;
    }
    return age >= EXHAUSTED_REFRESH_MS;
  }
  return age >= ACTIVE_REFRESH_MS;
}

async function backgroundRefreshTick() {
  const state = getState();
  if (state.tickRunning) return;
  state.tickRunning = true;

  try {
    if (!(await runQuotaSnapshotCleanup())) return;
    const now = Date.now();
    const pending = [...state.cache.values()].filter((e) => needsRefresh(e, now));

    // Refresh in batches to avoid thundering herd
    for (let i = 0; i < pending.length; i += MAX_CONCURRENT_REFRESHES) {
      const batch = pending.slice(i, i + MAX_CONCURRENT_REFRESHES);
      await Promise.allSettled(batch.map(refreshEntry));
    }
  } finally {
    state.tickRunning = false;
  }
}

export async function __refreshEntryForTests(connectionId: string) {
  const entry = getState().cache.get(connectionId);
  if (!entry) return;
  await refreshEntry(entry);
}

/**
 * Start the background refresh timer.
 */
export function startBackgroundRefresh() {
  const state = getState();
  if (state.refreshTimer) return;
  state.refreshTimer = setInterval(backgroundRefreshTick, REFRESH_INTERVAL_MS);
  state.refreshTimer?.unref?.();
}

/**
 * Stop the background refresh timer.
 */
export function stopBackgroundRefresh() {
  const state = getState();
  if (state.refreshTimer) {
    clearInterval(state.refreshTimer);
    state.refreshTimer = null;
  }
}

/**
 * Get cache stats (for debugging/dashboard).
 */
export function getQuotaCacheStats() {
  const entries: Array<{
    connectionId: string;
    provider: string;
    exhausted: boolean;
    nextResetAt: string | null;
    ageMs: number;
  }> = [];

  const { cache } = getState();
  for (const entry of cache.values()) {
    entries.push({
      connectionId: entry.connectionId.slice(0, 8) + "...",
      provider: entry.provider,
      exhausted: entry.exhausted,
      nextResetAt: entry.nextResetAt,
      ageMs: Date.now() - entry.fetchedAt,
    });
  }

  return { total: cache.size, entries };
}
