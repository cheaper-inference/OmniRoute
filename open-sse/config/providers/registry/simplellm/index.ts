import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.simplellm.eu/v1";

export const simplellmProvider = buildOpenAiCompatibleRegistryEntry({
  id: "simplellm",
  alias: "simplellm",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
