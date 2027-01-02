import assert from "node:assert/strict";
import test from "node:test";

import { rethrowAdmissionError } from "../../open-sse/handlers/chatCore/queueBudget.ts";
import { getTrustedLocalRateLimitError } from "../../open-sse/services/rateLimitManager/errors.ts";

test("a bare queue timeout is rethrown with the local 503 classification", () => {
  const timeout = new Error("Queue wait expired");
  assert.throws(
    () => rethrowAdmissionError(timeout),
    (caught: unknown) => caught === timeout
  );
  const expected = { code: "RATE_LIMIT_QUEUE_TIMEOUT", status: 503 };
  assert.deepEqual(getTrustedLocalRateLimitError(timeout), expected);
  assert.match(timeout.message, /Queue wait expired/);
  assert.equal(Reflect.get(timeout, "status"), expected.status);
  assert.equal(Reflect.get(timeout, "code"), expected.code);
});

test("aborts and stream disconnects pass through without queue timeout metadata", () => {
  for (const error of [
    Object.assign(new Error("Stopped"), { name: "AbortError" }),
    Object.assign(new Error("Stopped"), { code: "ABORT_ERR" }),
    new Error("Client disconnected"),
  ]) {
    assert.throws(
      () => rethrowAdmissionError(error),
      (caught: unknown) => caught === error
    );
    assert.equal(getTrustedLocalRateLimitError(error), null);
    assert.equal("status" in error, false);
  }
});

test("a full semaphore keeps its 429 signal for the combo cascade", () => {
  const full = Object.assign(new Error("No slots"), { code: "SEMAPHORE_QUEUE_FULL", status: 429 });
  assert.throws(
    () => rethrowAdmissionError(full),
    (caught: unknown) => caught === full
  );
  assert.equal(full.code, "SEMAPHORE_QUEUE_FULL");
  assert.equal(full.status, 429);
  assert.equal(getTrustedLocalRateLimitError(full), null);
});
