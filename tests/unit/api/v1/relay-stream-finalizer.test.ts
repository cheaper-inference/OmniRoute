import test from "node:test";
import assert from "node:assert/strict";

import { finalizeReadableStream } from "../../../../src/app/api/v1/relay/chat/completions/streamFinalizer.ts";

test("finalizeReadableStream finalizes once after the wrapped stream completes", async () => {
  const finalized: unknown[] = [];
  const stream = finalizeReadableStream(
    new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode("hello"));
        controller.close();
      },
    }),
    (error) => finalized.push(error)
  );

  assert.equal(await new Response(stream).text(), "hello");
  assert.deepEqual(finalized, [undefined]);
});

test("finalizeReadableStream finalizes once when the consumer cancels", async () => {
  const finalized: unknown[] = [];
  let cancelReason: unknown;
  const stream = finalizeReadableStream(
    new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode("chunk"));
      },
      cancel(reason: unknown) {
        cancelReason = reason;
      },
    }),
    (error) => finalized.push(error)
  );

  const reader = stream.getReader();
  const first = await reader.read();
  assert.equal(new TextDecoder().decode(first.value), "chunk");

  await reader.cancel("client disconnected");
  await reader.cancel("second cancel");

  assert.equal(cancelReason, "client disconnected");
  assert.deepEqual(finalized, ["client disconnected"]);
});

test("a non-Error read failure reaches both the reader and finalizer by identity", async () => {
  const failure = { source: "upstream" };
  const finalized: unknown[] = [];
  const stream = finalizeReadableStream(
    new ReadableStream<Uint8Array>({
      start(controller) {
        controller.error(failure);
      },
    }),
    (value) => finalized.push(value)
  );
  const reader = stream.getReader();
  await assert.rejects(reader.read(), (error: unknown) => error === failure);
  await assert.rejects(reader.read(), (error: unknown) => error === failure);
  reader.releaseLock();
  assert.equal(finalized.length, 1);
  assert.equal(finalized[0], failure);
});

test("failed upstream cancellation preserves the client reason for finalization", async () => {
  const reason = { source: "client" };
  const failure = new Error("cancel failed");
  const finalized: unknown[] = [];
  let received: unknown;
  const stream = finalizeReadableStream(
    new ReadableStream<Uint8Array>({
      cancel(value: unknown) {
        received = value;
        throw failure;
      },
    }),
    (value) => finalized.push(value)
  );
  await assert.rejects(stream.cancel(reason), (error: unknown) => error === failure);
  assert.equal(received, reason);
  assert.equal(finalized.length, 1);
  assert.equal(finalized[0], reason);
});
