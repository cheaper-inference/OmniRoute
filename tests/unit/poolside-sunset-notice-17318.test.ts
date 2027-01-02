import test from "node:test";
import assert from "node:assert/strict";
import { APIKEY_PROVIDERS_INFERENCE } from "../../src/shared/constants/providers/apikey/inference-hosts.ts";
import { FREE_MODEL_BUDGETS, RETIRED_FREE_ROWS } from "../../open-sse/config/freeModelCatalog.ts";
import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";

test("#17318 direct Poolside setup warns about the announced shutdown date", () => {
  const provider = APIKEY_PROVIDERS_INFERENCE.poolside;
  assert.match(provider.freeNote, /2026-10-31/);
  assert.match(provider.apiHint, /2026-10-31/);
  assert.match(provider.apiHint, /platform\.poolside\.ai/);
});

test("#17318 a first-party shutdown does not retire independent gateway listings", () => {
  const model = "poolside/laguna-m.1:free";
  assert.ok(getRegistryEntry("routeway")?.models.some(({ id }) => id === "laguna-m.1:free"));

  // Kilo's own catalog dropped these IDs on 2026-12-02.
  const entries = FREE_MODEL_BUDGETS.filter(
    (entry) => entry.provider === "kilo-gateway" && entry.modelId.startsWith("poolside/")
  );
  assert.deepEqual(entries.map(({ modelId }) => modelId).sort(), [
    model,
    "poolside/laguna-xs-2.1:free",
  ]);
  for (const entry of entries) {
    assert.equal(entry.freeType, "discontinued");
    const retirement = RETIRED_FREE_ROWS.find(
      (row) => row.provider === entry.provider && row.modelId === entry.modelId
    );
    assert.equal(retirement?.reason, "id-retired");
    assert.match(retirement.evidence, /https:\/\/api\.kilo\.ai\/api\/gateway\/models/);
  }
});
