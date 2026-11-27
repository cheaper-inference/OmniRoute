import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const septorProvider = buildOpenAiCompatibleRegistryEntry({
  id: "septor",
  alias: "septor",
  baseUrl: "https://api.septorlabs.com/v1/chat/completions",
  modelsUrl: "https://api.septorlabs.com/v1/models",
  models: [],
  passthroughModels: true,
});
