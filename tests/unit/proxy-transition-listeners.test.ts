import assert from "node:assert/strict";
import test from "node:test";

import {
  notifyProxyTransition,
  onProxyTransition,
  type ProxyTransition,
} from "../../open-sse/utils/proxyTransitionListeners.ts";

test("a non-Error listener failure is reported without interrupting later listeners", (t) => {
  const logged = t.mock.method(console, "error", () => {});
  const failure = { reason: "listener unavailable" };
  const received: ProxyTransition[] = [];
  const transition: ProxyTransition = { key: "test", kind: "slow", periodMs: 100, until: 200 };
  const unsubscribe = onProxyTransition(() => {
    throw failure;
  });
  t.after(unsubscribe);
  t.after(
    onProxyTransition((event) => {
      received.push(event);
    })
  );

  notifyProxyTransition(transition);
  assert.equal(logged.mock.calls.length, 1);
  assert.equal(logged.mock.calls[0].arguments[1], failure);
  assert.deepEqual(received, [transition]);
});
