import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_MODEL_LOCKOUT_SETTINGS,
  resolveModelLockoutSettings,
} from "../../src/lib/resilience/modelLockoutSettings";

function codes(errorCodes: unknown) {
  return resolveModelLockoutSettings({ modelLockout: { errorCodes } }).errorCodes;
}
test("lockout codes preserve numeric conversion, order and duplicates within inclusive bounds", () => {
  assert.deepEqual(
    codes([99, "100", " 429 ", null, {}, 599, 600, 429, Infinity, "bad"]),
    [100, 429, 599, 429]
  );
});
test("empty, invalid and non-array code lists fall back to defaults", () => {
  for (const value of [[], [NaN, 0, "600", false], "403", null, undefined]) {
    assert.deepEqual(codes(value), DEFAULT_MODEL_LOCKOUT_SETTINGS.errorCodes);
  }
});
test("array-shaped settings do not supply lockout options", () => {
  const modelLockout = Object.assign([], { enabled: true, errorCodes: [418] });
  assert.deepEqual(resolveModelLockoutSettings({ modelLockout }), DEFAULT_MODEL_LOCKOUT_SETTINGS);
});
