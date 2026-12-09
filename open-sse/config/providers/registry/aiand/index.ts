import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.aiand.com/v1";

export const aiandProvider = buildOpenAiCompatibleRegistryEntry({
  id: "aiand",
  alias: "aiand",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
