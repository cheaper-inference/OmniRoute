import assert from "node:assert/strict";
import { test } from "node:test";

import {
  createFalEventParser,
  mergeFalEvent,
  readFalEvents,
  type FalEvent,
} from "../../open-sse/handlers/fal/events.ts";

test("event IDs survive invalid updates and reset on a field without a colon", () => {
  const events: FalEvent[] = [];
  const parser = createFalEventParser((event) => events.push(event));
  parser.push("id: job:42\nevent: progress\ndata: 1\n\n");
  parser.push("id: bad\0id\ndata: 2\n\nid\ndata\n\n");
  parser.finish();
  assert.deepEqual(events, [
    { event: "progress", id: "job:42", data: 1 },
    { event: "message", id: "job:42", data: 2 },
    { event: "message", id: "", data: "" },
  ]);
});

test("a terminal bare carriage return dispatches the buffered event exactly once", () => {
  const events: FalEvent[] = [];
  const parser = createFalEventParser((event) => events.push(event));
  parser.push("event: final\rdata: complete\r");
  parser.push("\r");
  assert.equal(events.length, 0);
  parser.finish();
  assert.deepEqual(events, [{ event: "final", data: "complete" }]);
});

test("the buffer limit includes completed data lines and the unfinished line", () => {
  const parser = createFalEventParser(() => assert.fail("an incomplete event must not be emitted"));
  parser.push("data: abc\n");
  parser.push("x".repeat(8 * 1024 * 1024 - 3));
  assert.throws(() => parser.push("x"), /Fal event exceeds the stream buffer limit/);
});

test("a pre-aborted read cancels the source and releases its lock without emitting data", async () => {
  let cancellations = 0;
  const stream = new ReadableStream<Uint8Array>({
    cancel() {
      cancellations++;
    },
  });
  await assert.rejects(
    readFalEvents(stream, () => assert.fail("unexpected event"), AbortSignal.abort()),
    { name: "AbortError" }
  );
  assert.equal(cancellations, 1);
  assert.equal(stream.locked, false);
});

test("native artifact updates preserve prior fields without mutating earlier snapshots", () => {
  const file = { url: "https://example.test/a", file_name: "a", description: "preview", size: 1 };
  const state = { events: [], artifacts: [file] };
  const next = mergeFalEvent(state, {
    event: "progress",
    data: {
      artifacts: [
        { url: file.url, file_name: file.file_name, size: 2, kind: "image" },
        { url: "https://example.test/b" },
      ],
    },
  });
  assert.deepEqual(next.artifacts, [
    { ...file, size: 2, kind: "image" },
    { url: "https://example.test/b" },
  ]);
  assert.equal(state.artifacts.length, 1);
  assert.equal(file.size, 1);
});

test("a plain-text error event retains its message and the last partial output", () => {
  const state = { events: [], artifacts: [], partial: "draft" };
  const next = mergeFalEvent(state, { event: "error", data: "render failed" });
  assert.equal(next.error, "render failed");
  assert.equal(next.partial, "draft");
  assert.equal(next.final, undefined);
});
