import type { RegistryEntry, RegistryModel } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

// Every level the API accepts for `reasoning_effort` (https://oaklm.com/docs).
const EFFORTS: readonly string[] = [
  "none",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "max",
  "ultra",
];

// `reasoning` is false where the model takes no reasoning effort.
function model(
  id: string,
  name: string,
  contextLength: number,
  maxOutputTokens: number,
  reasoning = true
): RegistryModel {
  return {
    id,
    name,
    contextLength,
    maxOutputTokens,
    toolCalling: true,
    supportsVision: false,
    supportsReasoning: reasoning,
    ...(reasoning && { supportedThinkingEfforts: EFFORTS, supportsXHighEffort: true }),
    requiresProviderPrefix: true,
  };
}

/**
 * OakLM (https://oaklm.com) — API for DeepSeek, GLM, Kimi, Qwen and other text models.
 * OpenAI-compatible `/v1`, text only.
 *
 * `GET https://api.oaklm.com/v1/models` needs the API key (401 without one), so `modelsUrl` drives
 * dashboard discovery once a key is saved. The seed is the full list on sale on 2026-12-28.
 *
 * The longest reply depends on the model (6,144 to 16,384 output tokens), and the API lowers a higher request
 * to that. PROVIDER_MAX_TOKENS holds the highest.
 *
 * Some ids are other vendors' model names, so OakLM is reached only by explicit prefix
 * (`oaklm/<model>`), as modapi and lightning-ai do.
 */
export const oaklmProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "oaklm",
  alias: "oaklm",
  baseUrl: "https://api.oaklm.com/v1/chat/completions",
  modelsUrl: "https://api.oaklm.com/v1/models",
  defaultContextLength: 1000000,
  models: [
    model("deepseek-flash-4.1-cyber", "DeepSeek Flash 4.1 Cyber", 1000000, 16384),
    model("kimi-k3.1-pro-cyber", "Kimi K3.1 Pro Cyber", 1000000, 8192),
    model("glm-5.4", "GLM 5.4", 1000000, 8192),
    model("kimi-k3.2-flash", "Kimi K3.2 Flash", 1000000, 8192),
    model("deepseek-v4.1-flash-1214", "DeepSeek V4.1 Flash 1214", 1000000, 16384),
    model("deepseek-v4-pro-0813", "DeepSeek V4 Pro 0813", 1000000, 8192),
    model("glm-5.3", "GLM 5.3", 1000000, 8192),
    model("glm-5.3-flash", "GLM 5.3 Flash", 1000000, 16384),
    model("qwen3.8-max", "Qwen3.8 Max", 1000000, 8192),
    model("qwen3.8-flash", "Qwen3.8 Flash", 1000000, 8192),
    model("mimo-v2.6-pro", "MiMo V2.6 Pro", 1000000, 8192),
    model("mimo-v2.6-flash", "MiMo V2.6 Flash", 700000, 16384),
    model("nemotron-3-super-120b", "Nemotron 3 Super 120B", 262144, 16384, false),
    model("oak-flash", "Oak Flash", 240000, 8192),
    model("gpt-6.2-sol", "GPT-6.2 Sol", 922000, 6144, false),
    model("gpt-6.1-terra", "GPT-6.1 Terra", 922000, 6144, false),
  ],
  passthroughModels: true,
  manualRoutingOnly: true,
});
