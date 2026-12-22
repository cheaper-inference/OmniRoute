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

export function extractQuotaPreflightErrorContext(lastError: string | null | undefined): {
  requestedModel: string | null;
  windowName: string | null;
} {
  const match = typeof lastError === "string" ? PREFLIGHT_ERROR_RE.exec(lastError.trim()) : null;
  return {
    requestedModel: match?.[1]?.trim() || null,
    windowName: match?.[2]?.trim() || null,
  };
}

function canonicalWindowAlias(name: string): string {
  const normalized = quotaWindowBase(name.trim().toLowerCase());
  if (["weekly (7d)", "weekly", "7d", "seven_day", "seven day"].includes(normalized))
    return "weekly";
  if (["session (5h)", "session", "5h", "five_hour", "five hour"].includes(normalized)) {
    return "session";
  }
  return normalized;
}

function isTelemetryOnlyRow(entry: JsonRecord): boolean {
  return entry.fractionReported === false && typeof entry.creditsUsed === "number";
}

function isMeasurableEntry(entry: JsonRecord): boolean {
  if (entry.unlimited === true) return true;
  if (typeof entry.remainingPercentage === "number" && Number.isFinite(entry.remainingPercentage)) {
    return true;
  }
  return (
    typeof entry.used === "number" &&
    Number.isFinite(entry.used) &&
    typeof entry.total === "number" &&
    Number.isFinite(entry.total) &&
    entry.total > 0
  );
}

function hasUnreportedBlockingWindow(quotas: JsonRecord): boolean {
  return Object.values(quotas).some((entry) => {
    if (isDisplayOnlyQuota(entry)) return false;
    if (!isRecord(entry)) return true;
    if (entry.unlimited === true || isTelemetryOnlyRow(entry)) return false;
    return entry.fractionReported === false || !isMeasurableEntry(entry);
  });
}

function buildWindowCoverageChecker(quotas: JsonRecord): (name: string) => boolean {
  const keys = new Set<string>();
  for (const [key, entry] of Object.entries(quotas)) {
    if (isDisplayOnlyQuota(entry) || !isRecord(entry) || isTelemetryOnlyRow(entry)) continue;
    if (
      (entry.fractionReported === false && entry.unlimited !== true) ||
      !isMeasurableEntry(entry)
    ) {
      continue;
    }
    const trimmed = key.trim();
    keys.add(trimmed);
    keys.add(quotaWindowBase(trimmed));
    keys.add(canonicalWindowAlias(trimmed));
  }
  return (name: string) => {
    const trimmed = name.trim();
    return Boolean(
      trimmed &&
      (keys.has(trimmed) ||
        keys.has(quotaWindowBase(trimmed)) ||
        keys.has(canonicalWindowAlias(trimmed)))
    );
  };
}

function thresholdsCovered(thresholds: unknown, isCovered: (name: string) => boolean): boolean {
  if (!isRecord(thresholds)) return true;
  return Object.entries(thresholds).every(
    ([key, value]) => typeof value !== "number" || !Number.isFinite(value) || isCovered(key)
  );
}

function stripElapsedResetAt(quota: QuotaInfo, nowMs: number): QuotaInfo {
  const keepFuture = (resetAt: string | null | undefined): string | null => {
    if (!resetAt) return null;
    const ms = Date.parse(resetAt);
    return Number.isFinite(ms) && ms <= nowMs ? null : resetAt;
  };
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
  const cutoffEnabled = shouldApplyQuotaCutoff(
    connection.provider,
    connection,
    policy,
    effectiveModel
  );
  const thresholds: PreflightQuotaThresholds = cutoffEnabled
    ? {
        resolveMinRemainingPercent: (name) =>
          resolveMinRemainingPercent(connection.provider, connection, policy, name),
        isConfiguredCutoff: (name) =>
          isConfiguredCutoff(connection.provider, connection, policy, name),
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
  if (connection.lastErrorSource !== "quota_preflight") return false;
  if (connection.lastErrorType && connection.lastErrorType !== "quota_exhausted") return false;
  if (!isRecord(usage) || usage._stale === true || Boolean(usage.message)) return false;
  return (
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
