import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://inference.coralbricks.ai/v1";

export const coralbricksProvider = buildOpenAiCompatibleRegistryEntry({
  id: "coralbricks",
  alias: "coralbricks",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
