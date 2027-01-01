import test from "node:test";
import assert from "node:assert/strict";

import { getModelInfoCore } from "../../open-sse/services/model.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { FREE_MODEL_BUDGETS } from "../../open-sse/config/freeModelCatalog.data.ts";
import { getStaticModelsForProvider } from "../../src/lib/providers/staticModels.ts";
import { LMARENA_DIRECT_MODEL_ENTRIES } from "../../open-sse/config/providers/registry/lmarena/directModels.ts";
import { getResolvedModelCapabilities } from "../../src/lib/modelCapabilities.ts";

test("T28: gemini AI Studio catalog includes current preview models", () => {
  // Gemini (AI Studio) carries a small hardcoded fallback for first-run UX when no
  // API key has been added yet; the full catalog is populated by API sync via
  // /api/providers/:id/models with pageSize=1000 once a key exists.
  const geminiIds = REGISTRY.gemini.models.map((m) => m.id);
  assert.ok(geminiIds.includes("gemini-3.1-pro-preview"));
  assert.ok(geminiIds.includes("gemini-3-flash-preview"));
  assert.ok(geminiIds.includes("gemini-3.1-flash-lite"));
  assert.ok(geminiIds.includes("gemini-3.8-flash"));
  assert.ok(geminiIds.includes("gemini-3.7-flash"));
  assert.ok(geminiIds.includes("gemini-2.5-flash"));
  assert.ok(geminiIds.includes("gemini-2.5-pro"));
  // #12663 registered gemini-3.8-flash at the head of the catalog as the new default.
  assert.equal(geminiIds[0], "gemini-3.8-flash", "use the current Gemini Flash default");
});

test("T28: antigravity static catalog exposes only callable Gemini tier IDs", () => {
  const staticIds = (getStaticModelsForProvider("antigravity") || []).map((m) => m.id);

  assert.ok(!staticIds.includes("gemini-3-pro-preview"));
  assert.ok(staticIds.includes("gemini-4-carbon-high"));
  assert.ok(staticIds.includes("gemini-4-neon-xhigh"));
  assert.ok(staticIds.includes("gemini-4-hydrogen-high"));
  assert.ok(!staticIds.includes("gemini-3.6-flash-high"));
  assert.ok(!staticIds.includes("gemini-3.6-flash-medium"));
  assert.ok(!staticIds.includes("gemini-3.6-flash-low"));
  assert.ok(!staticIds.includes("gemini-3.5-flash"));
  assert.ok(!staticIds.includes("gemini-3.5-flash-extra-low"));
  assert.ok(!staticIds.includes("gemini-3.5-flash-low"));
  assert.ok(!staticIds.includes("gemini-3-flash-agent"));
  assert.ok(!staticIds.includes("gemini-3.5-flash-medium"));
  assert.ok(!staticIds.includes("gemini-3.5-flash-high"));
  assert.ok(staticIds.includes("claude-opus-5-5-high"));
  assert.ok(!staticIds.includes("gemini-3.1-pro-high"));
  assert.ok(staticIds.includes("claude-sonnet-5-5-high"));
  // Legacy aliases that were never client-visible stay absent.
  assert.ok(!staticIds.includes("gemini-3-pro-high"));
  assert.ok(!staticIds.includes("gemini-3-flash-preview"));
  assert.ok(!staticIds.includes("gemini-claude-sonnet-4-5"));
  assert.ok(!staticIds.includes("gemini-claude-sonnet-4-5-thinking"));
  assert.ok(!staticIds.includes("gemini-claude-opus-4-5-thinking"));
});

test("T28: agy free-model metadata labels upstream Gemini 4 Hydrogen tier IDs", () => {
  const hydrogenNames = Object.fromEntries(
    FREE_MODEL_BUDGETS.filter(
      (entry) =>
        entry.provider === "agy" &&
        [
          "gemini-4-hydrogen-low",
          "gemini-4-hydrogen-medium",
          "gemini-4-hydrogen-high",
          "gemini-4-hydrogen-xhigh",
        ].includes(entry.modelId)
    ).map((entry) => [entry.modelId, entry.displayName])
  );

  assert.deepEqual(hydrogenNames, {
    "gemini-4-hydrogen-low": "Gemini 4 Hydrogen (Low)",
    "gemini-4-hydrogen-medium": "Gemini 4 Hydrogen (Medium)",
    "gemini-4-hydrogen-high": "Gemini 4 Hydrogen (High)",
    "gemini-4-hydrogen-xhigh": "Gemini 4 Hydrogen (XHigh)",
  });
});

test("T28: github registry drops retired Gemini models and keeps legacy alias parsing", async () => {
  const githubIds = REGISTRY.github.models.map((m) => m.id);

  assert.equal(githubIds.includes("gemini-3.8-flash"), false);
  assert.equal(githubIds.includes("gemini-3.1-pro-preview"), false);

  const canonical = await getModelInfoCore("gh/claude-sonnet-5", {});
  assert.equal(canonical.provider, "github");
  assert.equal(canonical.model, "claude-sonnet-5");

  const legacy = await getModelInfoCore("gh/gemini-3-pro", {});
  assert.equal(legacy.provider, "github");
  assert.equal(legacy.model, "gemini-3.1-pro-preview");
});

test("T28: retired Qwen ids stay absent while official Qwen Cloud providers remain", () => {
  assert.equal(REGISTRY.qwen, undefined);
  assert.equal(REGISTRY["qwen-web"], undefined);
  assert.ok(REGISTRY["qwen-cloud"]);
  assert.ok(REGISTRY["qwen-cloud-token-plan"]);
});

test("T28: lmarena registry seeds Direct-chat Text/search; image models in IMAGE_PROVIDERS", async () => {
  const { IMAGE_PROVIDERS } = await import("../../open-sse/config/imageRegistry.ts");
  const lmarenaIds = REGISTRY.lmarena.models.map((m) => m.id);
  const imageIds = (IMAGE_PROVIDERS.lmarena?.models || []).map((m: { id: string }) => m.id);

  // Chat registry: Text + Search only (not Image thrash)
  assert.equal(lmarenaIds.length, 32);
  // Refreshed from Arena's Direct list (#23269); the July 2026 UUIDs are gone upstream.
  assert.ok(lmarenaIds.includes("gemini-3.8-flash-high"));
  assert.ok(lmarenaIds.includes("claude-sonnet-5-5-high"));
  assert.ok(lmarenaIds.includes("hy4-flash"));
  assert.ok(!lmarenaIds.includes("gemini-3.1-pro-preview"), "retired July 2026 row");
  assert.ok(
    !lmarenaIds.includes("gpt-image-2 (medium)"),
    "image models must not live in chat registry"
  );

  // Image registry: Direct-chat Image category
  assert.equal(imageIds.length, 22);
  assert.ok(imageIds.includes("gpt-image-2 (medium)"));
  assert.ok(
    !imageIds.includes("gemini-3.8-flash-high"),
    "chat models must not live in image registry"
  );
  assert.ok(IMAGE_PROVIDERS.lmarena, "lmarena must be an IMAGE_PROVIDERS key");

  // The Direct chat executor sends no attachments, so chat rows must declare vision
  // false explicitly (a missing flag would not stop capability resolution here).
  assert.deepEqual(
    REGISTRY.lmarena.models.filter((m) => m.supportsVision !== false).map((m) => m.id),
    [],
    "lmarena chat rows must explicitly declare supportsVision: false"
  );
  // A missing flag falls through to MODEL_SPECS and the id heuristic, so check the
  // resolved verdict too: vendor-named rows must still resolve as text-only.
  for (const id of ["lmarena/gemini-3.8-flash-high", "lmarena/kimi-k3", "lmarena/minimax-m3"]) {
    assert.equal(
      getResolvedModelCapabilities(id).supportsVision,
      false,
      `${id} must resolve as text-only on the Arena chat path`
    );
  }

  // Every row maps to exactly one Arena UUID, and no two rows share a catalog id or UUID.
  const catalogIds = LMARENA_DIRECT_MODEL_ENTRIES.map((m) => m.catalogId.toLowerCase());
  const arenaIds = LMARENA_DIRECT_MODEL_ENTRIES.map((m) => m.arenaId);
  assert.equal(new Set(catalogIds).size, catalogIds.length, "duplicate catalogId");
  assert.equal(new Set(arenaIds).size, arenaIds.length, "duplicate arenaId");
  for (const id of arenaIds) {
    assert.match(id, /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  }

  const resolved = await getModelInfoCore("lma/gemini-3.8-flash-high", {});
  assert.equal(resolved.provider, "lmarena");
  assert.equal(resolved.model, "gemini-3.8-flash-high");

  // Arena reuses vendor model names, so its rows are reachable only with a prefix.
  assert.deepEqual(
    REGISTRY.lmarena.models.filter((m) => m.requiresProviderPrefix !== true).map((m) => m.id),
    [],
    "lmarena chat rows must require the provider prefix"
  );
  const bare = await getModelInfoCore("gemini-4-neon-high", null);
  assert.notEqual(bare.provider, "lmarena", "a bare vendor id must not infer Arena");
});

test("T28: vertex catalog includes partner models when vertex executor is available", () => {
  const vertexIds = REGISTRY.vertex.models.map((m) => m.id);
  const vertexBudgetIds = FREE_MODEL_BUDGETS.filter((m) => m.provider === "vertex").map(
    (m) => m.modelId
  );

  assert.ok(vertexIds.includes("gemini-3.7-flash"));
  assert.ok(vertexIds.includes("gemini-3.6-flash"));
  assert.ok(vertexIds.includes("gemini-3.5-flash"));
  assert.ok(vertexIds.includes("gemini-3.5-flash-lite"));
  assert.ok(vertexIds.includes("gemini-2.5-pro"));
  assert.ok(vertexIds.includes("gemini-2.5-flash"));
  assert.ok(vertexIds.includes("gemini-2.5-flash-lite"));
  assert.ok(!vertexIds.includes("gemma-4-31b-it"));
  // These MaaS endpoints were permanently deactivated on 2026-10-21:
  // https://docs.cloud.google.com/gemini/platform/models/deprecations/open-models
  assert.ok(!vertexIds.includes("deepseek-ai/deepseek-v3.2-maas"));
  assert.ok(!vertexIds.includes("deepseek-ai/deepseek-v3.1-maas"));
  assert.ok(!vertexIds.includes("qwen/qwen3-next-80b-a3b-instruct-maas"));
  assert.ok(!vertexIds.includes("zai-org/glm-5-maas"));
  assert.ok(!vertexIds.includes("DeepSeek-V4-Flash"));
  assert.ok(!vertexIds.includes("DeepSeek-V4-Pro"));
  assert.ok(!vertexIds.includes("Qwen3.6-35B-A3B"));
  assert.ok(!vertexIds.includes("GLM-5.1-FP8"));
  assert.ok(vertexBudgetIds.includes("deepseek-ai/deepseek-v3.2-maas"));
  assert.ok(vertexBudgetIds.includes("gemini-3.7-flash"));
  assert.ok(vertexBudgetIds.includes("gemini-3.6-flash"));
  assert.ok(!vertexBudgetIds.includes("gemma-4-31b-it"));
  assert.ok(vertexBudgetIds.includes("qwen/qwen3-next-80b-a3b-instruct-maas"));
  assert.ok(vertexBudgetIds.includes("zai-org/glm-5-maas"));
  assert.ok(!vertexBudgetIds.includes("DeepSeek-V4-Flash"));
  assert.ok(!vertexBudgetIds.includes("Qwen3.6-35B-A3B"));
  assert.ok(!vertexBudgetIds.includes("GLM-5.1-FP8"));
});

test("T28: volcengine (Ark) catalog includes DeepSeek V4 models", () => {
  const volcengineIds = REGISTRY.volcengine.models.map((m) => m.id);

  assert.ok(
    volcengineIds.includes("DeepSeek-V4-Flash"),
    "volcengine Ark must list DeepSeek-V4-Flash"
  );
  assert.ok(volcengineIds.includes("DeepSeek-V4-Pro"), "volcengine Ark must list DeepSeek-V4-Pro");
  // Existing models must still be present
  assert.ok(volcengineIds.includes("deepseek-v3-2-251201"));
  assert.ok(volcengineIds.includes("kimi-k2-5-260127"));
  assert.ok(volcengineIds.includes("glm-4-7-251222"));
});

test("T28: new catalog models resolve through getModelInfoCore", async () => {
  const cerebrasGemma = await getModelInfoCore("cerebras/gemma-4-31b", {});
  assert.equal(cerebrasGemma.provider, "cerebras");
  assert.equal(cerebrasGemma.model, "gemma-4-31b");

  const minimax = await getModelInfoCore("minimax/MiniMax-M2.7", {});
  assert.equal(minimax.provider, "minimax");
  assert.equal(minimax.model, "MiniMax-M2.7");

  const flashLite = await getModelInfoCore("gemini/gemini-3.1-flash-lite-preview", {});
  assert.equal(flashLite.provider, "gemini");
  assert.equal(flashLite.model, "gemini-3.1-flash-lite-preview");

  const flashPreview = await getModelInfoCore("gemini/gemini-3-flash-preview", {});
  assert.equal(flashPreview.provider, "gemini");
  assert.equal(flashPreview.model, "gemini-3-flash-preview");

  const vertexPartner = await getModelInfoCore("vertex/qwen/qwen3-next-80b-a3b-instruct-maas", {});
  assert.equal(vertexPartner.provider, "vertex");
  assert.equal(vertexPartner.model, "qwen/qwen3-next-80b-a3b-instruct-maas");
});
