import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

type Period = "daily" | "weekly" | "monthly" | "total";
type Kind = "per_member" | "pooled";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-resolver-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const rules = await import("../../src/lib/db/budgetRules.ts");
const { resolveBudgetPlan } = await import("../../src/lib/budget/resolver.ts");
const cache = await import("../../src/lib/budget/planCache.ts");

const db = () => core.getDbInstance();
const NOW = Date.parse("2030-01-15T12:00:00Z");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

function addKey(id: string) {
  db()
    .prepare("INSERT INTO api_keys (id, name, key, created_at) VALUES (?, ?, ?, datetime('now'))")
    .run(id, id, `sk-${id}`);
}
function addGroup(id: string, name = id, active = 1) {
  db()
    .prepare("INSERT INTO key_groups (id, name, is_active) VALUES (?, ?, ?)")
    .run(id, name, active);
}
function addMember(keyId: string, groupId: string) {
  db()
    .prepare("INSERT INTO key_group_members (key_id, group_id) VALUES (?, ?)")
    .run(keyId, groupId);
}
const grp = (scopeId: string, period: Period, amountUsd: number, kind: Kind = "per_member") => ({
  scopeType: "group" as const,
  scopeId,
  kind,
  period,
  amountUsd,
});
const ovr = (scopeId: string, period: Period, amountUsd: number | null, endsAt?: string) => ({
  scopeType: "key" as const,
  scopeId,
  kind: "per_member" as const,
  period,
  amountUsd,
  endsAt,
});

test("no rules at all -> empty plan with hasRules=false", () => {
  addKey("k-none");
  const plan = resolveBudgetPlan("k-none", NOW);
  assert.deepEqual(plan, {
    allowances: [],
    pools: [],
    trackedPeriods: [],
    exempt: false,
    hasRules: false,
    expiresAtMs: null,
  });
});

test("first rule written takes effect at once (existence flag invalidated)", () => {
  addKey("k-first");
  addGroup("g-first", "First");
  addMember("k-first", "g-first");
  assert.equal(resolveBudgetPlan("k-first", NOW).hasRules, false);
  rules.upsertBudgetRule(grp("g-first", "monthly", 5), null);
  const plan = resolveBudgetPlan("k-first", NOW);
  assert.equal(plan.hasRules, true);
  assert.equal(plan.allowances.length, 1);
});

test("highest-amount group per-member rule wins per period", () => {
  addKey("k-hi");
  addGroup("g-dev", "Developers");
  addGroup("g-ta", "Team A");
  addMember("k-hi", "g-dev");
  addMember("k-hi", "g-ta");
  rules.upsertBudgetRule(grp("g-dev", "monthly", 200), null);
  rules.upsertBudgetRule(grp("g-ta", "monthly", 300), null);
  const plan = resolveBudgetPlan("k-hi", NOW);
  assert.equal(plan.allowances.length, 1);
  assert.equal(plan.allowances[0].amountUsd, 300);
  assert.equal(plan.allowances[0].label, "Team A");
  assert.equal(plan.allowances[0].source, "group");
  assert.equal(plan.hasRules, true);
});

test("different periods yield one allowance each", () => {
  addKey("k-two");
  addGroup("g-two-d", "Dev2");
  addGroup("g-two-a", "TeamA2");
  addMember("k-two", "g-two-d");
  addMember("k-two", "g-two-a");
  rules.upsertBudgetRule(grp("g-two-d", "daily", 50), null);
  rules.upsertBudgetRule(grp("g-two-a", "monthly", 300), null);
  const plan = resolveBudgetPlan("k-two", NOW);
  assert.deepEqual(plan.allowances.map((a) => a.period).sort(), ["daily", "monthly"]);
});

test("override replaces all group per-member allowances; tracked periods keep group periods", () => {
  addKey("k-ovr");
  addGroup("g-ovr", "Developers");
  addMember("k-ovr", "g-ovr");
  rules.upsertBudgetRule(grp("g-ovr", "daily", 50), null);
  rules.upsertBudgetRule(grp("g-ovr", "monthly", 200), null);
  rules.upsertBudgetRule(ovr("k-ovr", "total", 700), null);
  const plan = resolveBudgetPlan("k-ovr", NOW);
  assert.equal(plan.allowances.length, 1);
  assert.equal(plan.allowances[0].source, "override");
  assert.equal(plan.allowances[0].label, "personal allowance");
  assert.equal(plan.allowances[0].amountUsd, 700);
  assert.equal(plan.allowances[0].period, "total");
  assert.deepEqual([...plan.trackedPeriods].sort(), ["daily", "monthly", "total"]);
  assert.ok(Number.isFinite(plan.allowances[0].updatedAtMs));
});

test("tracked periods include non-winning group per-member periods", () => {
  addKey("k-trk");
  addGroup("g-trk1", "T1");
  addGroup("g-trk2", "T2");
  addMember("k-trk", "g-trk1");
  addMember("k-trk", "g-trk2");
  rules.upsertBudgetRule(grp("g-trk1", "monthly", 10), null);
  rules.upsertBudgetRule(grp("g-trk2", "monthly", 20), null);
  rules.upsertBudgetRule(grp("g-trk2", "weekly", 5), null);
  const plan = resolveBudgetPlan("k-trk", NOW);
  assert.deepEqual([...plan.trackedPeriods].sort(), ["monthly", "weekly"]);
});

test("NULL-amount override -> exempt, no allowances, pools kept", () => {
  addKey("k-ex");
  addGroup("g-ex", "Employees");
  addMember("k-ex", "g-ex");
  rules.upsertBudgetRule(grp("g-ex", "monthly", 20), null);
  rules.upsertBudgetRule(grp("g-ex", "total", 1000, "pooled"), null);
  rules.upsertBudgetRule(ovr("k-ex", "total", null), null);
  const plan = resolveBudgetPlan("k-ex", NOW);
  assert.equal(plan.exempt, true);
  assert.equal(plan.allowances.length, 0);
  assert.equal(plan.pools.length, 1);
});

test("an exempt row next to a numeric override is not reported as exempt", () => {
  addKey("k-mixed");
  rules.upsertBudgetRule(ovr("k-mixed", "monthly", 5), null);
  rules.upsertBudgetRule(ovr("k-mixed", "total", null), null);
  const plan = resolveBudgetPlan("k-mixed", NOW);
  assert.equal(plan.allowances.length, 1);
  assert.equal(plan.exempt, false);
});

test("override of 0 is a normal blocking allowance", () => {
  addKey("k-zero");
  rules.upsertBudgetRule(ovr("k-zero", "total", 0), null);
  const plan = resolveBudgetPlan("k-zero", NOW);
  assert.equal(plan.exempt, false);
  assert.equal(plan.allowances.length, 1);
  assert.equal(plan.allowances[0].amountUsd, 0);
});

test("pooled rule becomes a pool labelled with the group name", () => {
  addKey("k-pool");
  addGroup("g-pool", "Employees Pool");
  addMember("k-pool", "g-pool");
  rules.upsertBudgetRule(grp("g-pool", "total", 100000, "pooled"), null);
  const plan = resolveBudgetPlan("k-pool", NOW);
  assert.equal(plan.pools.length, 1);
  assert.equal(plan.pools[0].label, "Employees Pool");
  assert.equal(plan.pools[0].groupId, "g-pool");
  assert.equal(plan.pools[0].amountUsd, 100000);
  assert.equal(plan.allowances.length, 0);
});

test("inactive group is ignored", () => {
  addKey("k-inact");
  addGroup("g-inact", "Off", 0);
  addMember("k-inact", "g-inact");
  rules.upsertBudgetRule(grp("g-inact", "monthly", 10), null);
  const plan = resolveBudgetPlan("k-inact", NOW);
  assert.equal(plan.allowances.length, 0);
  assert.equal(plan.hasRules, false);
});

test("expiring override falls back to group rules without manual invalidation", () => {
  addKey("k-exp");
  addGroup("g-exp", "Expiring");
  addMember("k-exp", "g-exp");
  rules.upsertBudgetRule(grp("g-exp", "monthly", 40), null);
  const endsMs = NOW + 1000;
  rules.upsertBudgetRule(ovr("k-exp", "monthly", 900, new Date(endsMs).toISOString()), null);
  const first = resolveBudgetPlan("k-exp", NOW);
  assert.equal(first.allowances[0].amountUsd, 900);
  assert.equal(first.expiresAtMs, endsMs);
  const later = resolveBudgetPlan("k-exp", NOW + 2000);
  assert.equal(later.allowances[0].amountUsd, 40);
  assert.equal(later.allowances[0].source, "group");
  assert.equal(later.expiresAtMs, null);
});

test("plans are cached, including empty ones; a rule write invalidates", () => {
  addKey("k-cache");
  addGroup("g-cache", "Cache");
  addMember("k-cache", "g-cache");
  rules.upsertBudgetRule(grp("g-cache", "monthly", 1), null);
  const a = resolveBudgetPlan("k-cache", NOW);
  assert.equal(resolveBudgetPlan("k-cache", NOW + 1), a);
  addKey("k-cache-empty");
  const e = resolveBudgetPlan("k-cache-empty", NOW);
  assert.equal(resolveBudgetPlan("k-cache-empty", NOW + 1), e);
  rules.upsertBudgetRule(grp("g-cache", "monthly", 2), null);
  const b = resolveBudgetPlan("k-cache", NOW + 2);
  assert.notEqual(b, a);
  assert.equal(b.allowances[0].amountUsd, 2);
});

test("hasRules flag cache is exposed and resettable", () => {
  cache.invalidateBudgetPlans();
  assert.equal(cache.getCachedHasRules(NOW), undefined);
  cache.setCachedHasRules(true, NOW);
  assert.equal(cache.getCachedHasRules(NOW + 1), true);
  assert.equal(cache.getCachedHasRules(NOW + 31_000), undefined);
  cache.setCachedHasRules(false, NOW);
  cache.invalidateBudgetPlans();
  assert.equal(cache.getCachedHasRules(NOW), undefined);
});
