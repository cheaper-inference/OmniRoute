import type { UsageQuota } from "./quota.ts";

const BALANCE_URL = "https://api.cheaperinference.com/v1/account/balance";
const BALANCE_TIMEOUT_MS = 5_000;

type BalanceResult = { message: string } | { plan: "PAYG"; quotas: Record<string, UsageQuota> };

function isUsdBalance(value: unknown): value is { available_usd: number; reserved_usd: number } {
  if (!value || typeof value !== "object") return false;

  const balance = value as Record<string, unknown>;
  return (
    balance.currency === "USD" &&
    Number.isFinite(balance.available_usd) &&
    Number.isFinite(balance.reserved_usd)
  );
}

function usdCredit(remaining: number, hasAvailableBalance: boolean): UsageQuota {
  return {
    used: 0,
    total: 0,
    remaining,
    remainingPercentage: hasAvailableBalance ? 100 : 0,
    resetAt: null,
    unlimited: true,
    currency: "USD",
  };
}

export async function getCheaperInferenceUsage(apiKey: string): Promise<BalanceResult> {
  if (!apiKey) {
    return { message: "Add a Cheaper Inference API key to view its balance." };
  }

  const unavailable = { message: "Cheaper Inference balance is temporarily unavailable." };
  try {
    const response = await fetch(BALANCE_URL, {
      headers: { Authorization: `Bearer ${apiKey}` },
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(BALANCE_TIMEOUT_MS),
    });
    if (response.status === 403) {
      return { message: "Enable Read account data (account:read) for the Cheaper Inference API key." };
    }
    if (!response.ok) return unavailable;

    const balance: unknown = await response.json();
    if (!isUsdBalance(balance)) return unavailable;

    const hasAvailableBalance = balance.available_usd > 0;
    return {
      plan: "PAYG",
      quotas: {
        credits_usd: usdCredit(balance.available_usd, hasAvailableBalance),
        credits_reserved: usdCredit(balance.reserved_usd, hasAvailableBalance),
      },
    };
  } catch {
    return unavailable;
  }
}
