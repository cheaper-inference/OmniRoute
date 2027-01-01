import assert from "node:assert/strict";
import test from "node:test";

import {
  generateProviderPluginManifest,
  getProviderPluginManifestEntryForModel,
} from "../../open-sse/config/providerPluginManifestRegistry.ts";

test("provider plugin manifest model lookup honors the outer provider for nested model IDs", () => {
  const entry = getProviderPluginManifestEntryForModel("openrouter/openai/gpt-4o-mini");
  assert.equal(entry?.id, "openrouter");
});

test("provider plugin manifest model lookup resolves shared bare IDs in manifest order", () => {
  const model = "gpt-4o-mini";
  const matches = generateProviderPluginManifest().providers.filter((provider) =>
    provider.models.some((candidate) => candidate.id === model)
  );
  assert.ok(matches.length > 1, "fixture should be listed by multiple providers");
  assert.equal(getProviderPluginManifestEntryForModel(model)?.id, matches[0].id);
  const last = matches[matches.length - 1];
  assert.equal(getProviderPluginManifestEntryForModel(last.id + "/" + model)?.id, last.id);
});

test("provider plugin manifest model lookup rejects missing models and unknown prefixes without stripping them", () => {
  assert.equal(getProviderPluginManifestEntryForModel(undefined), null);
  assert.equal(getProviderPluginManifestEntryForModel(""), null);
  assert.equal(
    getProviderPluginManifestEntryForModel("unknown-fixture-provider/gpt-4o-mini"),
    null
  );
});
