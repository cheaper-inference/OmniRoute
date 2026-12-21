import { getProviderLimitsCache, type ProviderLimitsCacheEntry } from "@/lib/db/providerLimits";
import { isDisplayOnlyQuota } from "@omniroute/open-sse/services/usage/quota.ts";

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function reportedRemaining(window: JsonRecord): number | null {
  if (typeof window.remaining === "number") return window.remaining;
  return typeof window.remainingPercentage === "number" ? window.remainingPercentage : null;
}

/**
 * True when a quota poll shows every reported window spent and each spent window carries a
 * reset that is still ahead. Anything weaker fails open (returns false): no poll, a window
 * with balance left, an unlimited window, or a spent window whose reset is missing or past.
 */
export function quotaStillExhausted(
  entry: ProviderLimitsCacheEntry | null | undefined,
  nowMs: number = Date.now()
): boolean {
  const quotas = entry?.quotas;
  if (!isRecord(quotas)) return false;
  let spentWindows = 0;
  for (const window of Object.values(quotas)) {
    if (!isRecord(window)) continue;
    if (isDisplayOnlyQuota(window)) continue;
    if (window.unlimited === true) return false;
    const remaining = reportedRemaining(window);
    if (remaining === null) continue;
    if (remaining > 0) return false;
    const resetMs = typeof window.resetAt === "string" ? Date.parse(window.resetAt) : Number.NaN;
    if (!Number.isFinite(resetMs) || resetMs <= nowMs) return false;
    spentWindows++;
  }
  return spentWindows > 0;
}

/**
 * Whether the connection's last provider-limits poll still reports its balance as spent.
 * A cache read failure fails open, so the refresh keeps clearing the mark as it did before.
 */
export function isQuotaStillReportedExhausted(
  connectionId: string,
  nowMs: number = Date.now()
): boolean {
  try {
    return quotaStillExhausted(getProviderLimitsCache(connectionId), nowMs);
  } catch (error) {
    console.warn(
      `[TokenHealth] Could not read the quota cache for ${connectionId.slice(0, 8)}:`,
      error instanceof Error ? error.message : String(error)
    );
    return false;
  }
}
