import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const alltokensProvider = buildOpenAiCompatibleRegistryEntry({
  id: "alltokens",
  alias: "alltokens",
  baseUrl: "https://api.alltokens.cc/v1/chat/completions",
  modelsUrl: "https://api.alltokens.cc/v1/models",
  models: [],
  passthroughModels: true,
});
