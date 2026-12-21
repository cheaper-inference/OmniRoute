// #22817 — An Aliyun-family ACCOUNT-state 403 (real-name verification missing,
// Alibaba Cloud account not bound) on a per-model-quota connection must take the
// connection-level path: every model on the connection fails the same way, so a
// single-model lockout leaves the connection "active" with a misleading
// "per-model access/subscription" label. Genuine model-access 403s on the same
// connection keep the per-model lockout (#16824's case must not regress).
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ms-403-scope-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const auth = await import("../../src/sse/services/auth.ts");
const accountFallback = await import("../../open-sse/services/accountFallback.ts");

const REAL_NAME_403 = "403 Aliyun account is not real-name verified";
const BIND_ACCOUNT_403 = "403 Please bind your Alibaba Cloud account";
const MODEL_ACCESS_403 = '{"error":{"message":"无权访问模型 Qwen/Qwen3-235B"}}';
// The same two account states in Chinese.
const REAL_NAME_403_ZH = "请先通过实名认证";
const BIND_ACCOUNT_403_ZH = "请先绑定阿里云账号";

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seedModelScope() {
  return providersDb.createProviderConnection({
    provider: "modelscope",
    authType: "apikey",
    apiKey: "ms-key",
    isActive: true,
    testStatus: "active",
  });
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("real-name verification 403 cools the connection and locks no model", async () => {
  await resetStorage();
  const conn = await seedModelScope();
  const connId = (conn as Record<string, unknown>).id as string;

  const result = await auth.markAccountUnavailable(
    connId,
    403,
    REAL_NAME_403,
    "modelscope",
    "Qwen/Qwen3-235B"
  );

  assert.equal(result.shouldFallback, true);

  // Connection-level error carrying the upstream reason — not a silent skip.
  const after = await providersDb.getProviderConnectionById(connId);
  assert.match(after.lastError, /real-name verified/i);
  assert.ok(after.rateLimitedUntil, "connection must be cooled down, not stay active");

  // No model lockout: every model of this account is equally blocked.
  assert.equal(accountFallback.getModelLockoutInfo("modelscope", connId, "Qwen/Qwen3-235B"), null);
  assert.equal(accountFallback.getModelLockoutInfo("modelscope", connId, "Qwen/Qwen3-32B"), null);
});

test("unbound Alibaba Cloud account 403 cools the connection and locks no model", async () => {
  await resetStorage();
  const conn = await seedModelScope();
  const connId = (conn as Record<string, unknown>).id as string;

  const result = await auth.markAccountUnavailable(
    connId,
    403,
    BIND_ACCOUNT_403,
    "modelscope",
    "Qwen/Qwen3-235B"
  );

  assert.equal(result.shouldFallback, true);
  const after = await providersDb.getProviderConnectionById(connId);
  assert.match(after.lastError, /bind your Alibaba Cloud account/i);
  assert.ok(after.rateLimitedUntil, "connection must be cooled down, not stay active");
  assert.equal(accountFallback.getModelLockoutInfo("modelscope", connId, "Qwen/Qwen3-235B"), null);
});

for (const [state, body, reason] of [
  ["real-name verification", REAL_NAME_403_ZH, /实名认证/],
  ["unbound Alibaba Cloud account", BIND_ACCOUNT_403_ZH, /绑定阿里云/],
] as const) {
  test(`${state} 403 in Chinese cools the connection and locks no model`, async () => {
    await resetStorage();
    const conn = await seedModelScope();
    const connId = (conn as Record<string, unknown>).id as string;

    const result = await auth.markAccountUnavailable(
      connId,
      403,
      body,
      "modelscope",
      "Qwen/Qwen3-235B"
    );

    assert.equal(result.shouldFallback, true);
    const after = await providersDb.getProviderConnectionById(connId);
    assert.match(after.lastError, reason);
    assert.ok(after.rateLimitedUntil, "connection must be cooled down, not stay active");
    assert.equal(
      accountFallback.getModelLockoutInfo("modelscope", connId, "Qwen/Qwen3-235B"),
      null
    );
  });
}

test("a genuine model-access 403 on the same connection keeps the per-model lockout", async () => {
  await resetStorage();
  const conn = await seedModelScope();
  const connId = (conn as Record<string, unknown>).id as string;

  const result = await auth.markAccountUnavailable(
    connId,
    403,
    MODEL_ACCESS_403,
    "modelscope",
    "Qwen/Qwen3-235B"
  );

  assert.equal(result.shouldFallback, true);

  // Per-model path: connection stays active, only the denied model locks.
  const after = await providersDb.getProviderConnectionById(connId);
  assert.ok(!after.rateLimitedUntil, "connection must not be cooled down");
  const lockout = accountFallback.getModelLockoutInfo("modelscope", connId, "Qwen/Qwen3-235B");
  assert.equal(lockout?.reason, "forbidden");
  assert.equal(accountFallback.getModelLockoutInfo("modelscope", connId, "Qwen/Qwen3-32B"), null);
});
