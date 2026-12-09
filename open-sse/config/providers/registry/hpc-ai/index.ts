import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.hpc-ai.com/inference/v1";

export const hpcAiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "hpc-ai",
  alias: "hpc-ai",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
