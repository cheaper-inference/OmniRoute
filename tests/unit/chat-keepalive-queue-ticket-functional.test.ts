// tests/unit/chat-keepalive-queue-ticket-functional.test.ts
// Route-level queue ticket: a streaming /v1/chat/completions request that waits for
// a connection's only slot reports its place in line through the keepalive frames.
//
// The connection allows one concurrent request. The first request holds the slot on
// an upstream the test releases; the second waits in the account queue, and its
// keepalive ticks must carry `queue: { position: 1, gate: "account" }`.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-chat-queue-ticket-"));
process.env.DATA_DIR = dataDir;
process.env.REQUIRE_API_KEY = "false";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");
const { resetAll } = await import("../../open-sse/services/accountSemaphore.ts");

const originalFetch = globalThis.fetch;

const UPSTREAM_SSE =
  'data: {"id":"chatcmpl-queue-ticket","object":"chat.completion.chunk","created":1,"model":"gpt-4.1","choices":[{"index":0,"delta":{"content":"OK"},"finish_reason":null}]}\n\ndata: [DONE]\n\n';

test.before(async () => {
  await core.ensureDbInitialized();
  await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "openai-queue-ticket",
    apiKey: "sk-queue-ticket",
    isActive: true,
    testStatus: "active",
    maxConcurrent: 1,
  });
});

test.after(async () => {
  await new Promise((resolve) => setTimeout(resolve, 20));
  globalThis.fetch = originalFetch;
  resetAll();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function streamingRequest(): Request {
  return new Request("http://localhost/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "openai/gpt-4.1",
      messages: [{ role: "user", content: "hi" }],
      stream: true,
    }),
  });
}

async function drain(reader: ReadableStreamDefaultReader<Uint8Array>): Promise<string> {
  const decoder = new TextDecoder();
  let wire = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return wire;
    wire += decoder.decode(value);
  }
}

test("a request waiting for the connection's only slot reports its queue position", async () => {
  let release: () => void = () => {};
  const released = new Promise<void>((resolve) => {
    release = resolve;
  });
  let upstreamCalled: () => void = () => {};
  const holderHasSlot = new Promise<void>((resolve) => {
    upstreamCalled = resolve;
  });
  globalThis.fetch = (async () => {
    upstreamCalled();
    await released;
    return new Response(UPSTREAM_SSE, {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });
  }) as typeof fetch;

  try {
    await assertWaiterReportsPosition(release, holderHasSlot);
  } finally {
    release();
  }
});

async function assertWaiterReportsPosition(
  release: () => void,
  holderHasSlot: Promise<void>
): Promise<void> {
  const holder = await chatRoute.POST(streamingRequest());
  assert.equal(holder.status, 200);
  const holderReader = holder.body!.getReader();
  // The upstream fetch runs only after the semaphore grants the slot, so the second
  // request below is sure to queue behind the first.
  await holderHasSlot;

  const waiter = await chatRoute.POST(streamingRequest());
  assert.equal(waiter.status, 200);
  const waiterReader = waiter.body!.getReader();
  const decoder = new TextDecoder();
  let wire = "";
  const deadline = Date.now() + 10_000;
  while (!wire.includes('"queue"') && Date.now() < deadline) {
    const { done, value } = await waiterReader.read();
    if (done) break;
    wire += decoder.decode(value);
  }

  const queued = wire
    .split("\n\n")
    .map((frame) => frame.replace(/^data: /, ""))
    .find((frame) => frame.includes('"queue"'));
  assert.ok(queued, "a keepalive frame must carry the queue ticket");
  const chunk = JSON.parse(queued);
  assert.deepEqual(chunk.choices, []);
  assert.equal(chunk.queue.position, 1);
  assert.equal(chunk.queue.gate, "account");

  release();
  assert.match(await drain(holderReader), /chatcmpl-queue-ticket/);
  assert.match(await drain(waiterReader), /chatcmpl-queue-ticket/);
}
