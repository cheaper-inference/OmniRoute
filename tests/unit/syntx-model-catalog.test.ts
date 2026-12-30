import assert from "node:assert/strict";
import test from "node:test";

import {
  inferSyntxAiName,
  mapSyntxModel,
  parseSyntxModelsCatalog,
  SYNTX_DEFAULT_MODEL,
} from "../../open-sse/services/syntxModels.ts";

test("empty Syntx selections and prefixed defaults use the configured model", () => {
  for (const raw of ["", "  ", "syntx/", "stx/", " stx/default ", "syntx/auto"]) {
    assert.equal(mapSyntxModel(raw), SYNTX_DEFAULT_MODEL, raw);
  }
  assert.equal(mapSyntxModel(" stx/team/custom "), "team/custom");
});

test("Syntx ignores malformed catalog envelopes and unusable rows", () => {
  for (const payload of [
    null,
    42,
    { models: "invalid" },
    [null, [], false, {}, { id: 1 }, { id: " " }],
  ]) {
    assert.deepEqual(parseSyntxModelsCatalog(payload), []);
  }
});

test("Syntx keeps the first normalized ID and respects explicit catalog routing", () => {
  const models = parseSyntxModelsCatalog([
    {
      id: " qwen-preview ",
      label: " Preview ",
      ai_name: " custom ",
      capabilities: { images: "true", thinking: true },
      context_window: "1000",
      default_max_tokens: 512,
    },
    { id: "qwen-preview", label: "Duplicate" },
  ]);
  assert.deepEqual(models, [
    {
      id: "qwen-preview",
      name: "Preview",
      aiName: "custom",
      vision: false,
      thinking: true,
      contextLength: undefined,
      maxOutputTokens: 512,
    },
  ]);
  const catalog = new Map(models.map((model) => [model.id, model]));
  assert.equal(inferSyntxAiName("syntx/qwen-preview", catalog), "custom");
  assert.equal(inferSyntxAiName("stx/qwen-preview"), "qwen");
});

test("Syntx infers missing family names and ignores malformed capabilities", () => {
  const families = [
    ["Claude-local", "claude"],
    ["Gemini-local", "gemini"],
    ["DeepSeek-local", "deepseek"],
    ["Grok-local", "grok"],
    ["GLM-local", "zai"],
    ["Zai-local", "zai"],
    ["custom-perplexity-local", "perplexity"],
    ["PPLX-local", "perplexity"],
    ["unknown-local", "chatgpt"],
  ];
  const models = parseSyntxModelsCatalog({
    models: families.map(([id]) => ({ id, label: " ", ai_name: " ", capabilities: [] })),
  });
  assert.deepEqual(
    models.map((m) => [m.name, m.aiName]),
    families
  );
  for (const model of models) {
    assert.equal(model.vision, false);
    assert.equal(model.thinking, false);
  }
});
