import { getMemberKeyIds, listRulesForGroup, runInBudgetTransaction } from "@/lib/db/budgetRules";
import { sqliteBudgetCounterStore } from "@/lib/db/budgetCounters";
import { sumLedgerSince } from "@/lib/db/costLedger";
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
interface SeedWrite {
  key: CounterKey;
  value: number;
}

interface SeedContext {
  nowMs: number;
  store: BudgetCounterStore;
  opts: SeedOptions;
  wanted: (period: BudgetPeriod) => boolean;
}

/** Whether the ledger has to be read for this counter at all (an existing row is kept). */
function needsSeed(ctx: SeedContext, key: CounterKey): boolean {
  return ctx.opts.force === true || !ctx.store.has(key);
}

function applySeedWrites(ctx: SeedContext, writes: SeedWrite[]): void {
  if (writes.length === 0) return;
  runInBudgetTransaction(() => {
    for (const { key, value } of writes) {
      if (ctx.opts.force) ctx.store.set(key, value);
      else if (!ctx.store.has(key)) ctx.store.setIfAbsent(key, value);
    }
  });
}

function keySeedWrites(ctx: SeedContext, keyId: string, periods: BudgetPeriod[]): SeedWrite[] {
  const writes: SeedWrite[] = [];
  for (const period of periods) {
    const windowStart = windowStartMs(period, ctx.nowMs);
    const key: CounterKey = { subjectType: "key", subjectId: keyId, period, windowStart };
    if (needsSeed(ctx, key)) {
      writes.push({ key, value: sumLedgerSince(keyId, new Date(windowStart).toISOString()) });
    }
  }
  return writes;
}

/**
 * Reads the ledger for a group's counters one member at a time and yields after each member, so
 * a caller can give the event loop back between members. Nothing is written here: the caller
 * applies the returned writes in one short transaction, so no request can land between "no row
 * yet" and "seeded".
 */
function* groupSeedWrites(ctx: SeedContext, groupId: string): Generator<void, SeedWrite[], void> {
  const keyIds = getMemberKeyIds(groupId);
  const memberPeriods = new Set(
    listRulesForGroup(groupId)
      .filter((r) => r.kind === "per_member" && r.amountUsd !== null && ctx.wanted(r.period))
      .map((r) => r.period)
  );
  const poolPeriods = new Set<BudgetPeriod>();
  const plans = keyIds.map((keyId) => ({ keyId, plan: resolveBudgetPlan(keyId, ctx.nowMs) }));
  for (const { plan } of plans) {
    for (const pool of plan.pools) {
      if (pool.groupId === groupId && ctx.wanted(pool.period)) poolPeriods.add(pool.period);
    }
  }
  const writes: SeedWrite[] = [];
  for (const { keyId, plan } of plans) {
    writes.push(
      ...keySeedWrites(
        ctx,
        keyId,
        plan.trackedPeriods.filter((p) => memberPeriods.has(p))
      )
    );
    yield;
  }
  for (const period of poolPeriods) {
    const windowStart = windowStartMs(period, ctx.nowMs);
    const key: CounterKey = { subjectType: "group", subjectId: groupId, period, windowStart };
    if (!needsSeed(ctx, key)) continue;
    const since = new Date(windowStart).toISOString();
    let total = 0;
    for (const keyId of keyIds) {
      total += sumLedgerSince(keyId, since);
      yield;
    }
    writes.push({ key, value: total });
  }
  return writes;
}

function makeContext(deps: BudgetDeps, opts: SeedOptions): SeedContext {
  return {
    nowMs: (deps.now ?? Date.now)(),
    store: deps.store ?? sqliteBudgetCounterStore,
    opts,
    wanted: (period) => !opts.periods || opts.periods.includes(period),
  };
}

function seedKeyScope(ctx: SeedContext, keyId: string): void {
  const periods = resolveBudgetPlan(keyId, ctx.nowMs).trackedPeriods.filter(ctx.wanted);
  applySeedWrites(ctx, keySeedWrites(ctx, keyId, periods));
}

export function seedBudgetCounters(
  scope: Scope,
  deps: BudgetDeps = {},
  opts: SeedOptions = {}
): void {
  const ctx = makeContext(deps, opts);
  if ("keyId" in scope) return seedKeyScope(ctx, scope.keyId);
  const work = groupSeedWrites(ctx, scope.groupId);
  let step = work.next();
  while (!step.done) step = work.next();
  applySeedWrites(ctx, step.value);
}

/** Members whose ledger is read before the event loop gets a turn (about 4 ms at 2000 rows each). */
export const SEED_CHUNK_MEMBERS = 10;

const yieldToEventLoop = () => new Promise<void>((resolve) => setImmediate(resolve));

/**
 * Same result as {@link seedBudgetCounters}, but a group is read in chunks of
 * {@link SEED_CHUNK_MEMBERS} members with a turn of the event loop in between, so saving a rule
 * for a large group does not stall every in-flight request and stream. The ledger is read while
 * requests keep running and the counters are written at the end, so spend recorded in that
 * short window can be missed by a `force` seed. A key scope is small and stays synchronous.
 */
export async function seedBudgetCountersChunked(
  scope: Scope,
  deps: BudgetDeps = {},
  opts: SeedOptions = {}
): Promise<void> {
  const ctx = makeContext(deps, opts);
  if ("keyId" in scope) return seedKeyScope(ctx, scope.keyId);
  const work = groupSeedWrites(ctx, scope.groupId);
  let steps = 0;
  let step = work.next();
  while (!step.done) {
    if (++steps % SEED_CHUNK_MEMBERS === 0) await yieldToEventLoop();
    step = work.next();
  }
  applySeedWrites(ctx, step.value);
}
