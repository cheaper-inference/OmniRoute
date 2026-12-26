import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://cloud.infini-ai.com/maas/v1";

export const infiniAiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "infini-ai",
  alias: "infini-ai",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
