import assert from "node:assert/strict";
import test from "node:test";

import {
  compatibleProviderSupportsModelImport,
  getCompatibleFallbackModels,
} from "../../src/lib/providers/managedAvailableModels.ts";

test("OpenRouter starts with an empty list and allows model import", () => {
  assert.deepEqual(getCompatibleFallbackModels("openrouter"), []);
  assert.equal(compatibleProviderSupportsModelImport("openrouter"), true);
});

for (const provider of ["openai-compatible-chat-demo", "anthropic-compatible-demo"]) {
  test(`${provider} allows import without adopting the supplied fallback list`, () => {
    const imported = [{ id: "custom/model", name: "Custom model" }];
    assert.equal(getCompatibleFallbackModels(provider, imported), undefined);
    assert.equal(compatibleProviderSupportsModelImport(provider), true);
  });
}
