/**
 * usage/openadapter.ts — OpenAdapter plan quota (GET /v1/usage).
 *
 * Same bearer key as chat. `limits` carries one entry per rolling window as
 * `{ percent, remaining_percent, resets_at }`, with no absolute request counts.
 *
 * The 5h / 7d / 30d caps feed routing. `day` looks like the Free plan's daily
 * allowance, which the docs mention without describing the field, so it is shown
 * on the dashboard but never gates an account.
 */
import { isUrlHost } from "../../utils/urlHost.ts";
import { fetchWithConnectionProxy } from "../connectionProxyFetch.ts";
import { parseResetTime, type UsageQuota } from "./quota.ts";
import { clampPercentage, toNumber, toRecord, toTitleCase } from "./scalars.ts";

const API_HOST = "api.openadapter.in";
const USAGE_URL = `https://${API_HOST}/v1/usage`;
const PLAN = "OpenAdapter";

type QuotaDisplay = Pick<UsageQuota, "displayName" | "displayOnly">;

/** Upstream window key → canonical quota key read by the reset and expiry strategies. */
const WINDOWS: Array<{ upstream: string; key: string; display: QuotaDisplay }> = [
  { upstream: "5h", key: "session", display: { displayName: "5-hour window" } },
  { upstream: "day", key: "daily", display: { displayName: "Daily window", displayOnly: true } },
  { upstream: "week", key: "weekly", display: { displayName: "Weekly window" } },
  { upstream: "month", key: "monthly", display: { displayName: "Monthly window" } },
];

function usesCustomHost(providerSpecificData?: Record<string, unknown>): boolean {
  const baseUrl = providerSpecificData?.baseUrl;
  return typeof baseUrl === "string" && baseUrl.trim() !== "" && !isUrlHost(baseUrl, API_HOST);
}

function parseWindow(value: unknown, display: QuotaDisplay): UsageQuota | null {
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
    isPercentageOnly: true,
    ...display,
  };
}

function parseOpenadapterQuotas(payload: unknown): Record<string, UsageQuota> {
  const limits = toRecord(toRecord(payload).limits);
  const quotas: Record<string, UsageQuota> = {};
  for (const { upstream, key, display } of WINDOWS) {
    const quota = parseWindow(limits[upstream], display);
    if (quota) quotas[key] = quota;
  }
  return quotas;
}

function planLabel(payload: unknown): string {
  const slug = toRecord(toRecord(payload).plan).slug;
  return typeof slug === "string" && slug.trim() ? `${PLAN} ${toTitleCase(slug)}` : PLAN;
}

export async function getOpenadapterUsage(
  apiKey?: string,
  connectionId?: string,
  providerSpecificData?: Record<string, unknown>
) {
  const key = apiKey?.trim();
  if (!key) return { plan: PLAN, message: "OpenAdapter API key not available." };
  // The key belongs to the configured host, so it must not be sent to OpenAdapter.
  if (usesCustomHost(providerSpecificData)) {
    return { plan: PLAN, message: "OpenAdapter usage is not available for a custom base URL." };
  }

  const init: RequestInit = {
    headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
    redirect: "error",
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
    // Network, timeout and parse failures mean "quota unknown", never "exhausted".
    return { plan: PLAN, message: "OpenAdapter usage request failed." };
  }
}
