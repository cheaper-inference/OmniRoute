import test from "node:test";
import assert from "node:assert/strict";
import { FREE_MODEL_BUDGETS } from "../../open-sse/config/freeModelCatalog.data.ts";

// Regression for #3558: PublicAI was catalogued with freeType:"keyless" (in the RECURRING set,
// so it surfaced as keyless-free and could be picked into the no-auth pool with no Authorization
// header). But the provider registry requires a key (authType:"apikey"), and freeTierCatalog.ts
// already excludes publicai from recurring free budgets — an internal inconsistency. PublicAI
// grants a one-time signup credit then bills, so it must NOT be "keyless".

test("#3558 PublicAI has no freeType:keyless catalog entries", () => {
  const keyless = FREE_MODEL_BUDGETS.filter(
    (b) => b.provider === "publicai" && b.freeType === "keyless"
  );
  assert.equal(keyless.length, 0, `publicai must not be keyless; found ${keyless.length}`);
});

test("#3558 PublicAI active catalog entries are classified one-time-initial", () => {
  // https://platform.publicai.co/models (2026-12-04) no longer lists this Olmo model.
  const retiredModelId = "allenai/Olmo-3-32B-Think";
  const entries = FREE_MODEL_BUDGETS.filter((b) => b.provider === "publicai");
  assert.equal(entries.find((entry) => entry.modelId === retiredModelId)?.freeType, "discontinued");
  const activeEntries = entries.filter((entry) => entry.modelId !== retiredModelId);
  assert.ok(activeEntries.length > 0, "publicai still has active entries");
  for (const e of activeEntries) {
    assert.equal(e.freeType, "one-time-initial", `${e.modelId} should be one-time-initial`);
  }
});
