import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://tokenflux.dev/v1";

export const tokenFluxProvider = buildOpenAiCompatibleRegistryEntry({
  id: "tokenflux",
  alias: "tokenflux",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
