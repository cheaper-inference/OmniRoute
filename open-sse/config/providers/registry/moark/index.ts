import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.moark.com/v1";

export const moarkProvider = buildOpenAiCompatibleRegistryEntry({
  id: "moark",
  alias: "moark",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
