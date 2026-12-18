// #21284: an override saved through PUT /api/provider-models (context window, endpoint tags)
// must not turn a discovered model into a custom one in the provider listing, while a real
// custom row and a built-in model keep the sources they had before.
import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { mergeProviderModelListing } from "@/lib/providers/mergeProviderModelListing";

function sourceOf(models: Array<{ id: string; source?: string }>, id: string) {
  const model = models.find((m) => m.id === id);
  assert.ok(model, `${id} missing from the listing`);
  return model.source;
}

describe("mergeProviderModelListing source of overridden models (#21284)", () => {
  it("registry-first listing: override rows keep discovered models imported only", () => {
    const models = mergeProviderModelListing({
      providerId: "openai",
      registryModels: [{ id: "gpt-4o", name: "GPT-4o" }],
      syncedModels: [
        { id: "gpt-4o-mini", name: "GPT-4o mini" },
        { id: "o4-mini", name: "o4-mini" },
        { id: "shared", name: "Discovered name" },
      ],
      customModels: [
        {
          id: "gpt-4o-mini",
          name: "gpt-4o-mini",
          source: "manual",
          contextWindowOverride: 1000000,
        },
        { id: "o4-mini", source: "endpoint-override", supportedEndpoints: ["chat", "images"] },
        { id: "shared", name: "Operator name", source: "manual" },
        { id: "gpt-4o", name: "gpt-4o", source: "manual", contextWindowOverride: 64000 },
        { id: "my-model", name: "my-model", source: "manual" },
      ],
      usesCuratedModelsOnly: false,
    });

    assert.equal(sourceOf(models, "gpt-4o-mini"), "imported");
    assert.equal(models.find((m) => m.id === "gpt-4o-mini")?.contextWindowOverride, 1000000);
    assert.equal(sourceOf(models, "o4-mini"), "imported");
    assert.deepEqual(models.find((m) => m.id === "o4-mini")?.supportedEndpoints, [
      "chat",
      "images",
    ]);
    // A real custom row over a discovered model, and any row over a built-in model.
    assert.equal(sourceOf(models, "shared"), "custom");
    assert.equal(sourceOf(models, "gpt-4o"), "custom");
    assert.equal(models.find((m) => m.id === "gpt-4o")?.contextWindowOverride, 64000);
    // A custom-only row still lists as custom.
    assert.equal(sourceOf(models, "my-model"), "custom");
  });

  it("exclusive listing: an override keeps the live model imported, a real custom row does not", () => {
    const models = mergeProviderModelListing({
      providerId: "cursor",
      registryModels: [{ id: "composer-2.5", name: "Composer 2.5" }],
      syncedModels: [
        { id: "composer-2.5", name: "Composer 2.5" },
        { id: "claude-4.6-sonnet", name: "Claude 4.6 Sonnet" },
      ],
      customModels: [
        {
          id: "composer-2.5",
          name: "composer-2.5",
          source: "manual",
          contextWindowOverride: 200000,
        },
        { id: "claude-4.6-sonnet", name: "Sonnet (team)", source: "manual" },
      ],
      usesCuratedModelsOnly: false,
    });

    assert.equal(sourceOf(models, "composer-2.5"), "imported");
    assert.equal(models.find((m) => m.id === "composer-2.5")?.contextWindowOverride, 200000);
    assert.equal(sourceOf(models, "claude-4.6-sonnet"), "custom");
  });
});
