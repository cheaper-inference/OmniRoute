import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_MODEL_LOCKOUT_SETTINGS,
  resolveModelLockoutSettings,
} from "../../src/lib/resilience/modelLockoutSettings.ts";

test("lockout limits truncate numeric strings and never cap below the base cooldown", () => {
  const resolved = resolveModelLockoutSettings({
    modelLockout: {
      enabled: "1",
      baseCooldownMs: "12345.9",
      maxCooldownMs: 10000,
      maxBackoffSteps: "22",
      useExponentialBackoff: 0,
    },
  });
  assert.deepEqual(resolved, {
    ...DEFAULT_MODEL_LOCKOUT_SETTINGS,
    enabled: true,
    baseCooldownMs: 12345,
    maxCooldownMs: 12345,
    maxBackoffSteps: 20,
    useExponentialBackoff: false,
  });
});

test("lockout limits cap oversized durations and keep only HTTP status codes within range", () => {
  const resolved = resolveModelLockoutSettings({
    modelLockout: {
      enabled: 1,
      baseCooldownMs: 600001,
      maxCooldownMs: "3600001",
      errorCodes: [99, "100", 429, "599", 600, "invalid", Infinity],
      maxBackoffSteps: -1,
      useExponentialBackoff: "false",
    },
  });
  assert.deepEqual(resolved, {
    enabled: true,
    baseCooldownMs: 600000,
    maxCooldownMs: 3600000,
    errorCodes: [100, 429, 599],
    maxBackoffSteps: 0,
    useExponentialBackoff: false,
  });
});

test("invalid lockout values fall back per field without discarding valid settings", () => {
  for (const settings of [null, undefined, { modelLockout: [] }]) {
    assert.deepEqual(resolveModelLockoutSettings(settings), DEFAULT_MODEL_LOCKOUT_SETTINGS);
  }
  const resolved = resolveModelLockoutSettings({
    modelLockout: {
      enabled: "true",
      baseCooldownMs: "1 minute",
      maxCooldownMs: Infinity,
      errorCodes: ["bad", 600],
      maxBackoffSteps: {},
      useExponentialBackoff: null,
    },
  });
  assert.deepEqual(resolved, { ...DEFAULT_MODEL_LOCKOUT_SETTINGS, enabled: true });
});
