import { test } from "node:test";
import assert from "node:assert/strict";

import {
  isFreeModel,
  providerHasFreeModels,
  selectModelsForImport,
  sortModelsFreeFirst,
} from "@/shared/utils/freeModels";
import { FREE_MODEL_BUDGETS, grantsFreeAccess } from "@omniroute/open-sse/config/freeModelCatalog";

test("providerHasFreeModels: true for a provider in the free catalog", () => {
  assert.equal(providerHasFreeModels("openrouter"), true);
});

test("providerHasFreeModels: false for an unknown provider", () => {
  assert.equal(providerHasFreeModels("totally-not-a-real-provider-xyz"), false);
});

test("providerHasFreeModels: resolves a provider alias to its canonical id", () => {
  // "glmcn" is the dashboard alias for the canonical id "glm-cn".
  // Standard BigModel Flash pricing does not apply to the Coding Plan endpoint.
  // https://docs.bigmodel.cn/cn/coding-plan/overview.md (2026-11-27).
  assert.equal(providerHasFreeModels("glmcn"), false);
  assert.equal(providerHasFreeModels("glmcn"), providerHasFreeModels("glm-cn"));
  // An alias of a provider with no free tier resolves too, and stays false (#19334).
  assert.equal(providerHasFreeModels("ollamacloud"), false);
});

test("isFreeModel: catalog membership works when called with the provider alias", () => {
  // https://docs.bigmodel.cn/cn/coding-plan/overview.md (2026-11-27).
  assert.equal(isFreeModel("glmcn", { id: "glm-4.5-flash" }), false);
  // Scaleway still includes this model in its signup allowance.
  // https://www.scaleway.com/en/docs/generative-apis/reference-content/supported-models/ (2026-11-27).
  assert.equal(isFreeModel("scw", { id: "gpt-oss-120b" }), true);
  assert.equal(isFreeModel("glmcn", { id: "glm-not-in-the-free-catalog" }), false);
  // Ollama Cloud's last catalog row left with its free tier (#19334).
  assert.equal(isFreeModel("ollamacloud", { id: "qwen3.5:397b" }), false);
  assert.equal(isFreeModel("ollamacloud", { id: "deepseek-v4-pro" }), false);
});

test("isFreeModel: model id ending in :free is free", () => {
  assert.equal(isFreeModel("openrouter", { id: "deepseek/deepseek-r1:free" }), true);
});

test("isFreeModel: zero prompt+completion price is free", () => {
  assert.equal(
    isFreeModel("openrouter", { id: "x/y", pricing: { prompt: "0", completion: "0" } }),
    true
  );
});

test("isFreeModel: a priced model is NOT free", () => {
  assert.equal(
    isFreeModel("openrouter", {
      id: "openai/gpt-4o",
      pricing: { prompt: "0.0000025", completion: "0.00001" },
    }),
    false
  );
});

test("isFreeModel: a model with no pricing and no :free suffix is NOT free", () => {
  assert.equal(isFreeModel("openrouter", { id: "some/paid-model" }), false);
});

test("isFreeModel: a model id listed in the free catalog for that provider is free", () => {
  // The first row that still grants free access: since the November 2026 re-audit the first row
  // of the file (agentrouter/claude-opus-4-8) is discontinued and is no longer listed as free.
  const sample = FREE_MODEL_BUDGETS.find((m) => grantsFreeAccess(m.freeType))!;
  assert.equal(isFreeModel(sample.provider, { id: sample.modelId }), true);
  const retired = FREE_MODEL_BUDGETS.find((m) => m.freeType === "discontinued")!;
  assert.equal(isFreeModel(retired.provider, { id: retired.modelId }), false);
});

test("isFreeModel: NVIDIA's retired GPT OSS 120B left the trial catalog (#18418)", () => {
  assert.equal(isFreeModel("nvidia", { id: "openai/gpt-oss-120b" }), false);
  assert.equal(isFreeModel("nvidia", { id: "nvidia/nemotron-3.5-super-vl-120b-a12b" }), true);
});

test("isFreeModel: kilocode and live NVIDIA NIM free models are catalogued (#22966)", () => {
  assert.equal(providerHasFreeModels("kilocode"), true);
  assert.equal(
    isFreeModel("kilocode", {
      id: "recursive/flint-v1.1:free",
      isFree: true,
      pricing: { prompt: "0", completion: "0" },
    }),
    true
  );
  assert.equal(isFreeModel("kilocode", { id: "upstage/solar-mini-4-5-free" }), true);
  assert.equal(isFreeModel("nvidia", { id: "nvidia/nemotron-3.5-lightning-30b-a3b" }), true);
  assert.equal(isFreeModel("nvidia", { id: "moonshotai/kimi-k3.1-pro" }), true);
});

test("selectModelsForImport: passthrough when importFreeOnly is false", () => {
  const models = [{ id: "a:free" }, { id: "b", pricing: { prompt: "0.01", completion: "0.02" } }];
  const result = selectModelsForImport("openrouter", models, false);
  assert.equal(result.models.length, 2);
  assert.equal(result.freeFilterEmpty, false);
});

test("selectModelsForImport: keeps only free models when importFreeOnly is true", () => {
  const models = [
    { id: "free-one:free" },
    { id: "paid-one", pricing: { prompt: "0.01", completion: "0.02" } },
    { id: "free-two", pricing: { prompt: "0", completion: "0" } },
  ];
  const result = selectModelsForImport("openrouter", models, true);
  assert.deepEqual(
    result.models.map((m) => m.id),
    ["free-one:free", "free-two"]
  );
  assert.equal(result.freeFilterEmpty, false);
});

test("selectModelsForImport: keeps current Gemini Flash free-tier models", () => {
  const fetched = [
    { id: "gemini-3.5-flash" },
    { id: "gemini-3.5-flash-lite" },
    { id: "gemini-3.6-flash" },
    { id: "gemini-3.7-flash" },
    { id: "gemini-3.8-flash" },
    { id: "gemini-3.1-pro-preview" },
  ];
  const result = selectModelsForImport("gemini", fetched, true);
  assert.deepEqual(
    result.models.map((m) => m.id),
    ["gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-3.8-flash"]
  );
  assert.equal(result.freeFilterEmpty, false);
});

test("selectModelsForImport: flags freeFilterEmpty when models exist but none are free", () => {
  const models = [{ id: "paid", pricing: { prompt: "0.01", completion: "0.02" } }];
  const result = selectModelsForImport("openrouter", models, true);
  assert.equal(result.models.length, 0);
  assert.equal(result.freeFilterEmpty, true);
});

test("selectModelsForImport: empty fetched list is not flagged as freeFilterEmpty", () => {
  const result = selectModelsForImport("openrouter", [], true);
  assert.equal(result.models.length, 0);
  assert.equal(result.freeFilterEmpty, false);
});

test("sortModelsFreeFirst: free models come before paid ones", () => {
  const items = [
    { id: "z-paid", isFree: false },
    { id: "a-free", isFree: true },
    { id: "m-paid", isFree: false },
    { id: "b-free", isFree: true },
  ];
  const sorted = sortModelsFreeFirst(items, { isFree: (m) => m.isFree, key: (m) => m.id });
  assert.deepEqual(
    sorted.map((m) => m.id),
    ["a-free", "b-free", "m-paid", "z-paid"]
  );
});

test("sortModelsFreeFirst: deterministic (alphabetical) within each group, regardless of input order", () => {
  const a = sortModelsFreeFirst(
    [
      { id: "c", isFree: true },
      { id: "a", isFree: true },
      { id: "b", isFree: true },
    ],
    { isFree: (m) => m.isFree, key: (m) => m.id }
  );
  // Re-sorting a shuffled copy yields the same order — stable across refetch/re-render.
  const b = sortModelsFreeFirst(
    [
      { id: "b", isFree: true },
      { id: "c", isFree: true },
      { id: "a", isFree: true },
    ],
    { isFree: (m) => m.isFree, key: (m) => m.id }
  );
  assert.deepEqual(
    a.map((m) => m.id),
    ["a", "b", "c"]
  );
  assert.deepEqual(
    b.map((m) => m.id),
    ["a", "b", "c"]
  );
});

test("sortModelsFreeFirst: does not mutate the input array", () => {
  const items = [
    { id: "z", isFree: false },
    { id: "a", isFree: true },
  ];
  const before = items.map((m) => m.id);
  sortModelsFreeFirst(items, { isFree: (m) => m.isFree, key: (m) => m.id });
  assert.deepEqual(
    items.map((m) => m.id),
    before
  );
});
