/**
 * costRules keeps budgets in a cache that getBudget reads before the
 * database. When the database is replaced (backup restore, .sqlite import) or
 * its budget rows are rewritten (JSON import), the map must not keep serving
 * the budgets of the previous database.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { registerHooks } from "node:module";
import os from "node:os";
import path from "node:path";
import "../_setup/isolateDataDir.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-cache-swap-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE = "1";
process.env.JWT_SECRET = "budget-cache-swap-jwt-secret";

// Load the inference copy first, with its own reset registry module, as in separate server chunks.
const resetRegistryCopy = new URL("../../src/lib/db/stateReset.ts?copy=inference", import.meta.url);
const hook = registerHooks({
  resolve(specifier, context, next) {
    if (
      context.parentURL?.endsWith("/costRules.ts?copy=inference") &&
      specifier === "@/lib/db/stateReset"
    ) {
      return next(resetRegistryCopy.href, context);
    }
    return next(specifier, context);
  },
});
const inference = await import("../../src/domain/costRules.ts?copy=inference").finally(() =>
  hook.deregister()
);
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
  assert.notEqual(inference.checkBudget, costRules.checkBudget);
  costRules.setBudget("key-import", { dailyLimitUsd: 1 });
  assert.equal(costRules.checkBudget("key-import").activeLimitUsd, 1);
  assert.equal(inference.checkBudget("key-import").activeLimitUsd, 1);

  const response = await importJsonRoute.POST(
    new Request("http://localhost:20128/api/settings/import-json", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ domainBudgets: [budgetRow("key-import", 100)] }),
    })
  );
  assert.equal(response.status, 200, await response.clone().text());

  assert.equal(costRules.checkBudget("key-import").activeLimitUsd, 100);
  assert.equal(inference.checkBudget("key-import").activeLimitUsd, 100);
  assert.equal(domainState.loadBudget("key-import")?.dailyLimitUsd, 100);
});

test("a SQLite upload prevents the old budget from being cached again during the swap", async (t) => {
  const { POST } = await import("../../src/app/api/db-backups/import/route.ts");
  const keyId = "key-sqlite-import";
  costRules.setBudget(keyId, { dailyLimitUsd: 100 });
  const candidatePath = path.join(TEST_DATA_DIR, "candidate.sqlite");
  await core.getDbInstance().backup(candidatePath);
  costRules.setBudget(keyId, { dailyLimitUsd: 1 });
  assert.equal(costRules.checkBudget(keyId).activeLimitUsd, 1);

  let budgetDuringSwap: ReturnType<typeof costRules.getBudget> | undefined;
  const rename = fs.renameSync;
  let retried = false;
  t.mock.method(fs, "renameSync", (from: fs.PathLike, to: fs.PathLike) => {
    if (to === core.SQLITE_FILE && !retried) {
      retried = true;
      // Simulate a reader arriving while the upload waits for the OS to release the old file.
      queueMicrotask(() => {
        budgetDuringSwap = costRules.getBudget(keyId);
      });
      throw Object.assign(new Error("SQLite file is busy"), { code: "EBUSY" });
    }
    rename(from, to);
  });

  const response = await POST(
    new Request("http://localhost:20128/api/db-backups/import?filename=candidate.sqlite", {
      method: "POST",
      headers: { "content-type": "application/octet-stream" },
      body: new Uint8Array(fs.readFileSync(candidatePath)),
    })
  );
  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(
    {
      budgetDuringSwap: budgetDuringSwap?.dailyLimitUsd ?? budgetDuringSwap,
      firstLimitAfterImport: costRules.checkBudget(keyId).activeLimitUsd,
      storedLimit: domainState.loadBudget(keyId)?.dailyLimitUsd,
    },
    { budgetDuringSwap: null, firstLimitAfterImport: 100, storedLimit: 100 }
  );
});

test("restoring a SQLite backup invalidates a budget cached by a separate inference module", async () => {
  const { POST } = await import("../../src/app/api/db-backups/route.ts");
  assert.notEqual(inference.checkBudget, costRules.checkBudget);

  const keyId = "key-restore";
  const backupId = "db_2026-01-01T00-00-00-000Z_manual.sqlite";
  inference.setBudget(keyId, { dailyLimitUsd: 100 });
  fs.mkdirSync(core.DB_BACKUPS_DIR, { recursive: true });
  await core.getDbInstance().backup(path.join(core.DB_BACKUPS_DIR, backupId));
  inference.setBudget(keyId, { dailyLimitUsd: 1 });
  assert.equal(inference.checkBudget(keyId).activeLimitUsd, 1);

  const response = await POST(
    new Request("http://localhost:20128/api/db-backups", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ backupId }),
    })
  );
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal((await response.json()).restored, true);
  assert.equal(inference.checkBudget(keyId).activeLimitUsd, 100);
  assert.equal(domainState.loadBudget(keyId)?.dailyLimitUsd, 100);
});
