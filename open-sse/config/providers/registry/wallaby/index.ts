import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.wallabytoken.com/v1";

export const wallabyProvider = buildOpenAiCompatibleRegistryEntry({
  id: "wallaby",
  alias: "wallaby",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
