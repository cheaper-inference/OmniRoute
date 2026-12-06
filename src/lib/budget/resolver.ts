import { getRuleRowsForKey, hasAnyBudgetRule } from "@/lib/db/budgetRules";
import { getCachedHasRules, getCachedPlan, setCachedHasRules, setCachedPlan } from "./planCache";
import type { AllowanceLimit, BudgetPeriod, BudgetPlan, PoolLimit } from "./types";

const OVERRIDE_LABEL = "personal allowance";

function emptyPlan(): BudgetPlan {
  return {
    allowances: [],
    pools: [],
    trackedPeriods: [],
    exempt: false,
    hasRules: false,
    expiresAtMs: null,
  };
}

function anyRuleExists(nowMs: number): boolean {
  const cached = getCachedHasRules(nowMs);
  if (cached !== undefined) return cached;
  const value = hasAnyBudgetRule();
  setCachedHasRules(value, nowMs);
  return value;
}

function buildPlan(apiKeyId: string, nowMs: number): BudgetPlan {
  const { overrides, groupRules } = getRuleRowsForKey(apiKeyId, nowMs);
  const tracked = new Set<BudgetPeriod>();
  const allowances: AllowanceLimit[] = [];
  const pools: PoolLimit[] = [];
  let exempt = false;
  let expiresAtMs: number | null = null;

  for (const r of groupRules) {
    if (r.kind === "pooled" && r.amountUsd !== null) {
      pools.push({
        groupId: r.scopeId,
        label: r.groupName,
        period: r.period,
        amountUsd: r.amountUsd,
        ruleId: r.id,
      });
    }
  }

  for (const o of overrides) {
    tracked.add(o.period);
    if (o.endsAt !== null) {
      const ends = new Date(o.endsAt).getTime();
      if (expiresAtMs === null || ends < expiresAtMs) expiresAtMs = ends;
    }
  }
  const perMember = groupRules.filter((r) => r.kind === "per_member" && r.amountUsd !== null);
  for (const r of perMember) tracked.add(r.period);

  if (overrides.length > 0) {
    for (const o of overrides) {
      if (o.amountUsd === null) {
        exempt = true;
        continue;
      }
      allowances.push({
        period: o.period,
        amountUsd: o.amountUsd,
        source: "override",
        ruleId: o.id,
        label: OVERRIDE_LABEL,
        updatedAtMs: new Date(o.updatedAt).getTime(),
      });
    }
  } else {
    const best = new Map<BudgetPeriod, (typeof perMember)[number]>();
    for (const r of perMember) {
      const cur = best.get(r.period);
      if (!cur || (r.amountUsd as number) > (cur.amountUsd as number)) best.set(r.period, r);
    }
    for (const r of best.values()) {
      allowances.push({
        period: r.period,
        amountUsd: r.amountUsd as number,
        source: "group",
        ruleId: r.id,
        label: r.groupName,
        updatedAtMs: new Date(r.updatedAt).getTime(),
      });
    }
  }

  return {
    allowances,
    pools,
    trackedPeriods: [...tracked],
    // "No limit" only while no numeric personal allowance is live: those are still enforced.
    exempt: exempt && allowances.length === 0,
    hasRules: overrides.length > 0 || groupRules.length > 0,
    expiresAtMs,
  };
}

export function resolveBudgetPlan(apiKeyId: string, nowMs: number = Date.now()): BudgetPlan {
  const cached = getCachedPlan(apiKeyId, nowMs);
  if (cached) return cached;
  const plan = anyRuleExists(nowMs) ? buildPlan(apiKeyId, nowMs) : emptyPlan();
  setCachedPlan(apiKeyId, plan, nowMs);
  return plan;
}
