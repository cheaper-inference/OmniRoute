/**
 * usage/runcomputer.ts — RunComputer prepaid wallet balance (IDR).
 *
 * GET https://api.runcomputer.id/v1/credits   (Authorization: Bearer <key>)
 *   documented at https://runcomputer.id/docs
 *
 *   200 { data: { currency: "IDR", total_credits: <num>, total_usage: <num> } }
 *        total_credits is the wallet's lifetime top-up, total_usage what has been
 *        spent from it, so remaining = total_credits - total_usage.
 *   401 — missing, invalid, or revoked key.
 *   402 — balance too low / budget exhausted.
 *   403 — behind Cloudflare, which answered error 1010 to non-browser
 *         User-Agents before the request reached the API (observed live
 *         2026-12-19; re-probed 2026-12-31 and the block is no longer
 *         active — a bare fetcher UA now passes). This fetcher still sends
 *         a browser-shaped User-Agent as insurance, and a 403 that carries
 *         the Cloudflare signature is reported as that block, not as a bad key.
 *
 * The wallet is pay-as-you-go in IDR and never expires, so there is no reset
 * window. A zero wallet is an unfunded account, not an authentication failure.
 */

import { sanitizeErrorMessage } from "../../utils/error.ts";
import { toRecord } from "./scalars.ts";
import { type UsageQuota } from "./quota.ts";

const CREDITS_URL = "https://api.runcomputer.id/v1/credits";
const FETCH_TIMEOUT_MS = 10_000;
/** Cloudflare error 1010 rejects the request by User-Agent, so send a browser-shaped one. */
const USER_AGENT = "OmniRoute/1.0 (+https://omniroute.online)";
const AUTH_MESSAGE =
  "RunComputer connected. The API key was rejected — reconnect or rotate the key.";
const EMPTY_KEY_MESSAGE = "RunComputer API key not available.";
const UNFUNDED_MESSAGE = "RunComputer wallet is unfunded (zero balance). Top up to use the API.";
const MISSING_MESSAGE = "RunComputer usage response did not include a wallet balance.";
const CLOUDFLARE_MESSAGE =
  "RunComputer usage request was blocked by Cloudflare (error 1010), likely User-Agent based.";
const DISPLAY_NAME = "Wallet balance (IDR)";

type JsonRecord = Record<string, unknown>;

/**
 * Cloudflare names its error code two ways: a text/HTML body ("Error code: 1010")
 * and JSON with a quoted property name — `{"code":1010}` or
 * `{"error":{"code":1010}}` — where the quote sits between the key and the colon
 * and a text pattern for `code: 1010` never matches. Parse the structured fields
 * first, keep the text patterns as the fallback for non-JSON bodies.
 */
function hasCloudflareErrorCode(body: string): boolean {
  const parsed = parseBody(body);
  if (
    parsed &&
    [parsed.code, toRecord(parsed.error).code].some((code) => String(code) === "1010")
  ) {
    return true;
  }
  return /(?:error\s*code|error|code)\s*[:=]?\s*["']?1010(?![0-9])/i.test(body);
}

/**
 * A 403 is the Cloudflare edge, not the API, when the challenge header is present
 * or the body carries an explicit 1010 error-code context. A bare /1010/ match is
 * not enough — an incidental 1010 inside a request id would flip the diagnosis.
 */
function isCloudflareBlock(response: Response, body: string): boolean {
  if (response.headers.get("cf-mitigated")) return true;
  if (hasCloudflareErrorCode(body)) return true;
  return /cloudflare/i.test(body) && /(?:attention required|cf-error|challenge)/i.test(body);
}

function parseBody(text: string): JsonRecord | null {
  if (!text) return null;
  try {
    return toRecord(JSON.parse(text));
  } catch {
    return null;
  }
}

/**
 * Both documented wallet fields must be present. Accepting one and defaulting the other
 * fabricates a number: a missing total_usage reads as "nothing spent" (used:0, 100% left)
 * and a missing total_credits reads as an unfunded wallet.
 */
function hasWalletFields(
  data: JsonRecord
): data is JsonRecord & { total_credits: number; total_usage: number } {
  return (
    typeof data.total_credits === "number" &&
    Number.isFinite(data.total_credits) &&
    typeof data.total_usage === "number" &&
    Number.isFinite(data.total_usage)
  );
}

function shapeUsage(payload: JsonRecord | null) {
  const data = toRecord(payload?.data);
  if (!payload || !hasWalletFields(data)) return { message: MISSING_MESSAGE };

  // The wallet is prepaid: remaining is the monetary balance left. A lifetime
  // total_credits is not a quota denominator (same precedent as Vercel AI
  // Gateway creditQuota), so a funded wallet is always 100% remaining and an
  // empty/overdrawn one is 0% — never ~2% just because lifetime spend is high.
  const remaining = Math.max(0, data.total_credits - data.total_usage);
  const hasCredit = remaining > 0;
  const quota: UsageQuota = {
    used: 0,
    total: hasCredit ? remaining : 0,
    remaining,
    remainingPercentage: hasCredit ? 100 : 0,
    resetAt: null,
    unlimited: false,
    currency: "IDR",
    displayName: DISPLAY_NAME,
  };
  if (hasCredit) return { plan: "Pay-as-you-go", quotas: { balance: quota } };
  return {
    plan: "Pay-as-you-go",
    message: UNFUNDED_MESSAGE,
    quotas: { balance: quota },
  };
}

export async function getRuncomputerUsage(apiKey: string | undefined) {
  const key = typeof apiKey === "string" ? apiKey.trim() : "";
  if (!key) return { message: EMPTY_KEY_MESSAGE };

  try {
    const response = await fetch(CREDITS_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${key}`,
        Accept: "application/json",
        "User-Agent": USER_AGENT,
      },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    const body = await response.text().catch(() => "");
    if (response.status === 401) return { message: AUTH_MESSAGE };
    if (response.status === 403) {
      return { message: isCloudflareBlock(response, body) ? CLOUDFLARE_MESSAGE : AUTH_MESSAGE };
    }
    if (!response.ok) return { message: `RunComputer usage API returned HTTP ${response.status}.` };
    return shapeUsage(parseBody(body));
  } catch (error) {
    return {
      message: `RunComputer usage error: ${sanitizeErrorMessage(
        error instanceof Error ? error.message : String(error)
      )}`,
    };
  }
}
