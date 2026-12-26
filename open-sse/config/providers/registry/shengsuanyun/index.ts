import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://router.shengsuanyun.com/api/v1";

export const shengsuanyunProvider = buildOpenAiCompatibleRegistryEntry({
  id: "shengsuanyun",
  alias: "shengsuanyun",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
