import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

type Period = "daily" | "weekly" | "monthly" | "total";
type Kind = "per_member" | "pooled";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-enforce-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const rules = await import("../../src/lib/db/budgetRules.ts");
const counters = await import("../../src/lib/db/budgetCounters.ts");
const enforce = await import("../../src/lib/budget/enforce.ts");
const windows = await import("../../src/lib/budget/windows.ts");
const cache = await import("../../src/lib/budget/planCache.ts");

const db = () => core.getDbInstance();
const store = counters.sqliteBudgetCounterStore;
let seq = 0;

test.beforeEach(() => {
  delete process.env.BUDGET_RULES_MODE;
  delete process.env.BUDGET_RULES_ERROR_POLICY;
  process.env.UNPRICED_USAGE_BUDGET_POLICY = "fail_closed";
  cache.invalidateBudgetPlans();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

function newKey(): string {
  const id = `k${++seq}`;
  db()
    .prepare("INSERT INTO api_keys (id, name, key, created_at) VALUES (?, ?, ?, datetime('now'))")
    .run(id, id, `sk-${id}`);
  return id;
}
function newGroup(keyIds: string[]): string {
  const id = `g${++seq}`;
  db().prepare("INSERT INTO key_groups (id, name, is_active) VALUES (?, ?, 1)").run(id, id);
  for (const k of keyIds) {
    db().prepare("INSERT INTO key_group_members (key_id, group_id) VALUES (?, ?)").run(k, id);
  }
  return id;
}
function groupRule(groupId: string, period: Period, amountUsd: number, kind: Kind = "per_member") {
  return rules.upsertBudgetRule(
    { scopeType: "group", scopeId: groupId, kind, period, amountUsd },
    null
  );
}
function override(keyId: string, period: Period, amountUsd: number | null) {
  return rules.upsertBudgetRule(
    { scopeType: "key", scopeId: keyId, kind: "per_member", period, amountUsd },
    null
  );
}
const ck = (subjectType: "key" | "group", subjectId: string, period: Period, now: number) => ({
  subjectType,
  subjectId,
  period,
  windowStart: windows.windowStartMs(period, now),
});

test("blocks at exactly the cap and allows below it", () => {
  const k = newKey();
  groupRule(newGroup([k]), "monthly", 10);
  const now = Date.now();
  store.set(ck("key", k, "monthly", now), 9.99);
  assert.equal(enforce.checkBudgetRules(k).allowed, true);
  store.set(ck("key", k, "monthly", now), 10);
  const v = enforce.checkBudgetRules(k);
  assert.equal(v.allowed, false);
  assert.equal(v.reason, "allowance_exceeded");
  assert.equal(v.spentUsd, 10);
  assert.equal(v.resetAtMs, windows.windowResetMs("monthly", now));
});

test("amount 0 blocks immediately", () => {
  const k = newKey();
  override(k, "monthly", 0);
  assert.equal(enforce.checkBudgetRules(k).allowed, false);
});

test("both periods are checked", () => {
  const k = newKey();
  const g = newGroup([k]);
  // Daily is evaluated first and still has room: only the monthly allowance can block.
  groupRule(g, "daily", 100);
  groupRule(g, "monthly", 5);
  store.set(ck("key", k, "daily", Date.now()), 1);
  store.set(ck("key", k, "monthly", Date.now()), 5);
  const v = enforce.checkBudgetRules(k);
  assert.equal(v.allowed, false);
  assert.equal(v.reason, "allowance_exceeded");
  assert.equal(v.limit?.period, "monthly");
});

test("pool full while allowance has room reports pool_exceeded", () => {
  const k = newKey();
  const g = newGroup([k]);
  groupRule(g, "monthly", 100);
  groupRule(g, "monthly", 50, "pooled");
  store.set(ck("group", g, "monthly", Date.now()), 50);
  const v = enforce.checkBudgetRules(k);
  assert.equal(v.allowed, false);
  assert.equal(v.reason, "pool_exceeded");
});

test("exempt override allows but pools still block", () => {
  const k = newKey();
  const g = newGroup([k]);
  groupRule(g, "monthly", 1, "pooled");
  override(k, "monthly", null);
  assert.equal(enforce.checkBudgetRules(k).allowed, true);
  store.set(ck("group", g, "monthly", Date.now()), 1);
  assert.equal(enforce.checkBudgetRules(k).reason, "pool_exceeded");
});

test("no key or no rules: allowed and store.read is never called", () => {
  let reads = 0;
  const spy = { ...store, read: () => (reads++, { spentUsd: 0, unpricedAt: null }) };
  assert.equal(enforce.checkBudgetRules(null, { store: spy }).allowed, true);
  assert.equal(enforce.checkBudgetRules(undefined, { store: spy }).allowed, true);
  assert.equal(enforce.checkBudgetRules(newKey(), { store: spy }).allowed, true);
  const exemptKey = newKey();
  override(exemptKey, "monthly", null);
  assert.equal(enforce.checkBudgetRules(exemptKey, { store: spy }).allowed, true);
  assert.equal(reads, 0);
});

test("zero, negative, NaN and Infinity writes nothing", () => {
  const k = newKey();
  groupRule(newGroup([k]), "monthly", 10);
  for (const amount of [0, -1, NaN, Infinity]) enforce.recordBudgetRuleSpend(k, amount);
  assert.equal(store.read(ck("key", k, "monthly", Date.now())).spentUsd, 0);
});

test("recordBudgetRuleSpend writes key counters for tracked periods and group pools", () => {
  const k = newKey();
  const g = newGroup([k]);
  groupRule(g, "daily", 10);
  groupRule(g, "monthly", 10);
  groupRule(g, "weekly", 100, "pooled");
  const now = Date.now();
  enforce.recordBudgetRuleSpend(k, 2.5);
  assert.equal(store.read(ck("key", k, "daily", now)).spentUsd, 2.5);
  assert.equal(store.read(ck("key", k, "monthly", now)).spentUsd, 2.5);
  assert.equal(store.read(ck("key", k, "weekly", now)).spentUsd, 0);
  assert.equal(store.read(ck("group", g, "weekly", now)).spentUsd, 2.5);
});

test("recordBudgetRuleSpend on a rule-less key never touches the store", () => {
  let calls = 0;
  const spy = { ...store, add: () => void calls++, markUnpriced: () => void calls++ };
  const k = newKey();
  enforce.recordBudgetRuleSpend(k, 1, { store: spy });
  enforce.recordBudgetRuleUnpriced(k, { store: spy });
  assert.equal(calls, 0);
});

test("fail_closed blocks on unpriced usage; count_as_zero allows", () => {
  const k = newKey();
  groupRule(newGroup([k]), "monthly", 10);
  enforce.recordBudgetRuleUnpriced(k, { now: () => Date.now() + 1000 });
  const v = enforce.checkBudgetRules(k, { now: () => Date.now() + 1000 });
  assert.equal(v.allowed, false);
  assert.equal(v.reason, "unpriced_usage");
  process.env.UNPRICED_USAGE_BUDGET_POLICY = "count_as_zero";
  assert.equal(enforce.checkBudgetRules(k).allowed, true);
});

test("unpriced flag older than the rule's updatedAt is ignored", () => {
  const k = newKey();
  groupRule(newGroup([k]), "monthly", 10);
  store.markUnpriced([ck("key", k, "monthly", Date.now())], 1000);
  assert.equal(enforce.checkBudgetRules(k).allowed, true);
});

test("a pool is never unpriced-blocked by one member's flag", () => {
  const k = newKey();
  const g = newGroup([k]);
  groupRule(g, "monthly", 100, "pooled");
  store.markUnpriced([ck("group", g, "monthly", Date.now())], Date.now() + 1000);
  enforce.recordBudgetRuleUnpriced(k);
  assert.equal(enforce.checkBudgetRules(k).allowed, true);
});

test("shadow mode logs and allows; off allows", () => {
  const k = newKey();
  override(k, "monthly", 0);
  process.env.BUDGET_RULES_MODE = "shadow";
  assert.equal(enforce.getBudgetRulesMode(), "shadow");
  assert.equal(enforce.checkBudgetRules(k).allowed, true);
  process.env.BUDGET_RULES_MODE = "off";
  assert.equal(enforce.checkBudgetRules(k).allowed, true);
  process.env.BUDGET_RULES_MODE = "bogus";
  assert.equal(enforce.getBudgetRulesMode(), "enforce");
  assert.equal(enforce.checkBudgetRules(k).allowed, false);
});

test("recording still happens in off mode", () => {
  const k = newKey();
  groupRule(newGroup([k]), "monthly", 10);
  process.env.BUDGET_RULES_MODE = "off";
  enforce.recordBudgetRuleSpend(k, 3);
  assert.equal(store.read(ck("key", k, "monthly", Date.now())).spentUsd, 3);
});

test("internal store errors allow the request", () => {
  const k = newKey();
  override(k, "monthly", 0);
  const broken = {
    ...store,
    read: () => {
      throw new Error("boom");
    },
    add: () => {
      throw new Error("boom");
    },
  };
  assert.equal(enforce.checkBudgetRules(k, { store: broken }).allowed, true);
  assert.doesNotThrow(() => enforce.recordBudgetRuleSpend(k, 1, { store: broken }));
});

test("fail_closed refuses an unavailable allowance or shared-pool counter", () => {
  const personal = newKey();
  override(personal, "monthly", 10);
  const pooled = newKey();
  groupRule(newGroup([pooled]), "monthly", 10, "pooled");
  const broken = {
    ...store,
    read: () => {
      throw new Error("synthetic counter failure");
    },
  };
  process.env.BUDGET_RULES_ERROR_POLICY = "fail_closed";
  for (const key of [personal, pooled]) {
    const verdict = enforce.checkBudgetRules(key, { store: broken });
    assert.equal(verdict.allowed, false);
    assert.equal(verdict.reason, "budget_unavailable");
    assert.equal(verdict.limit, null);
    assert.equal(verdict.resetAtMs, null);
  }
  // A healthy lookup is still evaluated by the existing limits.
  assert.equal(enforce.checkBudgetRules(personal).allowed, true);
  store.set(ck("key", personal, "monthly", Date.now()), 10);
  assert.equal(enforce.checkBudgetRules(personal).reason, "allowance_exceeded");
});

test("fail_closed also refuses when the budget plan itself cannot be read", (t) => {
  const key = newKey();
  override(key, "monthly", 10);
  const connection = db();
  const prepare = connection.prepare.bind(connection);
  t.mock.method(connection, "prepare", (sql: string) => {
    if (sql.includes("SELECT 1 FROM budget_rules")) throw new Error("synthetic plan failure");
    return prepare(sql);
  });
  process.env.BUDGET_RULES_ERROR_POLICY = "fail_closed";
  assert.equal(enforce.checkBudgetRules(key).reason, "budget_unavailable");
});

test("store failure policy preserves shadow, off, and healthy rule-less keys", () => {
  const key = newKey();
  override(key, "monthly", 10);
  const ruleLess = newKey();
  let reads = 0;
  const broken = {
    ...store,
    read: () => {
      reads++;
      throw new Error("synthetic counter failure");
    },
  };
  process.env.BUDGET_RULES_ERROR_POLICY = "fail_closed";
  assert.equal(enforce.checkBudgetRules(ruleLess, { store: broken }).allowed, true);
  assert.equal(enforce.checkBudgetRules(null, { store: broken }).allowed, true);
  process.env.BUDGET_RULES_MODE = "shadow";
  assert.equal(enforce.checkBudgetRules(key, { store: broken }).allowed, true);
  assert.equal(reads, 1);
  process.env.BUDGET_RULES_MODE = "off";
  assert.equal(enforce.checkBudgetRules(key, { store: broken }).allowed, true);
  assert.equal(reads, 1);
});

test("unset or explicit fail_open preserves compatibility; invalid explicit policy fails closed", () => {
  const key = newKey();
  override(key, "monthly", 10);
  const broken = {
    ...store,
    read: () => {
      throw new Error("synthetic counter failure");
    },
  };
  for (const value of ["", " FAIL_OPEN "]) {
    process.env.BUDGET_RULES_ERROR_POLICY = value;
    assert.equal(enforce.checkBudgetRules(key, { store: broken }).allowed, true);
  }
  for (const value of [" FAIL_CLOSED ", "typo"]) {
    process.env.BUDGET_RULES_ERROR_POLICY = value;
    assert.equal(enforce.checkBudgetRules(key, { store: broken }).reason, "budget_unavailable");
  }
});
