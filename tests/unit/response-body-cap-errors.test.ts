import assert from "node:assert/strict";
import test from "node:test";

import { readResponseTextWithinCap } from "../../open-sse/utils/responseBodyCap";

test("a failed body read preserves the rejection object and releases the reader", async () => {
  const failure = { code: "read-failed" };
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      controller.error(failure);
    },
  });
  await assert.rejects(
    readResponseTextWithinCap(new Response(body)),
    (error: unknown) => error === failure
  );
  assert.equal(body.locked, false);
});

test("aborting a pending read forwards the original reason and releases the reader", async () => {
  const abort = new AbortController();
  const reason = { code: "stopped" };
  let cancelledWith: unknown;
  const body = new ReadableStream<Uint8Array>({
    cancel(value: unknown) {
      cancelledWith = value;
    },
  });
  const result = readResponseTextWithinCap(new Response(body), 128, abort.signal);
  abort.abort(reason);
  await assert.rejects(result, (error: unknown) => error === reason);
  assert.equal(cancelledWith, reason);
  assert.equal(body.locked, false);
});
