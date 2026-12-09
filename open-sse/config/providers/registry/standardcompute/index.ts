import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.stdcmpt.com/v1";

export const standardcomputeProvider = buildOpenAiCompatibleRegistryEntry({
  id: "standardcompute",
  alias: "standardcompute",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
