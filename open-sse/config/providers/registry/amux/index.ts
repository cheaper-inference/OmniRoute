import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const amuxProvider = buildOpenAiCompatibleRegistryEntry({
  id: "amux",
  alias: "amux",
  baseUrl: "https://gateway.amux.ai/v1/chat/completions",
  modelsUrl: "https://gateway.amux.ai/v1/models",
  models: [],
  passthroughModels: true,
});
