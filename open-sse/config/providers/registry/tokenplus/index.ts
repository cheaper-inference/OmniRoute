import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.tokenplus.cn/v1";

export const tokenPlusProvider = buildOpenAiCompatibleRegistryEntry({
  id: "tokenplus",
  alias: "tokenplus",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
