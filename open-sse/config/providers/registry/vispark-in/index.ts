import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.lab.vispark.in/v1";

export const visparkInProvider = buildOpenAiCompatibleRegistryEntry({
  id: "vispark-in",
  alias: "vispark-in",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
