// #23838: a Kiro account whose credit window is exhausted for more than a week was
// reported as "earliest reset after 16m 51s". That time is the #14359 park deadline
// (when OmniRoute rechecks the account), not when the credits come back.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-23838-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "omniroute-23838-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const auth = await import("../../src/sse/services/auth.ts");
const quotaCache = await import("../../src/domain/quotaCache.ts");
const fallback = await import("../../open-sse/services/accountFallback.ts");

const MODEL = "claude-opus-5.5";
const PARK_CAP_MS = 30 * 60_000;

async function seedKiro(name: string) {
  return providersDb.createProviderConnection({
    provider: "kiro",
    authType: "oauth",
    name,
    accessToken: `${name}-access`,
    refreshToken: `${name}-refresh`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
}

function exhaustCredit(connectionId: string, resetAt: string) {
  // Same shape as the Kiro usage fetcher: 20x the allowance used (the -1900% in the report).
  quotaCache.setQuotaCache(connectionId, "kiro", {
    credit: { used: 2000, total: 100, remaining: -1900, resetAt, unlimited: false },
  });
}

test.beforeEach(() => {
  fallback.clearAllModelLockouts();
  quotaCache.__clearForTests();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a far credit reset is reported separately from the capped recheck time", async () => {
  const conn = await seedKiro("kiro-23838-far");
  const creditReset = new Date(Date.now() + 8 * 24 * 60 * 60_000).toISOString();
  exhaustCredit(conn.id, creditReset);

  const result = await auth.getProviderCredentials("kiro", null, null, MODEL);

  assert.equal(result.allRateLimited, true);
  assert.equal(result.lastErrorCode, 429);
  // Enforcement is unchanged: the retry stays on the capped park deadline.
  const retryMs = new Date(result.retryAfter).getTime() - Date.now();
  assert.ok(retryMs > 0 && retryMs <= PARK_CAP_MS, `retryAfter ${result.retryAfter}`);
  const message = String(result.lastError);
  assert.match(message, /exhausted their quota/);
  assert.match(message, /next recheck after \d+m/);
  assert.ok(
    message.includes(`quota window resets at ${new Date(creditReset).toISOString()}`),
    message
  );
  assert.doesNotMatch(message, /earliest reset after/);
});

test("a reset inside the park window keeps the plain reset wording", async () => {
  const conn = await seedKiro("kiro-23838-near");
  const creditReset = new Date(Date.now() + 10 * 60_000).toISOString();
  exhaustCredit(conn.id, creditReset);

  const result = await auth.getProviderCredentials("kiro", null, null, MODEL);

  assert.equal(result.allRateLimited, true);
  const message = String(result.lastError);
  assert.match(message, /earliest reset after \d+m/);
  assert.doesNotMatch(message, /quota window resets at/);
});

test("getExhaustedQuotaWindowResetAt ignores windows that still have quota", async () => {
  const conn = await seedKiro("kiro-23838-windows");
  const soon = new Date(Date.now() + 60 * 60_000).toISOString();
  const later = new Date(Date.now() + 5 * 24 * 60 * 60_000).toISOString();
  quotaCache.setQuotaCache(conn.id, "kiro", {
    hourly: { used: 10, total: 100, remaining: 90, resetAt: soon, unlimited: false },
    credit: { used: 100, total: 100, remaining: 0, resetAt: later, unlimited: false },
  });

  assert.equal(quotaCache.getExhaustedQuotaWindowResetAt(conn.id), later);
  assert.equal(quotaCache.getExhaustedQuotaWindowResetAt("missing-connection"), null);
});
