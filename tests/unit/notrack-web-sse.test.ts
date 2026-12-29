import assert from "node:assert/strict";
import test from "node:test";

import {
  consumeNotrackSse,
  processNotrackSseLine,
} from "../../open-sse/executors/notrack-web/sse.ts";

test("notrack-web: SSE skips malformed frames and decodes a split UTF-8 character in the final event", async () => {
  const bytes = new TextEncoder().encode(
    [
      ": heartbeat",
      "data: ",
      "data: [1,2]",
      'data: {"broken":',
      'data: {"type":"delta","text":"café"}',
    ].join("\r\n")
  );
  const upstream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes.slice(0, -3));
      controller.enqueue(bytes.slice(-3));
      controller.close();
    },
  });
  const events: unknown[] = [];
  await consumeNotrackSse(
    upstream,
    null,
    (line) => processNotrackSseLine(line, (event) => events.push(event)),
    "decode",
    null
  );
  assert.deepEqual(events, [{ type: "delta", text: "café" }]);
  assert.equal(upstream.locked, false);
});

test("notrack-web: SSE leaves queued bytes unread when already aborted", async () => {
  const bytes = new TextEncoder().encode("data: {}\n");
  const upstream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes);
      controller.close();
    },
  });
  const lines: string[] = [];
  await consumeNotrackSse(upstream, AbortSignal.abort(), (line) => lines.push(line), "abort", null);
  assert.deepEqual(lines, []);
  assert.equal(upstream.locked, false);
  const reader = upstream.getReader();
  try {
    assert.deepEqual(await reader.read(), { done: false, value: bytes });
  } finally {
    reader.releaseLock();
  }
});

test("notrack-web: SSE reports a read failure once and releases the reader", async () => {
  const upstream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.error(new Error("stream interrupted"));
    },
  });
  const errors: string[][] = [];
  const lines: string[] = [];
  await consumeNotrackSse(upstream, undefined, (line) => lines.push(line), "read", {
    error: (tag, message) => errors.push([tag, message]),
  });
  assert.deepEqual(errors, [["NOTRACK-WEB", "read: Error: stream interrupted"]]);
  assert.deepEqual(lines, []);
  assert.equal(upstream.locked, false);
});
