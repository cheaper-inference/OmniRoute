import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const ifmProvider = buildOpenAiCompatibleRegistryEntry({
  id: "ifm",
  alias: "ifm",
  baseUrl: "https://api.ifm.ai/v1/chat/completions",
  modelsUrl: "https://api.ifm.ai/v1/models",
  models: [],
  passthroughModels: true,
});
