// #22014: a stream that fails AFTER the 200 was handed to the client (no terminal marker,
// or a mid-stream cut) must drop the session pin that still points at the failed
// connection, so the client's retry can land on another account. Before the fix only
// the pre-handoff early-EOF branch in chat.ts (#8928) evicted the pin.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-affinity-22014-"));
process.env.DATA_DIR = TEST_DATA_DIR;
// Finalize a client hang-up as a 499 right away instead of after the #9653 grace period.
process.env.STREAM_DISCONNECT_GRACE_PERIOD_MS = "0";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getSessionAccountAffinity, upsertSessionAccountAffinity } =
  await import("../../src/lib/db/sessionAccountAffinity.ts");
const { executeChatWithBreaker } = await import("../../src/sse/handlers/chatHelpers.ts");
const { getCircuitBreaker, resetAllCircuitBreakers } =
  await import("../../src/shared/utils/circuitBreaker.ts");
const { createStreamFailureFinalizers, LATE_STREAM_VERDICT } =
  await import("../../open-sse/utils/streamFailureFinalization.ts");

const encoder = new TextEncoder();
const PIN_TTL_MS = 60 * 60 * 1000;
const CONTENT_CHUNK =
  'data: {"id":"c1","object":"chat.completion.chunk","created":0,"model":"gpt-4o-mini",' +
  '"choices":[{"index":0,"delta":{"role":"assistant","content":"hello"},"finish_reason":null}]}\n\n';

// The #22014 shape: a native Responses stream (gpt-6.2-sol goes to /v1/responses) that
// sends output and then closes without response.completed.
function missingTerminalResponse() {
  const events = [
    'event: response.created\ndata: {"type":"response.created","response":{"id":"resp_1",' +
      '"object":"response","status":"in_progress","model":"gpt-6.2-sol","output":[]}}\n\n',
    'event: response.output_text.delta\ndata: {"type":"response.output_text.delta",' +
      '"item_id":"msg_1","output_index":0,"content_index":0,"delta":"hello"}\n\n',
  ];
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const event of events) controller.enqueue(encoder.encode(event));
      controller.close();
    },
  });
  return new Response(body, { status: 200, headers: { "content-type": "text/event-stream" } });
}

// Content, then nothing: the upstream stays open until the client hangs up.
function stalledResponse() {
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(CONTENT_CHUNK));
    },
  });
  return new Response(body, { status: 200, headers: { "content-type": "text/event-stream" } });
}

// Content, then the socket is cut ("terminated").
function cutResponse() {
  let sent = false;
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (!sent) {
        sent = true;
        controller.enqueue(encoder.encode(CONTENT_CHUNK));
        return;
      }
      controller.error(new TypeError("terminated"));
    },
  });
  return new Response(body, { status: 200, headers: { "content-type": "text/event-stream" } });
}

async function createConnection() {
  // A distinct key per connection: the same key would resolve to the same connection.
  const suffix = Math.random().toString(16).slice(2, 8);
  const conn = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: `openai-affinity-${suffix}`,
    apiKey: `sk-test-affinity-22014-${suffix}`,
    isActive: true,
    testStatus: "active",
  });
  return conn.id as string;
}

const RESPONSES_REQUEST = {
  model: "gpt-6.2-sol",
  endpoint: "/v1/responses",
  body: { model: "openai/gpt-6.2-sol", stream: true, input: "hi" },
};
const CHAT_REQUEST = {
  model: "gpt-4o-mini",
  endpoint: "/v1/chat/completions",
  body: { model: "openai/gpt-4o-mini", stream: true, messages: [{ role: "user", content: "hi" }] },
};

async function runStream(
  connectionId: string,
  sessionKey: string,
  upstream: () => Response,
  {
    request = CHAT_REQUEST,
    cancelAfterFirstChunk = false,
    servedConnectionId = connectionId,
  }: {
    request?: typeof CHAT_REQUEST;
    cancelAfterFirstChunk?: boolean;
    servedConnectionId?: string;
  } = {}
) {
  const credentials = {
    connectionId,
    apiKey: "sk-test-affinity-22014",
    providerSpecificData: {},
  };
  // An in-pipeline account rotation rewrites refreshedCredentials and leaves credentials alone.
  const refreshedCredentials =
    servedConnectionId === connectionId
      ? credentials
      : { ...credentials, connectionId: servedConnectionId };
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => upstream();
  try {
    const execution = await executeChatWithBreaker({
      bypassCircuitBreaker: false,
      breaker: getCircuitBreaker("openai"),
      body: request.body,
      provider: "openai",
      model: request.model,
      refreshedCredentials,
      proxyInfo: null,
      log: console,
      clientRawRequest: { endpoint: request.endpoint, headers: {}, body: {} },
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
    for (let i = 0; i < 20; i++) {
      const step = await reader.read().catch(() => ({ done: true }));
      if (step.done) break;
      if (cancelAfterFirstChunk) {
        await reader.cancel().catch(() => {});
        break;
      }
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
}

function pinnedConnection(sessionKey: string): string | null {
  return getSessionAccountAffinity(sessionKey, "openai", PIN_TTL_MS)?.connectionId ?? null;
}

// The stream notifier does not await onStreamFailure, so poll for the eviction.
async function waitForPin(sessionKey: string, expected: string | null, timeoutMs = 3000) {
  let current = pinnedConnection(sessionKey);
  for (let end = Date.now() + timeoutMs; current !== expected && Date.now() < end;) {
    await new Promise((resolve) => setTimeout(resolve, 25));
    current = pinnedConnection(sessionKey);
  }
  return current;
}

test.beforeEach(() => {
  resetAllCircuitBreakers();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a stream that ends without a terminal marker evicts the pin to its connection", async () => {
  const connectionId = await createConnection();
  const sessionKey = "prompt-cache:22014-missing-terminal";
  upsertSessionAccountAffinity(sessionKey, "openai", connectionId, Date.now(), PIN_TTL_MS);

  await runStream(connectionId, sessionKey, missingTerminalResponse, {
    request: RESPONSES_REQUEST,
  });

  assert.equal(await waitForPin(sessionKey, null), null, "the failed connection is still pinned");
  // Like a transport cut, the drop moves the session but does not cool the account. The
  // eviction runs before any cooldown write, so give that write time to land.
  await new Promise((resolve) => setTimeout(resolve, 300));
  const after = (await providersDb.getProviderConnectionById(connectionId)) as {
    rateLimitedUntil?: string | null;
    testStatus?: string;
  };
  assert.ok(!after.rateLimitedUntil, `rateLimitedUntil set: ${after.rateLimitedUntil}`);
  assert.equal(after.testStatus, "active");
});

test("a stream cut mid-response (terminated) evicts the pin to its connection", async () => {
  const connectionId = await createConnection();
  const sessionKey = "prompt-cache:22014-terminated";
  upsertSessionAccountAffinity(sessionKey, "openai", connectionId, Date.now(), PIN_TTL_MS);

  await runStream(connectionId, sessionKey, cutResponse);

  assert.equal(await waitForPin(sessionKey, null), null, "the failed connection is still pinned");
});

test("after an account rotation the pin to the account that served is evicted", async () => {
  const selectedId = await createConnection();
  const servedId = await createConnection();
  assert.notEqual(servedId, selectedId);
  const sessionKey = "prompt-cache:22014-rotated";
  upsertSessionAccountAffinity(sessionKey, "openai", servedId, Date.now(), PIN_TTL_MS);

  await runStream(selectedId, sessionKey, cutResponse, { servedConnectionId: servedId });

  assert.equal(
    await waitForPin(sessionKey, null),
    null,
    "the account that served the failed stream is still pinned"
  );
});

test("a client that hangs up mid-stream keeps its pin", async () => {
  const connectionId = await createConnection();
  const sessionKey = "prompt-cache:22014-client-left";
  upsertSessionAccountAffinity(sessionKey, "openai", connectionId, Date.now(), PIN_TTL_MS);

  await runStream(connectionId, sessionKey, stalledResponse, { cancelAfterFirstChunk: true });
  await new Promise((resolve) => setTimeout(resolve, 200));

  assert.equal(pinnedConnection(sessionKey), connectionId);
});

function finalizersWith(completionRecorded: boolean) {
  const completions: unknown[] = [];
  const failures: Array<Record<string, unknown>> = [];
  const { onPipelineStreamError } = createStreamFailureFinalizers({
    isFailureCompletionRecorded: () => false,
    isStreamCompletionRecorded: () => completionRecorded,
    onStreamComplete: (payload) => completions.push(payload),
    persistFailureUsage: () => {},
    onStreamFailure: (failure) => failures.push(failure as Record<string, unknown>),
  });
  const error = Object.assign(new Error("Upstream stream ended without a terminal marker"), {
    statusCode: 502,
    [LATE_STREAM_VERDICT]: true,
  });
  onPipelineStreamError({ error, message: error.message, statusCode: 502 });
  return { completions, failures };
}

test("a late verdict after a recorded completion reaches the caller only", () => {
  const { completions, failures } = finalizersWith(true);
  assert.equal(completions.length, 0, "the recorded completion must not be rewritten");
  assert.equal(failures.length, 1);
  assert.equal(failures[0].afterCompletion, true);
});

test("a late verdict without a recorded completion is finalized as a normal failure", () => {
  const { completions, failures } = finalizersWith(false);
  assert.equal(completions.length, 1, "the failure must still be recorded");
  assert.equal(failures.length, 1);
  assert.notEqual(failures[0].afterCompletion, true);
});
