import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.router9.com/v1";

export const router9Provider = buildOpenAiCompatibleRegistryEntry({
  id: "router9",
  alias: "router9",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
