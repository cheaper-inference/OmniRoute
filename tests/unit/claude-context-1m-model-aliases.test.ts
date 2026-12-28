import assert from "node:assert/strict";
import test from "node:test";

import { modelSupportsContext1mBeta } from "../../open-sse/config/context1m.ts";

test("the long-context beta requires a resolved model identifier", () => {
  for (const model of [null, undefined, "", "   "]) {
    assert.equal(modelSupportsContext1mBeta(model), false, String(model));
  }
});

test("dated aliases normalize without extending eligibility to a different numeric revision", () => {
  assert.equal(modelSupportsContext1mBeta("  CLAUDE-OPUS-4-6-20251001  "), true);
  assert.equal(modelSupportsContext1mBeta("claude-opus-4-6-preview"), true);
  assert.equal(modelSupportsContext1mBeta("claude-opus-4-6-1-20251001"), false);
  assert.equal(modelSupportsContext1mBeta("claude-opus-4-6-2025100"), false);
});
