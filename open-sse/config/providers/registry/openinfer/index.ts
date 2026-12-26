import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://platform.openinfer.io/v1";

export const openInferProvider = buildOpenAiCompatibleRegistryEntry({
  id: "openinfer",
  alias: "openinfer",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
