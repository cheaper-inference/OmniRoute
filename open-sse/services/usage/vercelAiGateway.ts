/**
 * usage/vercelAiGateway.ts — Vercel AI Gateway credit balance.
 *
 * GET https://ai-gateway.vercel.sh/v1/credits
 *   200 { "balance": "95.50", "total_used": "4.50",
 *         "token_pass": { "remaining": "12.34", "resets_at": "<iso>" } | null }
 *   balance is remaining USD and does not include Token Pass credit.
 *   token_pass is null when the team has no pass. remaining "0" means the
 *   pass is spent; remaining null means the balance could not be read.
 *   401 — missing, invalid, or revoked key.
 *   402 — no positive credit balance.
 *
 * A zero balance is an unfunded account. It is not an authentication failure,
 * and a lifetime `total_used` is not a quota denominator.
 */

import { type UsageQuota } from "./quota.ts";
import { toRecord } from "./scalars.ts";
import { sanitizeErrorMessage } from "../../utils/error.ts";

const CREDITS_URL = "https://ai-gateway.vercel.sh/v1/credits";
const FETCH_TIMEOUT_MS = 8_000;
const AUTH_MESSAGE = "Vercel AI Gateway authentication failed. Check the API key.";
const UNFUNDED_MESSAGE =
  "Vercel AI Gateway connected. No credit allocation found (unfunded account).";

type TokenPassRead = {
  remaining: number | null;
  resetAt: string | null;
  unknown: boolean;
};

function parseUsd(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value !== "string" || !value.trim()) return null;
  const parsed = Number(value.trim());
  return Number.isFinite(parsed) ? parsed : null;
}

function readResetAt(value: unknown): string | null {
  if (typeof value !== "string" || !Number.isFinite(Date.parse(value))) return null;
  return value;
}

function readTokenPass(data: Record<string, unknown>): TokenPassRead {
  if (!Object.prototype.hasOwnProperty.call(data, "token_pass") || data.token_pass === null) {
    return { remaining: null, resetAt: null, unknown: false };
  }
  const pass = toRecord(data.token_pass);
  if (!Object.keys(pass).length) return { remaining: null, resetAt: null, unknown: true };
  const resetAt = readResetAt(pass.resets_at);
  if (!Object.prototype.hasOwnProperty.call(pass, "remaining") || pass.remaining === null) {
    return { remaining: null, resetAt, unknown: true };
  }
  const remaining = parseUsd(pass.remaining);
  if (remaining === null) return { remaining: null, resetAt, unknown: true };
  return { remaining, resetAt, unknown: false };
}

function creditQuota(displayName: string, remaining: number, resetAt: string | null): UsageQuota {
  const hasCredit = remaining > 0;
  return {
    used: 0,
    total: hasCredit ? remaining : 0,
    remaining,
    remainingPercentage: hasCredit ? 100 : 0,
    resetAt,
    unlimited: false,
    currency: "USD",
    displayName,
  };
}

function unfundedResult() {
  return {
    plan: "Pay-as-you-go",
    message: UNFUNDED_MESSAGE,
    quotas: { balance: creditQuota("No credit allocation", 0, null) },
  };
}

function isUnfunded(status: number, balance: number | null, pass: TokenPassRead): boolean {
  if (status === 402) return true;
  if (balance === null || balance > 0 || pass.unknown) return false;
  return pass.remaining === null || pass.remaining <= 0;
}

function creditsResult(balance: number | null, pass: TokenPassRead) {
  if (balance === null && pass.remaining === null) {
    return { message: "Vercel AI Gateway credits response did not include a balance." };
  }
  const quotas: Record<string, UsageQuota> = {};
  if (balance !== null) quotas.balance = creditQuota("Balance", Math.max(0, balance), null);
  if (pass.remaining !== null) {
    quotas.token_pass = creditQuota("Token pass", Math.max(0, pass.remaining), pass.resetAt);
  }
  return { plan: "Pay-as-you-go", quotas };
}

function shapeCredits(data: Record<string, unknown> | null, status: number) {
  const balance = data ? parseUsd(data.balance) : null;
  const pass: TokenPassRead = data
    ? readTokenPass(data)
    : { remaining: null, resetAt: null, unknown: false };
  if (isUnfunded(status, balance, pass)) return unfundedResult();
  if (pass.unknown && (balance === null || balance <= 0)) {
    return { message: "Vercel AI Gateway token pass balance could not be read." };
  }
  return creditsResult(balance, pass);
}

async function readJsonBody(response: Response): Promise<Record<string, unknown> | null> {
  const text = await response.text().catch(() => "");
  if (!text) return null;
  try {
    return toRecord(JSON.parse(text));
  } catch {
    return null;
  }
}

export async function getVercelAiGatewayUsage(apiKey: string) {
  const key = typeof apiKey === "string" ? apiKey.trim() : "";
  if (!key) return { message: "Vercel AI Gateway API key not available." };

  try {
    const response = await fetch(CREDITS_URL, {
      method: "GET",
      headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (response.status === 401) {
      await response.text().catch(() => "");
      return { message: AUTH_MESSAGE };
    }
    const data = await readJsonBody(response);
    if (response.status === 403) {
      return { message: "Vercel AI Gateway credits API error (403)" };
    }
    if (!response.ok && response.status !== 402) {
      return { message: `Vercel AI Gateway credits API error (${response.status})` };
    }
    return shapeCredits(data, response.status);
  } catch (error) {
    return {
      message: `Vercel AI Gateway error: ${sanitizeErrorMessage(
        error instanceof Error ? error.message : String(error)
      )}`,
    };
  }
}
