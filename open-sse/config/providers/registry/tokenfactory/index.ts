import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.tokenfactory.cn/v1";

export const tokenFactoryProvider = buildOpenAiCompatibleRegistryEntry({
  id: "tokenfactory",
  alias: "tokenfactory",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
