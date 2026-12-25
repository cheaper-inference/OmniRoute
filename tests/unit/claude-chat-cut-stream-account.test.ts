// A Claude provider that closes the connection in the middle of an answer now gives the Chat
// client an error. The cut is a transport event: the call is recorded as failed and the session
// may move to another account, but the account itself stays in use.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-claude-chat-cut-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const callLogsDb = await import("../../src/lib/usage/callLogs.ts");
const { getSessionAccountAffinity, upsertSessionAccountAffinity } =
  await import("../../src/lib/db/sessionAccountAffinity.ts");
const { executeChatWithBreaker } = await import("../../src/sse/handlers/chatHelpers.ts");
const { getCircuitBreaker, resetAllCircuitBreakers } =
  await import("../../src/shared/utils/circuitBreaker.ts");

const PROVIDER = "anthropic";
const MODEL = "claude-sonnet-4-5-20250929";
const PIN_TTL_MS = 60 * 60 * 1000;
const event = (type: string, extra: object) =>
  `event: ${type}\ndata: ${JSON.stringify({ type, ...extra })}\n\n`;
const CUT_ANSWER = [
  event("message_start", {
    message: {
      id: "msg_1",
      type: "message",
      role: "assistant",
      content: [],
      model: MODEL,
      usage: { input_tokens: 10, output_tokens: 1 },
    },
  }),
  event("content_block_start", { index: 0, content_block: { type: "text", text: "" } }),
  event("content_block_delta", { index: 0, delta: { type: "text_delta", text: "hello" } }),
];
const STOP_REASON = [
  event("content_block_stop", { index: 0 }),
  event("message_delta", { delta: { stop_reason: "end_turn" }, usage: { output_tokens: 2 } }),
];

function upstream(frames: string[]): Response {
  const pending = [...frames];
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      await new Promise((resolve) => setTimeout(resolve, 5));
      const next = pending.shift();
      if (next === undefined) controller.close();
      else controller.enqueue(new TextEncoder().encode(next));
    },
  });
  return new Response(body, { status: 200, headers: { "content-type": "text/event-stream" } });
}

async function runChat(name: string, frames: string[]) {
  const conn = await providersDb.createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name,
    apiKey: `fixture-${name}`,
    isActive: true,
    testStatus: "active",
  });
  const connectionId = String(conn.id);
  const sessionKey = `prompt-cache:${name}`;
  upsertSessionAccountAffinity(sessionKey, PROVIDER, connectionId, Date.now(), PIN_TTL_MS);
  const credentials = { connectionId, apiKey: `fixture-${name}`, providerSpecificData: {} };
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => upstream(frames);
  let text = "";
  try {
    const execution = await executeChatWithBreaker({
      bypassCircuitBreaker: false,
      breaker: getCircuitBreaker(PROVIDER),
      body: {
        model: `${PROVIDER}/${MODEL}`,
        stream: true,
        messages: [{ role: "user", content: name }],
      },
      provider: PROVIDER,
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
  const usage = core
    .getDbInstance()
    .prepare("SELECT status, success FROM usage_history WHERE connection_id = ?")
    .all(connectionId) as Array<{ status: unknown; success: unknown }>;
  return {
    text,
    connectionId,
    account: (await providersDb.getProviderConnectionById(connectionId)) as Record<string, unknown>,
    pinned: getSessionAccountAffinity(sessionKey, PROVIDER, PIN_TTL_MS)?.connectionId ?? null,
    usage: usage.map((row) => [String(row.status), row.success]),
    breaker: getCircuitBreaker(PROVIDER).getStatus(),
  };
}

test.beforeEach(() => resetAllCircuitBreakers());
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a cut Claude answer fails the Chat call and keeps the account in use", async () => {
  const run = await runChat("cut", CUT_ANSWER);
  assert.equal(run.text.match(/"error":/g)?.length, 1, run.text);
  assert.equal(run.text.match(/data: \[DONE\]/g)?.length, 1, run.text);
  assert.match(run.text, /Upstream stream ended without a terminal marker/);
  assert.deepEqual(run.usage, [["502", 0]]);
  assert.equal(run.account.testStatus, "active");
  assert.ok(!run.account.rateLimitedUntil, `cooled until ${run.account.rateLimitedUntil}`);
  assert.equal(run.pinned, null, "the session must be free to use another account");
  assert.deepEqual([run.breaker.state, run.breaker.failureCount], ["CLOSED", 0]);
});

test("a whole Claude answer without message_stop is a normal call", async () => {
  const run = await runChat("no-message-stop", [...CUT_ANSWER, ...STOP_REASON]);
  assert.doesNotMatch(run.text, /"error":/);
  assert.match(run.text, /"finish_reason":"stop"/);
  assert.deepEqual(run.usage, [["200", 1]]);
  assert.equal(run.account.testStatus, "active");
  assert.equal(run.pinned, run.connectionId, "the session stays on its account");
});
