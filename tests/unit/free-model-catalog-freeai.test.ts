import assert from "node:assert/strict";
import test from "node:test";

import {
  FREE_MODEL_BUDGETS,
  computeFreeModelTotals,
} from "../../open-sse/config/freeModelCatalog.ts";
import { hasFreeTierProvider } from "../../open-sse/config/freeTierProviders.ts";

test("FreeAI exposes its three Auto routes without adding a token allowance", () => {
  const routes = FREE_MODEL_BUDGETS.filter((row) => row.provider === "freeai");
  assert.ok(hasFreeTierProvider("freeai"));
  assert.deepEqual(routes.map((row) => row.modelId).sort(), [
    "auto/chat:free",
    "auto/coding:free",
    "auto/reasoning:free",
  ]);

  for (const route of routes) {
    assert.equal(route.poolKey, "freeai");
    assert.equal(route.freeType, "recurring-uncapped");
    assert.equal(route.creditTokens, 0);
    assert.equal(route.monthlyTokens, 0);
  }

  const totals = computeFreeModelTotals({ entries: routes });
  assert.deepEqual(totals.uncappedProviders, ["freeai"]);
  assert.equal(totals.steadyRecurringTokens, 0);
});
