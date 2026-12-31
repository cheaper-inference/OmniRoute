import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const dataDir = mkdtempSync(path.join(os.tmpdir(), "omniroute-shared-budget-"));
process.env.DATA_DIR = dataDir;
delete process.env.OMNIROUTE_BUDGET_TIMEZONE;
const costs = await import("../../src/domain/costRules.ts");
const db = await import("../../src/lib/db/domainState.ts");
const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { spendBatchWriter } = await import("../../src/lib/spend/batchWriter.ts");
const now = Date.UTC(2026, 2, 4, 12);
const nextDay = now + 86_400_000;

// The test process keeps its SQLite connection alive; only the writer runs in a child.
function editInOtherProcess(key: string, config: Parameters<typeof costs.setBudget>[1] | "delete") {
  execFileSync(
    process.execPath,
    [
      "--import",
      "tsx/esm",
      fileURLToPath(new URL("../fixtures/budget-config-writer.ts", import.meta.url)),
      key,
      typeof config === "string" ? config : JSON.stringify(config),
      String(Date.now()),
    ],
    { env: { ...process.env, DATA_DIR: dataDir }, timeout: 30_000, stdio: "pipe" }
  );
}

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

test("the next check uses a limit changed by another process", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  const key = "edited";
  costs.setBudget(key, { dailyLimitUsd: 100 });
  assert.equal(costs.checkBudget(key, 2).allowed, true);
  editInOtherProcess(key, { dailyLimitUsd: 1 });
  assert.equal(db.loadBudget(key)?.dailyLimitUsd, 1, "writer committed the new limit");
  const verdict = costs.checkBudget(key, 2);
  assert.deepEqual([verdict.activeLimitUsd, verdict.allowed], [1, false]);
});

test("rolling an old schedule cannot undo another process's edit", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  const key = "rollover";
  costs.setBudget(key, { dailyLimitUsd: 100 });
  assert.equal(costs.getBudget(key)?.dailyLimitUsd, 100);
  editInOtherProcess(key, { dailyLimitUsd: 1, resetTime: "06:30" });
  t.mock.timers.setTime(nextDay);
  costs.getBudget(key);
  const saved = db.loadBudget(key);
  assert.deepEqual([saved?.dailyLimitUsd, saved?.resetTime], [1, "06:30"]);
});

test("an edit between reading and writing a reset wins without stale reset metadata", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  const key = "reset-race";
  costs.setBudget(key, { dailyLimitUsd: 100 });
  t.mock.timers.setTime(nextDay);
  const conn = getDbInstance();
  const prepare = conn.prepare.bind(conn);
  let raced = false;
  t.mock.method(conn, "prepare", (sql: string) => {
    if (!raced && /(?:UPDATE|INSERT OR REPLACE INTO) domain_budgets/.test(sql)) {
      raced = true;
      editInOtherProcess(key, { dailyLimitUsd: 1, resetTime: "06:30" });
    }
    return prepare(sql);
  });
  costs.getBudget(key);
  assert.equal(raced, true, "the edit ran before the reader's write");
  const saved = db.loadBudget(key);
  const window = costs.getBudgetWindow("daily", "06:30", nextDay);
  assert.deepEqual(
    [saved?.dailyLimitUsd, saved?.resetTime, saved?.budgetResetAt, saved?.lastBudgetResetAt],
    [1, "06:30", window.nextResetAt, window.periodStartAt]
  );
  assert.deepEqual(db.loadBudgetResetLogs(key), []);
});

test("a warning cannot overwrite a budget edited after the check read it", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  const key = "warning";
  costs.setBudget(key, { dailyLimitUsd: 10 });
  const readPending = spendBatchWriter.getPendingCostTotal.bind(spendBatchWriter);
  t.mock.method(
    spendBatchWriter,
    "getPendingCostTotal",
    (...args: Parameters<typeof readPending>) => {
      editInOtherProcess(key, { dailyLimitUsd: 100 });
      return readPending(...args);
    }
  );
  costs.checkBudget(key, 9);
  const saved = db.loadBudget(key);
  assert.deepEqual([saved?.dailyLimitUsd, saved?.warningPeriodStart], [100, null]);
});

test("warning bookkeeping cannot recreate a budget deleted by another process", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  const key = "deleted";
  costs.setBudget(key, { dailyLimitUsd: 10 });
  costs.checkBudget(key);
  editInOtherProcess(key, "delete");
  const verdict = costs.checkBudget(key, 9);
  assert.deepEqual([verdict.activeLimitUsd, db.loadBudget(key)], [0, null]);
});

test("a transient read failure does not turn a known budget into no budget", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  const key = "temporarily-unreadable";
  costs.setBudget(key, { dailyLimitUsd: 1 });
  assert.equal(costs.checkBudget(key, 2).allowed, false);
  const conn = getDbInstance();
  conn.exec("ALTER TABLE domain_budgets RENAME TO unavailable_budgets");
  try {
    const verdict = costs.checkBudget(key, 2);
    assert.deepEqual([verdict.activeLimitUsd, verdict.allowed], [1, false]);
  } finally {
    conn.exec("ALTER TABLE unavailable_budgets RENAME TO domain_budgets");
  }
});

test("a budget imported with zero timestamps can persist its schedule and warning", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  const { runJsonMigration } = await import("../../src/lib/db/jsonMigration.ts");
  const key = "legacy-zero-timestamps";
  runJsonMigration(getDbInstance(), {
    domainBudgets: [
      {
        api_key_id: key,
        daily_limit_usd: 10,
        budget_reset_at: 0,
        last_budget_reset_at: 0,
        warning_emitted_at: 0,
        warning_period_start: 0,
      },
    ],
  });
  const verdict = costs.checkBudget(key, 9);
  assert.equal(verdict.warningReached, true);
  const saved = db.loadBudget(key);
  assert.deepEqual(
    [saved?.lastBudgetResetAt, saved?.budgetResetAt, saved?.warningPeriodStart],
    [verdict.periodStartAt, verdict.budgetResetAt, verdict.periodStartAt]
  );
});
