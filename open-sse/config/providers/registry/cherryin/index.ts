import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://open.cherryin.net/v1";

export const cherryinProvider = buildOpenAiCompatibleRegistryEntry({
  id: "cherryin",
  alias: "cherryin",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
