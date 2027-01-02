import assert from "node:assert/strict";
import { getEventListeners } from "node:events";
import { test } from "node:test";

import { sleep, waitForRetry } from "../../open-sse/utils/sleep";

test("an already cancelled request skips sleep and stops retries with the original reason", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const reason = new Error("cancelled before backoff");
  const signal = AbortSignal.abort(reason);
  await sleep(500, signal);
  await assert.rejects(waitForRetry(500, signal), (error) => error === reason);
  assert.equal(getEventListeners(signal, "abort").length, 0);
});

test("cancellation resolves sleep but rejects the pending retry and clears both timers", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const clear = t.mock.method(globalThis, "clearTimeout");
  const controller = new AbortController();
  const { signal } = controller;
  const reason = new Error("client disconnected");
  const pause = sleep(500, signal);
  const retry = waitForRetry(500, signal);
  assert.equal(getEventListeners(signal, "abort").length, 2);
  controller.abort(reason);
  await Promise.all([pause, assert.rejects(retry, (error) => error === reason)]);
  assert.equal(clear.mock.callCount(), 2);
  assert.equal(getEventListeners(signal, "abort").length, 0);
});

test("a completed retry delay removes its listener from the live signal", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { signal } = new AbortController();
  const retry = waitForRetry(500, signal);
  t.mock.timers.tick(499);
  assert.equal(getEventListeners(signal, "abort").length, 1);
  t.mock.timers.tick(1);
  await retry;
  assert.equal(getEventListeners(signal, "abort").length, 0);
});
