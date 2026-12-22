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
  getQuotaCacheInvalidator,
  type PreflightQuotaThresholds,
  type QuotaInfo,
} from "@omniroute/open-sse/services/quotaPreflight.ts";
import { invalidateGenericQuotaCache } from "@omniroute/open-sse/services/genericQuotaFetcher.ts";
import { quotaWindowBase } from "@omniroute/open-sse/services/quotaWindowBase.ts";
import { isDisplayOnlyQuota } from "@omniroute/open-sse/services/usage/quota.ts";
import { isRecord } from "./quotaNormalize";
import type { ProviderConnectionLike } from "./credentialRefresh";

type JsonRecord = Record<string, unknown>;

const PREFLIGHT_ERROR_RE =
  /^Quota preflight blocked(?:\s+for\s+(.+?))?(?:\s+\[([^\]]+)\])?:\s+(?:\d+%|exhausted)\s*$/i;

export interface QuotaPreflightErrorContext {
  requestedModel: string | null;
  windowName: string | null;
}

/** Parse optional model and triggering window name from a `quota_preflight` `lastError`. */
export function extractQuotaPreflightErrorContext(
  lastError: string | null | undefined
): QuotaPreflightErrorContext {
  if (typeof lastError !== "string") return { requestedModel: null, windowName: null };
  const match = PREFLIGHT_ERROR_RE.exec(lastError.trim());
  if (!match) return { requestedModel: null, windowName: null };
  const requestedModel = match[1]?.trim() || null;
  const windowName = match[2]?.trim() || null;
  return { requestedModel, windowName };
}

function canonicalWindowAlias(name: string): string {
  const normalized = quotaWindowBase(name.trim().toLowerCase());
  if (["weekly (7d)", "weekly", "7d", "seven_day", "seven day"].includes(normalized)) {
    return "weekly";
  }
  if (["session (5h)", "session", "5h", "five_hour", "five hour"].includes(normalized)) {
    return "session";
  }
  return normalized;
}

function isTelemetryOnlyQuotaRow(entry: JsonRecord): boolean {
  return entry.fractionReported === false && typeof entry.creditsUsed === "number";
}

function isMeasurableQuotaEntry(entry: JsonRecord): boolean {
  if (entry.unlimited === true) return true;
  if (typeof entry.remainingPercentage === "number" && Number.isFinite(entry.remainingPercentage)) {
    return true;
  }
  if (
    typeof entry.used === "number" &&
    Number.isFinite(entry.used) &&
    typeof entry.total === "number" &&
    Number.isFinite(entry.total) &&
    entry.total > 0
  ) {
    return true;
  }
  return false;
}

function hasUnreportedBlockingWindow(quotas: JsonRecord): boolean {
  for (const entry of Object.values(quotas)) {
    if (isDisplayOnlyQuota(entry)) continue;
    if (!isRecord(entry)) return true;
    if (entry.unlimited === true) continue;
    if (isTelemetryOnlyQuotaRow(entry)) continue;
    if (entry.fractionReported === false) return true;
    if (!isMeasurableQuotaEntry(entry)) return true;
  }
  return false;
}

function buildWindowCoverageChecker(quotas: JsonRecord): (name: string) => boolean {
  const exact = new Set<string>();
  const bases = new Set<string>();
  const aliases = new Set<string>();

  for (const [key, entry] of Object.entries(quotas)) {
    if (isDisplayOnlyQuota(entry) || !isRecord(entry)) continue;
    if (isTelemetryOnlyQuotaRow(entry)) continue;
    if (entry.fractionReported === false && entry.unlimited !== true) continue;
    if (!isMeasurableQuotaEntry(entry)) continue;
    const trimmed = key.trim();
    exact.add(trimmed);
    bases.add(quotaWindowBase(trimmed));
    aliases.add(canonicalWindowAlias(trimmed));
  }

  return (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return false;
    return (
      exact.has(trimmed) ||
      bases.has(quotaWindowBase(trimmed)) ||
      aliases.has(canonicalWindowAlias(trimmed))
    );
  };
}

function areConfiguredThresholdsCovered(
  thresholds: unknown,
  isCovered: (name: string) => boolean
): boolean {
  if (!isRecord(thresholds)) return true;
  for (const [windowKey, threshold] of Object.entries(thresholds)) {
    if (typeof threshold !== "number" || !Number.isFinite(threshold)) continue;
    if (!isCovered(windowKey)) return false;
  }
  return true;
}

function hasRequiredWindowEvidence(
  connection: ProviderConnectionLike,
  usage: JsonRecord,
  quotas: JsonRecord,
  blockingWindowName: string | null,
  policy: QuotaPreflightPolicy,
  quotaUnlimited: boolean
): boolean {
  if (quotaUnlimited) return true;
  if (isCompleteUsageReading(usage)) return true;

  const isCovered = buildWindowCoverageChecker(quotas);
  if (blockingWindowName && !isCovered(blockingWindowName)) {
    return false;
  }
  if (!areConfiguredThresholdsCovered(connection.quotaWindowThresholds, isCovered)) {
    return false;
  }
  const providerDefaults = policy.providerWindowDefaults?.[connection.provider];
  return areConfiguredThresholdsCovered(providerDefaults, isCovered);
}

/**
 * Drop already-elapsed `resetAt` timestamps before recovery cutoff evaluation so a
 * window that still reports 0% remaining cannot pass solely via `resetAt <= now`.
 */
function stripElapsedResetAt(quota: QuotaInfo, nowMs: number): QuotaInfo {
  const clearIfElapsed = (resetAt: string | null | undefined): string | null => {
    if (!resetAt) return null;
    const ms = Date.parse(resetAt);
    return Number.isFinite(ms) && ms <= nowMs ? null : resetAt;
  };
  const windows = quota.windows
    ? Object.fromEntries(
        Object.entries(quota.windows).map(([name, info]) => [
          name,
          { ...info, resetAt: clearIfElapsed(info.resetAt) },
        ])
      )
    : undefined;
  return {
    ...quota,
    resetAt: clearIfElapsed(quota.resetAt),
    ...(windows ? { windows } : {}),
  };
}

function resolveRecoveryEffectiveModel(
  provider: string,
  requestedModel: string | null,
  windowName: string | null
): string | null {
  if (requestedModel) return requestedModel;
  if (provider === "openrouter" && (windowName === "free_daily" || windowName === "free_rpm")) {
    return "openrouter/free:free";
  }
  return null;
}

function isEligiblePreflightRecoveryInput(
  connection: ProviderConnectionLike,
  usage: JsonRecord
): usage is JsonRecord & { quotas: JsonRecord } {
  if (connection.lastErrorSource !== "quota_preflight") return false;
  if (connection.lastErrorType && connection.lastErrorType !== "quota_exhausted") return false;
  if (!isRecord(usage) || usage._stale === true || Boolean(usage.message)) return false;
  if (!isRecord(usage.quotas) || Object.keys(usage.quotas).length === 0) return false;
  return !hasUnreportedBlockingWindow(usage.quotas);
}

function evaluatePreflightRecoveryDecision(
  connection: ProviderConnectionLike,
  quota: QuotaInfo,
  effectiveModel: string | null,
  policy: QuotaPreflightPolicy,
  nowMs: number
): boolean {
  if (quota.unlimited === true) return true;

  const sanitizedQuota = stripElapsedResetAt(quota, nowMs);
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
    : {
        resolveMinRemainingPercent: () => 0,
        isConfiguredCutoff: () => false,
      };

  // Deliberately omit `connectionId` from scope so a stale `isQuotaHealthy` mark
  // cannot bypass measured window cutoffs during recovery.
  const decision = evaluateQuotaCutoff(sanitizedQuota, thresholds, {
    provider: connection.provider,
    requestedModel: effectiveModel,
    providerSpecificData: connection.providerSpecificData,
  });
  return decision.proceed === true;
}

/**
 * Universal recovery predicate for local `quota_preflight` connection cooldowns
 * across ALL providers.
 *
 * Strictly scoped to `lastErrorSource === "quota_preflight"` — never touches hard
 * upstream 429 cooldowns (#11277, #17043), `extra_usage` policy blocks, terminal
 * statuses, or stale/partial snapshots.
 */
export function canRecoverQuotaPreflightCooldown(
  connection: ProviderConnectionLike,
  usage: JsonRecord,
  policy: QuotaPreflightPolicy,
  nowMs: number = Date.now()
): boolean {
  if (!isEligiblePreflightRecoveryInput(connection, usage)) return false;

  const { requestedModel, windowName } = extractQuotaPreflightErrorContext(connection.lastError);
  const effectiveModel = resolveRecoveryEffectiveModel(
    connection.provider,
    requestedModel,
    windowName
  );
  const quota = convertCachedUsageToQuotaInfo(
    connection.provider,
    usage as Parameters<typeof convertCachedUsageToQuotaInfo>[1],
    effectiveModel
  );
  if (!quota) return false;

  if (
    !hasRequiredWindowEvidence(
      connection,
      usage,
      usage.quotas,
      windowName,
      policy,
      quota.unlimited === true
    )
  ) {
    return false;
  }

  return evaluatePreflightRecoveryDecision(connection, quota, effectiveModel, policy, nowMs);
}

/**
 * Decide whether an active (future `rateLimitedUntil`) cooldown may be cleared by a
 * fresh quota poll. Local `quota_preflight` cooldowns are governed by the effective
 * cutoff policy (failing closed when the saved policy cannot be read); upstream 429s
 * keep the strict #11277 / #10534 / #17043 rules.
 */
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
    return {
      allowed: true,
      verifiedResetRecovery: helpers.observedReset(connection, usage),
    };
  }
  const syntheticRecoveryOverride =
    connection.lastErrorType === "quota_exhausted" &&
    connection.lastErrorSource !== "extra_usage" &&
    helpers.syntheticOutlived(usage);
  const observedResetOverride = helpers.observedReset(connection, usage);
  return {
    allowed: syntheticRecoveryOverride || observedResetOverride,
    verifiedResetRecovery: observedResetOverride,
  };
}

/**
 * Invalidate the provider's preflight quota cache after clearing a local
 * `quota_preflight` lock so the very next request reads fresh quota instead of
 * re-locking from a pre-recovery cached snapshot.
 */
export function invalidatePreflightQuotaCacheOnRecovery(
  provider: string | null | undefined,
  connectionId: string | null | undefined
): void {
  const normalizedProvider = typeof provider === "string" ? provider.trim() : "";
  const normalizedId = typeof connectionId === "string" ? connectionId.trim() : "";
  if (!normalizedProvider || !normalizedId) return;
  const invalidator = getQuotaCacheInvalidator(normalizedProvider);
  if (invalidator) invalidator(normalizedId);
  else invalidateGenericQuotaCache(normalizedProvider, normalizedId);
}
