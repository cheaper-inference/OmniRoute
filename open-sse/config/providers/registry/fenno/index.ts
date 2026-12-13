import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const fennoProvider = buildOpenAiCompatibleRegistryEntry({
  id: "fenno",
  alias: "fenno",
  baseUrl: "https://api.fenno.ai/v1/chat/completions",
  modelsUrl: "https://api.fenno.ai/v1/models",
  models: [],
  passthroughModels: true,
});
