import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const aigocodeProvider = buildOpenAiCompatibleRegistryEntry({
  id: "aigocode",
  alias: "aigocode",
  baseUrl: "https://api.aigocode.dev/v1/chat/completions",
  modelsUrl: "https://api.aigocode.dev/v1/models",
  models: [],
  passthroughModels: true,
});
