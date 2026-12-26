import test from "node:test";
import assert from "node:assert/strict";

// #21978: the bundled Command Code catalog had 22 base models while the provider's public
// /provider/v1/models endpoint advertised 112 (2026-12-06). Models missing from the bundle were
// unreachable even though the gateway accepts them. This pins every id published on that date.
const { command_codeProvider } =
  await import("../../open-sse/config/providers/registry/command-code/index.ts");

const PUBLISHED_ON_2026_12_06 = [
  "MiniMaxAI/MiniMax-M3",
  "Qwen/Qwen3.7-Flash",
  "Qwen/Qwen3.7-Max",
  "Qwen/Qwen3.7-Plus",
  "Qwen/Qwen3.8-27B",
  "Qwen/Qwen3.8-Flash",
  "Qwen/Qwen3.8-Max",
  "Qwen/Qwen3.8-Max-0902",
  "Qwen/Qwen3.8-Max-Prime",
  "Qwen/Qwen3.8-Omni-Flash",
  "Qwen/Qwen4-Max",
  "amazon/ergo-1.0",
  "claude-fable-5-1",
  "claude-fable-5-2",
  "claude-haiku-5-5",
  "claude-opus-4-8",
  "claude-opus-5",
  "claude-opus-5-5",
  "claude-sonnet-5",
  "deepseek/deepseek-v4-flash-fast",
  "deepseek/deepseek-v4.1-flash",
  "deepseek/deepseek-v4.1-flash-fast",
  "deepseek/deepseek-v4.1-flash-ultrafast",
  "google/gemini-3.1-flash-lite",
  "google/gemini-3.5-flash",
  "google/gemini-3.5-flash-lite",
  "google/gemini-3.6-flash",
  "google/gemini-3.7-flash",
  "google/gemini-3.8-flash",
  "google/gemini-4-argon",
  "google/gemini-4-carbon",
  "google/gemini-4-neon",
  "gpt-5.6-luna",
  "gpt-5.6-sol",
  "gpt-5.6-terra",
  "gpt-6-astra",
  "gpt-6-luna",
  "gpt-6-sol",
  "gpt-6.1-sol",
  "gpt-6.1-terra",
  "gpt-6.2-astra",
  "gpt-6.2-sol",
  "inclusionai/ling-3.1-flash",
  "inclusionai/ling-3.1-flash-1019",
  "meituan/LongCat-2.0",
  "meta/muse-ember",
  "meta/muse-spark-1.1",
  "meta/muse-spark-1.2",
  "meta/muse-spark-1.2-contributor",
  "meta/muse-spark-1.3",
  "meta/muse-spark-1.3-contributor",
  "meta/muse-spark-open",
  "meta/muse-wonder-1.0",
  "minimax/minimax-m3.1-flash",
  "minimax/minimax-m4",
  "mistral/mistral-large-4",
  "moonshotai/Kimi-K2.7-Code",
  "moonshotai/Kimi-K2.7-Code-Highspeed",
  "moonshotai/Kimi-K3",
  "nvidia/nemotron-3-ultra-550b-a55b",
  "nvidia/nemotron-3.5-super-vl",
  "ornith/ornith-1.5-122b",
  "recursive/flint-v1.1:free",
  "reflection/beam-contributor:free",
  "sakana/fugu-ultra",
  "stealth/glyph-cluster:free",
  "stealth/tinsel-alpha:free",
  "stepfun/Step-3.5-Flash",
  "stepfun/Step-3.7-Flash",
  "stepfun/Step-5",
  "subquadratic/subq-savant-1.4",
  "tencent/hy3-paid",
  "tencent/hy4",
  "tencent/hy4-flash",
  "tencent/hy4-preview",
  "thinkingmachines/inkling",
  "thinkingmachines/inkling-2-mini",
  "thinkingmachines/inkling-2-small",
  "thinkingmachines/inkling-small",
  "xai/grok-4.5",
  "xai/grok-4.6",
  "xai/grok-4.7",
  "xiaomi/mimo-v2.6-flash",
  "xiaomi/mimo-v2.6-pro",
  "xiaomi/mimo-v2.6-pro-ultraspeed",
  "z-ai/glm-5.3-flash",
  "z-ai/glm-5.3-flashx",
  "zai-org/GLM-5.2",
  "zai-org/GLM-5.2-Fast",
  "zai-org/GLM-5.3",
  "zai-org/GLM-5.4",
];

const models = command_codeProvider.models ?? [];
const byId = new Map(models.map((model) => [model.id, model]));

test("every model the provider published on 2026-12-06 is in the bundled catalog", () => {
  const missing = PUBLISHED_ON_2026_12_06.filter((id) => !byId.has(id));
  assert.deepEqual(missing, [], "missing Command Code models");
  assert.ok(models.length >= 112, `catalog has ${models.length} models`);
});

test("the catalog has no duplicate ids", () => {
  assert.equal(new Set(models.map((model) => model.id)).size, models.length);
});

test("every Claude model routes to the Messages wire format", () => {
  for (const model of models) {
    if (model.id.startsWith("claude-")) {
      assert.equal(model.targetFormat, "claude", model.id);
    }
  }
});
