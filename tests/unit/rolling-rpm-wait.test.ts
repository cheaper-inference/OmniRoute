import assert from "node:assert/strict";
import test from "node:test";

import { RollingRpmGate } from "../../open-sse/services/rollingRpmGate.ts";

function createGate() {
  return new RollingRpmGate({
    getGlobalRpm: () => 1,
    getConnectionRpm: () => null,
    getProviderWindow: () => undefined,
    getLimiterKey: (provider, connectionId) => provider + ":" + connectionId,
    createQueueTimeoutError: (_provider, _model, _limit, reason = "local-queue") =>
      new Error(reason),
  });
}

test("expired wait budgets distinguish local saturation from upstream cooldown", async () => {
  const gate = createGate();
  const acquire = () => gate.acquire("provider", "account", null, null, 10, Date.now() - 100);
  assert.ok(await acquire());
  await assert.rejects(acquire(), /local-queue/);
  gate.block("provider", "account", null, 60000);
  await assert.rejects(acquire(), /upstream-cooldown/);
});

test("aborting an unlimited cooldown wait preserves the abort reason", async () => {
  const gate = createGate();
  const controller = new AbortController();
  gate.block("provider", "account", null, 60000);
  const pending = gate.acquire("provider", "account", null, controller.signal, 0, Date.now());
  const reason = new Error("cancelled");
  controller.abort(reason);
  await assert.rejects(pending, (error) => error === reason);
});
