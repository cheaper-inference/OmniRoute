import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.munito.ai/inference/v1";

export const munitoProvider = buildOpenAiCompatibleRegistryEntry({
  id: "munito",
  alias: "munito",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
