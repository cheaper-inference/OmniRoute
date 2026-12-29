// A passthrough stream that the provider closes after output but before any finish marker ends
// with a stream_early_eof failure. Like a socket cut, that is a transport event: the session pin
// moves to another account and the connection is not put on cooldown (the translator streams
// report the same code, so they follow the same rule).
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-direct-early-eof-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const affinityDb = await import("../../src/lib/db/sessionAccountAffinity.ts");
const { executeChatWithBreaker } = await import("../../src/sse/handlers/chatHelpers.ts");
const { getCircuitBreaker, resetAllCircuitBreakers } =
  await import("../../src/shared/utils/circuitBreaker.ts");

const encoder = new TextEncoder();
const TTL_MS = 60_000;

/** One content chunk, then a clean close: no finish_reason and no [DONE]. */
function earlyEofResponse() {
  const chunk =
    'data: {"id":"c1","object":"chat.completion.chunk","created":0,"model":"gpt-4o-mini",' +
    '"choices":[{"index":0,"delta":{"role":"assistant","content":"hello"},"finish_reason":null}]}\n\n';
  let sent = false;
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (!sent) {
        sent = true;
        controller.enqueue(encoder.encode(chunk));
        return;
      }
      controller.close();
    },
  });
  return new Response(body, { status: 200, headers: { "content-type": "text/event-stream" } });
}

async function runEarlyEof() {
  const conn = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: `openai-eof-${Math.random().toString(16).slice(2, 8)}`,
    apiKey: "sk-test-" + "early-eof",
    isActive: true,
    testStatus: "active",
  });
  const credentials = {
    connectionId: conn.id,
    apiKey: "sk-test-" + "early-eof",
    providerSpecificData: {},
  };
  const sessionKey = `session-${Math.random().toString(16).slice(2, 10)}`;
  affinityDb.upsertSessionAccountAffinity(sessionKey, "openai", conn.id, Date.now(), TTL_MS);
  assert.equal(
    affinityDb.getSessionAccountAffinity(sessionKey, "openai", TTL_MS)?.connectionId,
    conn.id,
    "the session is pinned to the connection before the request"
  );
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => earlyEofResponse();
  let sawEarlyEofFrame = false;
  try {
    const execution = await executeChatWithBreaker({
      bypassCircuitBreaker: false,
      breaker: getCircuitBreaker("openai"),
      body: {
        model: "openai/gpt-4o-mini",
        stream: true,
        messages: [{ role: "user", content: "hi" }],
      },
      provider: "openai",
      model: "gpt-4o-mini",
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
    const response = execution.result.response as Response;
    assert.ok(response?.body, "the call must return a stream");
    const reader = response.body.getReader();
    let text = "";
    for (let i = 0; i < 20; i++) {
      const step = await reader.read().catch(() => ({ done: true, value: undefined }));
      if (step.value) text += new TextDecoder().decode(step.value);
      if (step.done) break;
    }
    sawEarlyEofFrame = text.includes("stream_early_eof");
    // The stream notifier does not await onStreamFailure: let its writes land.
    await new Promise((resolve) => setTimeout(resolve, 300));
  } finally {
    globalThis.fetch = originalFetch;
  }
  const after = await providersDb.getProviderConnectionById(conn.id);
  assert.ok(after, "connection must still exist");
  return {
    sawEarlyEofFrame,
    connection: after as { rateLimitedUntil?: string | null; testStatus?: string },
    pin: affinityDb.getSessionAccountAffinity(sessionKey, "openai", TTL_MS),
  };
}

test.beforeEach(() => {
  resetAllCircuitBreakers();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("direct path: an early EOF moves the session pin and does not cool the connection", async () => {
  const { sawEarlyEofFrame, connection, pin } = await runEarlyEof();
  assert.ok(sawEarlyEofFrame, "the client receives the stream_early_eof error frame");
  assert.equal(pin, null, "the session pin that pointed at the failed connection is evicted");
  assert.ok(!connection.rateLimitedUntil, `rateLimitedUntil set: ${connection.rateLimitedUntil}`);
  assert.equal(connection.testStatus, "active");
});
