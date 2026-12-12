import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-hotpath-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const rules = await import("../../src/lib/db/budgetRules.ts");
const counters = await import("../../src/lib/db/budgetCounters.ts");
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

test("one allowance and one pool: zero prepared statements once warm, two counter reads", () => {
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
  assert.deepEqual(sql, []);
  let reads = 0;
  const counted = {
    ...counters.sqliteBudgetCounterStore,
    read: (k: Parameters<typeof counters.sqliteBudgetCounterStore.read>[0]) => (
      reads++,
      counters.sqliteBudgetCounterStore.read(k)
    ),
  };
  enforce.checkBudgetRules("hk-rules", { store: counted });
  assert.equal(reads, 2);
});

test("cached statements survive resetDbInstance (fresh DB handle)", () => {
  const key = {
    subjectType: "key" as const,
    subjectId: "x",
    period: "total" as const,
    windowStart: 0,
  };
  const s = counters.sqliteBudgetCounterStore;
  s.add([key], 1);
  core.resetDbInstance();
  const dir2 = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-hotpath2-"));
  process.env.DATA_DIR = dir2;
  try {
    assert.doesNotThrow(() => s.read(key));
    s.add([key], 2);
    s.set(key, 5);
    s.markUnpriced([key], 9);
    assert.deepEqual(s.read(key), { spentUsd: 5, unpricedAt: 9 });
  } finally {
    core.resetDbInstance();
    fs.rmSync(dir2, { recursive: true, force: true });
  }
});
