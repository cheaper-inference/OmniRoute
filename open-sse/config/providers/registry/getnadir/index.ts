import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.getnadir.com/v1";

export const getNadirProvider = buildOpenAiCompatibleRegistryEntry({
  id: "getnadir",
  alias: "getnadir",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  billsPerRequest: true,
  models: [],
});
