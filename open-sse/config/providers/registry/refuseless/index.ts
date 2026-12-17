import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const refuselessProvider = buildOpenAiCompatibleRegistryEntry({
  id: "refuseless",
  alias: "refuseless",
  baseUrl: "https://api.refuseless.com/v1/chat/completions",
  modelsUrl: "https://api.refuseless.com/v1/models",
  models: [],
  passthroughModels: true,
});
