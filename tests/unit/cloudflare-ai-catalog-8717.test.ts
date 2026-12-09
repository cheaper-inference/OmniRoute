import test from "node:test";
import assert from "node:assert/strict";
import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import { FREE_MODEL_BUDGETS } from "../../open-sse/config/freeModelCatalog.data.ts";

test("Cloudflare Workers AI free catalog matches registry active models", () => {
  const cfRegistry = REGISTRY["cloudflare-ai"];
  assert.ok(cfRegistry, "cloudflare-ai should be registered");

  const registryModelIds = new Set(cfRegistry.models.map((m) => m.id));

  // The #8717 replacements still available after the 2026-11-20 deprecations.
  const expectedModels = [
    "@cf/mistral/mistral-7b-instruct-v0.2-lora",
    "@cf/qwen/qwen2.5-coder-32b-instruct",
    "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    "@cf/zai-org/glm-4.7-flash",
    "@cf/google/gemma-4-26b-a4b-it",
    "@cf/mistralai/mistral-small-3.1-24b-instruct",
  ];

  for (const id of expectedModels) {
    assert.ok(registryModelIds.has(id), `registry should contain ${id}`);
  }

  // Dead model IDs should be removed (see #8717 comment in the registry file)
  const deadModels = [
    "@cf/meta/llama-3.3-70b-instruct",
    "@cf/meta/llama-3.1-8b-instruct",
    "@cf/google/gemma-3-12b-it",
    "@cf/qwen/qwen2.5-coder-15b-instruct",
  ];
  // Retired on 2026-11-20, HTTP 410 (#21007): out of the registry, kept in the free catalog
  // as discontinued rows (cloudflare-workers-ai-catalog-8717.test.ts checks that).
  const retiredModels = [
    "@cf/deepseek-ai/deepseek-r1-distill-qwen-32b",
    "@cf/meta/llama-3.2-3b-instruct",
    "@cf/qwen/qwq-32b",
    "@cf/moonshotai/kimi-k2.6",
  ];

  for (const id of [...deadModels, ...retiredModels]) {
    assert.equal(registryModelIds.has(id), false, `registry should NOT contain dead model ${id}`);
  }

  const freeCatalogCfModels = FREE_MODEL_BUDGETS.filter((b) => b.provider === "cloudflare-ai").map(
    (b) => b.modelId
  );
  for (const id of deadModels) {
    assert.equal(
      freeCatalogCfModels.includes(id),
      false,
      `free catalog data should NOT contain dead model ${id}`
    );
  }
});

// #17881: every chat model carries the Workers AI documented context window, so combos can
// clamp their advertised window to the smallest member.
test("Cloudflare Workers AI registry models carry their documented context window", () => {
  const cfRegistry = REGISTRY["cloudflare-ai"];
  const contextById = new Map(cfRegistry.models.map((m) => [m.id, m.contextLength]));

  const expectedContext: Record<string, number> = {
    "@cf/mistral/mistral-7b-instruct-v0.2-lora": 15000,
    "@cf/qwen/qwen2.5-coder-32b-instruct": 32768,
    "@cf/meta/llama-3.3-70b-instruct-fp8-fast": 24000,
    "@cf/zai-org/glm-4.7-flash": 131072,
    "@cf/google/gemma-4-26b-a4b-it": 262144,
    "@cf/mistralai/mistral-small-3.1-24b-instruct": 128000,
  };

  for (const [id, contextLength] of Object.entries(expectedContext)) {
    assert.equal(contextById.get(id), contextLength, `${id} contextLength`);
  }
});
