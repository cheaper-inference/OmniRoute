import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.therouter.ai/v1";

export const theRouterProvider = buildOpenAiCompatibleRegistryEntry({
  id: "therouter",
  alias: "therouter",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
