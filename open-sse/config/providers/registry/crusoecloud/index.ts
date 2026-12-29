import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.inference.crusoecloud.com/v1";

export const crusoecloudProvider = buildOpenAiCompatibleRegistryEntry({
  id: "crusoecloud",
  alias: "crusoecloud",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
