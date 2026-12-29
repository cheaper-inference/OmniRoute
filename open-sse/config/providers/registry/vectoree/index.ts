import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://vectoree.ai/api/v1";

export const vectoreeProvider = buildOpenAiCompatibleRegistryEntry({
  id: "vectoree",
  alias: "vectoree",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
