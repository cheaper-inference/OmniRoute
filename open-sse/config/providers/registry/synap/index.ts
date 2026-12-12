import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://synap402.com/v1";

export const synapProvider = buildOpenAiCompatibleRegistryEntry({
  id: "synap",
  alias: "synap",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
