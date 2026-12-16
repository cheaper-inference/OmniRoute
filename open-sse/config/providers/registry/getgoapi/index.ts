import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const getgoapiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "getgoapi",
  alias: "ggo",
  baseUrl: "https://getgoapi.com/v1/chat/completions",
  modelsUrl: "https://getgoapi.com/v1/models",
  models: [],
  passthroughModels: true,
});
