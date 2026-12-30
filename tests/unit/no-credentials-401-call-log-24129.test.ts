// #24129: a single-model request that resolves to a provider with no active
// credentials (for example via a stale DB modelAliases entry) returns a
// synthesized HTTP 401 (`provider_not_configured`) from handleNoCredentials()
// without ever reaching handleChatCore — so nothing was written to call_logs
// or usage_history, leaving the failure invisible in /dashboard/logs.
import test from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-no-creds-401-log-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = randomBytes(32).toString("hex");

const core = await import("../../src/lib/db/core.ts");
const apiKeys = await import("../../src/lib/db/apiKeys.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const usageHistory = await import("../../src/lib/usage/usageHistory.ts");
const callLogs = await import("../../src/lib/usage/callLogs.ts");
const { handleChat } = await import("../../src/sse/handlers/chat.ts");
const { handleNoCredentials } = await import("../../src/sse/handlers/chatHelpers.ts");
const { recordNoCredentialsRejection } =
  await import("../../src/sse/handlers/quotaParkedSkipUsage.ts");

type LogRow = {
  id?: string;
  provider?: string;
  model?: string;
  requestedModel?: string;
  status?: number;
  error?: string | null;
  apiKeyId?: string | null;
  correlationId?: string | null;
  hasRequestBody?: boolean;
};

async function waitForLogs(provider: string, expectAtLeast: number): Promise<LogRow[]> {
  let rows: LogRow[] = [];
  for (let i = 0; i < 50; i++) {
    const logs = await callLogs.getCallLogs({});
    const list = ((logs as { logs?: LogRow[] }).logs ?? logs) as LogRow[];
    rows = (list ?? []).filter((l) => l.provider === provider);
    if (rows.length >= expectAtLeast) break;
    await new Promise((r) => setTimeout(r, 10));
  }
  return rows;
}

test.beforeEach(() => {
  core.resetDbInstance();
  apiKeys.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  usageHistory.clearPendingRequests();
});

test.after(() => {
  usageHistory.clearPendingRequests();
  core.resetDbInstance();
  apiKeys.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#24129 handleChat logs synthesized 401 provider_not_configured to call_logs and usage_history", async () => {
  const createdKey = await apiKeys.createApiKey("cli-key-24129", "machine-24129");
  await modelsDb.setModelAlias("claude-haiku-5-5", "oc/claude-haiku-5-5");

  const req = new Request("http://localhost/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "anthropic-version": "2023-06-01",
      "x-api-key": createdKey.key,
    },
    body: JSON.stringify({
      model: "claude-haiku-5-5",
      max_tokens: 16,
      messages: [{ role: "user", content: "reply with ok" }],
    }),
  });

  const response = await handleChat(req);
  assert.equal(response.status, 401);
  const body = (await response.json()) as {
    error?: { code?: string; message?: string; type?: string };
  };
  assert.equal(body.error?.code, "provider_not_configured");
  assert.match(String(body.error?.message ?? ""), /No active credentials for provider: oc/);

  const rows = await waitForLogs("oc", 1);
  assert.equal(rows.length, 1, "synthesized 401 provider_not_configured must appear in call_logs");
  assert.equal(rows[0].status, 401);
  assert.equal(rows[0].model, "claude-haiku-5-5");
  assert.equal(rows[0].requestedModel, "claude-haiku-5-5");
  assert.equal(rows[0].apiKeyId, createdKey.id);
  assert.match(String(rows[0].error ?? ""), /No active credentials for provider: oc/);
  assert.equal(rows[0].hasRequestBody, true);

  const history = (await usageHistory.getUsageDb()).data.history as Array<{
    provider?: string;
    apiKeyId?: string | null;
    status?: string;
    success?: boolean;
  }>;
  const keyRows = history.filter((r) => r.apiKeyId === createdKey.id && r.provider === "oc");
  assert.equal(keyRows.length, 1, "usage_history must count the 401 against the API key");
  assert.equal(keyRows[0].status, "401");
  assert.equal(keyRows[0].success, false);
});

test("#24129 handleChat honors x-omniroute-no-log on synthesized 401 without storing request body", async () => {
  const createdKey = await apiKeys.createApiKey("cli-key-nolog-24129", "machine-nolog-24129");
  await modelsDb.setModelAlias("claude-haiku-5-5", "oc/claude-haiku-5-5");

  const req = new Request("http://localhost/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "anthropic-version": "2023-06-01",
      "x-api-key": createdKey.key,
      "x-omniroute-no-log": "true",
    },
    body: JSON.stringify({
      model: "claude-haiku-5-5",
      max_tokens: 16,
      messages: [{ role: "user", content: "sensitive prompt that must not be logged" }],
    }),
  });

  const response = await handleChat(req);
  assert.equal(response.status, 401);

  const rows = await waitForLogs("oc", 1);
  assert.equal(rows.length, 1, "metadata call_logs row must still be written for no-log requests");
  assert.equal(rows[0].status, 401);
  assert.equal(rows[0].apiKeyId, createdKey.id);
  assert.equal(
    rows[0].hasRequestBody,
    false,
    "request body must be omitted when x-omniroute-no-log is set"
  );
  if (rows[0].id) {
    const detail = (await callLogs.getCallLogById(rows[0].id)) as {
      requestBody?: unknown;
    } | null;
    assert.equal(detail?.requestBody ?? null, null);
  }

  const history = (await usageHistory.getUsageDb()).data.history as Array<{
    provider?: string;
    apiKeyId?: string | null;
    status?: string;
    success?: boolean;
  }>;
  const keyRows = history.filter((r) => r.apiKeyId === createdKey.id && r.provider === "oc");
  assert.equal(keyRows.length, 1, "usage_history must still count the 401 against the API key");
  assert.equal(keyRows[0].status, "401");
  assert.equal(keyRows[0].success, false);
});

test("#24129 recordNoCredentialsRejection logs synthesized 401 allExpired without consuming response body", async () => {
  const res = handleNoCredentials(
    { allExpired: true, expiredStatus: "expired", expiredCount: 2 },
    null,
    "expired-provider",
    "claude-sonnet-5",
    null,
    null
  );
  assert.equal(res.status, 401);

  await recordNoCredentialsRejection(
    {
      credentials: { allExpired: true, expiredStatus: "expired", expiredCount: 2 },
      lastError: null,
      lastStatus: null,
      provider: "expired-provider",
      model: "claude-sonnet-5",
      response: res,
    },
    {
      body: { model: "claude-sonnet-5" },
      clientRawRequest: { endpoint: "/v1/messages", body: { model: "claude-sonnet-5" } },
      apiKeyInfo: { id: "key-expired", name: "expired-key" },
      runtimeOptions: { correlationId: "corr-expired", conversationId: "conv-expired" },
      telemetry: { startTime: Date.now() - 3 },
      isCombo: false,
    },
    false
  );

  // Original response body must remain unread for the client.
  const payload = (await res.json()) as { error?: { message?: string } };
  assert.match(String(payload.error?.message ?? ""), /authentication expired/);

  const rows = await waitForLogs("expired-provider", 1);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].status, 401);
  assert.equal(rows[0].apiKeyId, "key-expired");
  assert.match(String(rows[0].error ?? ""), /authentication expired/);
});

test("#24129 does not double-log upstream 401s after an attempted connection or combo targets", async () => {
  // Isolate hadAttempt=true without lastError/lastStatus.
  const hadAttemptOnly401 = handleNoCredentials(
    null,
    null,
    "had-attempt-only-provider",
    "claude-sonnet-5",
    null,
    null
  );
  assert.equal(hadAttemptOnly401.status, 401);

  await recordNoCredentialsRejection(
    {
      credentials: null,
      lastError: null,
      lastStatus: null,
      provider: "had-attempt-only-provider",
      model: "claude-sonnet-5",
      response: hadAttemptOnly401,
    },
    { apiKeyInfo: { id: "key-tried-attempt" }, isCombo: false },
    true
  );

  // Isolate lastError && lastStatus without hadAttempt=true.
  const lastErrorOnly401 = handleNoCredentials(
    null,
    "conn-already-tried",
    "last-error-only-provider",
    "claude-sonnet-5",
    "Invalid API key",
    401
  );
  assert.equal(lastErrorOnly401.status, 401);

  await recordNoCredentialsRejection(
    {
      credentials: null,
      lastError: "Invalid API key",
      lastStatus: 401,
      provider: "last-error-only-provider",
      model: "claude-sonnet-5",
      response: lastErrorOnly401,
    },
    { apiKeyInfo: { id: "key-tried-error" }, isCombo: false },
    false
  );

  const comboRes = handleNoCredentials(
    null,
    null,
    "combo-target-provider",
    "claude-haiku-5-5",
    null,
    null,
    undefined,
    true
  );
  await recordNoCredentialsRejection(
    {
      credentials: null,
      lastError: null,
      lastStatus: null,
      provider: "combo-target-provider",
      model: "claude-haiku-5-5",
      response: comboRes,
    },
    { apiKeyInfo: { id: "key-combo" }, comboName: "haiku-combo", isCombo: true },
    false
  );

  const blocked403 = handleNoCredentials(
    { blockedByKeyPolicy: true, blockedCount: 1 },
    null,
    "blocked-provider",
    "claude-sonnet-5",
    null,
    null
  );
  assert.equal(blocked403.status, 403);
  await recordNoCredentialsRejection(
    {
      credentials: { blockedByKeyPolicy: true, blockedCount: 1 },
      lastError: null,
      lastStatus: null,
      provider: "blocked-provider",
      model: "claude-sonnet-5",
      response: blocked403,
    },
    { apiKeyInfo: { id: "key-blocked" }, isCombo: false },
    false
  );

  // Flush log pipeline with a sentinel 401 before asserting absence.
  const sentinel401 = handleNoCredentials(
    null,
    null,
    "sentinel-401-provider",
    "claude-haiku-5-5",
    null,
    null
  );
  await recordNoCredentialsRejection(
    {
      credentials: null,
      lastError: null,
      lastStatus: null,
      provider: "sentinel-401-provider",
      model: "claude-haiku-5-5",
      response: sentinel401,
    },
    { isCombo: false },
    false
  );
  await waitForLogs("sentinel-401-provider", 1);

  assert.equal((await waitForLogs("had-attempt-only-provider", 0)).length, 0);
  assert.equal((await waitForLogs("last-error-only-provider", 0)).length, 0);
  assert.equal((await waitForLogs("combo-target-provider", 0)).length, 0);
  assert.equal((await waitForLogs("blocked-provider", 0)).length, 0);
});

test("#24129 preserves #14360 quota-parked skip delegation via recordNoCredentialsRejection", async () => {
  const parked = {
    allRateLimited: true,
    lastError: "All accounts have exhausted their quota",
    lastErrorCode: 429,
    retryAfterHuman: "2h",
  };
  const res = handleNoCredentials(parked, null, "parked-provider", "gpt-5", null, null);
  assert.equal(res.status, 429);

  await recordNoCredentialsRejection(
    {
      credentials: parked,
      lastError: null,
      lastStatus: null,
      provider: "parked-provider",
      model: "gpt-5",
      response: res,
    },
    {
      body: { model: "gpt-5" },
      clientRawRequest: { endpoint: "/v1/chat/completions" },
      apiKeyInfo: { id: "key-parked", name: "parked-key" },
      isCombo: false,
    },
    false
  );

  const rows = await waitForLogs("parked-provider", 1);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].status, 429);
  assert.equal(rows[0].apiKeyId, "key-parked");
});

test("#24129 skips internal emergency-fallback 401 probe without altering #14360 quota-parked logging", async (t) => {
  const prevEmergencyFlag = process.env.OMNIROUTE_EMERGENCY_FALLBACK;
  delete process.env.OMNIROUTE_EMERGENCY_FALLBACK;

  try {
    const createdKey = await apiKeys.createApiKey("cli-key-ef-24129", "machine-ef-24129");
    await providersDb.createProviderConnection({
      provider: "openai",
      authType: "apikey",
      name: "openai-402-test",
      apiKey: "sk-test-402-24129",
      isActive: true,
      testStatus: "active",
    });

    let upstreamCalls = 0;
    t.mock.method(globalThis, "fetch", async () => {
      upstreamCalls += 1;
      return new Response(
        JSON.stringify({
          error: {
            message: "Payment required: insufficient balance",
            type: "payment_required",
            code: "payment_required",
          },
        }),
        { status: 402, headers: { "content-type": "application/json" } }
      );
    });

    const req = new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${createdKey.key}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        stream: false,
        messages: [{ role: "user", content: "reply with ok" }],
      }),
    });

    const response = await handleChat(req);
    assert.equal(response.status, 402);
    assert.equal(upstreamCalls, 1);

    // Also confirm #14360 quota-parked delegation still runs even when emergencyFallbackTried is set.
    const parked = {
      allRateLimited: true,
      lastError: "All accounts have exhausted their quota",
      lastErrorCode: 429,
    };
    const parkedRes = handleNoCredentials(parked, null, "ef-parked-provider", "gpt-5", null, null);
    await recordNoCredentialsRejection(
      {
        credentials: parked,
        lastError: null,
        lastStatus: null,
        provider: "ef-parked-provider",
        model: "gpt-5",
        response: parkedRes,
      },
      {
        apiKeyInfo: { id: "key-ef-parked" },
        runtimeOptions: { emergencyFallbackTried: true },
        isCombo: false,
      },
      false
    );

    const openaiRows = await waitForLogs("openai", 1);
    const parkedRows = await waitForLogs("ef-parked-provider", 1);
    assert.equal(openaiRows.length, 1);
    assert.equal(openaiRows[0].status, 402);
    assert.equal(parkedRows.length, 1);
    assert.equal(parkedRows[0].status, 429);

    // Internal emergency fallback to unconfigured nvidia must NOT write a bogus 401 row.
    const nvidiaRows = await waitForLogs("nvidia", 0);
    assert.equal(nvidiaRows.length, 0, "emergency-fallback 401 probe must not log to call_logs");

    const history = (await usageHistory.getUsageDb()).data.history as Array<{
      provider?: string;
      apiKeyId?: string | null;
      status?: string;
    }>;
    const keyHistory = history.filter((r) => r.apiKeyId === createdKey.id);
    assert.equal(keyHistory.length, 1, "usage_history must only contain the upstream 402 row");
    assert.equal(keyHistory[0].provider, "openai");
    assert.equal(keyHistory[0].status, "402");
  } finally {
    if (prevEmergencyFlag === undefined) delete process.env.OMNIROUTE_EMERGENCY_FALLBACK;
    else process.env.OMNIROUTE_EMERGENCY_FALLBACK = prevEmergencyFlag;
  }
});

test("a refused client version is logged with its 400, as a missing credential is with its 401", async () => {
  const credentials = {
    modelUnavailable: true,
    clientVersionRefusal: "This model requires Codex client 0.177.0 or newer.",
  };
  const response = handleNoCredentials(credentials, null, "refused-version", "gpt-5", null, null);
  assert.equal(response.status, 400);
  const skip = { lastError: null, lastStatus: null, provider: "refused-version", model: "gpt-5" };
  await recordNoCredentialsRejection(
    { ...skip, credentials, response },
    { apiKeyInfo: { id: "key-refused-version" }, isCombo: false }
  );

  const rows = await waitForLogs("refused-version", 1);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].status, 400);
  assert.match(String(rows[0].error), /Codex client 0\.177\.0 or newer/);
});
