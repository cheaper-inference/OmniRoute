import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.gonkarouter.io/v1";

export const gonkarouterProvider = buildOpenAiCompatibleRegistryEntry({
  id: "gonkarouter",
  alias: "gonkarouter",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
