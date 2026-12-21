// A client that stops reading is not a provider fault. When the abandoned-body guard expires
// and the client reads again, the body errors; that error must neither cool the connection nor
// count against the provider's circuit breaker (direct path: executeChatWithBreaker).
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-abandoned-no-failure-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.PROVIDER_BODY_UNREAD_TIMEOUT_MS = "40";
process.env.PROVIDER_BODY_INACTIVITY_TIMEOUT_MS = "80";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { executeChatWithBreaker } = await import("../../src/sse/handlers/chatHelpers.ts");
const { getCircuitBreaker, resetAllCircuitBreakers } =
  await import("../../src/shared/utils/circuitBreaker.ts");

const encoder = new TextEncoder();
const CHUNK = encoder.encode(
  'data: {"id":"c1","object":"chat.completion.chunk","created":0,"model":"gpt-4o-mini",' +
    '"choices":[{"index":0,"delta":{"role":"assistant","content":"hello"},"finish_reason":null}]}\n\n'
);

/** An upstream that never ends. `state.cancelled` flips when the guard cancels it. */
function endlessResponse(state: { cancelled: boolean }) {
  const body = new ReadableStream<Uint8Array>(
    {
      pull(controller) {
        controller.enqueue(CHUNK);
      },
      cancel() {
        state.cancelled = true;
      },
    },
    { highWaterMark: 0 }
  );
  return new Response(body, { status: 200, headers: { "content-type": "text/event-stream" } });
}

async function until(check: () => boolean, ms: number): Promise<boolean> {
  for (const end = Date.now() + ms; Date.now() < end;) {
    if (check()) return true;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  return check();
}

test.beforeEach(() => {
  resetAllCircuitBreakers();
});

test.after(() => {
  delete process.env.PROVIDER_BODY_UNREAD_TIMEOUT_MS;
  delete process.env.PROVIDER_BODY_INACTIVITY_TIMEOUT_MS;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("an expired abandoned-body guard does not cool the connection or count as a provider failure", async () => {
  const conn = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: `openai-abandoned-${Math.random().toString(16).slice(2, 8)}`,
    apiKey: "sk-abandoned-body-test",
    isActive: true,
    testStatus: "active",
  });
  const credentials = {
    connectionId: conn.id,
    apiKey: "sk-abandoned-body-test",
    providerSpecificData: {},
  };
  const state = { cancelled: false };
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => endlessResponse(state);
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
    });
    if (!("result" in execution)) assert.fail("expected a provider result");
    const response = execution.result.response as Response;
    assert.ok(response?.body, "the call must return a stream");

    // The client does not read: the pipeline fills its queue, stops pulling, the guard expires.
    assert.equal(await until(() => state.cancelled, 15000), true, "the guard must expire");

    // The client reads again and meets the expiry error.
    const reader = response.body.getReader();
    for (let i = 0; i < 100000; i++) {
      const step = await reader.read().catch(() => ({ done: true }));
      if (step.done) break;
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
  } finally {
    globalThis.fetch = originalFetch;
  }
  const after = (await providersDb.getProviderConnectionById(conn.id)) as {
    rateLimitedUntil?: string | null;
    testStatus?: string;
  } | null;
  assert.ok(after, "connection must still exist");
  assert.ok(!after.rateLimitedUntil, `rateLimitedUntil set: ${after.rateLimitedUntil}`);
  assert.equal(after.testStatus, "active");
  const status = getCircuitBreaker("openai").getStatus();
  assert.equal(status.state, "CLOSED");
  assert.equal(status.failureCount, 0);
});
