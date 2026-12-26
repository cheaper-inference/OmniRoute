import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_BASE_URL = "https://droprouter.com/v1";

export const droprouterProvider = buildOpenAiCompatibleRegistryEntry({
  id: "droprouter",
  alias: "droprouter",
  baseUrl: `${API_BASE_URL}/chat/completions`,
  modelsUrl: `${API_BASE_URL}/models`,
  // The model list is public, so keys are checked against a free authenticated endpoint.
  testKeyModelsUrl: `${API_BASE_URL}/key/status`,
  passthroughModels: true,
  // The live catalog is public and changes. These models are the offline fallback.
  models: [
    { id: "deepseek-v4.1-flash", name: "DeepSeek V4.1 Flash" },
    { id: "glm-5.4", name: "GLM-5.4" },
  ],
});
