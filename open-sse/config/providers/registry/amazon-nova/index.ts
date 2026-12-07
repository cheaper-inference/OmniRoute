import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.nova.amazon.com/v1";

export const amazonNovaProvider = buildOpenAiCompatibleRegistryEntry({
  id: "amazon-nova",
  alias: "amazon-nova",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
