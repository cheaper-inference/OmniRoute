import assert from "node:assert/strict";
import test from "node:test";

import {
  normalizeRequestBodyLimitMb,
  parseRequestBodyLimitBytes,
  requestBodyLimitMbFromEnv,
  requestBodyLimitMbToBytes,
} from "../../src/shared/constants/bodySize.ts";

const MiB = 1024 * 1024;

test("saved body limits round down before checking the inclusive MiB range", () => {
  assert.equal(normalizeRequestBodyLimitMb(0.99), null);
  assert.equal(normalizeRequestBodyLimitMb(" 1.99 "), 1);
  assert.equal(normalizeRequestBodyLimitMb(500.5), 500);
  assert.equal(normalizeRequestBodyLimitMb("501"), null);
});

test("saved limits reject non-finite numbers and non-numeric settings", () => {
  for (const value of [Infinity, NaN, "invalid", null, true, [5]]) {
    assert.equal(normalizeRequestBodyLimitMb(value), null);
  }
});

test("missing and invalid environment limits fall back to ten MiB", () => {
  for (const value of [undefined, "", "invalid", "0", "-1"]) {
    assert.equal(parseRequestBodyLimitBytes(value), 10 * MiB);
    assert.equal(requestBodyLimitMbFromEnv(value), 10);
  }
});

test("environment bytes round to the nearest MiB and clamp only during conversion", () => {
  assert.equal(requestBodyLimitMbFromEnv(String(2.5 * MiB - 1)), 2);
  assert.equal(requestBodyLimitMbFromEnv(String(2.5 * MiB)), 3);
  assert.equal(requestBodyLimitMbFromEnv("1"), 1);
  const large = String(501 * MiB);
  assert.equal(parseRequestBodyLimitBytes(large), 501 * MiB);
  assert.equal(requestBodyLimitMbFromEnv(large), 500);
  assert.equal(requestBodyLimitMbToBytes(500), 500 * MiB);
});
