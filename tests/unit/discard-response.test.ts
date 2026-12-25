import assert from "node:assert/strict";
import test from "node:test";
import { throwAfterDiscardingResponse } from "../../open-sse/utils/discardResponse.ts";

test("discarded response is cancelled without replacing the original failure", () => {
  const failure = new Error("ordinary operation failed");
  let count = 0;
  const response = new Response(
    new ReadableStream({
      cancel() {
        count++;
      },
    })
  );
  assert.throws(
    () => throwAfterDiscardingResponse(response, failure),
    (error) => error === failure
  );
  assert.equal(count, 1);
});

test("a response without a body preserves the original failure", () => {
  const failure = new Error("ordinary operation failed");
  assert.throws(
    () => throwAfterDiscardingResponse(new Response(null), failure),
    (error) => error === failure
  );
});

test("a rejected cancellation preserves the original failure", async () => {
  const failure = new Error("ordinary operation failed");
  const response = new Response(
    new ReadableStream({
      cancel() {
        return Promise.reject(new Error("cleanup failed"));
      },
    })
  );
  assert.throws(
    () => throwAfterDiscardingResponse(response, failure),
    (error) => error === failure
  );
  await new Promise<void>((resolve) => setImmediate(resolve));
});

test("pending cancellation does not delay the original failure", () => {
  const failure = new Error("ordinary operation failed");
  let finish!: () => void;
  const response = new Response(
    new ReadableStream({
      cancel() {
        return new Promise<void>((resolve) => {
          finish = resolve;
        });
      },
    })
  );
  assert.throws(
    () => throwAfterDiscardingResponse(response, failure),
    (error) => error === failure
  );
  assert.equal(typeof finish, "function");
  finish();
});
