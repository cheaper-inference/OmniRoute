import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://genmagic.co/api/v1";

export const genmagicProvider = buildOpenAiCompatibleRegistryEntry({
  id: "genmagic",
  alias: "genmagic",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models?category=text`,
  testKeyModelsUrl: `${API_ROOT}/usage`,
  passthroughModels: true,
  models: [],
});
