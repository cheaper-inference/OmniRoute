import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://composite.lucidity.sh/v1";

export const lucidityProvider = buildOpenAiCompatibleRegistryEntry({
  id: "lucidity",
  alias: "lucidity",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
