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

function model(id: string, name: string, contextLength = 1000000): RegistryModel {
  return {
    id,
    name,
    contextLength,
    maxOutputTokens: 8192,
    toolCalling: true,
    supportsVision: false,
    supportsReasoning: true,
    supportedThinkingEfforts: EFFORTS,
    supportsXHighEffort: true,
    requiresProviderPrefix: true,
  };
}

/**
 * OakLM (https://oaklm.com) — pay-as-you-go API for DeepSeek, GLM, Qwen and Nemotron models.
 * OpenAI-compatible `/v1`, text only.
 *
 * `GET https://api.oaklm.com/v1/models` needs the API key (401 without one), so `modelsUrl` drives
 * dashboard discovery once a key is saved. The seed is the full list on sale on 2026-12-24.
 *
 * Every model returns at most 8,192 output tokens per reply and the API lowers a higher request to that.
 * PROVIDER_MAX_TOKENS does the same here, so a client sees the limit that really applies.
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
    model("deepseek-flash-4.1-cyber", "DeepSeek Flash 4.1 Cyber"),
    model("glm-5.3-flash-cyber", "GLM 5.3 Flash Cyber"),
    model("deepseek-v4.1-flash-1214", "DeepSeek V4.1 Flash 1214"),
    model("deepseek-v4-pro-0813", "DeepSeek V4 Pro 0813"),
    model("glm-5.3", "GLM 5.3"),
    model("qwen3.8-flash", "Qwen3.8 Flash"),
    {
      ...model("nemotron-3-super-120b", "Nemotron 3 Super 120B", 262144),
      supportsReasoning: false,
      supportedThinkingEfforts: undefined,
      supportsXHighEffort: undefined,
    },
  ],
  passthroughModels: true,
  manualRoutingOnly: true,
});
