import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.routerplex.com/v1";

export const routerplexProvider = buildOpenAiCompatibleRegistryEntry({
  id: "routerplex",
  alias: "routerplex",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
