/**
 * usage/nanogpt.ts — NanoGPT usage fetcher.
 *
 * Extracted from services/usage.ts (god-file decomposition): the NanoGPT family —
 * the subscription usage-API config and the getNanoGptUsage fetcher that reads
 * daily/weekly token + daily image limits for PRO accounts. Depends only on the
 * sibling scalar/quota leaves — no host coupling — so it lives as a co-located
 * provider leaf. usage.ts imports getNanoGptUsage (dispatcher). Behavior-preserving move.
 */

import { toRecord, toNumber, clampPercentage } from "./scalars.ts";
import { type UsageQuota, parseResetTime } from "./quota.ts";

const NANOGPT_CONFIG = {
  usageUrl: "https://nano-gpt.com/api/subscription/v1/usage",
};

function readQuota(value: unknown): UsageQuota | null {
  const quota = toRecord(value);
  if (quota.remaining === undefined) return null;
  const used = toNumber(quota.used, 0);
  const remaining = toNumber(quota.remaining, 0);
  return {
    used,
    total: used + remaining,
    remaining,
    remainingPercentage: clampPercentage(100 - toNumber(quota.percentUsed, 0) * 100),
    resetAt: parseResetTime(quota.resetAt),
    unlimited: false,
  };
}

/**
 * NanoGPT Usage
 * Fetches subscription-level quota from the NanoGPT API.
 * Returns daily/weekly token limits and daily image limits for PRO accounts.
 */
export async function getNanoGptUsage(apiKey: string) {
  if (!apiKey) {
    return { message: "NanoGPT API key not available. Add a key to view usage." };
  }

  try {
    const res = await fetch(NANOGPT_CONFIG.usageUrl, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });

    if (!res.ok) {
      if (res.status === 401) return { message: "Invalid NanoGPT API key." };
      return { message: `NanoGPT quota API error (${res.status})` };
    }

    const data = toRecord(await res.json());
    const quotas: Record<string, UsageQuota> = {};

    if (!data.active) return { plan: "FREE", quotas };
    const plan = "PRO";
    const daily = toRecord(data.dailyInputTokens);
    const weekly = daily.resetAt ? null : readQuota(data.weeklyInputTokens);
    const tokens = weekly ?? readQuota(daily);
    if (tokens) quotas[weekly ? "Weekly Tokens" : "Daily Tokens"] = tokens;

    const images = readQuota(data.dailyImages);
    if (images) quotas["Daily Images"] = images;

    if (Object.keys(quotas).length === 0) {
      return { plan, message: "NanoGPT connected, but no active limits found." };
    }

    return { plan, quotas };
  } catch (error) {
    return { message: `NanoGPT connected. Unable to fetch usage: ${(error as Error).message}` };
  }
}
