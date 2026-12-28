/**
 * usage/mistral.ts — Mistral budget + plan fetcher.
 *
 *   GET https://api.mistral.ai/v1/billing/budget   (Bearer API key)
 *     → { vibe_budget?, api_budget?, usage_percentage, initial_budget, currency, reset_at }
 *   GET https://console.mistral.ai/api/vibe/whoami (Bearer API key)
 *     → { plan_type: "CHAT"|"API", plan_name: "FREE"|"INDIVIDUAL"|"EDU"|"TEAM", ... }
 *
 *   GET https://api.mistral.ai/v1/billing/subscription   (Bearer API key)
 *     → { plan_name, payg_enabled, vibe_payg_enabled, enterprise }
 *
 * plan_type CHAT enforces `vibe_budget`; API enforces `api_budget`.
 *
 * A `mistral-vibe` connection adds its transport to that rule: a plain API call
 * bills `api_budget` whatever the plan. Only Mistral's own harness (ACP), or an
 * HTTP call stamped as coming from it, spends the Vibe month of a plan key.
 *
 * With pay-as-you-go, Mistral keeps serving after the included budget is used up, for money.
 * A connection that opts in (`allowPaidCredits`) is then not blocked by that budget (#24539).
 */

import {
  readMistralVibeTransportMode,
  type MistralVibeTransportMode,
} from "../../config/mistralVibe.ts";
import { isVibeCallSourceAttributionOn } from "../../executors/mistral-vibe/httpTransport.ts";
import { toRecord, toNumber, roundCurrency } from "./scalars.ts";
import { parseResetTime, type UsageQuota } from "./quota.ts";

/** How a `mistral-vibe` connection reaches Mistral, as far as billing goes. */
export type MistralVibeBilling = {
  transport: MistralVibeTransportMode;
  /** Both `call_source` switches are on (connection opt-in and feature flag). */
  callSourceAttribution: boolean;
};

export function readMistralVibeBilling(providerSpecificData: unknown): MistralVibeBilling {
  return {
    transport: readMistralVibeTransportMode(providerSpecificData),
    callSourceAttribution: isVibeCallSourceAttributionOn(providerSpecificData),
  };
}

/** True when every request of the connection is a plain API call. */
function billsApiBudgetOnly(planType: string, billing?: MistralVibeBilling): boolean {
  if (billing?.transport !== "http") return false;
  if (!billing.callSourceAttribution) return true;
  // Attribution stamps a Vibe plan key only. With the plan unknown, assert
  // neither budget: the executor decides from a plan it may still have cached.
  return planType.length > 0 && planType !== "chat";
}

const MISTRAL_BUDGET_URL = "https://api.mistral.ai/v1/billing/budget";
const MISTRAL_SUBSCRIPTION_URL = "https://api.mistral.ai/v1/billing/subscription";
const MISTRAL_WHOAMI_URL = "https://console.mistral.ai/api/vibe/whoami";
const FETCH_TIMEOUT_MS = 8_000;

const PLAN_LABELS: Record<string, string> = {
  FREE: "Free",
  INDIVIDUAL: "Pro",
  EDU: "Student",
  TEAM: "Team",
  API: "Studio",
};

export async function fetchJson(
  url: string,
  apiKey: string
): Promise<Record<string, unknown> | null> {
  try {
    if (new URL(url).protocol !== "https:") return null;
    const res = await fetch(url, {
      method: "GET",
      headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    return toRecord(await res.json());
  } catch {
    return null;
  }
}

function buildQuota(label: string, raw: unknown, payAsYouGo: boolean): UsageQuota | null {
  const budget = toRecord(raw);
  if (!Object.keys(budget).length) return null;
  const pct = Math.min(100, Math.max(0, toNumber(budget.usage_percentage, 0)));
  const total = Math.max(0, toNumber(budget.initial_budget, 0));
  const used = roundCurrency((total * pct) / 100);
  const remaining = roundCurrency(total - used);
  const currency = typeof budget.currency === "string" ? budget.currency : "USD";
  return {
    used,
    total,
    remaining,
    remainingPercentage: 100 - pct,
    resetAt: parseResetTime(budget.reset_at),
    unlimited: false,
    currency,
    displayName: `${label}: ${total} ${currency}${payAsYouGo ? " + pay-as-you-go" : ""}`,
    // Still shown, but the quota cache must not block the connection on it.
    ...(payAsYouGo ? { fractionReported: false } : {}),
  };
}

function parsePlan(whoami: Record<string, unknown> | null) {
  const planType =
    typeof whoami?.plan_type === "string" ? whoami.plan_type.trim().toLowerCase() : "";
  const planName = typeof whoami?.plan_name === "string" ? whoami.plan_name.toUpperCase() : "";
  const plan = planType === "api" ? PLAN_LABELS.API : (PLAN_LABELS[planName] ?? (planName || null));
  return { planType, plan };
}

export async function getMistralUsage(
  apiKey: string,
  billing?: MistralVibeBilling,
  allowPaidUsage = false
) {
  if (!apiKey) {
    return { message: "Mistral API key not available. Add a key to view usage." };
  }

  const [budget, whoami, subscription] = await Promise.all([
    fetchJson(MISTRAL_BUDGET_URL, apiKey),
    fetchJson(MISTRAL_WHOAMI_URL, apiKey),
    allowPaidUsage ? fetchJson(MISTRAL_SUBSCRIPTION_URL, apiKey) : null,
  ]);

  if (!budget) {
    return { message: "Mistral connected. Unable to fetch budget from /v1/billing/budget." };
  }

  const { planType, plan } = parsePlan(whoami);

  const apiOnly = billsApiBudgetOnly(planType, billing);
  const showVibe = !apiOnly && planType.length > 0 && planType !== "api";
  const showApi = apiOnly || (planType.length > 0 && planType !== "chat");

  const quotas: Record<string, UsageQuota> = {};
  if (showVibe) {
    const q = buildQuota(
      "Vibe Budget",
      budget.vibe_budget,
      subscription?.vibe_payg_enabled === true
    );
    if (q) quotas["Vibe Budget"] = q;
  }
  if (showApi) {
    const q = buildQuota("API Budget", budget.api_budget, subscription?.payg_enabled === true);
    if (q) quotas["API Budget"] = q;
  }

  return { plan, quotas };
}
