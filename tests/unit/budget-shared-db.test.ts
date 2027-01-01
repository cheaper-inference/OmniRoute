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

test("a schedule scan refreshes the budgets kept for read failures", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  const conn = getDbInstance();
  const whileUnreadable = (key: string) => {
    conn.exec("ALTER TABLE domain_budgets RENAME TO unavailable_budgets");
    try {
      const verdict = costs.checkBudget(key, 2);
      return [verdict.activeLimitUsd, verdict.allowed];
    } finally {
      conn.exec("ALTER TABLE unavailable_budgets RENAME TO domain_budgets");
    }
  };
  costs.setBudget("scanned", { dailyLimitUsd: 100 });
  costs.setBudget("scanned-deleted", { dailyLimitUsd: 1 });
  conn.prepare("UPDATE domain_budgets SET daily_limit_usd = 1 WHERE api_key_id = ?").run("scanned");
  conn.prepare("DELETE FROM domain_budgets WHERE api_key_id = ?").run("scanned-deleted");
  costs.syncAllBudgetSchedules(now);
  assert.deepEqual(whileUnreadable("scanned"), [1, false]);
  assert.deepEqual(whileUnreadable("scanned-deleted"), [0, true]);
});

for (const [name, column, value] of [
  ["reset time", "reset_time", " 06:30 "],
  ["warning threshold", "warning_threshold", 1.5],
] as const) {
  test(`a stored ${name} that needs normalizing still records its warning once`, (t) => {
    t.mock.timers.enable({ apis: ["Date"], now });
    const warn = t.mock.method(console, "warn", () => {});
    const key = `unnormalized-${column}`;
    costs.setBudget(key, { dailyLimitUsd: 10 });
    const conn = getDbInstance();
    conn.prepare(`UPDATE domain_budgets SET ${column} = ? WHERE api_key_id = ?`).run(value, key);
    const verdict = costs.checkBudget(key, 10);
    costs.checkBudget(key, 10);
    assert.equal(verdict.warningReached, true);
    assert.equal(db.loadBudget(key)?.warningPeriodStart, verdict.periodStartAt);
    const warnings = warn.mock.calls.filter((call) => String(call.arguments[0]).includes(key));
    assert.equal(warnings.length, 1);
    const stored = conn
      .prepare(`SELECT ${column} AS value FROM domain_budgets WHERE api_key_id = ?`)
      .get(key) as { value: unknown };
    assert.equal(stored.value, value, "bookkeeping does not rewrite the operator's setting");
  });
}

test("a scan that fails midway keeps the fallback budgets of the remaining keys", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  const keys = ["scan-a", "scan-b", "scan-c"];
  for (const key of keys) costs.setBudget(key, { dailyLimitUsd: 1 });
  // A clock that throws stops the scan on its first key, after the rows were read.
  let reads = 0;
  const brokenClock = {
    [Symbol.toPrimitive]() {
      reads += 1;
      throw new Error("injected clock failure");
    },
  };
  costs.syncAllBudgetSchedules(brokenClock as unknown as number);
  assert.equal(reads, 1, "the scan stopped at the first key");
  const conn = getDbInstance();
  conn.exec("ALTER TABLE domain_budgets RENAME TO unavailable_budgets");
  try {
    assert.deepEqual(
      keys.map((key) => costs.checkBudget(key, 2).allowed),
      [false, false, false]
    );
  } finally {
    conn.exec("ALTER TABLE unavailable_budgets RENAME TO domain_budgets");
  }
});

test("a warning does not save a reset whose own write failed", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  t.mock.method(console, "warn", () => {});
  const key = "failed-reset";
  costs.setBudget(key, { dailyLimitUsd: 10 });
  t.mock.timers.setTime(nextDay);
  const conn = getDbInstance();
  const prepare = conn.prepare.bind(conn);
  let failed = false;
  t.mock.method(conn, "prepare", (sql: string) => {
    if (!failed && /UPDATE domain_budgets/.test(sql)) {
      failed = true;
      throw new Error("injected write failure");
    }
    return prepare(sql);
  });
  costs.checkBudget(key, 9);
  assert.equal(failed, true);
  assert.deepEqual(db.loadBudgetResetLogs(key), []);
  const verdict = costs.checkBudget(key, 9);
  assert.equal(db.loadBudgetResetLogs(key).length, 1, "the retried reset is still logged");
  assert.equal(db.loadBudget(key)?.warningPeriodStart, verdict.periodStartAt);
});

test("a clock stepped back after a failed reset cannot save that reset with a warning", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  t.mock.method(console, "warn", () => {});
  const key = "clock-stepped-back";
  costs.setBudget(key, { dailyLimitUsd: 10 });
  const before = db.loadBudget(key);
  t.mock.timers.setTime(nextDay);
  const conn = getDbInstance();
  const prepare = conn.prepare.bind(conn);
  let failed = false;
  t.mock.method(conn, "prepare", (sql: string) => {
    if (!failed && /UPDATE domain_budgets/.test(sql)) {
      failed = true;
      t.mock.timers.setTime(now);
      throw new Error("injected write failure");
    }
    return prepare(sql);
  });
  costs.checkBudget(key, 9);
  assert.equal(failed, true);
  assert.equal(db.loadBudget(key)?.lastBudgetResetAt, before?.lastBudgetResetAt);
});

for (const resetBy of ["a scan here", "another process"]) {
  test(`a one-off read failure after a reset by ${resetBy} still records the warning`, (t) => {
    t.mock.timers.enable({ apis: ["Date"], now });
    t.mock.method(console, "warn", () => {});
    const key = `unreadable-after-${resetBy}`;
    costs.setBudget(key, { dailyLimitUsd: 10 });
    t.mock.timers.setTime(nextDay);
    if (resetBy === "a scan here") costs.syncAllBudgetSchedules(nextDay);
    else editInOtherProcess(key, { dailyLimitUsd: 10 });
    const conn = getDbInstance();
    const readPending = spendBatchWriter.getPendingCostTotal.bind(spendBatchWriter);
    conn.exec("ALTER TABLE domain_budgets RENAME TO unavailable_budgets");
    let hidden = true;
    const show = () => {
      if (hidden) conn.exec("ALTER TABLE unavailable_budgets RENAME TO domain_budgets");
      hidden = false;
    };
    // The read fails once; the table is back before the warning is written.
    t.mock.method(
      spendBatchWriter,
      "getPendingCostTotal",
      (...args: Parameters<typeof readPending>) => {
        show();
        return readPending(...args);
      }
    );
    try {
      const verdict = costs.checkBudget(key, 9);
      assert.equal(hidden, false);
      assert.equal(db.loadBudget(key)?.warningPeriodStart, verdict.periodStartAt);
    } finally {
      show();
    }
  });
}

test("losing the reset race to another process does not lose the warning", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  t.mock.method(console, "warn", () => {});
  const key = "lost-reset-race";
  costs.setBudget(key, { dailyLimitUsd: 10 });
  t.mock.timers.setTime(nextDay);
  const conn = getDbInstance();
  const prepare = conn.prepare.bind(conn);
  let raced = false;
  t.mock.method(conn, "prepare", (sql: string) => {
    if (!raced && /UPDATE domain_budgets/.test(sql)) {
      raced = true;
      editInOtherProcess(key, { dailyLimitUsd: 10 });
    }
    return prepare(sql);
  });
  const verdict = costs.checkBudget(key, 9);
  assert.equal(raced, true);
  assert.equal(db.loadBudget(key)?.warningPeriodStart, verdict.periodStartAt);
});
