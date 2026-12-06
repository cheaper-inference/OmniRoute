import { getOverrideRules, listBudgetKeys } from "@/lib/db/budgetRules";
import { sqliteBudgetCounterStore } from "@/lib/db/budgetCounters";
import type { BudgetCounterStore } from "./counterStore";
import { resolveBudgetPlan } from "./resolver";
import type { BudgetPeriod, BudgetRule } from "./types";
import { windowStartMs } from "./windows";

export type PersonStatus = "ok" | "near" | "blocked" | "exempt";
export type PeopleFilter = "all" | "override" | "expiring" | "near" | "blocked";

export interface PersonRow {
  keyId: string;
  keyName: string;
  source: string;
  upn: string | null;
  displayName: string | null;
  override: BudgetRule | null;
  allowance: {
    amountUsd: number | null;
    period: BudgetPeriod;
    label: string;
    spentUsd: number;
  } | null;
  status: PersonStatus;
}

const NEAR_RATIO = 0.8;
const EXPIRING_MS = 7 * 24 * 60 * 60 * 1000;

function ratio(spent: number, amount: number): number {
  if (amount <= 0) return Number.POSITIVE_INFINITY;
  return spent / amount;
}

export function listPeople(
  q: { search?: string; status: PeopleFilter; page: number; pageSize: number },
  deps: { now?: () => number; store?: BudgetCounterStore } = {}
): { rows: PersonRow[]; total: number } {
  const nowMs = (deps.now ?? Date.now)();
  const store = deps.store ?? sqliteBudgetCounterStore;
  const keys = listBudgetKeys({ search: q.search });
  const overrides = getOverrideRules(
    keys.map((k) => k.keyId),
    nowMs
  );

  const evaluated: PersonRow[] = keys.map((k) => {
    const plan = resolveBudgetPlan(k.keyId, nowMs);
    const override = overrides.get(k.keyId)?.[0] ?? null;
    let status: PersonStatus = plan.exempt ? "exempt" : "ok";
    let allowance: PersonRow["allowance"] = null;
    let worst = -1;
    for (const a of plan.allowances) {
      const spentUsd = store.read({
        subjectType: "key",
        subjectId: k.keyId,
        period: a.period,
        windowStart: windowStartMs(a.period, nowMs),
      }).spentUsd;
      const r = ratio(spentUsd, a.amountUsd);
      if (r > worst) {
        worst = r;
        allowance = { amountUsd: a.amountUsd, period: a.period, label: a.label, spentUsd };
      }
    }
    let poolBlocked = false;
    for (const p of plan.pools) {
      const spent = store.read({
        subjectType: "group",
        subjectId: p.groupId,
        period: p.period,
        windowStart: windowStartMs(p.period, nowMs),
      }).spentUsd;
      if (spent >= p.amountUsd) poolBlocked = true;
    }
    if (!plan.exempt) {
      if (worst >= 1 || poolBlocked) status = "blocked";
      else if (worst >= NEAR_RATIO) status = "near";
    }
    return { ...k, override, allowance, status };
  });

  const filtered = evaluated.filter((row) => {
    switch (q.status) {
      case "override":
        return row.override !== null;
      case "expiring":
        return (
          row.override?.endsAt != null &&
          new Date(row.override.endsAt).getTime() - nowMs <= EXPIRING_MS
        );
      case "near":
        return row.status === "near";
      case "blocked":
        return row.status === "blocked";
      default:
        return true;
    }
  });

  const start = (q.page - 1) * q.pageSize;
  return { rows: filtered.slice(start, start + q.pageSize), total: filtered.length };
}
