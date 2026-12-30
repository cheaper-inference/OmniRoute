import assert from "node:assert/strict";
import test from "node:test";

import { createCompletionDrain } from "../../open-sse/utils/streamCompletionDrain.ts";

test("the drain reports a failed read once and clears the disconnect timeout", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const failure = { stage: "flush" };
  const reader = new ReadableStream<Uint8Array>({
    pull(controller) {
      controller.error(failure);
    },
  }).getReader();
  t.after(() => reader.releaseLock());
  const errors: unknown[] = [];
  const abort = t.mock.fn();
  const complete = t.mock.fn();
  const drain = createCompletionDrain(
    reader,
    {
      abort: async () => {
        abort();
      },
    },
    {
      clientDisconnectGracePeriodMs: 50,
      abort,
      handleComplete: complete,
      handleError: (error) => errors.push(error),
    },
    () => "timeout"
  );
  drain.start();
  drain.start();
  await new Promise<void>((resolve) => setImmediate(resolve));
  t.mock.timers.tick(100);
  assert.equal(errors.length, 1);
  assert.equal(errors[0], failure);
  assert.equal(complete.mock.callCount(), 0);
  assert.equal(abort.mock.callCount(), 0);
});
