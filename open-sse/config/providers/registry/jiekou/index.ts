import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.jiekou.ai/openai/v1";

export const jieKouProvider = buildOpenAiCompatibleRegistryEntry({
  id: "jiekou",
  alias: "jiekou",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
