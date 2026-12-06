import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-hotpath-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const rules = await import("../../src/lib/db/budgetRules.ts");
const enforce = await import("../../src/lib/budget/enforce.ts");

const db = () => core.getDbInstance();

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

function traceReads<T>(read: () => T) {
  const spy = test.mock.method(core.getDbInstance(), "prepare");
  try {
    const result = read();
    return { result, sql: spy.mock.calls.map((call) => String(call.arguments[0])) };
  } finally {
    spy.mock.restore();
  }
}

test("rule-less key: second check issues zero prepared statements", () => {
  db()
    .prepare("INSERT INTO api_keys (id, name, key, created_at) VALUES (?, ?, ?, datetime('now'))")
    .run("hk-none", "hk-none", "sk-hk-none");
  enforce.checkBudgetRules("hk-none");
  const { result, sql } = traceReads(() => enforce.checkBudgetRules("hk-none"));
  assert.equal(result.allowed, true);
  assert.deepEqual(sql, []);
});

test("one allowance and one pool: at most two statements once warm", () => {
  db()
    .prepare("INSERT INTO api_keys (id, name, key, created_at) VALUES (?, ?, ?, datetime('now'))")
    .run("hk-rules", "hk-rules", "sk-hk-rules");
  db().prepare("INSERT INTO key_groups (id, name, is_active) VALUES ('hg', 'hg', 1)").run();
  db().prepare("INSERT INTO key_group_members (key_id, group_id) VALUES ('hk-rules', 'hg')").run();
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "hg", kind: "per_member", period: "monthly", amountUsd: 10 },
    null
  );
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "hg", kind: "pooled", period: "monthly", amountUsd: 100 },
    null
  );
  enforce.checkBudgetRules("hk-rules");
  const { result, sql } = traceReads(() => enforce.checkBudgetRules("hk-rules"));
  assert.equal(result.allowed, true);
  assert.ok(sql.length <= 2, `expected <= 2 statements, got ${sql.length}`);
  assert.ok(sql.every((q) => q.includes("budget_spend_counters")));
});
