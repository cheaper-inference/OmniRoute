// #22817 — ModelScope fronts one Aliyun account per connection. When the ACCOUNT
// is the problem (`403 Aliyun account is not real-name verified`,
// `403 Please bind your Alibaba Cloud account`), every model on the connection
// hits the same wall — recording it as the #3027 per-model `forbidden` lockout
// left the connection "active" while every sibling model kept trying the dead
// account. An account-state 403 must take the connection-wide path instead,
// while a genuine model-access 403 (#16824) stays model-scoped.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ms-403-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const auth = await import("../../src/sse/services/auth.ts");
const accountFallback = await import("../../open-sse/services/accountFallback.ts");
const { isAliyunAccountState403, isAliyunAccountStateProvider } =
  await import("../../src/sse/services/aliyunAccountState403.ts");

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

// ── matcher unit tests ───────────────────────────────────────────────────────

test("isAliyunAccountState403 matches the reported account-state bodies", () => {
  assert.equal(isAliyunAccountState403("Aliyun account is not real-name verified"), true);
  assert.equal(isAliyunAccountState403("Please bind your Alibaba Cloud account"), true);
  // JSON-shaped bodies carry the same phrases in error.message.
  assert.equal(
    isAliyunAccountState403(
      JSON.stringify({
        error: { code: "InvalidApiKey", message: "Aliyun account is not real-name verified" },
      })
    ),
    true
  );
  // Chinese originals used by ModelScope's docs and error surfaces.
  assert.equal(isAliyunAccountState403("请先绑定阿里云账号，并通过实名认证"), true);
});

test("isAliyunAccountState403 keeps other 403 bodies on the per-model default", () => {
  assert.equal(isAliyunAccountState403(null), false);
  assert.equal(isAliyunAccountState403(""), false);
  // A genuine model-access refusal must stay per-model (#16824's opposite case).
  assert.equal(
    isAliyunAccountState403("The model does not exist or you do not have access to it."),
    false
  );
  assert.equal(
    isAliyunAccountState403(JSON.stringify({ error: { code: "invalid_model" } })),
    false
  );
  assert.equal(isAliyunAccountState403("PERMISSION_DENIED: caller lacks permission"), false);
});

test("isAliyunAccountStateProvider recognizes ModelScope and the Alibaba family", () => {
  assert.equal(isAliyunAccountStateProvider("modelscope"), true);
  assert.equal(isAliyunAccountStateProvider("alibaba"), true);
  assert.equal(isAliyunAccountStateProvider("alibaba-cn"), true);
  assert.equal(isAliyunAccountStateProvider("vertex"), false);
  assert.equal(isAliyunAccountStateProvider("openai"), false);
  assert.equal(isAliyunAccountStateProvider(null), false);
});

// ── markAccountUnavailable scope ─────────────────────────────────────────────

test("real-name-verified 403 records a connection-level error, no model lockout", async () => {
  await resetStorage();
  const conn = await seedModelScope();

  const result = await auth.markAccountUnavailable(
    conn.id,
    403,
    "Aliyun account is not real-name verified",
    "modelscope",
    "Qwen/Qwen3.5-397B-A17B"
  );
  assert.equal(result.shouldFallback, true);

  const after = await providersDb.getProviderConnectionById(conn.id);
  assert.equal(after.testStatus, "unavailable");
  assert.ok(after.rateLimitedUntil, "connection-level cooldown must be recorded");
  assert.ok(after.lastError.includes("real-name"), "lastError must carry the upstream reason");

  // The #3027 per-model lockout path must NOT have run.
  const lockout = accountFallback.getModelLockoutInfo(
    "modelscope",
    conn.id,
    "Qwen/Qwen3.5-397B-A17B"
  );
  assert.equal(lockout, null);
});

test("bind-Aliyun-account 403 records a connection-level error, no model lockout", async () => {
  await resetStorage();
  const conn = await seedModelScope();

  const result = await auth.markAccountUnavailable(
    conn.id,
    403,
    "Please bind your Alibaba Cloud account",
    "modelscope",
    "deepseek-ai/DeepSeek-V4-Pro"
  );
  assert.equal(result.shouldFallback, true);

  const after = await providersDb.getProviderConnectionById(conn.id);
  assert.equal(after.testStatus, "unavailable");
  assert.ok(after.rateLimitedUntil, "connection-level cooldown must be recorded");
  assert.ok(after.lastError.includes("bind"), "lastError must carry the upstream reason");

  const lockout = accountFallback.getModelLockoutInfo(
    "modelscope",
    conn.id,
    "deepseek-ai/DeepSeek-V4-Pro"
  );
  assert.equal(lockout, null);
});

test("a model-access 403 on the same connection still goes per-model (#16824 guard)", async () => {
  await resetStorage();
  const conn = await seedModelScope();

  const result = await auth.markAccountUnavailable(
    conn.id,
    403,
    "The model does not exist or you do not have access to it.",
    "modelscope",
    "Qwen/Qwen3.5-397B-A17B"
  );
  assert.equal(result.shouldFallback, true);

  const after = await providersDb.getProviderConnectionById(conn.id);
  assert.equal(after.testStatus, "active");
  assert.ok(!after.rateLimitedUntil, "connection must not be rate-limited");

  const lockout = accountFallback.getModelLockoutInfo(
    "modelscope",
    conn.id,
    "Qwen/Qwen3.5-397B-A17B"
  );
  assert.equal(lockout?.reason, "model_not_found");

  const sibling = accountFallback.getModelLockoutInfo(
    "modelscope",
    conn.id,
    "deepseek-ai/DeepSeek-V4-Pro"
  );
  assert.equal(sibling, null);
});
