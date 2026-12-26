import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.neosantara.xyz/v1";

export const neosantaraProvider = buildOpenAiCompatibleRegistryEntry({
  id: "neosantara",
  alias: "neosantara",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
