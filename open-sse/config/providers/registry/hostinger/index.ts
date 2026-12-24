import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://router.hostinger.com/v1";

export const hostingerProvider = buildOpenAiCompatibleRegistryEntry({
  id: "hostinger",
  alias: "hostinger",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
