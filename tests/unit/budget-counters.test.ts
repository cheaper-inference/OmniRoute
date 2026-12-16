import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-counters-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const counters = await import("../../src/lib/db/budgetCounters.ts");
const cache = await import("../../src/lib/budget/planCache.ts");
const rules = await import("../../src/lib/db/budgetRules.ts");
const windows = await import("../../src/lib/budget/windows.ts");

const store = counters.sqliteBudgetCounterStore;
const DAY = 86_400_000;
const now = Date.parse("2026-12-06T12:00:00.000Z");
const dayStart = windows.windowStartMs("daily", now);

type Key = {
  subjectType: "key" | "group";
  subjectId: string;
  period: "daily" | "weekly" | "monthly" | "total";
  windowStart: number;
};
const key = (id: string, period: Key["period"] = "daily", windowStart = dayStart): Key => ({
  subjectType: "key",
  subjectId: id,
  period,
  windowStart,
});
const plan = (expiresAtMs: number | null = null) => ({
  allowances: [],
  pools: [],
  trackedPeriods: [],
  exempt: false,
  hasRules: false,
  expiresAtMs,
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("add accumulates", () => {
  const k = key("acc");
  store.add([k], 1.5);
  store.add([k], 0.25);
  assert.equal(store.read(k).spentUsd, 1.75);
});

test("add writes all keys in one call", () => {
  const ks = [key("multi"), key("multi", "monthly", windows.windowStartMs("monthly", now))];
  store.add(ks, 2);
  assert.equal(store.read(ks[0]).spentUsd, 2);
  assert.equal(store.read(ks[1]).spentUsd, 2);
});

test("set overwrites", () => {
  const k = key("set");
  store.add([k], 5);
  store.set(k, 1);
  assert.equal(store.read(k).spentUsd, 1);
});

test("read of a missing row is zero/null", () => {
  assert.deepEqual(store.read(key("missing")), { spentUsd: 0, unpricedAt: null });
});

test("markUnpriced stores the timestamp and keeps spent", () => {
  const k = key("unp");
  store.add([k], 3);
  store.markUnpriced([k], 12345);
  assert.deepEqual(store.read(k), { spentUsd: 3, unpricedAt: 12345 });
  const fresh = key("unp-fresh");
  store.markUnpriced([fresh], 99);
  assert.deepEqual(store.read(fresh), { spentUsd: 0, unpricedAt: 99 });
});

test("prune removes a five-day-old daily row, keeps today's and total", () => {
  const old = key("prune", "daily", dayStart - 5 * DAY);
  const today = key("prune", "daily", dayStart);
  const total = key("prune", "total", 0);
  store.add([old, today, total], 1);
  assert.ok(store.prune(now) >= 1);
  assert.equal(store.read(old).spentUsd, 0);
  assert.equal(store.read(today).spentUsd, 1);
  assert.equal(store.read(total).spentUsd, 1);
});

test("deleteSubject removes every period of one subject", () => {
  const ks = [
    key("del"),
    key("del", "monthly", windows.windowStartMs("monthly", now)),
    key("del", "total", 0),
  ];
  const other = key("del-other");
  store.add([...ks, other], 1);
  assert.equal(store.deleteSubject("key", "del"), 3);
  for (const k of ks) assert.equal(store.read(k).spentUsd, 0);
  assert.equal(store.read(other).spentUsd, 1);
});

test("cache entry expires at plan.expiresAtMs inside the TTL", () => {
  cache.invalidateBudgetPlans();
  cache.setCachedPlan("k1", plan(now + 1000), now);
  assert.ok(cache.getCachedPlan("k1", now + 999));
  assert.equal(cache.getCachedPlan("k1", now + 1000), undefined);
  cache.setCachedPlan("k2", plan(null), now);
  assert.ok(cache.getCachedPlan("k2", now + 29_999));
  assert.equal(cache.getCachedPlan("k2", now + 30_000), undefined);
});

test("invalidateBudgetPlans empties the cache", () => {
  cache.setCachedPlan("k3", plan(), now);
  cache.invalidateBudgetPlans();
  assert.equal(cache.getCachedPlan("k3", now), undefined);
});

test("a rule write invalidates the cache", () => {
  const db = core.getDbInstance();
  db.prepare(
    "INSERT INTO api_keys (id, name, key, created_at) VALUES (?, ?, ?, datetime('now'))"
  ).run("inv-key", "inv", "sk-inv");
  cache.setCachedPlan("k4", plan(), now);
  rules.upsertBudgetRule(
    { scopeType: "key", scopeId: "inv-key", kind: "per_member", period: "daily", amountUsd: 1 },
    null
  );
  assert.equal(cache.getCachedPlan("k4", now), undefined);
});

function seedKey(id: string) {
  core
    .getDbInstance()
    .prepare(
      "INSERT OR IGNORE INTO api_keys (id, name, key, created_at) VALUES (?, ?, ?, datetime('now'))"
    )
    .run(id, id, `sk-${id}`);
}
function keyRule(keyId: string, period: Key["period"], amountUsd = 1) {
  return rules.upsertBudgetRule(
    { scopeType: "key", scopeId: keyId, kind: "per_member", period, amountUsd },
    null
  );
}
function seedCache(id: string) {
  cache.invalidateBudgetPlans();
  cache.setCachedPlan(id, plan(), now);
}
const cached = (id: string) => cache.getCachedPlan(id, now) !== undefined;

test("upsertBudgetRule update branch invalidates the cache", () => {
  seedKey("inv-upd");
  keyRule("inv-upd", "daily");
  seedCache("c1");
  keyRule("inv-upd", "daily", 2);
  assert.equal(cached("c1"), false);
});

test("updateBudgetRule invalidates the cache", () => {
  seedKey("inv-upd2");
  const r = keyRule("inv-upd2", "daily");
  seedCache("c2");
  rules.updateBudgetRule(r.id, { amountUsd: 5 });
  assert.equal(cached("c2"), false);
});

test("deleteBudgetRules invalidates the cache", () => {
  seedKey("inv-del");
  const r = keyRule("inv-del", "daily");
  seedCache("c3");
  rules.deleteBudgetRules([r.id]);
  assert.equal(cached("c3"), false);
});

test("deleteRulesForGroup invalidates the cache", () => {
  seedCache("c4");
  rules.deleteRulesForGroup("no-such-group");
  assert.equal(cached("c4"), false);
});

test("deleteOverridesForKey invalidates the cache", () => {
  seedKey("inv-ovr");
  keyRule("inv-ovr", "daily");
  seedCache("c5");
  rules.deleteOverridesForKey("inv-ovr");
  assert.equal(cached("c5"), false);
});

test("a failed rule write leaves the cache intact", () => {
  seedKey("inv-fail");
  const a = keyRule("inv-fail", "daily");
  keyRule("inv-fail", "weekly");
  seedCache("c6");
  assert.throws(() => rules.updateBudgetRule("missing-id", { amountUsd: 1 }));
  assert.throws(() => rules.updateBudgetRule(a.id, { period: "weekly" }));
  assert.throws(() =>
    rules.upsertBudgetRule(
      { scopeType: "group", scopeId: "g", kind: "pooled", period: "daily", amountUsd: null },
      null
    )
  );
  assert.equal(cached("c6"), true);
  cache.invalidateBudgetPlans();
});

test("the cache evicts beyond 5000 entries", () => {
  cache.invalidateBudgetPlans();
  for (let i = 0; i < 5001; i++) cache.setCachedPlan(`e${i}`, plan(), now);
  assert.equal(cache.getCachedPlan("e0", now), undefined);
  assert.ok(cache.getCachedPlan("e5000", now));
  cache.invalidateBudgetPlans();
});
