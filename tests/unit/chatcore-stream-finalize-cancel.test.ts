import assert from "node:assert/strict";
import test from "node:test";

import { wrapReadableStreamWithFinalize } from "../../open-sse/handlers/chatCore/streamFinalize.ts";

test("cancelling a pending read finalizes once even when source cancellation rejects", async () => {
  const started = Promise.withResolvers<void>();
  const reason = new Error("client disconnected");
  const cancellations: unknown[] = [];
  let finalized = 0;
  const source = new ReadableStream<string>(
    {
      pull() {
        started.resolve();
      },
      async cancel(value) {
        cancellations.push(value);
        throw new Error("source cleanup failed");
      },
    },
    { highWaterMark: 0 }
  );

  const reader = wrapReadableStreamWithFinalize(source, () => {
    finalized++;
  }).getReader();
  const pending = reader.read();
  await started.promise;
  assert.equal(finalized, 0);

  await assert.doesNotReject(reader.cancel(reason));
  assert.deepEqual(await pending, { done: true, value: undefined });
  await reader.closed;
  assert.equal(cancellations.length, 1);
  assert.equal(cancellations[0], reason);
  assert.equal(finalized, 1);
});
