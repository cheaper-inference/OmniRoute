import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const plugskyProvider = buildOpenAiCompatibleRegistryEntry({
  id: "plugsky",
  alias: "plugsky",
  baseUrl: "https://api.plugsky.com/v1/chat/completions",
  modelsUrl: "https://api.plugsky.com/v1/models",
  models: [],
  passthroughModels: true,
});
