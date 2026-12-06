import { getMemberKeyIds, listRulesForGroup } from "@/lib/db/budgetRules";
import { sqliteBudgetCounterStore } from "@/lib/db/budgetCounters";
import { sumLedgerSince } from "@/lib/db/costLedger";
import type { CounterKey } from "./counterStore";
import type { BudgetDeps } from "./enforce";
import { resolveBudgetPlan } from "./resolver";
import type { BudgetPeriod } from "./types";
import { windowStartMs } from "./windows";

type Scope = { keyId: string } | { groupId: string };

export interface SeedOptions {
  /** Seed only these periods. Default: every period the scope has a counter for. */
  periods?: BudgetPeriod[];
  /**
   * Overwrite counters that already have a row. Default: write only counters with no row yet,
   * because an existing row holds live spend that the ledger may not have caught up with, and a
   * pool's row holds spend of former members that a re-sum over current members would drop.
   */
  force?: boolean;
}

/**
 * Starts budget counters from the cost ledger. Never call on the request path.
 *
 * Runs after an admin rule or override write (only for the rule's own period), when a key is
 * really added to a group (`addKeyToGroup`, which also runs during an Entra SSO login whenever
 * the user's group membership changes), and when a group is switched back on. Each counter it
 * writes costs one ledger aggregate per member key; for a `total` period that sums the key's
 * whole ledger history.
 *
 * Group scope seeds the member counters of the group's per-member periods and the group's pool
 * counters (the sum of current members' ledger spend). A group that is switched off is in no
 * plan, so nothing is seeded for it until it is switched back on.
 */
export function seedBudgetCounters(
  scope: Scope,
  deps: BudgetDeps = {},
  opts: SeedOptions = {}
): void {
  const nowMs = (deps.now ?? Date.now)();
  const store = deps.store ?? sqliteBudgetCounterStore;
  const wanted = (period: BudgetPeriod) => !opts.periods || opts.periods.includes(period);
  const seed = (key: CounterKey, ledgerSpend: () => number) => {
    if (opts.force) store.set(key, ledgerSpend());
    else if (!store.has(key)) store.setIfAbsent(key, ledgerSpend());
  };
  const seedKey = (keyId: string, periods: BudgetPeriod[]) => {
    for (const period of periods) {
      const windowStart = windowStartMs(period, nowMs);
      seed({ subjectType: "key", subjectId: keyId, period, windowStart }, () =>
        sumLedgerSince(keyId, new Date(windowStart).toISOString())
      );
    }
  };

  if ("keyId" in scope) {
    seedKey(scope.keyId, resolveBudgetPlan(scope.keyId, nowMs).trackedPeriods.filter(wanted));
    return;
  }

  const { groupId } = scope;
  const keyIds = getMemberKeyIds(groupId);
  const memberPeriods = new Set(
    listRulesForGroup(groupId)
      .filter((r) => r.kind === "per_member" && r.amountUsd !== null && wanted(r.period))
      .map((r) => r.period)
  );
  const poolPeriods = new Set<BudgetPeriod>();
  for (const keyId of keyIds) {
    const plan = resolveBudgetPlan(keyId, nowMs);
    seedKey(
      keyId,
      plan.trackedPeriods.filter((p) => memberPeriods.has(p))
    );
    for (const pool of plan.pools) {
      if (pool.groupId === groupId && wanted(pool.period)) poolPeriods.add(pool.period);
    }
  }
  for (const period of poolPeriods) {
    const windowStart = windowStartMs(period, nowMs);
    const since = new Date(windowStart).toISOString();
    seed({ subjectType: "group", subjectId: groupId, period, windowStart }, () =>
      keyIds.reduce((total, keyId) => total + sumLedgerSince(keyId, since), 0)
    );
  }
}
