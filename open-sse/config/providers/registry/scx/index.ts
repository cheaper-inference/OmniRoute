import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.scx.ai/v1";

export const scxProvider = buildOpenAiCompatibleRegistryEntry({
  id: "scx",
  alias: "scx",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
