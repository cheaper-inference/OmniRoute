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

type WindowVerdict = "skip" | "spent" | "fail-open";

/** Evaluate a single quota window for the still-exhausted check. */
function evaluateWindow(window: unknown, nowMs: number): WindowVerdict {
  if (!isRecord(window)) return "skip";
  if (isDisplayOnlyQuota(window)) return "skip";
  if (window.unlimited === true) return "fail-open";
  const remaining = reportedRemaining(window);
  if (remaining === null) return "skip";
  if (remaining > 0) return "fail-open";
  const resetMs = typeof window.resetAt === "string" ? Date.parse(window.resetAt) : Number.NaN;
  if (!Number.isFinite(resetMs) || resetMs <= nowMs) return "fail-open";
  return "spent";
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
    const verdict = evaluateWindow(window, nowMs);
    if (verdict === "fail-open") return false;
    if (verdict === "spent") spentWindows++;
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
