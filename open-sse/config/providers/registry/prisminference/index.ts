import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.prisminference.com/v1";

export const prismInferenceProvider = buildOpenAiCompatibleRegistryEntry({
  id: "prisminference",
  alias: "prisminference",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
