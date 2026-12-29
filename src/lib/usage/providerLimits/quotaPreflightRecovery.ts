import { isCompleteUsageReading } from "@/lib/usage/usageReading";
import { convertCachedUsageToQuotaInfo } from "@/lib/usage/cachedQuotaConversion";
import {
  isConfiguredCutoff,
  resolveMinRemainingPercent,
  shouldApplyQuotaCutoff,
  type QuotaPreflightPolicy,
} from "@/sse/services/quotaPreflightPolicy";
import {
  evaluateQuotaCutoff,
  type PreflightQuotaThresholds,
  type QuotaInfo,
} from "@omniroute/open-sse/services/quotaPreflight.ts";
import { invalidateQuotaCacheOnStatus } from "@omniroute/open-sse/services/genericQuotaFetcher.ts";
import { quotaWindowBase } from "@omniroute/open-sse/services/quotaWindowBase.ts";
import { isDisplayOnlyQuota } from "@omniroute/open-sse/services/usage/quota.ts";
import { isRecord } from "./quotaNormalize";
import type { ProviderConnectionLike } from "./credentialRefresh";

type JsonRecord = Record<string, unknown>;

const PREFLIGHT_ERROR_RE =
  /^Quota preflight blocked(?:\s+for\s+(.+?))?(?:\s+\[([^\]]+)\])?:\s+(?:\d+%|exhausted)\s*$/i;
/** Longer than any message this check writes for a real model name. */
const MAX_PREFLIGHT_ERROR_LENGTH = 512;
const WEEKLY_ALIASES = new Set(["weekly (7d)", "weekly", "7d", "seven_day", "seven day"]);
const SESSION_ALIASES = new Set(["session (5h)", "session", "5h", "five_hour", "five hour"]);

export function extractQuotaPreflightErrorContext(lastError: string | null | undefined): {
  requestedModel: string | null;
  windowName: string | null;
} {
  const text = typeof lastError === "string" ? lastError.trim() : "";
  const m = text.length <= MAX_PREFLIGHT_ERROR_LENGTH ? PREFLIGHT_ERROR_RE.exec(text) : null;
  return { requestedModel: m?.[1]?.trim() || null, windowName: m?.[2]?.trim() || null };
}

function canonicalWindowAlias(name: string): string {
  const n = quotaWindowBase(name.trim().toLowerCase());
  return WEEKLY_ALIASES.has(n) ? "weekly" : SESSION_ALIASES.has(n) ? "session" : n;
}

const isTelemetryOnly = (e: JsonRecord) =>
  e.fractionReported === false && typeof e.creditsUsed === "number";

const isMeasurable = (e: JsonRecord) =>
  e.unlimited === true ||
  (typeof e.remainingPercentage === "number" && Number.isFinite(e.remainingPercentage)) ||
  (typeof e.used === "number" &&
    Number.isFinite(e.used) &&
    typeof e.total === "number" &&
    Number.isFinite(e.total) &&
    e.total > 0);

function hasUnreportedBlockingWindow(quotas: JsonRecord): boolean {
  return Object.values(quotas).some((entry) => {
    if (isDisplayOnlyQuota(entry)) return false;
    if (!isRecord(entry)) return true;
    if (entry.unlimited === true || isTelemetryOnly(entry)) return false;
    return entry.fractionReported === false || !isMeasurable(entry);
  });
}

function buildWindowCoverageChecker(quotas: JsonRecord): (name: string) => boolean {
  const keys = new Set<string>();
  for (const [key, entry] of Object.entries(quotas)) {
    if (isDisplayOnlyQuota(entry) || !isRecord(entry) || isTelemetryOnly(entry)) continue;
    if ((entry.fractionReported === false && entry.unlimited !== true) || !isMeasurable(entry)) {
      continue;
    }
    const t = key.trim();
    keys.add(t);
    keys.add(quotaWindowBase(t));
    keys.add(canonicalWindowAlias(t));
  }
  return (name: string) => {
    const t = name.trim();
    return Boolean(
      t && (keys.has(t) || keys.has(quotaWindowBase(t)) || keys.has(canonicalWindowAlias(t)))
    );
  };
}

function thresholdsCovered(thresholds: unknown, isCovered: (name: string) => boolean): boolean {
  return (
    !isRecord(thresholds) ||
    Object.entries(thresholds).every(
      ([k, v]) => typeof v !== "number" || !Number.isFinite(v) || isCovered(k)
    )
  );
}

function stripElapsedResetAt(quota: QuotaInfo, nowMs: number): QuotaInfo {
  const keepFuture = (r: string | null | undefined): string | null =>
    r && Date.parse(r) > nowMs ? r : null;
  return {
    ...quota,
    resetAt: keepFuture(quota.resetAt),
    ...(quota.windows
      ? {
          windows: Object.fromEntries(
            Object.entries(quota.windows).map(([k, v]) => [
              k,
              { ...v, resetAt: keepFuture(v.resetAt) },
            ])
          ),
        }
      : {}),
  };
}

function evaluatePreflightDecision(
  connection: ProviderConnectionLike,
  quota: QuotaInfo,
  effectiveModel: string | null,
  policy: QuotaPreflightPolicy,
  nowMs: number
): boolean {
  if (quota.unlimited === true) return true;
  const thresholds: PreflightQuotaThresholds = shouldApplyQuotaCutoff(
    connection.provider,
    connection,
    policy,
    effectiveModel
  )
    ? {
        resolveMinRemainingPercent: (w) =>
          resolveMinRemainingPercent(connection.provider, connection, policy, w),
        isConfiguredCutoff: (w) => isConfiguredCutoff(connection.provider, connection, policy, w),
      }
    : { resolveMinRemainingPercent: () => 0, isConfiguredCutoff: () => false };

  // Omit `connectionId` so a stale `isQuotaHealthy` marker cannot bypass measured cutoffs.
  return evaluateQuotaCutoff(stripElapsedResetAt(quota, nowMs), thresholds, {
    provider: connection.provider,
    requestedModel: effectiveModel,
    providerSpecificData: connection.providerSpecificData,
  }).proceed;
}

function isEligiblePreflightUsage(
  connection: ProviderConnectionLike,
  usage: JsonRecord
): usage is JsonRecord & { quotas: JsonRecord } {
  return (
    connection.lastErrorSource === "quota_preflight" &&
    (!connection.lastErrorType || connection.lastErrorType === "quota_exhausted") &&
    isRecord(usage) &&
    usage._stale !== true &&
    !usage.message &&
    isRecord(usage.quotas) &&
    Object.keys(usage.quotas).length > 0 &&
    !hasUnreportedBlockingWindow(usage.quotas)
  );
}

/** Universal recovery predicate for local `quota_preflight` connection cooldowns across all providers. */
export function canRecoverQuotaPreflightCooldown(
  connection: ProviderConnectionLike,
  usage: JsonRecord,
  policy: QuotaPreflightPolicy,
  nowMs: number = Date.now()
): boolean {
  if (!isEligiblePreflightUsage(connection, usage)) return false;

  const { requestedModel, windowName } = extractQuotaPreflightErrorContext(connection.lastError);
  const effectiveModel =
    requestedModel ??
    (connection.provider === "openrouter" &&
    (windowName === "free_daily" || windowName === "free_rpm")
      ? "openrouter/free:free"
      : null);
  const quota = convertCachedUsageToQuotaInfo(
    connection.provider,
    usage as Parameters<typeof convertCachedUsageToQuotaInfo>[1],
    effectiveModel
  );
  if (!quota) return false;

  if (quota.unlimited !== true && !isCompleteUsageReading(usage)) {
    const isCovered = buildWindowCoverageChecker(usage.quotas);
    if (
      (windowName && !isCovered(windowName)) ||
      !thresholdsCovered(connection.quotaWindowThresholds, isCovered) ||
      !thresholdsCovered(policy.providerWindowDefaults?.[connection.provider], isCovered)
    ) {
      return false;
    }
  }

  return evaluatePreflightDecision(connection, quota, effectiveModel, policy, nowMs);
}

export function authorizeActiveCooldownRecovery(
  connection: ProviderConnectionLike,
  usage: JsonRecord,
  helpers: {
    readPolicy: () => QuotaPreflightPolicy | null;
    syntheticOutlived: (usage: JsonRecord) => boolean;
    observedReset: (connection: ProviderConnectionLike, usage: JsonRecord) => boolean;
  }
): { allowed: boolean; verifiedResetRecovery: boolean } {
  if (connection.lastErrorSource === "quota_preflight") {
    const policy = helpers.readPolicy();
    if (!policy || !canRecoverQuotaPreflightCooldown(connection, usage, policy)) {
      return { allowed: false, verifiedResetRecovery: false };
    }
    return { allowed: true, verifiedResetRecovery: helpers.observedReset(connection, usage) };
  }
  const synthetic =
    connection.lastErrorType === "quota_exhausted" &&
    connection.lastErrorSource !== "extra_usage" &&
    helpers.syntheticOutlived(usage);
  const observed = helpers.observedReset(connection, usage);
  return { allowed: synthetic || observed, verifiedResetRecovery: observed };
}

export function invalidatePreflightQuotaCacheOnRecovery(
  provider: string | null | undefined,
  connectionId: string | null | undefined
): void {
  invalidateQuotaCacheOnStatus({ provider, connectionId, status: 429 });
}
