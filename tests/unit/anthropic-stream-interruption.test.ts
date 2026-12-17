import assert from "node:assert/strict";
import { test } from "node:test";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { createStreamController, pipeWithDisconnect } from "../../open-sse/utils/streamHandler.ts";

test.after(() => resetDbInstance());

const ANTHROPIC_DELTA =
  'event: content_block_delta\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"partial"}}\n\n';

async function openStreamWithDelta(
  clientResponseFormat: string,
  delta: string,
  stallTimeoutMs = 0
) {
  let upstream!: ReadableStreamDefaultController<Uint8Array>;
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      upstream = controller;
      upstream.enqueue(new TextEncoder().encode(delta));
    },
  });
  const stream = pipeWithDisconnect(
    new Response(body),
    new TransformStream(),
    createStreamController({ clientResponseFormat }),
    { stallTimeoutMs, activeTimeoutMs: 0, highWaterMark: 0 }
  );

  const reader = stream.getReader();
  const first = await reader.read();
  assert.equal(first.done, false);
  assert.equal(new TextDecoder().decode(first.value), delta);
  return { upstream, reader };
}

async function readRemaining(reader: ReadableStreamDefaultReader<Uint8Array>): Promise<string> {
  const decoder = new TextDecoder();
  let wire = "";
  for (let next = await reader.read(); !next.done; next = await reader.read()) {
    wire += decoder.decode(next.value, { stream: true });
  }
  return wire + decoder.decode();
}

// Anthropic's streaming contract: `event: error` is terminal. Nothing follows it, in
// particular no `message_stop`, which would make the failed turn read as a finished message.
function assertAnthropicEnding(wire: string, type: string, message: string) {
  const error = { type: "error", error: { type, message } };
  assert.equal(wire, `event: error\ndata: ${JSON.stringify(error)}\n\n`);
  assert.ok(!wire.includes("message_stop"), `no message_stop after the error: ${wire}`);
}

function socketReset(code: string) {
  const cause = Object.assign(new Error("fixture upstream socket reset"), { code });
  return new TypeError("terminated", { cause });
}

for (const code of ["UND_ERR_SOCKET", "ERR_HTTP2_STREAM_ERROR"]) {
  test(`Anthropic receives a retryable error after a mid-stream ${code}`, async () => {
    const { upstream, reader } = await openStreamWithDelta(FORMATS.CLAUDE, ANTHROPIC_DELTA);
    upstream.error(socketReset(code));

    assertAnthropicEnding(await readRemaining(reader), "overloaded_error", "terminated");
  });
}

test("Anthropic receives a retryable error when the upstream stalls after a delta", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "setInterval", "Date"] });
  const { reader } = await openStreamWithDelta(FORMATS.CLAUDE, ANTHROPIC_DELTA, 1_000);
  t.mock.timers.tick(1_000);

  assertAnthropicEnding(await readRemaining(reader), "overloaded_error", "stream stall timeout");
});

test("Anthropic keeps the existing error types for request and unclassified failures", async () => {
  const cases = [
    {
      error: Object.assign(new Error("request rejected"), { statusCode: 400 }),
      type: "invalid_request_error",
    },
    { error: new Error("stream processing failed"), type: "api_error" },
  ];

  for (const { error, type } of cases) {
    const { upstream, reader } = await openStreamWithDelta(FORMATS.CLAUDE, ANTHROPIC_DELTA);
    upstream.error(error);

    assertAnthropicEnding(await readRemaining(reader), type, error.message);
  }
});

test("OpenAI Chat Completions retains server_error and DONE for the same socket reset", async () => {
  const delta =
    'data: {"object":"chat.completion.chunk","choices":[{"delta":{"content":"partial"}}]}\n\n';
  const { upstream, reader } = await openStreamWithDelta(FORMATS.OPENAI, delta);
  upstream.error(socketReset("UND_ERR_SOCKET"));

  const wire = await readRemaining(reader);
  assert.match(wire, /"finish_reason":"error"/);
  assert.match(wire, /"type":"server_error","code":"server_error"/);
  assert.ok(wire.endsWith("data: [DONE]\n\n"));
});
