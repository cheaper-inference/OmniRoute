import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const apimartProvider = buildOpenAiCompatibleRegistryEntry({
  id: "apimart",
  alias: "apimart",
  baseUrl: "https://api.apimart.ai/v1/chat/completions",
  modelsUrl: "https://api.apimart.ai/v1/models",
  models: [],
  passthroughModels: true,
});
