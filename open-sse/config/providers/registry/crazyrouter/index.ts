import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const crazyrouterProvider = buildOpenAiCompatibleRegistryEntry({
  id: "crazyrouter",
  alias: "crazyrouter",
  baseUrl: "https://api.crazyrouter.com/v1/chat/completions",
  modelsUrl: "https://api.crazyrouter.com/v1/models",
  models: [],
  passthroughModels: true,
});
