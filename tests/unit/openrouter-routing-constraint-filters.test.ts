import assert from "node:assert/strict";
import test from "node:test";

import { applyConfigFilters } from "../../open-sse/translator/paramSupport.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { deleteParamFilterConfig, setParamFilterConfig } from "../../src/lib/db/paramFilters.ts";

test.after(() => {
  deleteParamFilterConfig("openrouter");
  resetDbInstance();
});

// An operator denylist on `provider` must not turn a client's routing restriction into a
// silent "allow", and must still strip a provider object that only reorders.
test("operator provider denylist keeps only OpenRouter routing restrictions", () => {
  setParamFilterConfig("openrouter", { block: ["provider"], allow: [] });

  for (const provider of [
    { data_collection: "deny" },
    { only: ["x"] },
    { ignore: ["x"] },
    { order: ["x"], allow_fallbacks: false },
  ]) {
    const snapshot = { model: "m", provider };
    const body: Record<string, unknown> = { ...snapshot };
    applyConfigFilters("openrouter", "m", body, snapshot);
    assert.deepEqual(body.provider, provider);
  }

  for (const provider of [
    { order: ["x"] },
    { data_collection: "allow" },
    { only: [] },
    { sort: "price" },
  ]) {
    const snapshot = { model: "m", provider };
    const body: Record<string, unknown> = { ...snapshot };
    applyConfigFilters("openrouter", "m", body, snapshot);
    assert.equal("provider" in body, false, JSON.stringify(provider));
  }
});
