import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const dreampromptingProvider = buildOpenAiCompatibleRegistryEntry({
  id: "dreamprompting",
  alias: "dreamprompting",
  baseUrl: "https://dreamprompting.com/api/v1/chat/completions",
  modelsUrl: "https://dreamprompting.com/api/v1/models",
  models: [],
  passthroughModels: true,
});
