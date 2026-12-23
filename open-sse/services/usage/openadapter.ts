/**
 * usage/openadapter.ts — OpenAdapter plan quota (GET /v1/usage).
 *
 * Same bearer key as chat. `limits` carries one entry per rolling window as
 * `{ percent, remaining_percent, resets_at }`, with no absolute request counts.
 *
 * Only the three documented caps (5h / 7d / 30d) are mapped. The payload also has
 * a `day` entry that the docs do not describe, so it is left out: an unexplained
 * window must not be able to mark an account as exhausted.
 */
import { fetchWithConnectionProxy } from "../connectionProxyFetch.ts";
import { parseResetTime, type UsageQuota } from "./quota.ts";
import { clampPercentage, toNumber, toRecord, toTitleCase } from "./scalars.ts";

const USAGE_URL = "https://api.openadapter.in/v1/usage";
const PLAN = "OpenAdapter";

/** Upstream window key → canonical quota key read by the reset and expiry strategies. */
const WINDOWS = [
  { upstream: "5h", key: "session", displayName: "5-hour window" },
  { upstream: "week", key: "weekly", displayName: "Weekly window" },
  { upstream: "month", key: "monthly", displayName: "Monthly window" },
] as const;

function parseWindow(value: unknown, displayName: string): UsageQuota | null {
  const window = toRecord(value);
  const used = toNumber(window.percent, Number.NaN);
  const raw = toNumber(window.remaining_percent, 100 - used);
  if (!Number.isFinite(raw)) return null;

  const remaining = clampPercentage(raw);
  return {
    used: 100 - remaining,
    total: 100,
    remaining,
    remainingPercentage: remaining,
    resetAt: parseResetTime(window.resets_at),
    unlimited: false,
    displayName,
    isPercentageOnly: true,
  };
}

function parseOpenadapterQuotas(payload: unknown): Record<string, UsageQuota> {
  const limits = toRecord(toRecord(payload).limits);
  const quotas: Record<string, UsageQuota> = {};
  for (const { upstream, key, displayName } of WINDOWS) {
    const quota = parseWindow(limits[upstream], displayName);
    if (quota) quotas[key] = quota;
  }
  return quotas;
}

function planLabel(payload: unknown): string {
  const slug = toRecord(toRecord(payload).plan).slug;
  return typeof slug === "string" && slug.trim() ? `${PLAN} ${toTitleCase(slug)}` : PLAN;
}

export async function getOpenadapterUsage(apiKey?: string, connectionId?: string) {
  const key = apiKey?.trim();
  if (!key) return { plan: PLAN, message: "OpenAdapter API key not available." };

  const init: RequestInit = {
    headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
  };

  try {
    const response = connectionId
      ? await fetchWithConnectionProxy(connectionId, USAGE_URL, init)
      : await fetch(USAGE_URL, init);
    if (!response) return { plan: PLAN, message: "OpenAdapter usage request failed." };
    if (!response.ok) {
      // Release the connection now instead of waiting for garbage collection.
      void response.body?.cancel().catch(() => {});
      const rejected = response.status === 401 || response.status === 403;
      return {
        plan: PLAN,
        message: rejected
          ? "OpenAdapter rejected the API key."
          : `OpenAdapter usage returned HTTP ${response.status}.`,
      };
    }

    const payload: unknown = await response.json();
    const quotas = parseOpenadapterQuotas(payload);
    const plan = planLabel(payload);
    return Object.keys(quotas).length > 0
      ? { plan, quotas }
      : { plan, message: "OpenAdapter did not report any quota window for this key." };
  } catch {
    // Network, timeout and parse failures mean "quota unknown"; routing stays fail-open.
    return { plan: PLAN, message: "OpenAdapter usage request failed." };
  }
}
