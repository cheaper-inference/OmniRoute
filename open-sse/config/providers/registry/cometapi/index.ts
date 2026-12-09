import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.cometapi.com/v1";

export const cometapiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "cometapi",
  alias: "cometapi",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
