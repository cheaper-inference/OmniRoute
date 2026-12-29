// #22385: a short model cooldown on the only account turned into "No active credentials"
// (provider_not_configured) at the moment it expired. The availability filter still saw the
// lock (`isModelLocked` keeps an entry until `now > until`), but the cooldown inspection read
// `remainingMs <= 0` and dropped it, so no retry hint was left and the selection returned null.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-22385-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "omniroute-22385-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const auth = await import("../../src/sse/services/auth.ts");
const fallback = await import("../../open-sse/services/accountFallback.ts");

const MODEL = "claude-sonnet-5-5";
const realNow = Date.now;

async function seedClaude(name: string) {
  return providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name,
    accessToken: `${name}-access`,
    refreshToken: `${name}-refresh`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
}

/** Freeze the clock on the exact millisecond the lock on `connectionId` ends. */
function freezeClockAtLockExpiry(connectionId: string): number {
  const frozenAt = realNow();
  Date.now = () => frozenAt;
  const lockout = fallback.getModelLockoutInfo("claude", connectionId, MODEL);
  assert.ok(lockout && lockout.remainingMs > 0, "the lock must be active before expiry");
  const expiry = frozenAt + lockout.remainingMs;
  Date.now = () => expiry;
  return expiry;
}

test.beforeEach(() => {
  Date.now = realNow;
  fallback.clearAllModelLockouts();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.afterEach(() => {
  Date.now = realNow;
});

test.after(() => {
  Date.now = realNow;
  fallback.clearAllModelLockouts();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a model cooldown ending during selection stays a retryable cooldown, not missing credentials", async () => {
  const conn = await seedClaude("claude-22385-only");
  fallback.lockModel("claude", conn.id, MODEL, "rate_limit", 5_000);
  const expiry = freezeClockAtLockExpiry(conn.id);

  const result = await auth.getProviderCredentials("claude", null, null, MODEL);

  assert.notEqual(result, null, "an expiring cooldown must not read as an unconfigured provider");
  assert.equal(result.allRateLimited, true);
  assert.equal(result.cooldownScope, "model");
  assert.equal(result.cooldownModel, MODEL);
  assert.equal(result.lastErrorCode, 429);
  assert.equal(new Date(result.retryAfter).getTime(), expiry, "the lock is over: retry now");
});

test("a model lock cleaned up between the filter and the cooldown inspection stays retryable", async () => {
  const conn = await seedClaude("claude-22385-crossing");
  fallback.lockModel("claude", conn.id, MODEL, "rate_limit", 5_000);
  const expiry = freezeClockAtLockExpiry(conn.id);
  // Scripted clock: the availability filter (isModelLocked) reads the clock one millisecond
  // before expiry, so it marks the account modelLocked. Every lockout lookup after it reads one
  // millisecond past expiry, so the lock is cleaned up before the cooldown inspection sees it.
  Date.now = () => (new Error().stack?.includes("getModelLockoutInfo") ? expiry + 1 : expiry - 1);

  const result = await auth.getProviderCredentials("claude", null, null, MODEL);

  Date.now = realNow;
  assert.equal(fallback.getModelLockoutInfo("claude", conn.id, MODEL), null, "lock was cleaned up");
  assert.notEqual(
    result,
    null,
    "a lock that ended mid-selection must not read as missing credentials"
  );
  assert.equal(result.allRateLimited, true);
  assert.equal(result.cooldownScope, "model");
  assert.equal(result.lastErrorCode, 429);
});

test("a model cooldown with time left still reports its own reset", async () => {
  const conn = await seedClaude("claude-22385-active");
  fallback.lockModel("claude", conn.id, MODEL, "rate_limit", 5_000);

  const result = await auth.getProviderCredentials("claude", null, null, MODEL);

  assert.equal(result.allRateLimited, true);
  assert.equal(result.cooldownScope, "model");
  const retryMs = new Date(result.retryAfter).getTime() - Date.now();
  assert.ok(retryMs > 0 && retryMs <= 5_000, `retryAfter should be the lock end, got ${retryMs}ms`);
});

test("the account is selected again once the expired lock is cleaned up", async () => {
  const conn = await seedClaude("claude-22385-after");
  fallback.lockModel("claude", conn.id, MODEL, "rate_limit", 5_000);
  const expiry = freezeClockAtLockExpiry(conn.id);
  Date.now = () => expiry + 1;

  const result = await auth.getProviderCredentials("claude", null, null, MODEL);

  assert.equal(result?.connectionId, conn.id);
});

const DRAINED_MODEL = "qwen3.7-max-preview";

async function seedDrainedAlibaba(name: string, billingMode: "free" | "paid") {
  return providersDb.createProviderConnection({
    provider: "alibaba",
    authType: "apikey",
    name,
    apiKey: `${name}-key`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {
      alibabaBillingMode: billingMode,
      alibabaFreeDrainedModels: [DRAINED_MODEL],
    },
  });
}

test("a drained Alibaba model with no lock entry is not offered as retry-now", async () => {
  // Outside free mode no lock is rehydrated, yet the filter still marks the drained model
  // modelLocked. With no lock behind it, that must not read as a lock that just ended:
  // retrying right away would hit the same drained quota.
  const conn = await seedDrainedAlibaba("alibaba-22385-drained-nolock", "paid");

  const result = await auth.getProviderCredentials("alibaba", null, null, DRAINED_MODEL);

  assert.equal(fallback.getModelLockoutInfo("alibaba", conn.id, DRAINED_MODEL), null);
  assert.notEqual(result?.connectionId, conn.id, "a drained model must not select the account");
  assert.equal(result?.retryAfter ?? null, null, "a drained model has no retry time");
});

test("a drained Alibaba free-tier model keeps its long rehydrated lock", async () => {
  const conn = await seedDrainedAlibaba("alibaba-22385-drained-free", "free");

  const result = await auth.getProviderCredentials("alibaba", null, null, DRAINED_MODEL);

  assert.notEqual(result?.connectionId, conn.id, "a drained model must not select the account");
  const retryMs = new Date(result.retryAfter).getTime() - Date.now();
  assert.ok(
    retryMs > 24 * 60 * 60 * 1000,
    `expected the drained lock's far reset, got ${retryMs}ms`
  );
});
