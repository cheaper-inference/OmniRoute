/**
 * rateLimitManager/connectionBudgets — per-connection daily and token budgets.
 *
 * The connection editor saves four operator limits (`rpm`, `rpd`, `tpm`,
 * `tpd`), but Bottleneck can only express the request-per-minute one (as a
 * reservoir). This module enforces the other three:
 *
 *   - `rpd` — requests dispatched in the trailing 24 hours.
 *   - `tpm` — tokens (input + output) reported in the trailing 60 seconds.
 *   - `tpd` — tokens reported in the trailing 24 hours.
 *
 * A request counts toward RPD when it is dispatched (after every local
 * admission step), so requests OmniRoute rejects itself — aborted, queue
 * full, queue timeout — never use up the budget. Tokens are counted when the
 * finished request's usage is recorded. Token budgets therefore stop new
 * requests once the window is spent; they cannot cut off a request that is
 * already running, because its size is only known when it finishes.
 *
 * Windows are kept as fixed-size time buckets (1 s buckets for the minute
 * window, 1 min buckets for the day window), so memory per connection is
 * bounded regardless of traffic. A connection whose windows are all empty is
 * dropped by an idle sweep, so state for deleted or disabled connections does
 * not outlive their last day of usage. State is in-process, like the limiters.
 * All functions take an injectable `nowMs` so tests drive the clock.
 *
 * @module services/rateLimitManager/connectionBudgets
 */

import { markLocalRateLimitError, RATE_LIMIT_BUDGET_EXHAUSTED_CODE } from "./errors";

const SECOND_MS = 1000;
const MINUTE_MS = 60 * SECOND_MS;
const DAY_MS = 24 * 60 * MINUTE_MS;
/** Minimum gap between two idle sweeps of the per-connection usage map. */
const IDLE_SWEEP_INTERVAL_MS = MINUTE_MS;

export interface ConnectionBudgetLimits {
  rpd?: number;
  tpm?: number;
  tpd?: number;
}

type BudgetMetric = "rpd" | "tpm" | "tpd";

interface WindowSpec {
  bucketMs: number;
  windowMs: number;
}

const MINUTE_WINDOW: WindowSpec = { bucketMs: SECOND_MS, windowMs: MINUTE_MS };
const DAY_WINDOW: WindowSpec = { bucketMs: MINUTE_MS, windowMs: DAY_MS };

/** Bucket index → amount, pruned to the window on every access. */
type BucketMap = Map<number, number>;

interface ConnectionUsage {
  requestsDay: BucketMap;
  tokensMinute: BucketMap;
  tokensDay: BucketMap;
}

const usageByConnection = new Map<string, ConnectionUsage>();
let lastIdleSweepMs = 0;

export interface BudgetExhaustedError extends Error {
  code: typeof RATE_LIMIT_BUDGET_EXHAUSTED_CODE;
  status: 429;
  metric: BudgetMetric;
  limit: number;
  used: number;
  retryAfterMs: number;
}

function isPositiveLimit(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

/** True when any of the budgets this module enforces is configured. */
export function hasConnectionBudgets(limits: ConnectionBudgetLimits | null | undefined): boolean {
  if (!limits) return false;
  return isPositiveLimit(limits.rpd) || isPositiveLimit(limits.tpm) || isPositiveLimit(limits.tpd);
}

function getUsage(connectionId: string): ConnectionUsage {
  let usage = usageByConnection.get(connectionId);
  if (!usage) {
    usage = { requestsDay: new Map(), tokensMinute: new Map(), tokensDay: new Map() };
    usageByConnection.set(connectionId, usage);
  }
  return usage;
}

function oldestLiveBucket(spec: WindowSpec, nowMs: number): number {
  return Math.floor((nowMs - spec.windowMs) / spec.bucketMs) + 1;
}

function prune(buckets: BucketMap, spec: WindowSpec, nowMs: number): void {
  const oldest = oldestLiveBucket(spec, nowMs);
  for (const index of buckets.keys()) {
    if (index < oldest) buckets.delete(index);
  }
}

function sumWindow(buckets: BucketMap, spec: WindowSpec, nowMs: number): number {
  prune(buckets, spec, nowMs);
  let total = 0;
  for (const amount of buckets.values()) total += amount;
  return total;
}

function addToWindow(buckets: BucketMap, spec: WindowSpec, amount: number, nowMs: number): void {
  prune(buckets, spec, nowMs);
  const index = Math.floor(nowMs / spec.bucketMs);
  buckets.set(index, (buckets.get(index) ?? 0) + amount);
}

/**
 * Milliseconds until enough of the window expires for usage to drop below
 * `limit`. Buckets leave the window oldest first.
 */
function msUntilBelowLimit(
  buckets: BucketMap,
  spec: WindowSpec,
  limit: number,
  used: number,
  nowMs: number
): number {
  let remaining = used;
  const indexes = Array.from(buckets.keys()).sort((a, b) => a - b);
  for (const index of indexes) {
    remaining -= buckets.get(index) ?? 0;
    if (remaining < limit) {
      const expiresAt = (index + 1) * spec.bucketMs + spec.windowMs;
      return Math.max(0, expiresAt - nowMs);
    }
  }
  return 0;
}

const METRIC_LABELS: Record<BudgetMetric, string> = {
  rpd: "requests per day (RPD)",
  tpm: "tokens per minute (TPM)",
  tpd: "tokens per day (TPD)",
};

function buildExhaustedError(
  metric: BudgetMetric,
  limit: number,
  used: number,
  retryAfterMs: number,
  scopeLabel: string | undefined
): BudgetExhaustedError {
  // Never name the connection id here: this message reaches the client.
  const scope = scopeLabel ? ` for ${scopeLabel}` : "";
  const err = new Error(
    `Request rejected: the selected connection${scope} has used ${used} of its ${limit} ` +
      `${METRIC_LABELS[metric]} limit. This is the connection's own rate-limit override in ` +
      `OmniRoute, not an upstream rejection; it frees up in about ` +
      `${Math.ceil(retryAfterMs / SECOND_MS)}s.`
  );
  const branded = markLocalRateLimitError(err, RATE_LIMIT_BUDGET_EXHAUSTED_CODE, retryAfterMs);
  return Object.assign(branded, { metric, limit, used, retryAfterMs }) as BudgetExhaustedError;
}

/**
 * Returns an error when the connection has no budget left for a new request,
 * or `null` when it may proceed. Read-only: does not count the request.
 */
export function checkConnectionBudget(
  connectionId: string,
  limits: ConnectionBudgetLimits | null | undefined,
  nowMs: number = Date.now(),
  scopeLabel?: string
): BudgetExhaustedError | null {
  if (!connectionId || !limits || !hasConnectionBudgets(limits)) return null;
  const usage = usageByConnection.get(connectionId);
  if (!usage) return null;

  const checks: Array<[BudgetMetric, number | undefined, BucketMap, WindowSpec]> = [
    ["rpd", limits.rpd, usage.requestsDay, DAY_WINDOW],
    ["tpm", limits.tpm, usage.tokensMinute, MINUTE_WINDOW],
    ["tpd", limits.tpd, usage.tokensDay, DAY_WINDOW],
  ];
  for (const [metric, limit, buckets, spec] of checks) {
    if (!isPositiveLimit(limit)) continue;
    const used = sumWindow(buckets, spec, nowMs);
    if (used >= limit) {
      // At least 1 s, so the client never gets a "retry now" for a spent budget.
      const retryAfterMs = Math.max(
        SECOND_MS,
        msUntilBelowLimit(buckets, spec, limit, used, nowMs)
      );
      return buildExhaustedError(metric, limit, used, retryAfterMs, scopeLabel);
    }
  }
  return null;
}

/** Count one dispatched request against the connection's daily request budget. */
export function recordConnectionRequest(connectionId: string, nowMs: number = Date.now()): void {
  if (!connectionId) return;
  addToWindow(getUsage(connectionId).requestsDay, DAY_WINDOW, 1, nowMs);
  sweepIdleConnectionBudgets(nowMs);
}

/** Count a finished request's tokens against the connection's token budgets. */
export function recordConnectionTokens(
  connectionId: string | null | undefined,
  tokens: number,
  nowMs: number = Date.now()
): void {
  if (!connectionId || !Number.isFinite(tokens) || tokens <= 0) return;
  const usage = getUsage(connectionId);
  addToWindow(usage.tokensMinute, MINUTE_WINDOW, tokens, nowMs);
  addToWindow(usage.tokensDay, DAY_WINDOW, tokens, nowMs);
  sweepIdleConnectionBudgets(nowMs);
}

/**
 * Drop connections whose windows have all emptied (no request or token left
 * in the last day). Runs at most once per minute unless `force` is set.
 */
export function sweepIdleConnectionBudgets(nowMs: number = Date.now(), force = false): void {
  if (!force && nowMs - lastIdleSweepMs < IDLE_SWEEP_INTERVAL_MS) return;
  lastIdleSweepMs = nowMs;
  for (const [connectionId, usage] of usageByConnection) {
    const idle =
      sumWindow(usage.requestsDay, DAY_WINDOW, nowMs) === 0 &&
      sumWindow(usage.tokensMinute, MINUTE_WINDOW, nowMs) === 0 &&
      sumWindow(usage.tokensDay, DAY_WINDOW, nowMs) === 0;
    if (idle) usageByConnection.delete(connectionId);
  }
}

/** Number of connections with budget state, for tests. */
export function getTrackedConnectionBudgetCount(): number {
  return usageByConnection.size;
}

/** Current usage in each window, for diagnostics and tests. */
export function getConnectionBudgetUsage(
  connectionId: string,
  nowMs: number = Date.now()
): { requestsDay: number; tokensMinute: number; tokensDay: number } {
  const usage = usageByConnection.get(connectionId);
  if (!usage) return { requestsDay: 0, tokensMinute: 0, tokensDay: 0 };
  return {
    requestsDay: sumWindow(usage.requestsDay, DAY_WINDOW, nowMs),
    tokensMinute: sumWindow(usage.tokensMinute, MINUTE_WINDOW, nowMs),
    tokensDay: sumWindow(usage.tokensDay, DAY_WINDOW, nowMs),
  };
}

/** Forget recorded usage for one connection, or for all when omitted. */
export function clearConnectionBudgetUsage(connectionId?: string): void {
  if (connectionId === undefined) {
    usageByConnection.clear();
    lastIdleSweepMs = 0;
  } else usageByConnection.delete(connectionId);
}
