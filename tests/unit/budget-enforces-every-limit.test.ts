/**
 * A budget holds a daily, a weekly and a monthly limit. Each limit above 0 is
 * counted over its own period; `resetInterval` picks the period the summary and
 * the warning report on.
 */

import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import "../_setup/isolateDataDir.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-every-limit-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const costRules = await import("../../src/domain/costRules.ts");
const domainState = await import("../../src/lib/db/domainState.ts");
const { cleanupDomainCostHistory } = await import("../../src/lib/db/cleanup.ts");

const DAY_MS = 86_400_000;
// Tuesday 2026-03-31 12:00 UTC, the last day of a 31-day month.
const NOW = Date.UTC(2026, 2, 31, 12, 0, 0);
const MONTH_START = Date.UTC(2026, 2, 1, 0, 0, 0);

test.beforeEach(() => {
  mock.timers.enable({ apis: ["Date"], now: NOW });
  costRules.resetCostData();
  const db = core.getDbInstance();
  db.prepare("DELETE FROM domain_cost_history").run();
  db.prepare("DELETE FROM domain_budgets").run();
});

test.afterEach(() => {
  mock.timers.reset();
});

test.after(() => {
  costRules.resetCostData();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a monthly limit is enforced when resetInterval is left at its default", () => {
  costRules.setBudget("key-monthly-only", { monthlyLimitUsd: 5 });
  assert.equal(costRules.getBudget("key-monthly-only")?.resetInterval, "daily");
  domainState.saveCostEntry("key-monthly-only", 50, NOW - 10 * DAY_MS);

  const verdict = costRules.checkBudget("key-monthly-only");

  assert.equal(verdict.allowed, false);
  assert.match(verdict.reason ?? "", /^Monthly budget exceeded: \$50\.0000 \/ \$5\.00$/);
});

test("a weekly limit is enforced under a daily resetInterval", () => {
  costRules.setBudget("key-weekly", { dailyLimitUsd: 100, weeklyLimitUsd: 30 });
  // Monday of the same week.
  domainState.saveCostEntry("key-weekly", 40, NOW - DAY_MS);

  const verdict = costRules.checkBudget("key-weekly");

  assert.equal(verdict.allowed, false);
  assert.match(verdict.reason ?? "", /^Weekly budget exceeded/);
});

test("the daily limit is enforced under a monthly resetInterval", () => {
  costRules.setBudget("key-all-three", {
    dailyLimitUsd: 5,
    weeklyLimitUsd: 30,
    monthlyLimitUsd: 100,
    resetInterval: "monthly",
  });
  domainState.saveCostEntry("key-all-three", 6, NOW - 1_000);

  const verdict = costRules.checkBudget("key-all-three");

  assert.equal(verdict.allowed, false);
  assert.match(verdict.reason ?? "", /^Daily budget exceeded: \$6\.0000 \/ \$5\.00$/);
  // The summary fields still describe the resetInterval period.
  assert.equal(verdict.activeLimitUsd, 100);
  assert.equal(verdict.resetInterval, "monthly");
});

test("spend outside a limit's own period does not count against it", () => {
  costRules.setBudget("key-old-spend", { dailyLimitUsd: 5, monthlyLimitUsd: 100 });
  domainState.saveCostEntry("key-old-spend", 40, NOW - 3 * DAY_MS);

  const verdict = costRules.checkBudget("key-old-spend", 1);

  assert.equal(verdict.allowed, true);
  assert.equal(verdict.reason, undefined);
});

test("the projected cost counts against every limit", () => {
  costRules.setBudget("key-projected", { dailyLimitUsd: 100, monthlyLimitUsd: 10 });
  domainState.saveCostEntry("key-projected", 9, NOW - 3 * DAY_MS);

  assert.equal(costRules.checkBudget("key-projected", 0.5).allowed, true);
  assert.equal(costRules.checkBudget("key-projected", 2).allowed, false);
});

test("cleanup keeps the spend a monthly limit still sums under a daily resetInterval", async () => {
  const db = core.getDbInstance();
  domainState.saveBudget("key-retention", {
    dailyLimitUsd: 100,
    weeklyLimitUsd: 0,
    monthlyLimitUsd: 10,
    warningThreshold: 0.8,
    resetInterval: "daily",
    resetTime: "00:00",
  });
  // Older than the 30-day default retention, inside the month.
  domainState.saveCostEntry("key-retention", 9, MONTH_START + 60_000);
  domainState.saveCostEntry("key-retention", 3, MONTH_START - DAY_MS);

  await cleanupDomainCostHistory();

  const costs = (
    db
      .prepare("SELECT cost FROM domain_cost_history WHERE api_key_id = ? ORDER BY cost")
      .all("key-retention") as Array<{ cost: number }>
  ).map((row) => row.cost);
  assert.deepEqual(costs, [9]);
});

// The clock is Tuesday 2026-03-31 12:00 UTC: the day resets on April 1, the
// week on Monday April 6.
const NEXT_DAY = Date.UTC(2026, 3, 1, 0, 0, 0);
const DAY_START = Date.UTC(2026, 2, 31, 0, 0, 0);
const WEEK_START = Date.UTC(2026, 2, 30, 0, 0, 0);
const NEXT_WEEK = Date.UTC(2026, 3, 6, 0, 0, 0);

test("a refusal by another period reports that period's reset, not the resetInterval one", () => {
  costRules.setBudget("key-retry", {
    dailyLimitUsd: 5,
    weeklyLimitUsd: 100,
    resetInterval: "weekly",
  });
  domainState.saveCostEntry("key-retry", 6, NOW - 1_000);

  const verdict = costRules.checkBudget("key-retry");

  assert.equal(verdict.allowed, false);
  assert.match(verdict.reason ?? "", /^Daily budget exceeded/);
  assert.equal(verdict.blockedUntil, NEXT_DAY);
  // The summary fields still describe the weekly period.
  assert.equal(verdict.budgetResetAt, NEXT_WEEK);
  assert.equal(verdict.periodStartAt, WEEK_START);
});

test("a refusal by the resetInterval limit reports its own reset", () => {
  costRules.setBudget("key-retry-active", { dailyLimitUsd: 5 });
  domainState.saveCostEntry("key-retry-active", 6, NOW - 1_000);

  const verdict = costRules.checkBudget("key-retry-active");

  assert.equal(verdict.allowed, false);
  assert.equal(verdict.blockedUntil, NEXT_DAY);
  assert.equal(verdict.blockedUntil, verdict.budgetResetAt);
});

test("with two limits exceeded, the one that resets last is reported", () => {
  costRules.setBudget("key-two", { dailyLimitUsd: 5, weeklyLimitUsd: 10 });
  domainState.saveCostEntry("key-two", 6, NOW - 1_000);
  domainState.saveCostEntry("key-two", 6, NOW - DAY_MS);

  const verdict = costRules.checkBudget("key-two");

  assert.equal(verdict.allowed, false);
  assert.match(verdict.reason ?? "", /^Weekly budget exceeded: \$12\.0000 \/ \$10\.00$/);
  assert.equal(verdict.blockedUntil, NEXT_WEEK);
  assert.equal(verdict.budgetResetAt, NEXT_DAY);
});

test("an allowed request carries no blockedUntil", () => {
  costRules.setBudget("key-open", { dailyLimitUsd: 5, weeklyLimitUsd: 10 });

  const verdict = costRules.checkBudget("key-open");

  assert.equal(verdict.allowed, true);
  assert.equal("blockedUntil" in verdict, false);
});

test("a refusal by another period keeps the resetInterval warning state", () => {
  costRules.setBudget("key-warning-state", {
    dailyLimitUsd: 5,
    weeklyLimitUsd: 100,
    warningThreshold: 0.8,
    resetInterval: "weekly",
  });
  domainState.saveCostEntry("key-warning-state", 6, NOW - 1_000);

  // $6 of a $100 week is below the 80% warning threshold.
  assert.equal(costRules.checkBudget("key-warning-state").warningReached, false);

  domainState.saveCostEntry("key-warning-state", 80, NOW - DAY_MS);

  // $86 of $100: the weekly warning is reached, the daily limit still refuses.
  const verdict = costRules.checkBudget("key-warning-state");
  assert.equal(verdict.allowed, false);
  assert.match(verdict.reason ?? "", /^Daily budget exceeded/);
  assert.equal(verdict.warningReached, true);
});

test("the verdict lists every enforced limit against the spend of its own period", () => {
  costRules.setBudget("key-limits", {
    dailyLimitUsd: 5,
    weeklyLimitUsd: 30,
    monthlyLimitUsd: 100,
    resetInterval: "monthly",
  });
  domainState.saveCostEntry("key-limits", 2, NOW - 1_000);
  domainState.saveCostEntry("key-limits", 31, NOW - DAY_MS);
  domainState.saveCostEntry("key-limits", 7, NOW - 10 * DAY_MS);

  assert.deepEqual(costRules.checkBudget("key-limits").limits, [
    {
      period: "monthly",
      limitUsd: 100,
      usedUsd: 40,
      exceeded: false,
      periodStartAt: MONTH_START,
      resetAt: NEXT_DAY,
    },
    {
      period: "daily",
      limitUsd: 5,
      usedUsd: 2,
      exceeded: false,
      periodStartAt: DAY_START,
      resetAt: NEXT_DAY,
    },
    {
      period: "weekly",
      limitUsd: 30,
      usedUsd: 33,
      exceeded: true,
      periodStartAt: WEEK_START,
      resetAt: NEXT_WEEK,
    },
  ]);
});

test("a budget whose only limit is outside resetInterval still lists it", () => {
  costRules.setBudget("key-monthly-listed", { monthlyLimitUsd: 5 });
  domainState.saveCostEntry("key-monthly-listed", 50, NOW - 10 * DAY_MS);

  const verdict = costRules.checkBudget("key-monthly-listed");

  assert.equal(verdict.activeLimitUsd, 0);
  assert.deepEqual(verdict.limits, [
    {
      period: "monthly",
      limitUsd: 5,
      usedUsd: 50,
      exceeded: true,
      periodStartAt: MONTH_START,
      resetAt: NEXT_DAY,
    },
  ]);
});

test("unpriced usage blocks every enforced window until its own reset", () => {
  const key = "key-unpriced-all-periods";
  mock.timers.setTime(Date.UTC(2026, 2, 11, 12));
  costRules.setBudget(key, { dailyLimitUsd: 5, weeklyLimitUsd: 30, monthlyLimitUsd: 100 });
  costRules.recordUnpricedBudgetUsage(key);

  const initial = costRules.checkBudget(key);
  assert.deepEqual(
    initial.limits?.map(({ period, exceeded }) => [period, exceeded]),
    [
      ["daily", true],
      ["weekly", true],
      ["monthly", true],
    ]
  );
  assert.equal(initial.blockedUntil, NEXT_DAY);

  mock.timers.setTime(Date.UTC(2026, 2, 12));
  const afterDaily = costRules.checkBudget(key);
  assert.equal(afterDaily.allowed, false);
  assert.match(afterDaily.reason ?? "", /^Monthly budget .*without a price/);
  assert.deepEqual(
    afterDaily.limits?.map(({ exceeded }) => exceeded),
    [false, true, true]
  );
  assert.equal(afterDaily.blockedUntil, NEXT_DAY);

  mock.timers.setTime(Date.UTC(2026, 2, 16));
  assert.deepEqual(
    costRules.checkBudget(key).limits?.map(({ exceeded }) => exceeded),
    [false, false, true]
  );

  mock.timers.setTime(NEXT_DAY);
  assert.equal(costRules.checkBudget(key).allowed, true);
});

test("unpriced usage is recorded when only a secondary window has a limit", () => {
  const key = "key-unpriced-monthly-only";
  costRules.setBudget(key, { monthlyLimitUsd: 5 });
  costRules.recordUnpricedBudgetUsage(key);

  const verdict = costRules.checkBudget(key);
  assert.equal(verdict.allowed, false);
  assert.match(verdict.reason ?? "", /^Monthly budget .*without a price/);
  assert.equal(verdict.blockedUntil, NEXT_DAY);
});
