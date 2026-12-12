import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://kymaapi.com/v1";

export const kymaapiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "kymaapi",
  alias: "kymaapi",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
