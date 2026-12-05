/**
 * costRules keeps budgets in a module-level map that getBudget reads before the
 * database. When the database is replaced (backup restore, .sqlite import) or
 * its budget rows are rewritten (JSON import), the map must not keep serving
 * the budgets of the previous database.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-cache-swap-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE = "1";
process.env.JWT_SECRET = "budget-cache-swap-jwt-secret";

const core = await import("../../src/lib/db/core.ts");
const costRules = await import("../../src/domain/costRules.ts");
const domainState = await import("../../src/lib/db/domainState.ts");
const importJsonRoute = await import("../../src/app/api/settings/import-json/route.ts");

function freshDatabase() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(freshDatabase);

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function budgetRow(apiKeyId: string, dailyLimitUsd: number) {
  return {
    api_key_id: apiKeyId,
    daily_limit_usd: dailyLimitUsd,
    weekly_limit_usd: 0,
    monthly_limit_usd: 0,
    warning_threshold: 0.8,
    reset_interval: "daily",
    reset_time: "00:00",
    budget_reset_at: null,
    last_budget_reset_at: null,
    warning_emitted_at: null,
    warning_period_start: null,
  };
}

test("a budget of the previous database is not served after the database is replaced", () => {
  costRules.setBudget("key-swap", { dailyLimitUsd: 1 });
  assert.equal(costRules.checkBudget("key-swap").activeLimitUsd, 1);

  freshDatabase();

  assert.equal(domainState.loadBudget("key-swap"), null);
  assert.equal(costRules.getBudget("key-swap"), null);
  assert.equal(costRules.checkBudget("key-swap").activeLimitUsd, 0);
  // Reading the budget must not write the old one into the new database.
  assert.equal(domainState.loadBudget("key-swap"), null);
});

test("a budget rewritten by a JSON import is the one enforced afterwards", async () => {
  costRules.setBudget("key-import", { dailyLimitUsd: 1 });
  assert.equal(costRules.checkBudget("key-import").activeLimitUsd, 1);

  const response = await importJsonRoute.POST(
    new Request("http://localhost:20128/api/settings/import-json", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ domainBudgets: [budgetRow("key-import", 100)] }),
    })
  );
  assert.equal(response.status, 200, await response.clone().text());

  assert.equal(costRules.checkBudget("key-import").activeLimitUsd, 100);
  assert.equal(domainState.loadBudget("key-import")?.dailyLimitUsd, 100);
});
