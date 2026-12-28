// API contract: https://github.com/speker/evren-sdk/blob/87f0083ecc1f10f6e8dad98dc33cdb6a1aa78df8/evren_sdk/llm_tasks.py
import { createQuotaFromUsage, parseResetTime, type UsageQuota } from "./quota.ts";

export const EVREN_QUOTA_URL = "https://evren-llmapi.ssyz.org.tr/v1/quota";
const PLAN = "EVREN";
const UNAVAILABLE = "EVREN did not report usable token quota counters.";

function count(value: unknown): number | null {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : null;
}

function quota(
  limitValue: unknown,
  usedValue: unknown,
  remainingValue: unknown,
  resetValue: unknown,
  name: string
): UsageQuota | null {
  const limit = count(limitValue);
  const used = count(usedValue);
  const remaining = count(remainingValue);
  if (!limit || (used === null && remaining === null)) return null;
  if (remaining !== null && remaining > limit) return null;
  if (used !== null && remaining !== null && Math.max(0, limit - used) !== remaining) {
    return null;
  }
  const resetAt = parseResetTime(resetValue);
  const result = createQuotaFromUsage(used ?? limit - remaining!, limit, resetAt);
  return {
    ...result,
    displayName: name,
    // Unknown reset cannot safely be used as a routing cutoff.
    ...(!resetAt ? { displayOnly: true } : {}),
  };
}

/** EVREN sometimes omits one token window. Omission alone is not recovery.
 * Keep the last measured, unexpired missing window; never carry concurrency.
 * The caller must supply observations only for the same credential.
 */
export function retainEvrenTokenWindows<T>(
  current: Record<string, T>,
  previous: Record<string, T> | null | undefined,
  now = Date.now()
): Record<string, T> {
  const next = { ...current };
  for (const name of ["daily", "session"]) {
    const old = previous?.[name];
    if (!old || typeof old !== "object") continue;
    const row = old as { resetAt?: unknown; displayOnly?: unknown; fractionReported?: unknown };
    if (
      !Object.hasOwn(next, name) &&
      row.displayOnly !== true &&
      row.fractionReported !== false &&
      typeof row.resetAt === "string" &&
      Date.parse(row.resetAt) > now
    ) {
      next[name] = old;
    }
  }
  return next;
}

export function formatEvrenUsage(report: unknown) {
  if (!report || typeof report !== "object" || Array.isArray(report)) {
    return { plan: PLAN, message: UNAVAILABLE };
  }
  const body = report as Record<string, unknown>;
  const quotas: Record<string, UsageQuota> = {};
  // Both windows are account-wide, including specialty models. Never multiply
  // the daily allowance by the number of models or API keys.
  const daily = quota(
    body.daily_limit_tokens,
    body.daily_used_tokens,
    body.daily_remaining_tokens,
    body.daily_reset_at,
    "Daily shared tokens"
  );
  const rolling = quota(
    body.cap,
    body.used_tokens,
    undefined,
    body.reset_at,
    "Rolling token window"
  );
  if (daily) quotas.daily = daily;
  if (rolling) quotas.session = rolling;
  // Concurrent requests are transient capacity, not exhausted spend.
  const concurrency = count(body.concurrency_limit);
  const active = count(body.concurrent_requests);
  if (concurrency && active !== null) {
    quotas.concurrency = {
      ...createQuotaFromUsage(active, concurrency, null),
      displayName: "Concurrent requests",
      displayOnly: true,
    };
  }
  if (Object.keys(quotas).length === 0) return { plan: PLAN, message: UNAVAILABLE };
  // CR is not USD; omit balances rather than invent a conversion or total.
  return { plan: PLAN, quotas };
}

/** Read the account quota without sending or billing an inference request. */
export async function getEvrenUsage(apiKey: string) {
  if (!apiKey.trim()) return { plan: PLAN, message: "EVREN API key not available." };
  try {
    const response = await fetch(EVREN_QUOTA_URL, {
      headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" },
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      await response.body?.cancel().catch(() => {});
      return { plan: PLAN, message: `EVREN quota API error (${response.status}).` };
    }
    return formatEvrenUsage(await response.json());
  } catch {
    return { plan: PLAN, message: "EVREN quota API unavailable." };
  }
}
