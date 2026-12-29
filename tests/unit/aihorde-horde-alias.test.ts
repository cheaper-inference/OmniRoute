import assert from "node:assert/strict";
import test from "node:test";

import { PROVIDER_ID_TO_ALIAS } from "../../open-sse/config/providerModels.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { resolveProviderAlias } from "../../open-sse/services/providerAlias.ts";
import { AI_PROVIDERS } from "../../src/shared/constants/providers.ts";

test("resolveProviderAlias maps horde to aihorde", () => {
  assert.equal(resolveProviderAlias("horde"), "aihorde");
});

test("parseModel resolves the horde prefix and preserves the koboldcpp model ID", () => {
  const modelId = "koboldcpp/Llama-3.2-3B-Instruct-Q4_K_M";
  const { provider, model } = parseModel(`horde/${modelId}`);
  assert.deepEqual({ provider, model }, { provider: "aihorde", model: modelId });
});

test("parseModel resolves the horde prefix and preserves the Qwen model ID", () => {
  const modelId = "Qwen/Qwen3.8-Flash-Next";
  const { provider, model } = parseModel(`horde/${modelId}`);
  assert.deepEqual({ provider, model }, { provider: "aihorde", model: modelId });
});

test("parseModel still accepts the canonical aihorde prefix", () => {
  const modelId = "Qwen/Qwen3.8-Flash-Next";
  const { provider, model } = parseModel(`aihorde/${modelId}`);
  assert.deepEqual({ provider, model }, { provider: "aihorde", model: modelId });
});

test("the model catalog keeps aihorde as the provider prefix", () => {
  assert.equal(PROVIDER_ID_TO_ALIAS.aihorde, "aihorde");
});

test("the AI Horde alias from the dashboard catalog resolves to aihorde", () => {
  assert.equal(resolveProviderAlias(AI_PROVIDERS.aihorde.alias), "aihorde");
});
