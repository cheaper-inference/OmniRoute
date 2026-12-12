import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

type Period = "daily" | "weekly" | "monthly" | "total";
type Kind = "per_member" | "pooled";
const codeIs = (code: string) => (e: unknown) => (e as { code?: string }).code === code;

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-rules-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const rules = await import("../../src/lib/db/budgetRules.ts");
const ledger = await import("../../src/lib/db/costLedger.ts");

const db = () => core.getDbInstance();

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

function addKey(id: string, name = id) {
  db()
    .prepare("INSERT INTO api_keys (id, name, key, created_at) VALUES (?, ?, ?, datetime('now'))")
    .run(id, name, `sk-${id}`);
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
const grp = (
  scopeId: string,
  period: Period = "monthly",
  amountUsd = 10,
  kind: Kind = "per_member"
) => ({
  scopeType: "group" as const,
  scopeId,
  kind,
  period,
  amountUsd,
});
const key = (scopeId: string, period: Period, amountUsd: number | null, endsAt?: string) => ({
  scopeType: "key" as const,
  scopeId,
  kind: "per_member" as const,
  period,
  amountUsd,
  endsAt,
});

test("upsert replaces amount for the same (scope, kind, period)", () => {
  addGroup("g-up");
  const a = rules.upsertBudgetRule(grp("g-up", "monthly", 10), "admin");
  const b = rules.upsertBudgetRule(grp("g-up", "monthly", 25), "admin");
  assert.equal(a.id, b.id);
  assert.equal(b.amountUsd, 25);
  assert.equal(rules.listGroupRules().filter((r) => r.scopeId === "g-up").length, 1);
});

test("schema rejects pooled on key scope", () => {
  assert.throws(() => rules.upsertBudgetRule({ ...key("k-x", "daily", 5), kind: "pooled" }, null));
});

test("schema rejects ends_at on a group rule", () => {
  addGroup("g-end");
  assert.throws(() =>
    rules.upsertBudgetRule({ ...grp("g-end"), endsAt: "2030-01-01T00:00:00Z" }, null)
  );
});

test("exempt override stores NULL amount", () => {
  const r = rules.upsertBudgetRule(key("k-ex", "monthly", null), null);
  assert.equal(r.amountUsd, null);
});

test("blocked override stores 0", () => {
  const r = rules.upsertBudgetRule(key("k-bl", "monthly", 0), null);
  assert.equal(r.amountUsd, 0);
});

test("getRuleRowsForKey ignores inactive groups", () => {
  addKey("k-ia");
  addGroup("g-on", "On", 1);
  addGroup("g-off", "Off", 0);
  addMember("k-ia", "g-on");
  addMember("k-ia", "g-off");
  rules.upsertBudgetRule(grp("g-on"), null);
  rules.upsertBudgetRule(grp("g-off"), null);
  const { groupRules } = rules.getRuleRowsForKey("k-ia", Date.now());
  assert.deepEqual(
    groupRules.map((r) => r.groupName),
    ["On"]
  );
});

test("getRuleRowsForKey drops an expired override; compares a +02:00 endsAt correctly", () => {
  const now = Date.parse("2026-06-01T12:00:00Z");
  // 13:00+02:00 = 11:00Z, already past; 15:00+02:00 = 13:00Z, still live.
  rules.upsertBudgetRule(key("k-exp", "daily", 1, "2026-06-01T13:00:00+02:00"), null);
  rules.upsertBudgetRule(key("k-exp", "weekly", 2, "2026-06-01T15:00:00+02:00"), null);
  const { overrides } = rules.getRuleRowsForKey("k-exp", now);
  assert.deepEqual(
    overrides.map((r) => r.period),
    ["weekly"]
  );
  assert.equal(overrides[0].endsAt, "2026-06-01T13:00:00.000Z");
  assert.equal(rules.getOverrideRules(["k-exp"], now).get("k-exp")?.length, 1);
  assert.throws(
    () => rules.upsertBudgetRule(key("k-exp", "total", 1, "nope"), null),
    codeIs("invalid_ends_at")
  );
});

test("updateBudgetRule period clash throws duplicate", () => {
  addGroup("g-dup");
  rules.upsertBudgetRule(grp("g-dup", "daily"), null);
  const w = rules.upsertBudgetRule(grp("g-dup", "weekly"), null);
  assert.throws(
    () => rules.updateBudgetRule(w.id, { period: "daily" }),
    (e: unknown) => e instanceof rules.BudgetRuleError && codeIs("duplicate")(e)
  );
  assert.equal(rules.updateBudgetRule(w.id, { amountUsd: 99 }).amountUsd, 99);
  assert.throws(() => rules.updateBudgetRule("missing", { amountUsd: 1 }), codeIs("not_found"));
});

test("listBudgetKeys searches display name and upn and escapes % and _", () => {
  addKey("k-sso", "shadow-1");
  addKey("k-pct", "100%_sure");
  addKey("k-plain", "plain");
  db()
    .prepare(
      "INSERT INTO sso_identities (oid, tenant_id, upn, display_name, api_key_id) VALUES ('o1','t','ana@corp.com','Ana Souza','k-sso')"
    )
    .run();
  const ids = (s: string) => rules.listBudgetKeys({ search: s }).map((k) => k.keyId);
  assert.deepEqual(ids("souza"), ["k-sso"]);
  assert.deepEqual(ids("ana@corp"), ["k-sso"]);
  assert.deepEqual(ids("%_s"), ["k-pct"]);
  assert.deepEqual(ids("%"), ["k-pct"]);
  assert.ok(rules.listBudgetKeys({}).length >= 3);
});

test("deleteBudgetRules with scope key never deletes a group rule", () => {
  addGroup("g-del");
  const g = rules.upsertBudgetRule(grp("g-del"), null);
  const k = rules.upsertBudgetRule(key("k-del", "daily", 3), null);
  assert.equal(rules.deleteBudgetRules([g.id, k.id], "key"), 1);
  assert.ok(rules.getBudgetRule(g.id));
  assert.equal(rules.getBudgetRule(k.id), undefined);
  assert.equal(rules.deleteRulesForGroup("g-del"), 1);
});

test("sumLedgerSince ignores failed requests", () => {
  const ins = db().prepare(
    `INSERT INTO request_cost_ledger (api_key_id, provider, model, amount_usd, success, timestamp)
     VALUES ('k-led','p','m',?,?,?)`
  );
  ins.run(1.5, 1, "2026-06-02T00:00:00.000Z");
  ins.run(4, 0, "2026-06-02T00:00:00.000Z");
  ins.run(9, 1, "2026-05-01T00:00:00.000Z");
  assert.equal(ledger.sumLedgerSince("k-led", "2026-06-01T00:00:00.000Z"), 1.5);
});

test("schema rejects a group rule with a NULL amount", () => {
  addGroup("g-null");
  assert.throws(() =>
    db()
      .prepare(
        `INSERT INTO budget_rules (id, scope_type, scope_id, kind, period, amount_usd, created_at, updated_at)
         VALUES ('r-null','group','g-null','per_member','daily',NULL,'x','x')`
      )
      .run()
  );
  assert.throws(
    () =>
      rules.upsertBudgetRule(
        {
          scopeType: "group",
          scopeId: "g-null",
          kind: "per_member",
          period: "daily",
          amountUsd: null,
        },
        null
      ),
    codeIs("invalid_amount")
  );
  assert.throws(
    () => rules.upsertBudgetRule(grp("g-null", "daily", 0), null),
    codeIs("invalid_amount")
  );
});

test("listGroupsWithMemberCount lists every group with its member count, by name", () => {
  addKey("lg-k1");
  addKey("lg-k2");
  addGroup("lg-b", "Zeta", 1);
  addGroup("lg-a", "Alpha", 0);
  addMember("lg-k1", "lg-b");
  addMember("lg-k2", "lg-b");
  const all = rules.listGroupsWithMemberCount();
  const mine = all.filter((g) => g.id === "lg-a" || g.id === "lg-b");
  assert.deepEqual(mine, [
    { id: "lg-a", name: "Alpha", isActive: false, memberCount: 0 },
    { id: "lg-b", name: "Zeta", isActive: true, memberCount: 2 },
  ]);
  const names = all.map((g) => g.name);
  assert.deepEqual(names, [...names].sort());
});
