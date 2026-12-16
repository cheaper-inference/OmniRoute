import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.bee.heossi.com/bee/v1";

export const beeHeossiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "bee-heossi",
  alias: "bee-heossi",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
