import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://token.moi.matrixorigin.cn/v1";

export const matrixOriginProvider = buildOpenAiCompatibleRegistryEntry({
  id: "matrixorigin",
  alias: "matrixorigin",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
