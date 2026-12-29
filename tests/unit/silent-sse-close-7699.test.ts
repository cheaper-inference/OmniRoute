/**
 * Regression test for #7699 — silent SSE close on mid-stream upstream failure (/v1/messages).
 *
 * When the upstream SSE stream fails mid-flight (after bytes have been forwarded
 * to the client) and the upstream drops without emitting a terminal marker,
 * OmniRoute used to silently close the connection with no terminal `event: error`
 * or `message_stop` for Anthropic-format clients. Claude Code and the Anthropic SDK
 * then report "Connection closed mid-response. The response above may be incomplete."
 *
 * Two code paths must emit a synthetic terminal frame:
 *   1. `buildStreamErrorChunks` for the Claude format must follow `event: error`
 *      with `event: message_stop` (the Anthropic stream terminator).
 *   2. `createDisconnectAwareStream`'s `if (done)` branch must emit a synthetic
 *      error + terminal frame when upstream ends without a client-visible
 *      terminal marker (silent mid-stream drop).
 */
import test from "node:test";
import assert from "node:assert/strict";

const { buildStreamErrorChunks, createDisconnectAwareStream, createStreamController } =
  await import("../../open-sse/utils/streamHandler.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

function decodeChunks(chunks: Uint8Array[]): string {
  return new TextDecoder().decode(
    (chunks as Uint8Array[]).reduce((acc, c) => {
      const merged = new Uint8Array(acc.length + c.length);
      merged.set(acc, 0);
      merged.set(c, acc.length);
      return merged;
    }, new Uint8Array(0))
  );
}

test("#7699 buildStreamErrorChunks (Claude) emits event:error AND event:message_stop", () => {
  const chunks = buildStreamErrorChunks(
    "Upstream stream error",
    502,
    FORMATS.CLAUDE
  ) as Uint8Array[];
  const text = decodeChunks(chunks);

  // Must include an error event...
  assert.match(text, /event: error\r?\n/);
  assert.match(text, /"type":\s*"error"/);
  assert.match(text, /"message":\s*"Upstream stream error"/);

  // ...AND a message_stop terminator so Anthropic SDK / Claude Code
  // don't see a silent mid-response close (#7699).
  assert.match(text, /event: message_stop\r?\n/);
  assert.match(text, /"type":\s*"message_stop"/);
});

test("#7699 buildStreamErrorChunks (Claude) emits error before message_stop", () => {
  const chunks = buildStreamErrorChunks("rate limited", 429, FORMATS.CLAUDE) as Uint8Array[];
  const text = decodeChunks(chunks);

  const errorIdx = text.indexOf("event: error");
  const stopIdx = text.indexOf("event: message_stop");
  assert.notEqual(errorIdx, -1, "expected event: error in output");
  assert.notEqual(stopIdx, -1, "expected event: message_stop in output");
  assert.ok(errorIdx < stopIdx, "event: error must precede event: message_stop");
});

test("#7699 buildStreamErrorChunks (OpenAI) still emits [DONE] terminator (unchanged)", () => {
  const chunks = buildStreamErrorChunks("Upstream stream error", 502, null) as Uint8Array[];
  const text = decodeChunks(chunks);

  // OpenAI format: finish_reason error + [DONE]
  assert.match(text, /"finish_reason":\s*"error"/);
  assert.match(text, /data: \[DONE\]/);
  // Must NOT include Claude-only markers
  assert.doesNotMatch(text, /message_stop/);
});

test("#7699 buildStreamErrorChunks (Responses) emits response.failed (unchanged)", () => {
  const chunks = buildStreamErrorChunks(
    "Upstream stream error",
    502,
    FORMATS.OPENAI_RESPONSES
  ) as Uint8Array[];
  const text = decodeChunks(chunks);

  assert.match(text, /event: response\.failed\r?\n/);
  // Must NOT include Claude-only markers
  assert.doesNotMatch(text, /message_stop/);
});

/**
 * Helper: build a minimal TransformStream that forwards bytes unchanged
 * so createDisconnectAwareStream can wrap it. We then feed it a synthetic
 * upstream that ends (`done`) without ever emitting a terminal SSE marker.
 */
function buildPassthroughTransform(): TransformStream<Uint8Array, Uint8Array> {
  return new TransformStream({
    transform(chunk, controller) {
      controller.enqueue(chunk);
    },
  });
}

/**
 * Collect all bytes from a ReadableStream into a string.
 */
async function drainStream(stream: ReadableStream<Uint8Array>): Promise<string> {
  const reader = stream.getReader();
  const parts: Uint8Array[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
  }
  return new TextDecoder().decode(
    parts.reduce((acc, c) => {
      const merged = new Uint8Array(acc.length + c.length);
      merged.set(acc, 0);
      merged.set(c, acc.length);
      return merged;
    }, new Uint8Array(0))
  );
}

test("#7699 createDisconnectAwareStream gracefully truncates (max_tokens) when upstream ends without terminal marker (Claude)", async () => {
  // Upstream sends some partial content then ends (done=true) without
  // ever emitting message_stop — reproduces the silent mid-stream close.
  const upstream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(
        new TextEncoder().encode(
          'data: {"type":"content_block_delta","delta":{"text":"partial"}}\n\n'
        )
      );
      controller.close();
    },
  });

  const transform = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      controller.enqueue(chunk);
    },
  });

  // Pipe the upstream through the transform; the result is a ReadableStream.
  const transformedBody = upstream.pipeThrough(transform);

  const sc = createStreamController({
    provider: "test",
    model: "test-model",
    clientResponseFormat: FORMATS.CLAUDE,
  });

  // createDisconnectAwareStream expects { readable, writable } — mirrors
  // the shape produced by pipeWithDisconnect.
  const wrapped = createDisconnectAwareStream(
    { readable: transformedBody, writable: createNoopAbortWritableStream() },
    sc
  );

  const text = await drainStream(wrapped);

  // Must contain the partial content that was forwarded...
  assert.match(text, /content_block_delta/);
  // ...AND a clean max_tokens completion (message_delta + message_stop) so the
  // client keeps the partial response instead of reporting a mid-stream error.
  assert.match(text, /event: message_delta\r?\n/);
  assert.match(text, /"stop_reason":\s*"max_tokens"/);
  assert.match(text, /event: message_stop\r?\n/);
  // Graceful truncation must NOT surface an error frame.
  assert.doesNotMatch(text, /event: error\r?\n/);
  assert.doesNotMatch(text, /"type":\s*"error"/);
});

test("#7699 createDisconnectAwareStream still errors when upstream ends with NO content (Claude)", async () => {
  // A stream that terminates with an SSE frame but no content is a real failure
  // (#8649) and must keep surfacing an error frame — not a fake max_tokens stop.
  const upstream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new TextEncoder().encode('data: {"type":"message_start"}\n\n'));
      controller.close();
    },
  });

  const transform = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      controller.enqueue(chunk);
    },
  });

  const transformedBody = upstream.pipeThrough(transform);

  const sc = createStreamController({
    provider: "test",
    model: "test-model",
    clientResponseFormat: FORMATS.CLAUDE,
  });

  const wrapped = createDisconnectAwareStream(
    { readable: transformedBody, writable: createNoopAbortWritableStream() },
    sc
  );

  const text = await drainStream(wrapped);

  assert.match(text, /event: error\r?\n/);
  assert.match(text, /event: message_stop\r?\n/);
  assert.match(text, /Provider returned empty content/);
  // Empty-content failure must NOT be masked as a max_tokens truncation.
  assert.doesNotMatch(text, /"stop_reason":\s*"max_tokens"/);
});

// Minimal noop writable for the test wiring (mirrors createNoopAbortWritable).
function createNoopAbortWritableStream(): { getWriter: () => { abort: () => Promise<void> } } {
  return { getWriter: () => ({ abort: () => Promise.resolve() }) };
}

/** Upstream that forwards `frames` one per pull, then fails the pipe. */
function failingUpstream(frames: string[]): ReadableStream<Uint8Array> {
  const queue = [...frames];
  return new ReadableStream<Uint8Array>({
    pull(controller) {
      const next = queue.shift();
      if (next === undefined) controller.error(new Error("upstream socket reset"));
      else controller.enqueue(new TextEncoder().encode(next));
    },
  });
}

async function wrapClaude(upstream: ReadableStream<Uint8Array>): Promise<string> {
  const sc = createStreamController({
    provider: "test",
    model: "test-model",
    clientResponseFormat: FORMATS.CLAUDE,
  });
  const wrapped = createDisconnectAwareStream(
    {
      readable: upstream.pipeThrough(buildPassthroughTransform()),
      writable: createNoopAbortWritableStream(),
    },
    sc
  );
  return drainStream(wrapped);
}

const PARTIAL =
  'event: content_block_delta\ndata: {"type":"content_block_delta","delta":{"text":"partial"}}\n\n';

// A forwarded Claude error with a payload is the client terminal (streamTerminal.ts): a later
// socket failure must not add a second error for the same failure.
test("#7699 a forwarded Claude error with a payload is not repeated after a socket failure", async () => {
  const text = await wrapClaude(
    failingUpstream([
      PARTIAL,
      'event: error\ndata: {"type":"error","error":{"type":"overloaded_error","message":"Overloaded"}}\n\n',
    ])
  );
  assert.equal((text.match(/event: error/g) ?? []).length, 1, text);
  assert.match(text, /"message":"Overloaded"/);
});

// A bare `event: error` line gives the client nothing to read, so it is not a terminal: the
// generated error, with its payload and the #7699 message_stop, still follows it.
test("#7699 a bare `event: error` with no data still gets the generated error and message_stop", async () => {
  const text = await wrapClaude(failingUpstream([PARTIAL, "event: error\n\n"]));
  assert.equal((text.match(/event: error/g) ?? []).length, 2, text);
  assert.match(text, /event: error\ndata: \{"type":"error"/);
  assert.match(text, /event: message_stop\r?\n/);
  assert.ok(text.lastIndexOf("event: error") < text.indexOf("event: message_stop"), text);
});
