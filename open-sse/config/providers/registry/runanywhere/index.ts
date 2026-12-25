import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://inference.runanywhere.ai/v1";

export const runanywhereProvider = buildOpenAiCompatibleRegistryEntry({
  id: "runanywhere",
  alias: "runanywhere",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
