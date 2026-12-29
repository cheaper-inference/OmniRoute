import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.parasail.io/v1";

export const parasailProvider = buildOpenAiCompatibleRegistryEntry({
  id: "parasail",
  alias: "parasail",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
