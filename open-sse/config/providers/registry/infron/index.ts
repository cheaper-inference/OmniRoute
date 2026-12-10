import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://llm.onerouter.pro/v1";

export const infronProvider = buildOpenAiCompatibleRegistryEntry({
  id: "infron",
  alias: "infron",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
