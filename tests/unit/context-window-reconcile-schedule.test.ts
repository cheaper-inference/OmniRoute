import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import {
  startContextWindowReconcile,
  stopContextWindowReconcile,
} from "../../src/lib/contextWindowResolver";

function captureSchedule(t: TestContext) {
  const original = process.env.CONTEXT_WINDOW_RECONCILE_INTERVAL;
  const initial = t.mock.method(globalThis, "setTimeout", () => undefined);
  const unref = t.mock.fn();
  const handle = { unref };
  const repeat = t.mock.method(globalThis, "setInterval", () => handle);
  const clear = t.mock.method(globalThis, "clearInterval", () => undefined);
  t.after(() => {
    stopContextWindowReconcile();
    if (original === undefined) delete process.env.CONTEXT_WINDOW_RECONCILE_INTERVAL;
    else process.env.CONTEXT_WINDOW_RECONCILE_INTERVAL = original;
  });
  return { initial, repeat, clear, handle, unref };
}

test("invalid or disabled reconcile intervals schedule neither the first pass nor a repeat", (t) => {
  const { initial, repeat } = captureSchedule(t);
  for (const value of ["0", "-1", "invalid", "Infinity", "0.0001"]) {
    process.env.CONTEXT_WINDOW_RECONCILE_INTERVAL = value;
    startContextWindowReconcile();
  }
  process.env.CONTEXT_WINDOW_RECONCILE_INTERVAL = "60";
  startContextWindowReconcile(0);
  startContextWindowReconcile(-1);
  assert.equal(initial.mock.callCount(), 0);
  assert.equal(repeat.mock.callCount(), 0);
});

test("reconciliation starts once per lifecycle and reads the new interval after stopping", (t) => {
  const { initial, repeat, clear, handle, unref } = captureSchedule(t);
  delete process.env.CONTEXT_WINDOW_RECONCILE_INTERVAL;
  startContextWindowReconcile();
  startContextWindowReconcile(500);
  assert.equal(initial.mock.callCount(), 1);
  assert.equal(initial.mock.calls[0].arguments[1], 0);
  assert.equal(repeat.mock.callCount(), 1);
  assert.equal(repeat.mock.calls[0].arguments[1], 86400000);
  assert.equal(unref.mock.callCount(), 1);
  stopContextWindowReconcile();
  stopContextWindowReconcile();
  assert.equal(clear.mock.callCount(), 1);
  assert.equal(clear.mock.calls[0].arguments[0], handle);
  process.env.CONTEXT_WINDOW_RECONCILE_INTERVAL = "1.2509";
  startContextWindowReconcile();
  assert.equal(repeat.mock.calls[1].arguments[1], 1250);
  stopContextWindowReconcile();
  startContextWindowReconcile(700);
  assert.equal(repeat.mock.calls[2].arguments[1], 700);
  assert.equal(initial.mock.callCount(), 3);
});
