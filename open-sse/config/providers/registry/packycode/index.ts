import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const packycodeProvider = buildOpenAiCompatibleRegistryEntry({
  id: "packycode",
  alias: "packycode",
  baseUrl: "https://cf.api.fan/v1/chat/completions",
  modelsUrl: "https://cf.api.fan/v1/models",
  models: [],
  passthroughModels: true,
});
