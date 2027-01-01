/**
 * usage/openkodo.ts — OpenKodo plan allowance + 5h/7d rolling windows.
 *
 * GET https://api.openkodo.ai/api/plugin/usage   (Bearer, 60 req/min, ~10s cache)
 *   documented at https://openkodo.ai/docs/api#subscription-usage-for-quota-plugins
 *
 *   200 { plan: "Go", plan_code: "go",
 *         credits_included_micros, credits_remaining_micros,
 *         credits_per_5h_micros, cost_5h_micros,
 *         credits_per_week_micros, cost_7d_micros,
 *         resets_5h_at, resets_7d_at, period_end (ISO),
 *         plan_used_pct, window_5h_used_pct, window_7d_used_pct, usage: {...} }
 *   401/403 — key missing, invalid, or revoked.
 *
 * The *_micros fields are plan credits in micro-units (1,000,000 = $1 of plan
 * allowance), NOT a dollar balance. The docs state the 5h/7d windows and their
 * percentages are the source of truth, so the micro-credits are surfaced raw
 * as integers with no currency unit attached; the *_pct fields are
 * informational and never fabricate a quota on their own.
 */

import { sanitizeErrorMessage } from "../../utils/error.ts";
import { clampPercentage, toNumber, toRecord } from "./scalars.ts";
import { parseResetTime, type UsageQuota } from "./quota.ts";

const USAGE_URL = "https://api.openkodo.ai/api/plugin/usage";
const FETCH_TIMEOUT_MS = 10_000;
const AUTH_MESSAGE = "OpenKodo connected. The API key was rejected — reconnect or rotate the key.";
const EMPTY_KEY_MESSAGE = "OpenKodo API key not available.";

type JsonRecord = Record<string, unknown>;

function microQuota(
  usedValue: unknown,
  totalValue: unknown,
  remainingValue: unknown,
  resetValue: unknown,
  usedPctValue: unknown,
  displayName: string
): UsageQuota | null {
  const total = Math.max(0, toNumber(totalValue, 0));
  if (total <= 0) return null;
  const used = Math.min(Math.max(0, toNumber(usedValue, 0)), total);
  const remaining = Math.min(Math.max(0, toNumber(remainingValue, total - used)), total);
  return {
    used,
    total,
    remaining,
    remainingPercentage: remainingPercentageFor(usedPctValue, remaining, total),
    resetAt: parseResetTime(resetValue),
    unlimited: false,
    displayName,
  };
}

/**
 * The upstream `*_used_pct` fields are the documented source of truth (0-100,
 * used percentage); the codebase contract for `remainingPercentage` is the
 * leftover share of the window (see percentUsedForQuota: used = 100 - remaining).
 * Absent or non-numeric pct → fall back to the micro-credit ratio.
 */
function remainingPercentageFor(usedPctValue: unknown, remaining: number, total: number): number {
  const usedPct = toNumber(usedPctValue, Number.NaN);
  if (Number.isFinite(usedPct)) return clampPercentage(100 - usedPct);
  return clampPercentage((remaining / total) * 100);
}

function readPlanQuota(data: JsonRecord): UsageQuota | null {
  const total = Math.max(0, toNumber(data.credits_included_micros, 0));
  if (total <= 0) return null;
  const remaining = toNumber(data.credits_remaining_micros, total);
  // used follows from the plan allowance left under the included cap; the
  // 5h/7d windows are shares of that same allowance.
  return microQuota(
    total - Math.min(Math.max(0, remaining), total),
    total,
    remaining,
    data.period_end,
    data.plan_used_pct,
    "Plan allowance (micro-credit units; 1,000,000 = $1 of plan allowance)"
  );
}

function readWindowQuota(
  usedValue: unknown,
  totalValue: unknown,
  resetValue: unknown,
  usedPctValue: unknown,
  displayName: string
): UsageQuota | null {
  const total = Math.max(0, toNumber(totalValue, 0));
  if (total <= 0) return null;
  const used = toNumber(usedValue, 0);
  return microQuota(
    used,
    total,
    total - Math.min(Math.max(0, used), total),
    resetValue,
    usedPctValue,
    displayName
  );
}

function planLabel(data: JsonRecord): string {
  const plan = typeof data.plan === "string" ? data.plan.trim() : "";
  return plan ? `OpenKodo · ${plan}` : "OpenKodo";
}

function shapeUsage(data: JsonRecord) {
  const quotas: Record<string, UsageQuota> = {};
  const plan = readPlanQuota(data);
  if (plan) quotas.plan = plan;
  const fiveHour = readWindowQuota(
    data.cost_5h_micros,
    data.credits_per_5h_micros,
    data.resets_5h_at,
    data.window_5h_used_pct,
    "5-hour window (micro-credits, 1e6 = $1 plan allowance)"
  );
  if (fiveHour) quotas.five_hour = fiveHour;
  const weekly = readWindowQuota(
    data.cost_7d_micros,
    data.credits_per_week_micros,
    data.resets_7d_at,
    data.window_7d_used_pct,
    "7-day window (micro-credits, 1e6 = $1 plan allowance)"
  );
  if (weekly) quotas.weekly = weekly;
  if (!Object.keys(quotas).length) {
    return { message: "OpenKodo usage response did not include any plan windows." };
  }
  return { plan: planLabel(data), quotas };
}

async function readJsonBody(response: Response): Promise<JsonRecord | null> {
  const text = await response.text().catch(() => "");
  if (!text) return null;
  try {
    return toRecord(JSON.parse(text));
  } catch {
    return null;
  }
}

export async function getOpenkodoUsage(apiKey: string) {
  const key = typeof apiKey === "string" ? apiKey.trim() : "";
  if (!key) return { message: EMPTY_KEY_MESSAGE };

  try {
    const response = await fetch(USAGE_URL, {
      method: "GET",
      headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (response.status === 401 || response.status === 403) {
      await response.text().catch(() => "");
      return { message: AUTH_MESSAGE };
    }
    const data = await readJsonBody(response);
    if (!response.ok) {
      return { message: `OpenKodo usage API returned HTTP ${response.status}.` };
    }
    return shapeUsage(data ?? {});
  } catch (error) {
    return {
      message: `OpenKodo usage error: ${sanitizeErrorMessage(
        error instanceof Error ? error.message : String(error)
      )}`,
    };
  }
}
