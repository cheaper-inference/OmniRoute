import assert from "node:assert/strict";
import test from "node:test";
import { createBoundedEventStream } from "../../src/lib/api/boundedEventStream.ts";

test("a failed subscription rejects reads and cleans up once even after abort", async (t) => {
  const abort = new AbortController();
  const dispose = t.mock.fn(() => {});
  const stream = createBoundedEventStream(abort.signal, (sink) => {
    sink.onCleanup(dispose);
    sink.send(new Uint8Array([1]));
    throw "subscription failed";
  });
  const reader = stream.getReader();
  await assert.rejects(reader.read(), { name: "Error", message: "subscription failed" });
  abort.abort();
  assert.equal(dispose.mock.callCount(), 1);
  reader.releaseLock();
});

test("a failed enqueue closes the sink and rejects the pending read", async (t) => {
  const abort = new AbortController();
  const dispose = t.mock.fn(() => {});
  let send: ((chunk: Uint8Array) => boolean) | undefined;
  const stream = createBoundedEventStream(abort.signal, (sink) => {
    sink.onCleanup(dispose);
    send = sink.send;
  });
  const reader = stream.getReader();
  assert.ok(send);
  const pending = reader.read();
  await Promise.resolve();
  const enqueue = t.mock.method(ReadableStreamDefaultController.prototype, "enqueue", () => {
    throw new Error("enqueue failed");
  });
  try {
    assert.equal(send(new Uint8Array([1])), false);
  } finally {
    enqueue.mock.restore();
  }
  await assert.rejects(pending, /enqueue failed/);
  assert.equal(send(new Uint8Array([2])), false);
  abort.abort();
  assert.equal(dispose.mock.callCount(), 1);
  reader.releaseLock();
});
