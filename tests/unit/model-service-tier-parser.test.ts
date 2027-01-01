import assert from "node:assert/strict";
import test from "node:test";

import { parseModelServiceTier } from "../../open-sse/utils/modelServiceTier.ts";

test("service tier lookup preserves effort in either position and the context suffix", () => {
  for (const suffix of ["FAST, high", "high, fast"]) {
    assert.deepEqual(parseModelServiceTier("model(" + suffix + ")[128k]"), {
      model: "model[128k]",
      selection: { tier: "priority", effort: "high" },
    });
  }
  assert.deepEqual(parseModelServiceTier("model(standard)"), {
    model: "model",
    selection: { tier: "default" },
  });
  assert.deepEqual(parseModelServiceTier("model(4096,standard)"), {
    model: "model",
    selection: { tier: "default", effort: "low" },
  });
});

test("unknown tiers leave the model alone while invalid combinations drop the override", () => {
  assert.equal(parseModelServiceTier("model(high)"), undefined);
  for (const suffix of ["fast,standard", "invalid,fast", "high,low,standard"]) {
    assert.deepEqual(parseModelServiceTier("model(" + suffix + ")"), { model: "model" });
  }
});
