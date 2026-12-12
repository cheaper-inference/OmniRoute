import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://serverless.tensormesh.ai/v1";

export const tensormeshProvider = buildOpenAiCompatibleRegistryEntry({
  id: "tensormesh",
  alias: "tensormesh",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
