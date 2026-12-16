import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.clfaigateway.dev/v1";

export const clfAiGatewayProvider = buildOpenAiCompatibleRegistryEntry({
  id: "clfaigateway",
  alias: "clfaigateway",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
