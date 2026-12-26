import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.apertis.ai/v1";

export const apertisProvider = buildOpenAiCompatibleRegistryEntry({
  id: "apertis",
  alias: "apertis",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
