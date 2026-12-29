import assert from "node:assert/strict";
import test from "node:test";

import {
  buildCodexTimeoutSafePassthroughBody,
  readCodexPeekChunk,
} from "../../open-sse/executors/codex/bodyTimeout.ts";

function failedReader(reason: unknown) {
  return new ReadableStream<Uint8Array>({
    start(controller) {
      controller.error(reason);
    },
  }).getReader();
}

test("a plain object named BodyTimeoutError is rethrown during peek", async () => {
  const reason = { name: "BodyTimeoutError" };
  await assert.rejects(
    readCodexPeekChunk(failedReader(reason), 1000),
    (error: unknown) => error === reason
  );
});

test("passthrough preserves a non-Error failure after the peeked prefix", async () => {
  const reason = { code: "disconnected" };
  const prefix = Uint8Array.of(42);
  const reader = buildCodexTimeoutSafePassthroughBody(
    [prefix],
    failedReader(reason),
    1000
  ).getReader();
  assert.equal((await reader.read()).value, prefix);
  await assert.rejects(reader.read(), (error: unknown) => error === reason);
});

test("passthrough forwards the original cancellation reason", async () => {
  let cancelled: unknown;
  const source = new ReadableStream<Uint8Array>({
    cancel(reason: unknown) {
      cancelled = reason;
    },
  });
  const body = buildCodexTimeoutSafePassthroughBody([], source.getReader(), 1000);
  const reason = { code: "closed" };
  await body.cancel(reason);
  assert.equal(cancelled, reason);
});
