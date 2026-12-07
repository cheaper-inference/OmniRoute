import type { RegistryEntry } from "../../shared.ts";

const API_ROOT = "https://index-translate.bilibili.com/v1";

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
    },
    { id: "Index-Translate-9B", name: "Index-Translate-9B", requiresProviderPrefix: true },
    { id: "Index-Translate-2B", name: "Index-Translate-2B", requiresProviderPrefix: true },
  ],
};
