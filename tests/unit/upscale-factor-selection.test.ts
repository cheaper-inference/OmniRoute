import assert from "node:assert/strict";
import test from "node:test";

import { normalizeUpscaleFactor } from "../../open-sse/config/upscaleRegistry.ts";

test("empty upscale factor lists use the default range for parsing and fallback", () => {
  assert.equal(normalizeUpscaleFactor("x4", []), 4);
  assert.equal(normalizeUpscaleFactor(NaN, []), 2);
});

test("ties respect model order while invalid inputs prefer 2x when available", () => {
  const reversed = Object.freeze([4, 2]);
  assert.equal(normalizeUpscaleFactor(3, reversed), 4);
  assert.equal(normalizeUpscaleFactor("invalid", reversed), 2);
  assert.equal(normalizeUpscaleFactor(0, [8, 4]), 8);
  assert.equal(normalizeUpscaleFactor("4.1x", [8, 4]), 4);
});
