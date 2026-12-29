import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const aigc2dProvider = buildOpenAiCompatibleRegistryEntry({
  id: "aigc2d",
  alias: "aigc2d",
  baseUrl: "https://api.aigc2d.com/v1/chat/completions",
  modelsUrl: "https://api.aigc2d.com/v1/models",
  models: [],
  passthroughModels: true,
});
