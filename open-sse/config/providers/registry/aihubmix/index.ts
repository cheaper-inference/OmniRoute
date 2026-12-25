import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://aihubmix.com/v1";

export const aihubmixProvider = buildOpenAiCompatibleRegistryEntry({
  id: "aihubmix",
  alias: "aihubmix",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
