import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const aicodewithProvider = buildOpenAiCompatibleRegistryEntry({
  id: "aicodewith",
  alias: "aicodewith",
  baseUrl: "https://api.aicodewith.ai/v1/chat/completions",
  modelsUrl: "https://api.aicodewith.ai/v1/models",
  models: [],
  passthroughModels: true,
});
