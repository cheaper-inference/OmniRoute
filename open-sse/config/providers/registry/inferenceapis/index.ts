import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.inferenceapis.com/v1";

export const inferenceApisProvider = buildOpenAiCompatibleRegistryEntry({
  id: "inferenceapis",
  alias: "inferenceapis",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
