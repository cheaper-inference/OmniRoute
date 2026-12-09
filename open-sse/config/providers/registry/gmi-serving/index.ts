import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.gmi-serving.com/v1";

export const gmiServingProvider = buildOpenAiCompatibleRegistryEntry({
  id: "gmi-serving",
  alias: "gmi-serving",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
