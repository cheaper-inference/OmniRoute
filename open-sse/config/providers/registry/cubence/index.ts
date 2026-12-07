import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const cubenceProvider = buildOpenAiCompatibleRegistryEntry({
  id: "cubence",
  alias: "cubence",
  baseUrl: "https://api-lb.cubence.ai/v1/chat/completions",
  modelsUrl: "https://api-lb.cubence.ai/v1/models",
  models: [],
  passthroughModels: true,
});
