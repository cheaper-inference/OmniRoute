import assert from "node:assert/strict";
import test from "node:test";

import { getModelPricing, getProviderPricing } from "../../src/lib/playground/types.ts";

test("Playground pricing exposes the same estimates through both lookups", () => {
  const pricing = getModelPricing("gpt-4o");
  assert.ok(pricing);
  assert.equal(pricing.label, "(estimated)");
  assert.deepEqual(getProviderPricing("gpt-4o"), {
    inUsdPer1k: pricing.inUsdPer1k,
    outUsdPer1k: pricing.outUsdPer1k,
    estimated: true,
  });
  assert.equal(getModelPricing("unknown-model"), null);
  assert.equal(getProviderPricing("unknown-model"), null);
});
