/**
 * usage/runcrate.ts — Runcrate prepaid USD wallet balance.
 *
 * GET https://www.runcrate.ai/api/v1/billing/balance   (Bearer, ApiKeyAuth)
 *   documented in https://www.runcrate.ai/openapi.json — the spec overrides the
 *   server: the balance endpoint lives on the INFRASTRUCTURE host
 *   (www.runcrate.ai/api/v1), NOT on the inference host (api.runcrate.ai/v1).
 *
 *   200 { data: Balance } — the spec requires the `data` envelope (required: ["data"]),
 *       so the payload is nested, not flat:
 *       { data: { creditsBalance: number,         // available prepaid credit, USD
 *                 activeUsageCost: number,        // accruing cost of running instances/jobs
 *                 floating_balance_usd: number,   // creditsBalance net of running spend
 *                 burn_usd_per_hour: number,
 *                 runway_hours: number | null } }
 *   401/403 { error: { code, message, details? } } — code `unauthorized` when the
 *          rc_live_* key is missing, invalid or revoked.
 *
 * Prepaid wallet semantics: `creditsBalance` IS the available balance, there is no
 * grant to divide by and nothing resets — so the row is surfaced as
 * `quotas.balance` (remaining = creditsBalance, currency USD, unlimited, no
 * resetAt), the same wallet shape TokenRouter/AgentRouter use. A zero balance is
 * an unfunded wallet, not an auth failure.
 *
 * A browser-shaped Mozilla/5.0 User-Agent (same style as the other usage
 * fetchers, e.g. cursor.ts / zedHosted.ts) is sent unconditionally as insurance
 * against Cloudflare UA-based blocks (error 1010 — seen live on the sibling
 * host runcomputer.id). Live-probed 2026-12-31: this endpoint currently returns
 * the documented 401 JSON envelope for both browser and bare fetcher UAs.
 */

import { sanitizeErrorMessage } from "../../utils/error.ts";
import { toNumber, toRecord } from "./scalars.ts";
import { type UsageQuota } from "./quota.ts";

const BALANCE_URL = "https://www.runcrate.ai/api/v1/billing/balance";
const FETCH_TIMEOUT_MS = 10_000;
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36";
const AUTH_MESSAGE = "Runcrate connected. The API key was rejected — reconnect or rotate the key.";
const CLOUDFLARE_MESSAGE =
  "Runcrate blocked the request at Cloudflare (error 1010), likely User-Agent based.";
const EMPTY_KEY_MESSAGE = "Runcrate API key not available.";
const NO_BALANCE_MESSAGE = "Runcrate usage response did not include a balance.";

type JsonRecord = Record<string, unknown>;

function walletQuota(creditsBalance: number): UsageQuota {
  const remaining = Math.max(0, creditsBalance);
  return {
    used: 0,
    total: 0,
    remaining,
    remainingPercentage: remaining > 0 ? 100 : 0,
    resetAt: null,
    unlimited: true,
    currency: "USD",
    displayName: "Prepaid balance (USD)",
  };
}

function readBalance(data: JsonRecord): number | null {
  if (data.creditsBalance === undefined || data.creditsBalance === null) return null;
  const balance = toNumber(data.creditsBalance, Number.NaN);
  return Number.isFinite(balance) ? balance : null;
}

// The spec wraps the Balance schema in a `data` envelope (required: ["data"]).
// Unwrap it before shaping; a flat body is tolerated so a spec-flattened proxy
// still surfaces a balance.
function unwrapBalance(payload: JsonRecord): JsonRecord {
  const envelope = payload.data;
  if (envelope && typeof envelope === "object" && !Array.isArray(envelope)) {
    return envelope as JsonRecord;
  }
  return payload;
}

function shapeUsage(data: JsonRecord) {
  const balance = readBalance(data);
  if (balance === null) return { message: NO_BALANCE_MESSAGE };
  return {
    plan: "Runcrate (prepaid USD balance)",
    quotas: { balance: walletQuota(balance) },
  };
}

async function readBody(response: Response): Promise<{ text: string; json: JsonRecord | null }> {
  const text = await response.text().catch(() => "");
  if (!text) return { text: "", json: null };
  try {
    return { text, json: toRecord(JSON.parse(text)) };
  } catch {
    return { text, json: null };
  }
}

export async function getRuncrateUsage(apiKey: string) {
  const key = typeof apiKey === "string" ? apiKey.trim() : "";
  if (!key) return { message: EMPTY_KEY_MESSAGE };

  try {
    const response = await fetch(BALANCE_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${key}`,
        Accept: "application/json",
        "User-Agent": USER_AGENT,
      },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    const { text, json } = await readBody(response);
    if (response.status === 401) return { message: AUTH_MESSAGE };
    if (response.status === 403) {
      // Cloudflare's block page is HTML; a rejected key returns the JSON envelope.
      return { message: /cloudflare/i.test(text) ? CLOUDFLARE_MESSAGE : AUTH_MESSAGE };
    }
    if (!response.ok) {
      return { message: `Runcrate usage API returned HTTP ${response.status}.` };
    }
    return shapeUsage(unwrapBalance(json ?? {}));
  } catch (error) {
    return {
      message: `Runcrate usage error: ${sanitizeErrorMessage(
        error instanceof Error ? error.message : String(error)
      )}`,
    };
  }
}
