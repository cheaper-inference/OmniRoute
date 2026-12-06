import { getMemberKeyIds } from "@/lib/db/budgetRules";
import { sqliteBudgetCounterStore } from "@/lib/db/budgetCounters";
import { sumLedgerSince } from "@/lib/db/costLedger";
import type { BudgetDeps } from "./enforce";
import { resolveBudgetPlan } from "./resolver";
import { windowStartMs } from "./windows";

type Scope = { keyId: string } | { groupId: string };

/** Admin-path only: sets counters from the ledger. Never call on the request path. */
export function seedBudgetCounters(scope: Scope, deps: BudgetDeps = {}): void {
  const nowMs = (deps.now ?? Date.now)();
  const store = deps.store ?? sqliteBudgetCounterStore;
  const keyIds = "keyId" in scope ? [scope.keyId] : getMemberKeyIds(scope.groupId);

  for (const keyId of keyIds) {
    const plan = resolveBudgetPlan(keyId, nowMs);
    for (const period of plan.trackedPeriods) {
      const windowStart = windowStartMs(period, nowMs);
      store.set(
        { subjectType: "key", subjectId: keyId, period, windowStart },
        sumLedgerSince(keyId, new Date(windowStart).toISOString())
      );
    }
  }

  if ("groupId" in scope) {
    // Pooled counters: sum over current members, for the pool rules of this group.
    const pools = new Map<string, { period: Parameters<typeof windowStartMs>[0] }>();
    for (const keyId of keyIds) {
      for (const pool of resolveBudgetPlan(keyId, nowMs).pools) {
        if (pool.groupId === scope.groupId) pools.set(pool.period, { period: pool.period });
      }
    }
    for (const { period } of pools.values()) {
      const windowStart = windowStartMs(period, nowMs);
      const since = new Date(windowStart).toISOString();
      let total = 0;
      for (const keyId of keyIds) total += sumLedgerSince(keyId, since);
      store.set({ subjectType: "group", subjectId: scope.groupId, period, windowStart }, total);
    }
  }
}
