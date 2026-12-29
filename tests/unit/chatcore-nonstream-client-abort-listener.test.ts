import assert from "node:assert/strict";
import { getEventListeners } from "node:events";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// chatCore's stream controller listens for `abort` on clientRawRequest.signal. A streamed answer
// removes that listener when the stream completes, errors or disconnects. A non-streamed answer
// never reaches any of those, so the listener stayed. On a combo target the signal is an
// AbortSignal.any composite (resolveDispatchClientRawRequest); Node pins such a composite in
// gcPersistentSignals while it has an abort listener, and the listener reaches the request, which
// reaches the composite's own sources. Every non-streamed combo request (body, translated body and
// wire string) then stayed on the heap for the life of the process.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-nonstream-abort-listener-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

const originalFetch = globalThis.fetch;

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function runNonStream(signal: AbortSignal) {
  const body = {
    model: "claude-sonnet-4-6",
    max_tokens: 64,
    stream: false,
    messages: [{ role: "user", content: [{ type: "text", text: "say hello" }] }],
  };
  return handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "anthropic", model: "claude-sonnet-4-6", extendedContext: false },
    credentials: { apiKey: "test-anthropic-key", providerSpecificData: {} },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    clientRawRequest: {
      endpoint: "/v1/messages",
      body: structuredClone(body),
      headers: new Headers({ accept: "application/json", "content-type": "application/json" }),
      signal,
    },
    userAgent: "claude-code/2.1.154",
  } as Parameters<typeof handleChatCore>[0]);
}

test("a non-streamed answer leaves no abort listener on the combo client signal", async () => {
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        id: "msg_1",
        type: "message",
        role: "assistant",
        model: "claude-sonnet-4-6",
        content: [{ type: "text", text: "Hello there" }],
        stop_reason: "end_turn",
        usage: { input_tokens: 5, output_tokens: 3 },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    )) as typeof fetch;
  const client = new AbortController();
  const target = new AbortController();
  // The shape resolveDispatchClientRawRequest hands chatCore for a combo target.
  const signal = AbortSignal.any([client.signal, target.signal]);

  const result = await runNonStream(signal);

  assert.equal(result.success, true);
  await (result.response as Response).json();
  assert.equal(
    getEventListeners(signal, "abort").length,
    0,
    "the stream controller's abort listener must be released once the non-streamed answer is done"
  );
});
