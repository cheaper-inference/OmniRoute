import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.compactif.ai/v1";

export const compactifProvider = buildOpenAiCompatibleRegistryEntry({
  id: "compactif",
  alias: "compactif",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
