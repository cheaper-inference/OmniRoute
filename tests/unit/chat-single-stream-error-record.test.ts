// A provider error in the middle of a Chat stream now reaches the client once, and the pipe
// closes the stream as a normal ending. The final record must still say that the call failed:
// call log, usage row, account health and the session's pin to the account.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-single-stream-error-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const callLogsDb = await import("../../src/lib/usage/callLogs.ts");
const { getSessionAccountAffinity, upsertSessionAccountAffinity } =
  await import("../../src/lib/db/sessionAccountAffinity.ts");
const { executeChatWithBreaker } = await import("../../src/sse/handlers/chatHelpers.ts");
const { getCircuitBreaker, resetAllCircuitBreakers } =
  await import("../../src/shared/utils/circuitBreaker.ts");

const PIN_TTL_MS = 60 * 60 * 1000;
const MODEL = "gpt-4o-mini";
const encoder = new TextEncoder();
const frame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const TEXT = frame({
  id: "c1",
  object: "chat.completion.chunk",
  created: 1,
  model: MODEL,
  choices: [{ index: 0, delta: { role: "assistant", content: "hello" }, finish_reason: null }],
});

function upstream(error: Record<string, unknown>): Response {
  const parts = [TEXT, frame({ error })];
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      await new Promise((resolve) => setTimeout(resolve, 20));
      const next = parts.shift();
      if (next === undefined) controller.close();
      else controller.enqueue(encoder.encode(next));
    },
  });
  return new Response(body, { status: 200, headers: { "content-type": "text/event-stream" } });
}

async function runFailedStream(name: string, error: Record<string, unknown>) {
  const conn = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name,
    apiKey: `fixture-${name}`,
    isActive: true,
    testStatus: "active",
  });
  const connectionId = String(conn.id);
  const sessionKey = `prompt-cache:${name}`;
  upsertSessionAccountAffinity(sessionKey, "openai", connectionId, Date.now(), PIN_TTL_MS);
  const credentials = { connectionId, apiKey: `fixture-${name}`, providerSpecificData: {} };
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => upstream(error);
  let text = "";
  try {
    const execution = await executeChatWithBreaker({
      bypassCircuitBreaker: false,
      breaker: getCircuitBreaker("openai"),
      body: { model: `openai/${MODEL}`, stream: true, messages: [{ role: "user", content: name }] },
      provider: "openai",
      model: MODEL,
      refreshedCredentials: credentials,
      proxyInfo: null,
      log: console,
      clientRawRequest: { endpoint: "/v1/chat/completions", headers: {}, body: {} },
      credentials,
      apiKeyInfo: null,
      userAgent: "",
      comboName: null,
      comboStrategy: null,
      isCombo: false,
      extendedContext: false,
      comboStepId: null,
      comboExecutionKey: null,
      sessionAffinityKey: sessionKey,
    });
    if (!("result" in execution)) assert.fail("expected a provider result");
    text = await (execution.result.response as Response).text();
  } finally {
    globalThis.fetch = originalFetch;
  }
  // The failure hook is not awaited by the stream: give its writes time to land.
  await new Promise((resolve) => setTimeout(resolve, 500));
  await callLogsDb.waitForCallLogSaves(10_000);

  const rows = (table: string) =>
    core
      .getDbInstance()
      .prepare(`SELECT * FROM ${table} WHERE connection_id = ?`)
      .all(connectionId) as Array<Record<string, unknown>>;
  return {
    errors: text.match(/"error":/g)?.length ?? 0,
    done: text.match(/data: \[DONE\]/g)?.length ?? 0,
    usage: rows("usage_history").map((row) => [String(row.status), row.success]),
    callLogs: rows("call_logs").map((row) => [row.status, row.error_summary]),
    account: (await providersDb.getProviderConnectionById(connectionId)) as Record<string, unknown>,
    pinned: getSessionAccountAffinity(sessionKey, "openai", PIN_TTL_MS)?.connectionId ?? null,
    connectionId,
    breaker: getCircuitBreaker("openai").getStatus(),
  };
}

test.beforeEach(() => resetAllCircuitBreakers());
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a rate limit in the middle of a Chat stream is recorded as a failure of the account", async () => {
  const run = await runFailedStream("rate-limit", {
    message: "slow down",
    type: "rate_limit_error",
    code: 429,
  });
  assert.deepEqual([run.errors, run.done], [1, 1]);
  assert.deepEqual(run.usage, [["429", 0]]);
  assert.deepEqual(run.callLogs, [[429, "slow down"]]);
  assert.equal(run.account.testStatus, "unavailable");
  assert.ok(run.account.rateLimitedUntil, "the account must cool down");
  assert.equal(run.pinned, null, "the session must be free to use another account");
  assert.deepEqual([run.breaker.state, run.breaker.failureCount], ["CLOSED", 0]);
});

test("an error caused by the request is recorded and leaves the account and its session alone", async () => {
  const message = "This model's maximum context length is 8192 tokens.";
  const run = await runFailedStream("request-error", {
    message,
    type: "invalid_request_error",
    code: "context_length_exceeded",
  });
  assert.deepEqual([run.errors, run.done], [1, 1]);
  assert.deepEqual(run.usage, [["400", 0]]);
  assert.deepEqual(run.callLogs, [[400, message]]);
  assert.equal(run.account.testStatus, "active");
  assert.ok(!run.account.rateLimitedUntil);
  assert.equal(run.pinned, run.connectionId, "another account would fail the same way");
  assert.deepEqual([run.breaker.state, run.breaker.failureCount], ["CLOSED", 0]);
});
