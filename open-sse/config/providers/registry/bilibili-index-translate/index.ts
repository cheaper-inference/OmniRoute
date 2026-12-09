import type { RegistryEntry } from "../../shared.ts";

const API_ROOT = "https://index-translate.bilibili.com/v1";

// Context and output limits come from GET https://index-translate.bilibili.com/v1/models
// (checked 2026-12-07): context_length and max_output_tokens per model.
export const bilibiliIndexTranslateProvider: RegistryEntry = {
  id: "bilibili-index-translate",
  alias: "bilibili-index-translate",
  format: "openai",
  executor: "default",
  authType: "none",
  authHeader: "none",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [
    {
      id: "Index-Translate-35B-A3B",
      name: "Index-Translate-35B-A3B",
      requiresProviderPrefix: true,
      contextLength: 24_576,
      maxOutputTokens: 4096,
    },
    {
      id: "Index-Translate-9B",
      name: "Index-Translate-9B",
      requiresProviderPrefix: true,
      contextLength: 32_768,
      maxOutputTokens: 4096,
    },
    {
      id: "Index-Translate-2B",
      name: "Index-Translate-2B",
      requiresProviderPrefix: true,
      contextLength: 32_768,
      maxOutputTokens: 4096,
    },
  ],
};
