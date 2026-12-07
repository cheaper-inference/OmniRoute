import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const rewindProvider = buildOpenAiCompatibleRegistryEntry({
  id: "rewind",
  alias: "rewind",
  baseUrl: "https://api.rewind.ai/v1/chat/completions/",
  modelsUrl: "https://api.rewind.ai/v1/models",
  models: [],
  passthroughModels: true,
});
