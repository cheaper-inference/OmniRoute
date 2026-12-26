import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.umodelverse.ai/v1";

export const modelverseProvider = buildOpenAiCompatibleRegistryEntry({
  id: "modelverse",
  alias: "modelverse",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
