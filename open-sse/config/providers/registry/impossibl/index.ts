import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.impossibl.com/v1";

export const impossiblProvider = buildOpenAiCompatibleRegistryEntry({
  id: "impossibl",
  alias: "impossibl",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
