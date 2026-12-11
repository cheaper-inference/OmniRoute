import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.thegrid.ai/v1";

export const theGridProvider = buildOpenAiCompatibleRegistryEntry({
  id: "the-grid",
  alias: "the-grid",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
