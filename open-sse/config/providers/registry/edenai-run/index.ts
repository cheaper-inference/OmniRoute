import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.edenai.run/v3";

export const edenaiRunProvider = buildOpenAiCompatibleRegistryEntry({
  id: "edenai-run",
  alias: "edenai-run",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
