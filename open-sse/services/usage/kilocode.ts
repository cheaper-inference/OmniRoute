/**
 * usage/kilocode.ts — Kilo Code balance + Kilo Pass + Coding Plans usage fetcher.
 *
 * One balance request, one Kilo Pass request, one coding-plan list request and one
 * usage request per queryable coding plan, all authenticated with the existing
 * kilocode OAuth access token (personal scope; no organization support):
 * - GET {KILO_API_URL|https://api.kilo.ai}/api/profile/balance → personal USD balance
 * - GET {KILO_API_URL|https://api.kilo.ai}/api/trpc/kiloPass.getState?batch=1&input={"0":null}
 *   → Kilo Pass subscription state (official tRPC endpoint, Kilo-Org/kilocode contract)
 * - GET {KILO_API_URL|https://api.kilo.ai}/api/trpc/codingPlans.listSubscriptions
 *   → BYOK coding plan subscriptions (BytePlus, MiniMax, etc.)
 * - GET {KILO_API_URL|https://api.kilo.ai}/api/trpc/codingPlans.getUsage?input={"subscriptionId":...}
 *   → per-plan quota windows (5h / weekly / monthly, dynamic window IDs)
 *
 * All requests fail independently: a coding plan error never hides the personal
 * balance and vice versa. Only when all are unavailable does the dashboard fall
 * back to the existing { message } convention.
 */
import type { UsageQuota } from "./quota.ts";
import { parseResetTime } from "./quota.ts";
import { toRecord, toNumber, roundCurrency } from "./scalars.ts";

/** Upstream API base. Environment override mirrors sibling fetchers. */
const KILO_API_BASE: string = process.env.KILO_API_URL || "https://api.kilo.ai";
const BALANCE_PATH = "/api/profile/balance";
const BALANCE_URL = `${KILO_API_BASE}${BALANCE_PATH}`;
const PASS_PATH = "/api/trpc/kiloPass.getState";
const CODING_PLANS_LIST_PATH = "/api/trpc/codingPlans.listSubscriptions";
const CODING_PLANS_USAGE_PATH = "/api/trpc/codingPlans.getUsage";

const KILO_EDITOR_NAME = "OmniRoute";
const FETCH_TIMEOUT_MS = 8_000;
/** Coding plans are independent; cap concurrent usage calls for accounts with many plans. */
const CODING_PLAN_USAGE_CONCURRENCY = 4;
/** Bounds on what a coding-plan response contributes. Its strings become quota keys and
 * dashboard labels, and every queryable plan costs one upstream request per usage fetch. */
const CODING_PLAN_MAX_QUERIED = 20;
const CODING_PLAN_MAX_WINDOWS = 12;
const CODING_PLAN_SUBSCRIPTION_ID_MAX = 128;
const CODING_PLAN_LABEL_MAX = 80;
const CODING_PLAN_PERIOD_UNIT_MAX = 16;
/** A window id is a short plain token (short_term, weekly, monthly): it is the quota key suffix. */
const CODING_PLAN_WINDOW_ID = /^[A-Za-z0-9_.:-]{1,64}$/;

/** Fallback token for Kilo's anonymous freetier (registry anonymousApiKey).
 * Balance/pass endpoints require authenticated accounts, value rejected
 * before any request made. */
const KILO_ANONYMOUS_TOKEN = "anonymous";

/** Live subscription statuses that represent an active Kilo Pass, per the
 * official Kilo-Org/kilocode parseKiloPassState contract. The cloud returns
 * full records after cancellation too; only these statuses consume credits. */
const KILO_PASS_LIVE_STATUSES = new Set(["active", "past_due", "trialing"]);

/** Coding-plan statuses that still grant access. The cloud returns canceled
 * records too; mirrors the official CodingPlanSubscription status enum. */
const CODING_PLAN_LIVE_STATUSES = new Set(["active", "past_due"]);

/** Kilo Pass subscription state (mirrors official Kilo-Org/kilocode KiloPassState). */
export interface KiloPassState {
  currentPeriodBaseCreditsUsd: number;
  currentPeriodUsageUsd: number;
  currentPeriodBonusCreditsUsd: number;
  nextBillingAt: string | null;
}

/** A single quota window from codingPlans.getUsage (e.g. 5h, weekly, monthly).
 * Window IDs are dynamic — the server defines them per plan. */
export interface CodingPlanWindow {
  id: string;
  remainingPercent: number;
  resetsAt: string | null;
  period?: { unit: string; value: number };
}

/** A BYOK coding plan subscription from codingPlans.listSubscriptions. */
export interface CodingPlanSubscription {
  id: string;
  planId: string;
  planName: string;
  providerId: string;
  providerName: string;
  status: string;
  canQueryUsage: boolean;
  currentPeriodEnd: string | null;
}

/** Result of codingPlans.getUsage for one subscription. */
export interface CodingPlanUsage {
  subscriptionId: string;
  planName: string;
  providerName: string;
  windows: CodingPlanWindow[];
}

function readAccessToken(connection: Record<string, unknown>): string | null {
  const value = connection["accessToken"];
  if (typeof value === "string" && value.trim().length > 0) return value;
  return null;
}

function isAnonymousToken(token: string): boolean {
  return token.trim() === KILO_ANONYMOUS_TOKEN;
}

function kiloHeaders(token: string): Record<string, string> {
  return {
    Authorization: `Bearer ${token}`,
    "X-KILOCODE-EDITORNAME": KILO_EDITOR_NAME,
    "Content-Type": "application/json",
    Accept: "application/json",
  };
}

/** Extract non-negative USD balance from upstream JSON body. Returns null
 * when value missing, null, negative, not numeric. */
export function parseKilocodeBalance(data: unknown): number | null {
  const obj = toRecord(data);
  if (obj.balance === undefined || obj.balance === null) return null;
  const balance = toNumber(obj.balance, Number.NaN);
  if (!Number.isFinite(balance) || balance < 0) return null;
  return roundCurrency(balance);
}

/** Coerce a USD credit amount the way the official client does: finite
 * non-negative numbers pass through, everything else becomes 0. */
function passUsd(value: unknown): number {
  const num = toNumber(value, 0);
  return Number.isFinite(num) && num >= 0 ? num : 0;
}

/**
 * Parse Kilo Pass state from the tRPC response, mirroring the official
 * Kilo-Org/kilocode parseKiloPassState semantics exactly:
 * - batched tRPC shape: [{ result: { data: { json: { subscription } } } }]
 * - unbatched result.data.json: { result: { data: { json: { subscription } } } }
 * - plain result.data (no superjson json wrapper): { result: { data: { subscription } } }
 * - plain fallback: { subscription }
 * - requires at least one period amount present (base or usage)
 * - status, when present as string, must be a live status
 * - negative/non-finite amounts clamp to 0; invalid dates become null
 *
 * Returns null when no live pass data is present (no pass, canceled, expired,
 * missing fields, malformed tRPC envelope).
 */
export function parseKiloPassState(value: unknown): KiloPassState | null {
  const item = Array.isArray(value) ? value[0] : value;
  const data = toRecord(toRecord(toRecord(item)?.result)?.data);
  // Official Kilo-Org/kilocode fallback chain: data.json envelope first,
  // then the tRPC data object itself (plain-JSON responses carry the
  // subscription there without a superjson json wrapper), then raw payload.
  const jsonValue = data?.json;
  const root =
    jsonValue !== null && typeof jsonValue === "object" && !Array.isArray(jsonValue)
      ? toRecord(jsonValue)
      : Object.keys(data).length > 0
        ? data
        : toRecord(value);
  const sub = toRecord(root?.subscription);

  if (!sub || (sub.currentPeriodBaseCreditsUsd == null && sub.currentPeriodUsageUsd == null)) {
    return null;
  }
  if (typeof sub.status === "string" && !KILO_PASS_LIVE_STATUSES.has(sub.status)) {
    return null;
  }

  const next = sub.nextBillingAt ?? sub.nextRenewalAt;

  return {
    currentPeriodBaseCreditsUsd: passUsd(sub.currentPeriodBaseCreditsUsd),
    currentPeriodUsageUsd: passUsd(sub.currentPeriodUsageUsd),
    currentPeriodBonusCreditsUsd: passUsd(sub.currentPeriodBonusCreditsUsd),
    // Normalize to the ISO format OmniRoute expects; invalid dates must not
    // break the whole fetch (parseResetTime returns null instead).
    nextBillingAt: parseResetTime(typeof next === "string" ? next : null),
  };
}

/**
 * Fetch Kilo Pass state. Returns null on any failure (HTTP error, network,
 * timeout, malformed body, no live pass) — matches the official client's
 * silent-degradation contract. Never throws, never logs tokens/bodies.
 */
export async function fetchKiloPassState(token: string): Promise<KiloPassState | null> {
  try {
    const params = new URLSearchParams({
      batch: "1",
      input: JSON.stringify({ "0": null }),
    });
    const response = await fetch(`${KILO_API_BASE}${PASS_PATH}?${params}`, {
      method: "GET",
      headers: kiloHeaders(token),
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) return null;
    return parseKiloPassState(await response.json());
  } catch {
    return null;
  }
}

/** Parse the tRPC envelope to extract the data payload.
 * Handles batched [{ result: { data } }], unbatched { result: { data } } and the
 * superjson { result: { data: { json } } } envelope. The json unwrap is a heuristic:
 * only the coding-plan parsers call this function, and both accept either shape. */
function extractTrpcData(value: unknown): unknown {
  const item = Array.isArray(value) ? value[0] : value;
  const result = toRecord(toRecord(item)?.result);
  const data = result?.data;
  const json = toRecord(data)?.json;
  return json !== undefined && json !== null ? json : (data ?? null);
}

function asString(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

/** A display name from the response, cut to the label length. */
function asLabel(value: unknown, fallback: string): string {
  return asString(value, fallback).slice(0, CODING_PLAN_LABEL_MAX);
}

function asNullableString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

/** Parse a single subscription entry from codingPlans.listSubscriptions.
 * Returns null for non-live or malformed entries. */
function parseCodingPlanSubscriptionEntry(raw: unknown): CodingPlanSubscription | null {
  const sub = toRecord(raw);
  if (typeof sub.id !== "string" || !sub.id) return null;
  if (sub.id.length > CODING_PLAN_SUBSCRIPTION_ID_MAX) return null;
  if (typeof sub.status !== "string" || !CODING_PLAN_LIVE_STATUSES.has(sub.status)) return null;
  return {
    id: sub.id,
    planId: asString(sub.planId, ""),
    planName: asLabel(sub.planName, "Coding Plan"),
    providerId: asString(sub.providerId, ""),
    providerName: asLabel(sub.providerName, ""),
    status: sub.status,
    canQueryUsage: sub.canQueryUsage === true,
    currentPeriodEnd: asNullableString(sub.currentPeriodEnd),
  };
}

/** Parse coding plan subscriptions from the tRPC response.
 * Returns only live subscriptions that support usage querying. */
export function parseCodingPlanSubscriptions(value: unknown): CodingPlanSubscription[] {
  const data = extractTrpcData(value);
  if (!Array.isArray(data)) return [];
  return data
    .map(parseCodingPlanSubscriptionEntry)
    .filter((s): s is CodingPlanSubscription => s !== null);
}

/** Fetch the list of coding plan subscriptions. Returns empty array on failure. */
export async function fetchCodingPlanSubscriptions(
  token: string
): Promise<CodingPlanSubscription[]> {
  try {
    const params = new URLSearchParams({
      batch: "1",
      input: JSON.stringify({ "0": null }),
    });
    const response = await fetch(`${KILO_API_BASE}${CODING_PLANS_LIST_PATH}?${params}`, {
      method: "GET",
      headers: kiloHeaders(token),
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) return [];
    return parseCodingPlanSubscriptions(await response.json());
  } catch {
    return [];
  }
}

/** The period of a window, or undefined when it has no unit of a label length. */
function parseCodingPlanPeriod(raw: unknown): CodingPlanWindow["period"] {
  const period = toRecord(raw);
  const unit = period?.unit;
  if (typeof unit !== "string" || unit.length > CODING_PLAN_PERIOD_UNIT_MAX) return undefined;
  return { unit, value: toNumber(period.value, 1) };
}

/** Parse a single window entry from codingPlans.getUsage. Returns null if invalid. */
function parseCodingPlanWindow(raw: unknown): CodingPlanWindow | null {
  const win = toRecord(raw);
  if (typeof win.id !== "string" || !CODING_PLAN_WINDOW_ID.test(win.id)) return null;
  const pct = toNumber(win.remainingPercent, Number.NaN);
  if (!Number.isFinite(pct)) return null;
  const period = parseCodingPlanPeriod(win.period);
  return {
    id: win.id,
    remainingPercent: Math.max(0, Math.min(100, pct)),
    resetsAt: parseResetTime(typeof win.resetsAt === "string" ? win.resetsAt : null),
    period,
  };
}

/** Parse coding plan usage windows from the tRPC response. */
export function parseCodingPlanUsage(
  value: unknown,
  subscriptionId: string,
  planName: string,
  providerName: string
): CodingPlanUsage | null {
  const data = toRecord(extractTrpcData(value));
  const sub = toRecord(data?.subscription);
  if (!sub || !Array.isArray(sub.windows)) return null;

  const windows = sub.windows
    .slice(0, CODING_PLAN_MAX_WINDOWS)
    .map(parseCodingPlanWindow)
    .filter((w): w is CodingPlanWindow => w !== null);

  if (windows.length === 0) return null;
  return { subscriptionId, planName, providerName, windows };
}

/** Fetch usage/quota windows for a single coding plan subscription. */
export async function fetchCodingPlanUsage(
  token: string,
  subscriptionId: string,
  planName: string,
  providerName: string
): Promise<CodingPlanUsage | null> {
  try {
    const params = new URLSearchParams({
      input: JSON.stringify({ subscriptionId }),
    });
    const response = await fetch(`${KILO_API_BASE}${CODING_PLANS_USAGE_PATH}?${params}`, {
      method: "GET",
      headers: kiloHeaders(token),
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) return null;
    return parseCodingPlanUsage(await response.json(), subscriptionId, planName, providerName);
  } catch {
    return null;
  }
}

/** Fetch usage for the live coding plans that support usage querying: the first
 * CODING_PLAN_MAX_QUERIED of them, at most CODING_PLAN_USAGE_CONCURRENCY at a time.
 * Returns one CodingPlanUsage per plan with available data. */
export async function fetchAllCodingPlanUsage(token: string): Promise<CodingPlanUsage[]> {
  const subscriptions = await fetchCodingPlanSubscriptions(token);
  const queryable = subscriptions.filter((s) => s.canQueryUsage).slice(0, CODING_PLAN_MAX_QUERIED);
  if (queryable.length === 0) return [];

  const usage: CodingPlanUsage[] = [];
  for (let index = 0; index < queryable.length; index += CODING_PLAN_USAGE_CONCURRENCY) {
    const batch = queryable.slice(index, index + CODING_PLAN_USAGE_CONCURRENCY);
    const batchUsage = await Promise.all(
      batch.map((s) => fetchCodingPlanUsage(token, s.id, s.planName, s.providerName))
    );
    usage.push(...batchUsage.filter((value): value is CodingPlanUsage => value !== null));
  }
  return usage;
}

/** Build normalized usage response from successful balance fetch. */
export function buildKilocodeUsageResult(balance: number): {
  plan: string;
  quotas: Record<string, UsageQuota>;
} {
  const balanceQuota: UsageQuota = {
    used: 0,
    total: 0,
    remaining: balance,
    remainingPercentage: balance > 0 ? 100 : 0,
    resetAt: null,
    unlimited: true,
    currency: "USD",
    displayName: "Balance (USD)",
  };

  return {
    plan: "Kilo Code",
    quotas: { balance: balanceQuota },
  };
}

/**
 * Build Kilo Pass quota entries. Remaining pass credits follow the official
 * Kilo Pass meter semantics (total pool = base + bonus, used consumed from it):
 * remaining = max(0, base + bonus - usage). resetAt carries nextBillingAt on
 * the period-defining Base Credits row.
 */
export function buildKiloPassUsageResult(pass: KiloPassState): {
  plan: string;
  quotas: Record<string, UsageQuota>;
} {
  const base = pass.currentPeriodBaseCreditsUsd;
  const bonus = pass.currentPeriodBonusCreditsUsd;
  const usage = pass.currentPeriodUsageUsd;
  const remaining = Math.max(0, roundCurrency(base + bonus - usage));

  const quotas: Record<string, UsageQuota> = {
    kiloPassBase: {
      used: 0,
      total: base,
      remaining: base,
      remainingPercentage: base > 0 ? 100 : 0,
      resetAt: pass.nextBillingAt,
      unlimited: false,
      currency: "USD",
      displayName: "Base Credits",
    },
    kiloPassBonus: {
      used: 0,
      total: bonus,
      remaining: bonus,
      remainingPercentage: bonus > 0 ? 100 : 0,
      resetAt: null,
      unlimited: false,
      currency: "USD",
      displayName: "Bonus Credits",
    },
    kiloPassUsage: {
      used: usage,
      total: base + bonus,
      remaining,
      remainingPercentage: base + bonus > 0 ? Math.max(0, (remaining / (base + bonus)) * 100) : 0,
      resetAt: pass.nextBillingAt,
      unlimited: false,
      currency: "USD",
      displayName: "Kilo Pass Usage",
    },
    kiloPassRemaining: {
      used: 0,
      total: 0,
      remaining,
      remainingPercentage: remaining > 0 ? 100 : 0,
      resetAt: pass.nextBillingAt,
      unlimited: false,
      currency: "USD",
      displayName: "Pass Remaining",
    },
  };

  return {
    plan: "Kilo Code",
    quotas,
  };
}

/**
 * Fetch balance from upstream API. Throws with the historical per-status
 * messages so getKilocodeUsage can surface the same diagnostics as before
 * when the pass request fails alongside it.
 */
async function fetchBalance(token: string): Promise<number> {
  let response: Response;
  try {
    response = await fetch(BALANCE_URL, {
      method: "GET",
      headers: kiloHeaders(token),
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
  } catch (error) {
    throw new Error(`Kilo Code balance error: ${(error as Error).message}`);
  }

  if (response.status === 401 || response.status === 403) {
    throw new Error("Kilo Code token expired access denied. Please re-authenticate connection.");
  }
  if (response.status === 429) {
    throw new Error("Kilo Code balance request rate limited. Try again later.");
  }
  if (!response.ok) {
    throw new Error(`Kilo Code balance request failed with HTTP ${response.status}.`);
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch (error) {
    throw new Error(`Kilo Code balance error: ${(error as Error).message}`);
  }

  const balance = parseKilocodeBalance(data);
  if (balance === null) {
    throw new Error("Kilo Code balance response invalid missing balance value.");
  }
  return balance;
}

/** Format a window period as a compact label: "5h", "1w", "1mo". */
function periodLabel(window: CodingPlanWindow): string {
  if (!window.period) return window.id;
  const { unit, value } = window.period;
  const suffix = unit === "hour" ? "h" : unit === "week" ? "w" : unit === "month" ? "mo" : unit;
  return `${value}${suffix}`;
}

/** Build a single quota entry from a coding plan window. */
function codingPlanWindowQuota(plan: CodingPlanUsage, window: CodingPlanWindow): UsageQuota {
  const pct = window.remainingPercent;
  return {
    used: 100 - pct,
    total: 100,
    remaining: pct,
    remainingPercentage: pct,
    resetAt: window.resetsAt,
    unlimited: false,
    displayOnly: true,
    fractionReported: true,
    displayName: `${plan.planName} (${periodLabel(window)})`,
  };
}

/**
 * Build quota entries from coding plan usage windows.
 * Each window becomes a quota entry keyed as
 * `codingPlan_<providerName>_<subscriptionId>_<windowId>`, so two plans from the
 * same provider never overwrite each other. Window IDs are dynamic
 * (short_term, weekly, monthly, etc.) — no hardcoding.
 *
 * These rows are display-only: coding plans cover a subset of the provider's
 * models, while the same kilocode connection also serves balance-paid traffic.
 * A spent plan window must not mark the whole connection exhausted.
 * Display names use the period info (e.g. "5h", "1w", "1mo") when available.
 */
export function buildCodingPlanUsageResult(usage: CodingPlanUsage[]): {
  plan: string;
  quotas: Record<string, UsageQuota>;
} {
  const quotas: Record<string, UsageQuota> = {};
  for (const plan of usage) {
    const providerKey = plan.providerName.toLowerCase().replace(/[^a-z0-9]/g, "_");
    const subscriptionKey = plan.subscriptionId.toLowerCase().replace(/[^a-z0-9]/g, "_");
    const prefix = `codingPlan_${providerKey}_${subscriptionKey}`;
    for (const window of plan.windows) {
      quotas[`${prefix}_${window.id}`] = codingPlanWindowQuota(plan, window);
    }
  }
  return { plan: "Kilo Code", quotas };
}

/** Validate the connection token. Returns an error message or null if valid. */
function validateKilocodeToken(
  connection: Record<string, unknown> | undefined,
  token: string | null
): string | null {
  if (connection?.["apiKey"] !== undefined && !token) {
    return "Kilo Code balance uses Kilo Code OAuth account; separate API key not supported.";
  }
  if (!token) {
    return "Kilo Code balance not available. Add Kilo Code account view usage.";
  }
  if (isAnonymousToken(token)) {
    return "Kilo Code balance only available authenticated accounts. Free anonymous usage balance.";
  }
  return null;
}

/** Merge quota entries from all successful fetches into a single record. */
function mergeUsageQuotas(
  balance: number | null,
  pass: KiloPassState | null,
  codingPlans: CodingPlanUsage[]
): Record<string, UsageQuota> {
  const quotas: Record<string, UsageQuota> = {};
  if (balance !== null) Object.assign(quotas, buildKilocodeUsageResult(balance).quotas);
  if (pass !== null) Object.assign(quotas, buildKiloPassUsageResult(pass).quotas);
  if (codingPlans.length > 0) Object.assign(quotas, buildCodingPlanUsageResult(codingPlans).quotas);
  return quotas;
}

function settledValue<T>(result: PromiseSettledResult<T>): T | null {
  return result.status === "fulfilled" ? result.value : null;
}

/** Fetch and normalize Kilo Code balance + Kilo Pass + Coding Plans usage. */
export async function getKilocodeUsage(
  _connectionId: string | undefined,
  connection?: Record<string, unknown>
): Promise<
  { plan: string; quotas: Record<string, UsageQuota> } | { plan: string; message: string }
> {
  const token = connection ? readAccessToken(connection) : null;
  const tokenError = validateKilocodeToken(connection, token);
  if (tokenError !== null || !token) {
    return { plan: "Kilo Code", message: tokenError ?? "Kilo Code usage unavailable." };
  }

  // All requests share one usage fetch but fail independently.
  const [balanceSettled, passSettled, codingPlansSettled] = await Promise.allSettled([
    fetchBalance(token),
    fetchKiloPassState(token),
    fetchAllCodingPlanUsage(token),
  ]);

  const balance = settledValue(balanceSettled);
  const pass = settledValue(passSettled);
  const codingPlans = settledValue(codingPlansSettled) ?? [];
  const quotas = mergeUsageQuotas(balance, pass, codingPlans);

  if (Object.keys(quotas).length > 0) {
    return { plan: "Kilo Code", quotas };
  }

  const balanceError =
    balanceSettled.status === "rejected" ? (balanceSettled.reason as Error).message : null;
  return {
    plan: "Kilo Code",
    message: balanceError ?? "Kilo Code usage unavailable. Try again later.",
  };
}
