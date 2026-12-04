import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const kiosapiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "kiosapi",
  alias: "kiosapi",
  baseUrl: "https://api.kiosapi.id/v1/chat/completions",
  modelsUrl: "https://api.kiosapi.id/v1/models",
  models: [],
  passthroughModels: true,
});
