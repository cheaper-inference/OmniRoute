import { retryAfterVacuum } from "@omniroute/open-sse/utils/activeVacuum.ts";
import { sqliteBudgetCounterStore } from "@/lib/db/budgetCounters";
import { getUnpricedUsageBudgetPolicy } from "@/shared/utils/featureFlags";
import { createLogger } from "@/shared/utils/logger";
import type { BudgetCounterStore, CounterKey } from "./counterStore";
import { resolveBudgetPlan } from "./resolver";
import type { BudgetVerdict } from "./types";
import { windowResetMs, windowStartMs } from "./windows";

const log = createLogger("budget/enforce");

export interface BudgetDeps {
  now?: () => number;
  store?: BudgetCounterStore;
}

export type BudgetRulesMode = "enforce" | "shadow" | "off";
type BudgetRulesErrorPolicy = "fail_open" | "fail_closed";

const ALLOWED: BudgetVerdict = {
  allowed: true,
  reason: null,
  limit: null,
  spentUsd: 0,
  resetAtMs: null,
};

const UNAVAILABLE: BudgetVerdict = {
  ...ALLOWED,
  allowed: false,
  reason: "budget_unavailable",
};

const ERROR_LOG_INTERVAL_MS = 60_000;
let lastErrorLogAt = 0;

function logErrorRateLimited(message: string, error: unknown, nowMs: number): void {
  if (nowMs - lastErrorLogAt < ERROR_LOG_INTERVAL_MS) return;
  lastErrorLogAt = nowMs;
  log.error({ err: error instanceof Error ? error.message : String(error) }, message);
}

export function getBudgetRulesMode(): BudgetRulesMode {
  const raw = (process.env.BUDGET_RULES_MODE ?? "").trim().toLowerCase();
  return raw === "shadow" || raw === "off" ? raw : "enforce";
}

/** Unset preserves the historical policy; an invalid explicit policy must not silently allow spend. */
function getBudgetRulesErrorPolicy(): BudgetRulesErrorPolicy {
  const raw = (process.env.BUDGET_RULES_ERROR_POLICY ?? "").trim().toLowerCase();
  return raw === "" || raw === "fail_open" ? "fail_open" : "fail_closed";
}

function closesOnUnpriced(plan: ReturnType<typeof resolveBudgetPlan>): boolean {
  return plan.allowances.length > 0 && getUnpricedUsageBudgetPolicy() === "fail_closed";
}

/** Whether usage without a price would close a Budget Rule allowance of this key. */
export function budgetRulesCloseOnUnpricedUsage(apiKeyId: string): boolean {
  return (
    getBudgetRulesMode() === "enforce" && closesOnUnpriced(resolveBudgetPlan(apiKeyId, Date.now()))
  );
}

function computeVerdict(apiKeyId: string, nowMs: number, store: BudgetCounterStore): BudgetVerdict {
  const plan = resolveBudgetPlan(apiKeyId, nowMs);
  if (plan.allowances.length === 0 && plan.pools.length === 0) return ALLOWED;

  const failClosed = closesOnUnpriced(plan);

  for (const limit of plan.allowances) {
    const windowStart = windowStartMs(limit.period, nowMs);
    const counter = store.read({
      subjectType: "key",
      subjectId: apiKeyId,
      period: limit.period,
      windowStart,
    });
    const resetAtMs = windowResetMs(limit.period, nowMs);
    if (counter.spentUsd >= limit.amountUsd) {
      return {
        allowed: false,
        reason: "allowance_exceeded",
        limit,
        spentUsd: counter.spentUsd,
        resetAtMs,
      };
    }
    if (failClosed && counter.unpricedAt !== null && counter.unpricedAt >= limit.updatedAtMs) {
      return {
        allowed: false,
        reason: "unpriced_usage",
        limit,
        spentUsd: counter.spentUsd,
        resetAtMs,
      };
    }
  }

  for (const pool of plan.pools) {
    const counter = store.read({
      subjectType: "group",
      subjectId: pool.groupId,
      period: pool.period,
      windowStart: windowStartMs(pool.period, nowMs),
    });
    if (counter.spentUsd >= pool.amountUsd) {
      return {
        allowed: false,
        reason: "pool_exceeded",
        limit: pool,
        spentUsd: counter.spentUsd,
        resetAtMs: windowResetMs(pool.period, nowMs),
      };
    }
  }
  return ALLOWED;
}

export function checkBudgetRules(
  apiKeyId: string | null | undefined,
  deps: BudgetDeps = {}
): BudgetVerdict {
  if (!apiKeyId) return ALLOWED;
  const mode = getBudgetRulesMode();
  if (mode === "off") return ALLOWED;
  const nowMs = (deps.now ?? Date.now)();
  try {
    const verdict = computeVerdict(apiKeyId, nowMs, deps.store ?? sqliteBudgetCounterStore);
    if (!verdict.allowed && mode === "shadow") {
      log.warn(
        { apiKeyId, reason: verdict.reason, spentUsd: verdict.spentUsd },
        "budget rule would block this request (shadow mode)"
      );
      return ALLOWED;
    }
    return verdict;
  } catch (error) {
    const blocked = mode === "enforce" && getBudgetRulesErrorPolicy() === "fail_closed";
    logErrorRateLimited(
      blocked ? "budget check failed; blocking request" : "budget check failed; allowing request",
      error,
      nowMs
    );
    return blocked ? UNAVAILABLE : ALLOWED;
  }
}

function keyCounters(apiKeyId: string, periods: string[], nowMs: number): CounterKey[] {
  return (periods as CounterKey["period"][]).map((period) => ({
    subjectType: "key",
    subjectId: apiKeyId,
    period,
    windowStart: windowStartMs(period, nowMs),
  }));
}

export function recordBudgetRuleSpend(
  apiKeyId: string | null | undefined,
  amountUsd: number,
  deps: BudgetDeps = {}
): void {
  if (!apiKeyId || !Number.isFinite(amountUsd) || amountUsd <= 0) return;
  const nowMs = (deps.now ?? Date.now)();
  const failed = (error: unknown) =>
    logErrorRateLimited("budget spend recording failed", error, nowMs);
  try {
    const plan = resolveBudgetPlan(apiKeyId, nowMs);
    const keys: CounterKey[] = keyCounters(apiKeyId, plan.trackedPeriods, nowMs);
    for (const pool of plan.pools) {
      keys.push({
        subjectType: "group",
        subjectId: pool.groupId,
        period: pool.period,
        windowStart: windowStartMs(pool.period, nowMs),
      });
    }
    if (keys.length === 0) return;
    const store = deps.store ?? sqliteBudgetCounterStore;
    // Spend from a VACUUM still counts toward the limit once it ends.
    void retryAfterVacuum(() => store.add(keys, amountUsd)).catch(failed);
  } catch (error) {
    failed(error);
  }
}

export function recordBudgetRuleUnpriced(
  apiKeyId: string | null | undefined,
  deps: BudgetDeps = {}
): void {
  if (!apiKeyId) return;
  const nowMs = (deps.now ?? Date.now)();
  try {
    const plan = resolveBudgetPlan(apiKeyId, nowMs);
    const keys = keyCounters(apiKeyId, plan.trackedPeriods, nowMs);
    if (keys.length === 0) return;
    (deps.store ?? sqliteBudgetCounterStore).markUnpriced(keys, nowMs);
  } catch (error) {
    logErrorRateLimited("budget unpriced marking failed", error, nowMs);
  }
}
