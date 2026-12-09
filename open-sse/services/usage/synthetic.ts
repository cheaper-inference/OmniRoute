import { fetchWithConnectionProxy } from "../connectionProxyFetch.ts";
import { createQuotaFromUsage, type UsageQuota } from "./quota.ts";
import { clampPercentage, toNumber, toRecord } from "./scalars.ts";

const QUOTAS_URL = "https://api.synthetic.new/v2/quotas";
const PLAN = "Synthetic";

function parseWeeklyQuota(value: unknown): UsageQuota | null {
  const raw = toNumber(toRecord(value).percentRemaining, Number.NaN);
  if (!Number.isFinite(raw)) return null;

  const remaining = clampPercentage(raw);
  return {
    used: Math.round((100 - remaining) * 100) / 100,
    total: 100,
    remaining,
    remainingPercentage: remaining,
    // nextRegenAt replenishes a fraction of the credits. A full reset time is unknown.
    resetAt: null,
    unlimited: false,
    displayName: "Weekly credits",
    isPercentageOnly: true,
  };
}

function parseSyntheticQuotas(payload: unknown): Record<string, UsageQuota> | null {
  const data = toRecord(payload);
  const weekly = parseWeeklyQuota(data.planWeeklyLimit) ?? parseWeeklyQuota(data.weeklyTokenLimit);
  if (weekly) return { weekly };

  const subscription = toRecord(data.subscription);
  const requests = createQuotaFromUsage(
    subscription.requests,
    subscription.limit,
    subscription.renewsAt
  );
  return requests.total > 0 ? { requests: { ...requests, displayName: "Requests" } } : null;
}

export async function getSyntheticUsage(apiKey?: string, connectionId?: string) {
  const key = apiKey?.trim();
  if (!key) return { plan: PLAN, message: "Synthetic API key not available." };

  const init: RequestInit = {
    headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
  };

  try {
    const response = connectionId
      ? await fetchWithConnectionProxy(connectionId, QUOTAS_URL, init)
      : await fetch(QUOTAS_URL, init);
    if (!response) return { plan: PLAN, message: "Synthetic quota request failed." };
    if (response.status === 401 || response.status === 403) {
      return { plan: PLAN, message: "Synthetic rejected the API key." };
    }
    if (!response.ok) {
      return { plan: PLAN, message: `Synthetic quota request returned HTTP ${response.status}.` };
    }

    const quotas = parseSyntheticQuotas(await response.json());
    return quotas
      ? { plan: PLAN, quotas }
      : { plan: PLAN, message: "Synthetic did not report any quota for this key." };
  } catch {
    return { plan: PLAN, message: "Synthetic quota request failed." };
  }
}
