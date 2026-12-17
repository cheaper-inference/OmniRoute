import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.cortecs.ai/v1";

export const cortecsProvider = buildOpenAiCompatibleRegistryEntry({
  id: "cortecs",
  alias: "cortecs",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
