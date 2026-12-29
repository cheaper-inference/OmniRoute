import assert from "node:assert/strict";
import test from "node:test";

import {
  MAX_ADMISSION_WINDOW_MS,
  validateConfig,
} from "../../open-sse/services/admission/config.ts";

const base = { minLimit: 1, maxLimit: 10, initialLimit: 5, maxQueueCount: 20, maxQueueCost: 200 };

test("a full short-term latency weight is valid but a decrease factor of one is not", () => {
  assert.equal(validateConfig({ ...base, shortLatencyAlpha: 1 }).adaptation.shortLatencyAlpha, 1);
  for (const shortLatencyAlpha of [0, 1.01, NaN, Infinity]) {
    assert.throws(() => validateConfig({ ...base, shortLatencyAlpha }), {
      name: "RangeError",
      message: /shortLatencyAlpha must be in/,
    });
  }
  assert.throws(() => validateConfig({ ...base, decreaseFactor: 1 }), {
    name: "RangeError",
    message: /decreaseFactor/,
  });
});

test("observation and queue wait windows accept the maximum and reject one millisecond more", () => {
  const max = MAX_ADMISSION_WINDOW_MS;
  const config = validateConfig({ ...base, windowMs: max, defaultMaxWaitMs: max });
  assert.equal(config.adaptation.windowMs, max);
  assert.equal(config.defaultMaxWaitMs, max);
  assert.throws(() => validateConfig({ ...base, windowMs: max + 1 }), /windowMs must be <=/);
  assert.throws(
    () => validateConfig({ ...base, defaultMaxWaitMs: max + 1 }),
    /defaultMaxWaitMs must be <=/
  );
});

test("an omitted mode defaults to shadow but an unknown stored mode fails validation", () => {
  assert.equal(validateConfig(base).mode, "shadow");
  const stored: Record<string, unknown> = { mode: "unrecognized" };
  assert.throws(() => validateConfig({ ...base, ...stored }), {
    name: "RangeError",
    message: /mode must be/,
  });
});
