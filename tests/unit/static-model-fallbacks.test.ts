import assert from "node:assert/strict";
import test from "node:test";

import { getStaticModelsForProvider } from "../../src/lib/providers/staticModels.ts";
import { getModelsByProviderId } from "../../src/shared/constants/models.ts";

for (const provider of ["nlpcloud", "oneminai"]) {
  test(`${provider} exposes registry models in order without leaking registry metadata`, () => {
    const registry = getModelsByProviderId(provider);
    assert.ok(registry.length > 0);
    const catalog = getStaticModelsForProvider(provider);
    assert.ok(catalog);
    assert.deepEqual(
      catalog.map((row) => row.id),
      registry.map((row) => row.id)
    );
    for (const [index, row] of catalog.entries()) {
      assert.deepEqual(Object.keys(row).sort(), ["id", "name"]);
      assert.equal(row.name, registry[index].name || row.id);
      assert.notEqual(row, registry[index]);
    }
  });
}

test("coding services without model selection expose their own capability IDs", () => {
  for (const [provider, id] of [
    ["jules", "jules"],
    ["gitlab", "gitlab-duo-code-suggestions"],
  ]) {
    const catalog = getStaticModelsForProvider(provider);
    assert.ok(catalog);
    assert.deepEqual(
      catalog.map((row) => row.id),
      [id]
    );
    assert.match(catalog[0].name, /\S/);
  }
});

test("an unknown provider has no local import catalog", () => {
  assert.equal(getStaticModelsForProvider("unknown-catalog-provider"), undefined);
});
