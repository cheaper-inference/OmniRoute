import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.jiekou.ai/openai/v1";

export const jieKouProvider = buildOpenAiCompatibleRegistryEntry({
  id: "jiekou",
  alias: "jiekou",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  // The public model list returns 200 even with an invalid Bearer token; the billing query
  // ("Query Bills") needs the key.
  testKeyModelsUrl:
    "https://api.jiekou.ai/openapi/v1/billing/bill/list?cycleType=Day&productCategory=llm",
  passthroughModels: true,
  models: [],
});
