import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const api88Provider = buildOpenAiCompatibleRegistryEntry({
  id: "88api",
  alias: "88api",
  baseUrl: "https://api.88api.ai/v1/chat/completions",
  modelsUrl: "https://api.88api.ai/v1/models",
  models: [],
  passthroughModels: true,
});
