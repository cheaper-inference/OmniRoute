import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.libertai.io/v1";

export const libertaiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "libertai",
  alias: "libertai",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
