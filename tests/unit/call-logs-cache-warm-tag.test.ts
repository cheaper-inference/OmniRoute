// TAG_WARM_REQUESTS: a replayed request with a 1-token output cap and a client session id (the
// shape of a prompt-cache warm) is stored with call_logs.request_type = "cache_warm". Flag off:
// request_type stays NULL for the same request.
import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { CALL_LOG_SETTLE_TIMEOUT_MS } from "../helpers/callLogSettle.ts";

const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-cache-warm-tag-test-"));
process.env.DATA_DIR = testDataDir;

const FLAG = "TAG_WARM_REQUESTS";
const coreDb = await import("../../src/lib/db/core.ts");
const { getCallLogById, getCallLogs } = await import("../../src/lib/usage/callLogs.ts");
const { persistAttemptLogs } = await import("../../open-sse/handlers/chatCore/attemptLogging.ts");

before(async () => {
  await coreDb.ensureDbInitialized();
});

beforeEach(() => {
  delete process.env[FLAG];
});

after(() => {
  delete process.env[FLAG];
  coreDb.resetDbInstance();
  fs.rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function ctx(id: string, headers: Record<string, string>, body: Record<string, unknown>) {
  return {
    traceId: id,
    provider: "claude",
    connectionId: "conn-1",
    model: "claude-sonnet-4-6",
    skillRequestId: "skill-1",
    detailedLoggingEnabled: false,
    reqLogger: null,
    pendingRequestId: id,
    clientRawRequest: { endpoint: "/v1/chat/completions", headers, body },
    requestedModel: "claude-sonnet-4-6",
    credentials: { connectionId: "conn-1" },
    startTime: Date.now(),
    body,
    sourceFormat: "openai",
    targetFormat: "claude",
    comboName: null,
    comboStepId: null,
    comboExecutionKey: null,
    tokensCompressed: 0,
    apiKeyInfo: { id: "key-1", name: "Key One" },
    noLogEnabled: false,
  } as Parameters<typeof persistAttemptLogs>[1];
}

async function rowFor(id: string) {
  const deadline = Date.now() + CALL_LOG_SETTLE_TIMEOUT_MS;
  while (Date.now() < deadline) {
    const rows = await getCallLogs({ correlationId: id, limit: 5 });
    if (rows[0]?.id) {
      const row = await getCallLogById(rows[0].id);
      if (row) return row as Record<string, unknown>;
    }
    await new Promise((r) => setTimeout(r, 20));
  }
  return null;
}

async function logAttempt(
  id: string,
  headers: Record<string, string>,
  body: Record<string, unknown>
) {
  persistAttemptLogs({ status: 200, tokens: { input: 1200, output: 1 } }, ctx(id, headers, body));
  const row = await rowFor(id);
  assert.ok(row, "call log row should be persisted");
  return row;
}

const messages = [{ role: "user", content: "hello" }];

test("the flag is registered and off by default", async () => {
  const { default: flagDefinition } =
    await import("../../src/shared/constants/featureFlags/TAG_WARM_REQUESTS.ts");
  assert.equal(flagDefinition.key, FLAG);
  assert.equal(flagDefinition.defaultValue, "false");
  assert.equal(flagDefinition.type, "boolean");
});

test("flag off: a warm-shaped request keeps request_type NULL", async () => {
  const row = await logAttempt(
    "warm-off",
    { "x-session-id": "ses_warm_1" },
    { messages, max_tokens: 1 }
  );
  assert.equal(row.requestType, null);
});

test("flag on: max_tokens 1 with a client session id is tagged cache_warm", async () => {
  process.env[FLAG] = "true";
  const row = await logAttempt(
    "warm-on",
    { "x-session-id": "ses_warm_2" },
    { messages, max_tokens: 1 }
  );
  assert.equal(row.requestType, "cache_warm");
});

test("flag on: the other output-cap fields and session headers are read too", async () => {
  process.env[FLAG] = "true";
  const completion = await logAttempt(
    "warm-on-completion",
    { "x-session-affinity": "ses_warm_3" },
    { messages, max_completion_tokens: 1 }
  );
  assert.equal(completion.requestType, "cache_warm");
  const responses = await logAttempt(
    "warm-on-responses",
    { "session-id": "ses_warm_4" },
    { input: "hi", max_output_tokens: 1 }
  );
  assert.equal(responses.requestType, "cache_warm");
});

test("flag on: an ordinary turn, a 1-token request without a session id and a bigger cap are not tagged", async () => {
  process.env[FLAG] = "true";
  const normal = await logAttempt(
    "warm-on-normal",
    { "x-session-id": "ses_n" },
    { messages, max_tokens: 4096 }
  );
  assert.equal(normal.requestType, null);
  const noCap = await logAttempt("warm-on-nocap", { "x-session-id": "ses_n" }, { messages });
  assert.equal(noCap.requestType, null);
  const noSession = await logAttempt(
    "warm-on-nosession",
    { "user-agent": "curl/8" },
    { messages, max_tokens: 1 }
  );
  assert.equal(noSession.requestType, null);
  const two = await logAttempt(
    "warm-on-two",
    { "x-session-id": "ses_n" },
    { messages, max_tokens: 2 }
  );
  assert.equal(two.requestType, null);
});
