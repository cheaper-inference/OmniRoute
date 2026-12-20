import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "or9r-readiness-budget-"));

const { ensureStreamReadiness } = await import("../../open-sse/utils/streamReadiness.ts");

const encoder = new TextEncoder();
const CHUNK_BYTES = 16 * 1024;
const READY_FRAME = 'data: {"choices":[{"delta":{"content":"hi"}}]}\n\n';

// Pull-driven source: `junk` chunks first, then one real frame, then close.
function junkThenReady(junk: () => string, junkChunks: number) {
  const state = { pulled: 0, cancelled: false };
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      state.pulled += 1;
      if (state.pulled <= junkChunks) controller.enqueue(encoder.encode(junk()));
      else if (state.pulled === junkChunks + 1) controller.enqueue(encoder.encode(READY_FRAME));
      else controller.close();
    },
    cancel() {
      state.cancelled = true;
    },
  });
  return {
    state,
    response: new Response(body, { headers: { "Content-Type": "text/event-stream" } }),
  };
}

const commentChunk = () => `:${"x".repeat(CHUNK_BYTES)}\n\n`;
const invalidDataChunk = () => `data: ${"y".repeat(CHUNK_BYTES)}\n\n`;

for (const [name, junk] of [
  ["comment-only", commentChunk],
  ["invalid-data", invalidDataChunk],
] as const) {
  test(`${name} body is rejected once the pre-signal byte budget is spent`, async () => {
    const { state, response } = junkThenReady(junk, 200);
    const result = await ensureStreamReadiness(response, { timeoutMs: 5000 });

    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.equal(result.code, "STREAM_READINESS_TIMEOUT");
    assert.equal(result.response.status, 504);
    assert.equal(typeof result.anyByteAt, "number");
    assert.equal(state.cancelled, true, "upstream reader is cancelled");
    assert.ok(state.pulled < 100, `stopped reading early, pulled ${state.pulled} chunks`);
  });
}

test("a few heartbeat comments before the first real frame still pass", async () => {
  const { response } = junkThenReady(commentChunk, 5);
  const result = await ensureStreamReadiness(response, { timeoutMs: 5000 });
  assert.equal(result.ok, true);
});

// A Responses `response.created` frame echoes instructions and tools, so a real first
// frame can pass 64 KiB. The budget must stay well above that.
test("one large first frame split over many chunks still passes", async () => {
  const big = `data: {"choices":[{"delta":{"content":"${"z".repeat(100 * 1024)}"}}]}\n\n`;
  const parts: string[] = [];
  for (let i = 0; i < big.length; i += CHUNK_BYTES) parts.push(big.slice(i, i + CHUNK_BYTES));
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      const next = parts.shift();
      if (next === undefined) controller.close();
      else controller.enqueue(encoder.encode(next));
    },
  });
  const result = await ensureStreamReadiness(new Response(body), { timeoutMs: 5000 });
  assert.equal(result.ok, true);
});

// The unfinished line has its own limit, the one the stream path uses (64 MiB). 4 MiB of one
// line is a legal first event; a line past the limit is cut off, not buffered for ever.
test("a single unterminated line is cut off at the pending line limit", async () => {
  const LIMIT = 64 * 1024 * 1024;
  const state = { pulled: 0, cancelled: false };
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      state.pulled += 1;
      controller.enqueue(encoder.encode("y".repeat(1024 * 1024)));
    },
    cancel() {
      state.cancelled = true;
    },
  });
  const result = await ensureStreamReadiness(new Response(body), { timeoutMs: 30_000 });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "STREAM_READINESS_TIMEOUT");
  assert.equal(state.cancelled, true);
  assert.ok(state.pulled <= LIMIT / (1024 * 1024) + 2, `pulled ${state.pulled} MiB`);
});

// A first event can be large: an inline base64 image is one data line of several MiB, and the
// readiness signal is only read at the blank line that ends it. The unfinished event is not a
// no-signal body, so it does not count toward the budget (the stream path accepts such a line
// up to MAX_PENDING_SSE_LINE_BYTES for the same reason).
test("a first event above the budget that is still arriving still passes", async () => {
  const EVENT_BYTES = 3 * 1024 * 1024;
  const head = 'data: {"choices":[{"delta":{"content":"';
  const tail = '"}}]}\n\n';
  const big = head + "a".repeat(EVENT_BYTES) + tail;
  let offset = 0;
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (offset >= big.length) return controller.close();
      controller.enqueue(encoder.encode(big.slice(offset, offset + CHUNK_BYTES)));
      offset += CHUNK_BYTES;
    },
  });
  const result = await ensureStreamReadiness(new Response(body), { timeoutMs: 10_000 });
  assert.equal(result.ok, true, result.ok ? "" : result.reason);
});

test("finished pings before a large first event do not add to the event that is arriving", async () => {
  // 640 KiB of finished comment events stay under the budget; the 3 MiB first event after them
  // must not push the count over it while it is still arriving.
  const parts = [
    ...Array.from({ length: 40 }, commentChunk),
    `data: {"choices":[{"delta":{"content":"${"b".repeat(3 * 1024 * 1024)}"}}]}\n\n`,
  ];
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      const next = parts.shift();
      if (next === undefined) return controller.close();
      for (let at = 0; at < next.length; at += CHUNK_BYTES) {
        controller.enqueue(encoder.encode(next.slice(at, at + CHUNK_BYTES)));
      }
    },
  });
  const result = await ensureStreamReadiness(new Response(body), { timeoutMs: 10_000 });
  assert.equal(result.ok, true, result.ok ? "" : result.reason);
});

// The provider owns the cancel promise and may never settle it. The 504 must not wait for it,
// or retry and fallback never start.
test("the pre-signal 504 is returned without waiting on a cancel that never settles", async () => {
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      controller.enqueue(encoder.encode(commentChunk()));
    },
    cancel() {
      return new Promise<void>(() => {});
    },
  });
  let hangTimer: ReturnType<typeof setTimeout> | undefined;
  const hung = new Promise<"hung">((resolve) => {
    hangTimer = setTimeout(() => resolve("hung"), 1500);
  });
  const result = await Promise.race([
    ensureStreamReadiness(new Response(body), { timeoutMs: 30_000 }),
    hung,
  ]).finally(() => clearTimeout(hangTimer));

  assert.notEqual(result, "hung", "ensureStreamReadiness waited on the provider cancel promise");
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "STREAM_READINESS_TIMEOUT");
  assert.equal(result.response.status, 504);
});

// `response.queued` and `response.metadata` never signal readiness, but a Responses provider can
// send one above 1 MiB before its first output event (the frame can echo the whole response
// object). That frame must not spend the 1 MiB budget of junk bodies.
const lifecycleFrame = (type: string, bytes: number) =>
  `event: ${type}\ndata: {"type":"${type}","response":{"instructions":"${"q".repeat(bytes)}"}}\n\n`;

function chunked(parts: string[]) {
  const queue = parts.flatMap((part) => {
    const out: string[] = [];
    for (let at = 0; at < part.length; at += CHUNK_BYTES)
      out.push(part.slice(at, at + CHUNK_BYTES));
    return out;
  });
  return new Response(
    new ReadableStream<Uint8Array>({
      pull(controller) {
        const next = queue.shift();
        if (next === undefined) controller.close();
        else controller.enqueue(encoder.encode(next));
      },
    })
  );
}

for (const type of ["response.queued", "response.metadata"]) {
  test(`a finished ${type} frame above 1 MiB before a real frame still passes`, async () => {
    const result = await ensureStreamReadiness(
      chunked([lifecycleFrame(type, 2 * 1024 * 1024), READY_FRAME]),
      { timeoutMs: 10_000 }
    );
    assert.equal(result.ok, true, result.ok ? "" : result.reason);
  });
}

test("a finished response.queued frame does not make room for comment junk after it", async () => {
  const state = { pulled: 0, cancelled: false };
  const queued = chunked([lifecycleFrame("response.queued", 2 * 1024 * 1024)]);
  const reader = queued.body!.getReader();
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      state.pulled += 1;
      const next = await reader.read();
      controller.enqueue(next.done ? encoder.encode(commentChunk()) : next.value);
    },
    cancel() {
      state.cancelled = true;
    },
  });
  const result = await ensureStreamReadiness(new Response(body), { timeoutMs: 30_000 });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "STREAM_READINESS_TIMEOUT");
  assert.equal(state.cancelled, true);
  assert.ok(state.pulled < 400, `stopped reading, pulled ${state.pulled} chunks`);
});

// The lifecycle frames are left out of the 1 MiB count, not out of every limit: together with the
// unfinished event they stay under MAX_PENDING_SSE_LINE_BYTES (64 MiB).
test("endless response.queued frames are cut off at the pending line limit", async () => {
  const LIMIT_MIB = 64;
  const state = { pulled: 0, cancelled: false };
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      state.pulled += 1;
      controller.enqueue(encoder.encode(lifecycleFrame("response.queued", 1024 * 1024)));
    },
    cancel() {
      state.cancelled = true;
    },
  });
  const result = await ensureStreamReadiness(new Response(body), { timeoutMs: 60_000 });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "STREAM_READINESS_TIMEOUT");
  assert.equal(result.response.status, 504);
  assert.equal(state.cancelled, true);
  assert.ok(state.pulled >= LIMIT_MIB - 1, `cut off too early, pulled ${state.pulled} MiB`);
  assert.ok(state.pulled <= LIMIT_MIB + 2, `pulled ${state.pulled} MiB`);
});
