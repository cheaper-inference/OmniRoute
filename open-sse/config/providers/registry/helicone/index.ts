import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://ai-gateway.helicone.ai/v1";

export const heliconeProvider = buildOpenAiCompatibleRegistryEntry({
  id: "helicone",
  alias: "helicone",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
