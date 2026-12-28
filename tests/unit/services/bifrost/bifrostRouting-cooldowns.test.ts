import assert from "node:assert/strict";
import test from "node:test";

import {
  clearBifrostFailure,
  getActiveBifrostCooldown,
  getBifrostFailureCooldownMs,
  recordBifrostFailure,
} from "../../../../src/shared/services/bifrost/bifrostRouting.ts";

test("invalid cooldown values use the default while zero explicitly disables waiting", () => {
  for (const value of ["", "invalid", "-1"]) {
    assert.equal(
      getBifrostFailureCooldownMs({
        NODE_ENV: "test",
        OMNIROUTE_BIFROST_FAILURE_COOLDOWN_MS: value,
      }),
      5000
    );
  }
  assert.equal(
    getBifrostFailureCooldownMs({ NODE_ENV: "test", OMNIROUTE_BIFROST_FAILURE_COOLDOWN_MS: "125" }),
    125
  );
  assert.equal(
    getBifrostFailureCooldownMs({ NODE_ENV: "test", OMNIROUTE_BIFROST_FAILURE_COOLDOWN_MS: "0" }),
    0
  );
});

test("disabling a cooldown clears only its endpoint and a replacement expires at its own deadline", (t) => {
  const first = "https://first.example";
  const second = "https://second.example";
  t.after(() => {
    clearBifrostFailure(first);
    clearBifrostFailure(second);
  });
  recordBifrostFailure(first, "timeout", 100, 500);
  recordBifrostFailure(second, "busy", 100, 500);
  recordBifrostFailure(first, "disabled", 110, 0);
  assert.equal(getActiveBifrostCooldown(first, 111), null);
  assert.deepEqual(getActiveBifrostCooldown(second, 111), { remainingMs: 489, reason: "busy" });

  recordBifrostFailure(second, "retry", 120, 25);
  assert.deepEqual(getActiveBifrostCooldown(second, 144), { remainingMs: 1, reason: "retry" });
  assert.equal(getActiveBifrostCooldown(second, 145), null);
});
