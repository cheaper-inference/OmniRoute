import assert from "node:assert/strict";
import test from "node:test";

import {
  clearRotationErrorCounters,
  evaluateRotationGate,
  extractRotationContext,
  resolveRotationConfig,
} from "@omniroute/open-sse/services/rotationConfig.ts";

test("rotation context retains a valid connection ID independently of malformed overrides", () => {
  for (const account of [null, 42, { id: "" }]) {
    assert.deepEqual(extractRotationContext(account), {
      rotationOverrides: null,
      rotationKey: null,
    });
  }
  assert.deepEqual(
    extractRotationContext({ id: "a", providerSpecificData: { rotationOverrides: "yes" } }),
    { rotationOverrides: null, rotationKey: "a" }
  );
  const rotationOverrides = {
    rotateOn500: " YES ",
    rotateOn502: "off",
    error500Threshold: "3",
    error500WindowSeconds: 0,
    rateLimitResetSeconds: "17",
  };
  const context = extractRotationContext({ id: "a", providerSpecificData: { rotationOverrides } });
  const config = resolveRotationConfig(context.rotationOverrides);
  assert.deepEqual(config.serverError500, { enabled: true, threshold: 3, windowMs: 1000 });
  assert.equal(config.badGateway502.enabled, false);
  assert.equal(config.rateLimitResetMs, 17000);
});

test("invalid per-connection settings inherit the corresponding global values", () => {
  const base = resolveRotationConfig();
  const config = resolveRotationConfig({
    rotateOn429: "unknown",
    rotateOn500: 42,
    error502Threshold: Infinity,
    error400WindowSeconds: "invalid",
    rateLimitResetSeconds: null,
  });
  assert.deepEqual(config, base);
  const partial = resolveRotationConfig({ rotateOn400: "on", error400Threshold: -1 });
  assert.equal(partial.badRequest400.enabled, true);
  assert.equal(partial.badRequest400.threshold, 1);
  assert.equal(partial.rateLimitResetMs, base.rateLimitResetMs);
});

test("rotation thresholds count each connection and status independently and restart after firing", (t) => {
  t.mock.method(Date, "now", () => 1700000000000);
  t.after(clearRotationErrorCounters);
  const config = {
    ...resolveRotationConfig(),
    enabled: true,
    rateLimitResetMs: 17000,
    badRequest400: { enabled: true, threshold: 2, windowMs: 10000 },
    serverError500: { enabled: true, threshold: 2, windowMs: 10000 },
  };
  const gate = (key: string, status = 400) => evaluateRotationGate(status, config, key);
  assert.equal(gate("first")?.shouldFallback, false);
  assert.equal(gate("second")?.shouldFallback, false);
  assert.equal(gate("first", 500)?.shouldFallback, false);
  const reached = gate("first");
  assert.equal(reached?.shouldFallback, true);
  assert.equal(reached?.cooldownMs, 17000);
  assert.equal(gate("first")?.shouldFallback, false);
  assert.equal(gate("second")?.shouldFallback, true);
  assert.equal(gate("first", 500), null);
});
