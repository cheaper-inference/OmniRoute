import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { FREE_MODEL_BUDGETS, RETIRED_FREE_ROWS } from "../../open-sse/config/freeModelCatalog.ts";
import {
  isCatalogFreeModel,
  isFreeModel,
  isModelFreeBadge,
  selectModelsForImport,
} from "../../src/shared/utils/freeModels.ts";

// Official Ollama PAYG sources checked 2026-10-27/28 name these exact API IDs.
// gemma4:31b is bound by https://ollama.com/library/gemma4:31b-cloud.
// Ollama then ended the free tier for every account on 2026-11-09 (#19334), so the provider is
// out of the free catalog and a payload "free" flag has no documented tier to apply to.
const pricedCloudIds = [
  "deepseek-v4-pro",
  "kimi-k2.6",
  "minimax-m2.7",
  "nemotron-3-super",
  "gemma4:31b",
];

for (const id of pricedCloudIds) {
  test(`#17028 Ollama ${id} has no static grant and no free tier for live evidence (#19334)`, () => {
    const model = { id };
    assert.equal(isCatalogFreeModel("ollama-cloud", id), false);
    assert.equal(isFreeModel("ollama-cloud", model), false);
    assert.equal(isModelFreeBadge("ollama-cloud", model), false);
    assert.deepEqual(selectModelsForImport("ollama-cloud", [model], true).models, []);
    assert.deepEqual(selectModelsForImport("ollama-cloud", [model], false), {
      models: [model],
      freeFilterEmpty: false,
    });
    // With no free tier left, a payload free flag is ignored; contradictory prices stay vetoed.
    assert.equal(isFreeModel("ollama-cloud", { id, isFree: true }), false);
    assert.equal(isFreeModel("ollama-cloud", { id, isFree: true, pricing: { input: 1 } }), false);
  });
}

test("#17028 exact free offers have evidence while regional and account gaps remain debt", () => {
  const policy = JSON.parse(
    readFileSync(
      new URL("../../config/quality/free-catalog-evidence.json", import.meta.url),
      "utf8"
    )
  );
  const evidence = new Set(
    policy.evidence.map(
      (row: { provider: string; modelId: string }) => `${row.provider}/${row.modelId}`
    )
  );
  for (const key of [
    "gemini/gemini-2.5-flash",
    "gemini/gemini-2.5-flash-lite",
    // https://router.requesty.ai/v1/models (2026-11-27): the two prior ids are retired.
    "requesty/google/gemma-4-31b-it",
    "requesty/nvidia/nemotron-3.5-lightning-30b-a3b",
    // November 2026 re-audit: the Aion free key now needs a verified card (gates ["card"]), so
    // the changed economics left debt for a dated record.
    "aion/aion-labs/aion-3.0",
  ]) {
    assert.ok(evidence.has(key), key);
    assert.equal(policy.debt.includes(key), false, key);
  }
  // https://docs.bigmodel.cn/cn/coding-plan/overview.md (2026-11-27): glm-4.5-flash left the
  // GLM China free offer (plan 05, W03), so its row and evidence record are gone.
  for (const key of [
    "requesty/mistral/leanstral-1-5",
    "requesty/nvidia/nemotron-3-nano-30b-a3b",
    "glm-cn/glm-4.5-flash",
    // https://wiki.agnes-ai.com/en/docs/pricing.md (2026-12-02): trial pricing only.
    "agnes/agnes-2.5-flash",
    "agnes/agnes-3.0-flash",
    // https://wiki.agnes-ai.cn/zh-Hans/docs/pricing.md (2026-12-02): 2.5 Flash retired.
    "agnes-cn/agnes-2.5-flash",
  ]) {
    assert.equal(evidence.has(key), false, key);
    assert.equal(policy.debt.includes(key), false, key);
  }
  for (const [provider, modelId, reason] of [
    ["agnes", "agnes-2.5-flash", "id-retired"],
    ["agnes", "agnes-3.0-flash", "ended"],
    ["agnes-cn", "agnes-2.5-flash", "id-retired"],
  ]) {
    const retirement = RETIRED_FREE_ROWS.find(
      (row) => row.provider === provider && row.modelId === modelId
    );
    assert.equal(retirement?.reason, reason, `${provider}/${modelId}`);
    assert.match(retirement.evidence, /https:\/\/wiki\.agnes-ai\.(com|cn)\/\S+ \(2026-12-02\)/);
  }
  // Removed from the catalog with the end of Ollama's free tier (#19334): neither evidence nor debt.
  assert.equal(evidence.has("ollama-cloud/qwen3.5:397b"), false);
  assert.equal(policy.debt.includes("ollama-cloud/qwen3.5:397b"), false);
});

test("#17028 Requesty NVIDIA trial retains its published training and use restrictions", () => {
  const row = FREE_MODEL_BUDGETS.find(
    (model) =>
      model.provider === "requesty" && model.modelId === "nvidia/nemotron-3.5-lightning-30b-a3b"
  );
  assert.ok(row);
  assert.equal(row.trainsOnPrompts, true);
  assert.equal(row.tos, "caution");
});

// https://ai.google.dev/gemini-api/docs/pricing: the Gemini free tier lists "Used to improve our
// products" as yes. https://cohere.com/saas-agreement: Cohere may train on inputs unless the
// account opts out, has ZDR, or uses Model Vault (routing platforms have their own terms).
for (const provider of ["gemini", "cohere"]) {
  test(`every ${provider} row that grants free access says that prompts may be used for training`, () => {
    const rows = FREE_MODEL_BUDGETS.filter(
      (model) => model.provider === provider && model.freeType !== "discontinued"
    );
    assert.ok(rows.length > 0, provider);
    for (const row of rows) {
      assert.equal(row.trainsOnPrompts, true, `${provider}/${row.modelId}`);
    }
  });
}
