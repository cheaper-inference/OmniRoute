import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const netwrckProvider = buildOpenAiCompatibleRegistryEntry({
  id: "netwrck",
  alias: "netwrck",
  baseUrl: "https://netwrck.com/v1/chat/completions",
  modelsUrl: "https://netwrck.com/v1/models",
  models: [],
  passthroughModels: true,
});
