import assert from "node:assert/strict";
import test from "node:test";

import {
  getRegisteredRefreshFailureNotifier,
  registerRefreshFailureNotifier,
} from "../../open-sse/utils/registeredRefreshFailureNotifier.ts";

test("the active refresh notifier receives the provider and connection in order", (t) => {
  const key = Symbol.for("omniroute.refreshFailureNotifier");
  const original = Object.getOwnPropertyDescriptor(globalThis, key);
  t.after(() => {
    if (original) Object.defineProperty(globalThis, key, original);
    else Reflect.deleteProperty(globalThis, key);
  });
  Object.defineProperty(globalThis, key, { value: {}, configurable: true, writable: true });
  assert.equal(getRegisteredRefreshFailureNotifier(), null);

  registerRefreshFailureNotifier(() => assert.fail("stale notifier"));
  const events: [string, string][] = [];
  registerRefreshFailureNotifier((provider, connection) => {
    events.push([provider, connection]);
  });
  const notify = getRegisteredRefreshFailureNotifier();
  assert.ok(notify);
  notify("example", "first");
  assert.deepEqual(events, [["example", "first"]]);

  registerRefreshFailureNotifier(null);
  assert.equal(getRegisteredRefreshFailureNotifier(), null);
  assert.equal(Object.hasOwn(globalThis, key), false);
});
