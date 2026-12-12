import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const aicomingTopProvider = buildOpenAiCompatibleRegistryEntry({
  id: "aicoming-top",
  alias: "aicoming-top",
  baseUrl: "https://api.gptcoming.cn/v1/chat/completions",
  modelsUrl: "https://api.gptcoming.cn/v1/models",
  models: [],
  passthroughModels: true,
});
