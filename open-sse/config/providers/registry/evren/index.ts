import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const evrenProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "evren",
  alias: "evren",
  baseUrl: "https://evren-llmapi.ssyz.org.tr/v1/chat/completions",
  responsesBaseUrl: "https://evren-llmapi.ssyz.org.tr/v1/responses",
  modelsUrl: "https://evren-llmapi.ssyz.org.tr/v1/models",
  alternateFormats: [
    {
      format: "openai-responses",
      baseUrl: "https://evren-llmapi.ssyz.org.tr/v1/responses",
      authHeader: "bearer",
      label: "Responses-compatible",
    },
  ],
  // Vision verdicts were exercised live with an image_url chat request; the rest
  // of the catalog is discovered from /v1/models via passthroughModels.
  models: [
    {
      id: "qwen3-vl-30b",
      name: "Qwen3 VL 30B",
      supportsVision: true,
      contextLength: 256000,
      maxOutputTokens: 16000,
      toolCalling: true,
    },
    { id: "gemma-4-31b", name: "Gemma 4 31B", supportsVision: true },
    {
      id: "qwen3.8-flash-next",
      name: "Qwen3.8 Flash Next",
      supportsVision: true,
      contextLength: 256000,
      maxOutputTokens: 16000,
      toolCalling: true,
      supportsReasoning: true,
    },
    {
      id: "deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      supportsVision: true,
      contextLength: 1000000,
      maxOutputTokens: 64000,
      toolCalling: true,
      supportsReasoning: true,
    },
    {
      id: "gemma-4-26b-moe",
      name: "Gemma 4 26B MoE",
      supportsVision: true,
      contextLength: 256000,
      maxOutputTokens: 16000,
      toolCalling: true,
      supportsReasoning: true,
    },
    // Upstream rejects image_url for this model (text-only "Wave 1").
    { id: "glm-5.3", name: "GLM 5.3", supportsVision: false },
  ],
  passthroughModels: true,
});
