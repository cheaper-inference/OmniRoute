import assert from "node:assert/strict";
import test from "node:test";

import {
  getAllModelsFromRegistry,
  parseModelFromRegistry,
} from "../../open-sse/config/registryUtils.ts";

function provider(id: string, alias?: string) {
  return {
    id,
    alias,
    baseUrl: "",
    authType: "none",
    authHeader: "none",
    models: [{ id: "studio/render", name: "Render" }],
  };
}

test("parseModelFromRegistry: explicit aliases override bare model precedence without changing the index", () => {
  const first = provider("first");
  const second = provider("second", "alt");
  const registry = { first, second };
  const model = "studio/render";

  assert.deepEqual(parseModelFromRegistry(model, registry), { provider: "first", model });
  assert.deepEqual(parseModelFromRegistry("alt/studio/render", registry), {
    provider: "second",
    model,
  });
  assert.deepEqual(parseModelFromRegistry(model, registry), { provider: "first", model });
  assert.deepEqual(parseModelFromRegistry(model, { second, first }), { provider: "second", model });
});

test("getAllModelsFromRegistry: canonical and alias listings round-trip to the same nested model", () => {
  const registry = { second: provider("second", "alt") };
  const listings = getAllModelsFromRegistry(registry);
  assert.deepEqual(
    listings.map((entry) => entry.id),
    ["second/studio/render", "alt/studio/render"]
  );
  for (const entry of listings) {
    assert.equal(entry.provider, "second");
    assert.deepEqual(parseModelFromRegistry(entry.id, registry), {
      provider: "second",
      model: "studio/render",
    });
  }
});
