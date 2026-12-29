import assert from "node:assert/strict";
import test from "node:test";
import { handleChatCore } from "@omniroute/open-sse/handlers/chatCore.ts";
import {
  acquire,
  buildAccountSemaphoreKey,
  getStats,
} from "@omniroute/open-sse/services/accountSemaphore.ts";
import { runSingleModelTest } from "@/lib/api/modelTestRunner";
import { resetDbInstance } from "@/lib/db/core";
import { createProviderConnection } from "@/lib/db/providers";
import { createProviderNode } from "@/lib/db/providers/nodes";
import { waitForCallLogSaves } from "@/lib/usage/callLogs";

const providerId = "openai-compatible-responses-stream-test";
const modelId = "probe-model";
const baseUrl = "https://example.test/v1";
const originalFetch = globalThis.fetch;

const events = [
  { type: "response.output_text.delta", delta: "OK" },
  { type: "response.completed", response: { id: "resp_test", status: "completed", output: [] } },
];

function streamResponse(frames: unknown[], tail = "") {
  const data = frames.map((frame) => "data: " + JSON.stringify(frame) + "\n\n").join("");
  return new Response(data + tail, {
    headers: { "content-type": "text/event-stream" },
  });
}

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  await waitForCallLogSaves(10_000);
});

test.after(() => resetDbInstance());

test("dashboard probe reads text from a stream-only Responses node", async () => {
  await createProviderNode({
    id: providerId,
    type: "openai-compatible",
    name: "Stream test",
    prefix: "streamtest",
    apiType: "responses",
    baseUrl,
  });
  const connection = await createProviderConnection({
    provider: providerId,
    authType: "apikey",
    name: "test",
    apiKey: "test",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { apiType: "responses", baseUrl },
  });
  const requests = mockStreamOnly(() => streamResponse(events));
  const result = await runSingleModelTest({
    providerId,
    modelId,
    connectionId: String(connection.id),
    streamChat: true,
    timeoutMs: 15_000,
  });
  assert.equal(
    result.status,
    "ok",
    JSON.stringify({ requests, status: result.status, http: result.httpStatus })
  );
  assert.equal(result.responseText, "OK");
  assert.deepEqual(requests, retrySequence);
});

const retrySequence = [
  [baseUrl + "/responses", "POST", modelId, false, true],
  [baseUrl + "/responses", "POST", modelId, true, true],
];

function streamRequired() {
  return Response.json({ error: { message: "Stream must be set to true" } }, { status: 403 });
}

function mockStreamOnly(reply: () => Response, reject = streamRequired) {
  const requests: unknown[] = [];
  globalThis.fetch = async (url, init) => {
    const body = JSON.parse(String(init?.body));
    requests.push([String(url), init?.method, body.model, body.stream, "input" in body]);
    return body.stream === true ? reply() : reject();
  };
  return requests;
}

async function infer(stream: boolean, { skipUpstreamRetry = false, connectionId = null } = {}) {
  const body = { model: modelId, input: "hi", stream };
  const result = await handleChatCore({
    body,
    modelInfo: { provider: providerId, model: modelId, extendedContext: false },
    skipUpstreamRetry,
    connectionId,
    credentials: {
      apiKey: "test",
      maxConcurrent: 1,
      providerSpecificData: { apiType: "responses", baseUrl },
    },
    clientRawRequest: {
      endpoint: "/v1/responses",
      body: structuredClone(body),
      headers: new Headers({ accept: stream ? "text/event-stream" : "application/json" }),
    },
    userAgent: "unit-test",
    isCombo: false,
    comboName: null,
    onCredentialsRefreshed: null,
    onRequestSuccess: null,
    onStreamFailure: null,
    onDisconnect: null,
    log: { debug() {}, info() {}, warn() {}, error() {} },
  });
  return result.response;
}

test("JSON inference buffers the stream-only retry", async () => {
  const requests = mockStreamOnly(() => streamResponse(events));
  const response = await infer(false);
  assert.deepEqual(requests, retrySequence);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /application\/json/);
  const body = await response.json();
  assert.equal(body.status, "completed");
  assert.equal(body.output[0].content[0].text, "OK");
});

const partial = [
  { type: "response.created", response: { id: "resp_test", status: "in_progress" } },
  { type: "response.output_text.delta", output_index: 0, delta: "partial" },
];

for (const { name, tail, status } of [
  {
    name: "an explicit SSE error",
    tail: 'data: {"type":"error","status":429,"message":"slow down at /home/dev/app/server.ts:10:5"}\n\n',
    status: 429,
  },
  {
    name: "a named error event",
    tail: 'event: error\r\ndata: {"message":"slow down"}\r\n\r\n',
    status: 502,
  },
  {
    name: "a multi-line error event",
    tail: 'data: {"error":\ndata: {"status":429,"message":"slow down"}}\n\n',
    status: 429,
  },
]) {
  test("JSON inference rejects partial text followed by " + name, async () => {
    const requests = mockStreamOnly(() => streamResponse(partial, tail));
    const response = await infer(false);
    assert.deepEqual(requests, retrySequence);
    const body = await response.json();
    assert.equal(response.status, status, JSON.stringify(body));
    assert.match(body.error.message, /slow down/);
    assert.doesNotMatch(JSON.stringify(body), /partial|server\.ts/);
  });
}

for (const [name, data] of [
  ["multiline text", "data: untrusted\ndata: details"],
  ["a JSON string", 'data: "untrusted details"'],
]) {
  test("JSON inference safely rejects a named error with " + name, async () => {
    const requests = mockStreamOnly(() =>
      streamResponse(partial, "event: error\n" + data + "\n\n")
    );
    const response = await infer(false);
    assert.deepEqual(requests, retrySequence);
    assert.equal(response.status, 502);
    const body = await response.json();
    assert.match(body.error.message, /Unknown server error/);
    assert.doesNotMatch(JSON.stringify(body), /partial|untrusted/);
  });
}

test("SSE inference streams on its first request and returns SSE", async () => {
  const requests = mockStreamOnly(() => streamResponse(events));
  const response = await infer(true);
  const text = await response.text();
  assert.deepEqual(requests, [retrySequence[1]]);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /text\/event-stream/);
  assert.match(text, /"delta":"OK"/);
  assert.match(text, /response\.completed/);
});

test("a caller or provider retry opt-out keeps the original 403", async () => {
  for (const skipUpstreamRetry of [true, false]) {
    const requests = mockStreamOnly(
      () => streamResponse(events),
      () => {
        const rejection = streamRequired();
        if (!skipUpstreamRetry) rejection.headers.set("x-should-retry", "false");
        return rejection;
      }
    );
    const response = await infer(false, { skipUpstreamRetry });
    assert.deepEqual(requests, [retrySequence[0]]);
    assert.equal(response.status, 403);
    assert.match(await response.text(), /Stream must be set to true/);
  }
});

test("an oversized rejection cannot trigger a stream-only retry", async () => {
  const requests = mockStreamOnly(
    () => streamResponse(events),
    () =>
      Response.json(
        { message: "Stream must be set to true", padding: "x".repeat(64 * 1024) },
        { status: 403 }
      )
  );
  const response = await infer(false);
  assert.deepEqual(requests, [retrySequence[0]]);
  assert.equal(response.status, 403);
});

test("the streaming retry yields to an already queued request and reacquires the slot", async () => {
  const connectionId = "stream-only-queue";
  const key = buildAccountSemaphoreKey({ provider: providerId, accountKey: connectionId });
  const order: string[] = [];
  let queued: Promise<void>;
  const requests = mockStreamOnly(
    () => {
      order.push("retry running " + getStats()[key]?.running);
      return streamResponse(events);
    },
    () => {
      queued = acquire(key, { maxConcurrency: 1 }).then((release) => {
        order.push("queued");
        release();
      });
      order.push("first queued " + getStats()[key]?.queued);
      return streamRequired();
    }
  );
  const response = await infer(false, { connectionId });
  assert.deepEqual(requests, retrySequence);
  await queued;
  assert.deepEqual(order, ["first queued 1", "queued", "retry running 1"]);
  assert.equal(response.status, 200);
  assert.equal(getStats()[key]?.running ?? 0, 0);
});

test("JSON inference keeps a completed snapshot after a transient error frame", async () => {
  const requests = mockStreamOnly(() =>
    streamResponse([
      ...partial,
      { type: "error", error: { message: "transient noise" } },
      {
        type: "response.completed",
        response: {
          id: "resp_test",
          status: "completed",
          output: [
            {
              type: "message",
              role: "assistant",
              content: [{ type: "output_text", text: "final" }],
            },
          ],
        },
      },
    ])
  );
  const response = await infer(false);
  assert.deepEqual(requests, retrySequence);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.status, "completed");
  assert.equal(body.output[0].content[0].text, "final");
});
