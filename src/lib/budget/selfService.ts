/**
 * Budget rule entries of GET /v1/me/status `limits[]`: what the budget enforcer
 * (./enforce.ts) checks for the key, as the key holder sees it.
 *
 *   - one entry per personal allowance: `budget_rule:allowance:<period>`
 *   - one entry per shared group pool: `budget_rule:pool:<groupId>:<period>`, showing only
 *     the group's total and remaining headroom, never what each member spent
 *
 * Same plan and counters as the enforcer, so `exceeded` matches the point at which a
 * request is refused (spent >= limit). Empty when BUDGET_RULES_MODE is `off`.
 */
import { sqliteBudgetCounterStore } from "@/lib/db/budgetCounters";
import {
  makeLimitEntry,
  type SelfServiceLimitEntry,
  type SelfServiceLimitWindow,
} from "@/lib/usage/apiKeySelfServiceLimits";

import type { BudgetCounterStore } from "./counterStore";
import { getBudgetRulesMode } from "./enforce";
import { resolveBudgetPlan } from "./resolver";
import type { BudgetPeriod } from "./types";
import { windowResetMs, windowStartMs } from "./windows";

export interface BudgetSelfServiceDeps {
  store?: BudgetCounterStore;
}

function entryFor(
  id: string,
  label: string,
  period: BudgetPeriod,
  amountUsd: number,
  spentUsd: number,
  nowMs: number
): SelfServiceLimitEntry {
  const window: SelfServiceLimitWindow = period;
  return makeLimitEntry({
    id,
    source: "budget_rule",
    metric: "usd",
    window,
    limit: amountUsd,
    used: spentUsd,
    exceeded: spentUsd >= amountUsd,
    // A total allowance has no window: it neither starts nor resets on a date.
    periodStartAt: period === "total" ? null : windowStartMs(period, nowMs),
    resetAt: windowResetMs(period, nowMs),
    label,
  });
}

export function listBudgetRuleLimitEntries(
  apiKeyId: string,
  nowMs: number,
  deps: BudgetSelfServiceDeps = {}
): SelfServiceLimitEntry[] {
  if (getBudgetRulesMode() === "off") return [];
  const store = deps.store ?? sqliteBudgetCounterStore;
  const plan = resolveBudgetPlan(apiKeyId, nowMs);
  const entries: SelfServiceLimitEntry[] = [];

  for (const allowance of plan.allowances) {
    const { spentUsd } = store.read({
      subjectType: "key",
      subjectId: apiKeyId,
      period: allowance.period,
      windowStart: windowStartMs(allowance.period, nowMs),
    });
    entries.push(
      entryFor(
        `budget_rule:allowance:${allowance.period}`,
        allowance.label,
        allowance.period,
        allowance.amountUsd,
        spentUsd,
        nowMs
      )
    );
  }

  for (const pool of plan.pools) {
    const { spentUsd } = store.read({
      subjectType: "group",
      subjectId: pool.groupId,
      period: pool.period,
      windowStart: windowStartMs(pool.period, nowMs),
    });
    entries.push(
      entryFor(
        `budget_rule:pool:${pool.groupId}:${pool.period}`,
        pool.label,
        pool.period,
        pool.amountUsd,
        spentUsd,
        nowMs
      )
    );
  }

  return entries;
}
