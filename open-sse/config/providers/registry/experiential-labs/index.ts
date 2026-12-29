import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.experientiallabs.ai/v1";

export const experientialLabsProvider = buildOpenAiCompatibleRegistryEntry({
  id: "experiential-labs",
  alias: "experiential-labs",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
