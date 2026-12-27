/**
 * usage/umans.ts — Umans AI wallet balance fetcher and host recognition.
 *
 * Umans Code runs inference on `api.code.umans.ai` and serves prepaid wallet
 * balances on the dashboard host (`https://app.umans.ai/api/v1/wallet/summary`)
 * using the same gateway API key as a Bearer token. Amounts are in USD cents
 * (fractional floats) and may be negative down to the wallet's negative floor.
 *
 * Kept free of Node/server imports so client components (`providerQuotaVisibility`)
 * can import the host helpers directly without pulling server graphs.
 */

import type { UsageQuota } from "./quota.ts";
import { roundCurrency, toNumber, toRecord } from "./scalars.ts";

export const UMANS_API_HOST = "api.code.umans.ai";
export const UMANS_WALLET_SUMMARY_URL = "https://app.umans.ai/api/v1/wallet/summary";

const FETCH_TIMEOUT_MS = 10_000;

/** True when `baseUrl` points at the Umans Code API host (`api.code.umans.ai`). */
export function isUmansBaseUrl(baseUrl: unknown): boolean {
  if (typeof baseUrl !== "string") return false;
  try {
    const url = new URL(baseUrl.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") return false;
    if (url.username !== "" || url.password !== "") return false;
    return url.hostname.toLowerCase().replace(/\.$/, "") === UMANS_API_HOST;
  } catch {
    // Malformed or relative URLs are not Umans endpoints.
    return false;
  }
}

/** True when a compatible connection's `providerSpecificData.baseUrl` targets Umans Code. */
export function isUmansQuotaConnection(connection: {
  provider?: string | null;
  providerSpecificData?: unknown;
}): boolean {
  const provider = typeof connection.provider === "string" ? connection.provider : "";
  if (!provider.startsWith("openai-compatible-") && !provider.startsWith("anthropic-compatible-")) {
    return false;
  }
  return isUmansBaseUrl(toRecord(connection.providerSpecificData).baseUrl);
}

/** Fetch the Umans wallet USD balance from `GET https://app.umans.ai/api/v1/wallet/summary`. */
export async function getUmansUsage(
  apiKey: string | undefined
): Promise<{ plan: string; quotas: Record<string, UsageQuota> } | { message: string }> {
  const key = typeof apiKey === "string" ? apiKey.trim() : "";
  if (!key) {
    return { message: "Umans API key not available. Add a key to view wallet balance." };
  }

  let response: Response;
  try {
    response = await fetch(UMANS_WALLET_SUMMARY_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${key}`,
        Accept: "application/json",
      },
      redirect: "manual",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
  } catch {
    // Network error or AbortSignal timeout — return a static sanitized message.
    return { message: "Umans wallet API unreachable." };
  }

  if (response.status === 401 || response.status === 403) {
    return { message: "Umans API key invalid or revoked." };
  }
  if (response.status === 404) {
    return { message: "No Umans wallet found for this API key." };
  }
  if (!response.ok) {
    return { message: `Umans wallet API error (${response.status}).` };
  }

  let data: Record<string, unknown>;
  try {
    data = toRecord(await response.json());
  } catch {
    // Non-JSON upstream error pages or truncated bodies degrade to a static message.
    return { message: "Umans wallet API returned invalid JSON." };
  }

  const balance = toRecord(data.balance);
  const balanceCents = toNumber(balance.balanceCents, Number.NaN);
  if (!Number.isFinite(balanceCents)) {
    return { message: "This Umans key does not expose wallet balance." };
  }

  const balanceUsd = roundCurrency(balanceCents / 100);
  const funded = balance.funded !== false;
  const owner = toRecord(data.wallet).owner;
  const plan = !funded ? "Unfunded" : owner === "organization" ? "Org Wallet" : "Wallet";

  return {
    plan,
    quotas: {
      balance: {
        used: 0,
        total: 0,
        remaining: balanceUsd,
        remainingPercentage: funded && balanceUsd > 0 ? 100 : 0,
        resetAt: null,
        unlimited: false,
        displayOnly: true,
        currency: "USD",
        displayName: "Wallet Balance",
      },
    },
  };
}
