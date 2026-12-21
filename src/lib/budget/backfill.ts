import {
  getExistingKeyIds,
  getMemberKeyIds,
  groupExists,
  listRulesForGroup,
  runInBudgetTransaction,
} from "@/lib/db/budgetRules";
import { sqliteBudgetCounterStore } from "@/lib/db/budgetCounters";
import { sumLedgerBetween, sumLedgerSince } from "@/lib/db/costLedger";
import type { BudgetCounterStore, CounterKey } from "./counterStore";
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
interface SeedContext {
  nowMs: number;
  store: BudgetCounterStore;
  opts: SeedOptions;
  wanted: (period: BudgetPeriod) => boolean;
}

function makeContext(deps: BudgetDeps, opts: SeedOptions): SeedContext {
  return {
    nowMs: (deps.now ?? Date.now)(),
    store: deps.store ?? sqliteBudgetCounterStore,
    opts,
    wanted: (period) => !opts.periods || opts.periods.includes(period),
  };
}

/**
 * A person's own counters are small, so they are read and written in one synchronous step: no
 * request can record spend between "no row yet" and "seeded".
 */
function seedKeyScope(ctx: SeedContext, keyId: string): void {
  const periods = resolveBudgetPlan(keyId, ctx.nowMs).trackedPeriods.filter(ctx.wanted);
  runInBudgetTransaction(() => {
    for (const period of periods) {
      const windowStart = windowStartMs(period, ctx.nowMs);
      const key: CounterKey = { subjectType: "key", subjectId: keyId, period, windowStart };
      if (ctx.opts.force)
        ctx.store.set(key, sumLedgerSince(keyId, new Date(windowStart).toISOString()));
      else if (!ctx.store.has(key)) {
        ctx.store.setIfAbsent(key, sumLedgerSince(keyId, new Date(windowStart).toISOString()));
      }
    }
  });
}

/** One counter of a group seed: where to add the ledger sum, and how to read it in steps. */
interface SeedTask {
  key: CounterKey;
  /** Set for a member's own counter; unset for the group's pool counter. */
  keyId: string | null;
  read: () => Generator<void, number, void>;
}

function* readKeySum(keyId: string, windowStart: number, untilIso: string) {
  yield;
  return sumLedgerBetween(keyId, new Date(windowStart).toISOString(), untilIso);
}

function* readPoolSum(keyIds: string[], windowStart: number, untilIso: string) {
  const since = new Date(windowStart).toISOString();
  let total = 0;
  for (const keyId of keyIds) {
    total += sumLedgerBetween(keyId, since, untilIso);
    yield;
  }
  return total;
}

/**
 * Decides, in one synchronous step and in one transaction, which counters this seed owns and
 * starts each of them at zero (`set` when `force`, otherwise only counters with no row). From
 * that moment spend recorded by requests lands on those rows through the normal `add`, so the
 * ledger sums read afterwards are added on top instead of replacing or skipping the row. The
 * sums stop at the seed's start time, so spend recorded after it is never counted twice.
 */
function planGroupSeed(ctx: SeedContext, groupId: string): SeedTask[] {
  const keyIds = getMemberKeyIds(groupId);
  const memberPeriods = new Set(
    listRulesForGroup(groupId)
      .filter((r) => r.kind === "per_member" && r.amountUsd !== null && ctx.wanted(r.period))
      .map((r) => r.period)
  );
  const plans = keyIds.map((keyId) => ({ keyId, plan: resolveBudgetPlan(keyId, ctx.nowMs) }));
  const poolPeriods = new Set<BudgetPeriod>();
  for (const { plan } of plans) {
    for (const pool of plan.pools) {
      if (pool.groupId === groupId && ctx.wanted(pool.period)) poolPeriods.add(pool.period);
    }
  }
  const untilIso = new Date(ctx.nowMs).toISOString();
  const tasks: SeedTask[] = [];
  const claim = (key: CounterKey): boolean => {
    if (ctx.opts.force) {
      ctx.store.set(key, 0);
      return true;
    }
    if (ctx.store.has(key)) return false;
    ctx.store.setIfAbsent(key, 0);
    return true;
  };
  runInBudgetTransaction(() => {
    for (const { keyId, plan } of plans) {
      for (const period of plan.trackedPeriods.filter((p) => memberPeriods.has(p))) {
        const windowStart = windowStartMs(period, ctx.nowMs);
        const key: CounterKey = { subjectType: "key", subjectId: keyId, period, windowStart };
        if (claim(key)) {
          tasks.push({ key, keyId, read: () => readKeySum(keyId, windowStart, untilIso) });
        }
      }
    }
    for (const period of poolPeriods) {
      const windowStart = windowStartMs(period, ctx.nowMs);
      const key: CounterKey = { subjectType: "group", subjectId: groupId, period, windowStart };
      if (claim(key)) {
        tasks.push({ key, keyId: null, read: () => readPoolSum(keyIds, windowStart, untilIso) });
      }
    }
  });
  return tasks;
}

/**
 * Reads each claimed counter's ledger sum (yielding between reads) and adds it. A person or
 * group deleted in the meantime is skipped, so no row is written back for a subject that is gone.
 */
function* runGroupSeed(ctx: SeedContext, groupId: string, tasks: SeedTask[]) {
  for (const task of tasks) {
    const total: number = yield* task.read();
    const stillThere =
      task.keyId === null ? groupExists(groupId) : getExistingKeyIds([task.keyId]).size > 0;
    if (stillThere && total > 0) ctx.store.add([task.key], total);
    yield;
  }
}

export function seedBudgetCounters(
  scope: Scope,
  deps: BudgetDeps = {},
  opts: SeedOptions = {}
): void {
  const ctx = makeContext(deps, opts);
  if ("keyId" in scope) return seedKeyScope(ctx, scope.keyId);
  const work = runGroupSeed(ctx, scope.groupId, planGroupSeed(ctx, scope.groupId));
  while (!work.next().done);
}

/** Ledger reads done before the event loop gets a turn (each is a few hundred microseconds). */
export const SEED_CHUNK_STEPS = 10;

const yieldToEventLoop = () => new Promise<void>((resolve) => setImmediate(resolve));

/**
 * Same result as {@link seedBudgetCounters}, but a group is read in chunks of
 * {@link SEED_CHUNK_STEPS} reads with a turn of the event loop in between, so saving a rule for
 * a large group does not stall every in-flight request and stream.
 *
 * Which counters the seed owns is decided, and each starts at zero, in the same synchronous
 * step as the caller's rule write; the ledger sums (bounded at that moment) are added after.
 * Spend recorded while the seed runs therefore neither creates a row the seed would skip nor is
 * overwritten by it. A `force` seed (a group switched back on) restarts its counters at zero, so
 * spend counted but not yet in the ledger at that moment is dropped. A key scope is small and
 * stays synchronous. If the seed fails midway, its unread counters keep only the spend recorded
 * since the seed started.
 */
export async function seedBudgetCountersChunked(
  scope: Scope,
  deps: BudgetDeps = {},
  opts: SeedOptions = {}
): Promise<void> {
  const ctx = makeContext(deps, opts);
  if ("keyId" in scope) return seedKeyScope(ctx, scope.keyId);
  const work = runGroupSeed(ctx, scope.groupId, planGroupSeed(ctx, scope.groupId));
  let steps = 0;
  while (!work.next().done) {
    if (++steps % SEED_CHUNK_STEPS === 0) await yieldToEventLoop();
  }
}
