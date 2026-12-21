import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const closeaiProxyProvider = buildOpenAiCompatibleRegistryEntry({
  id: "closeai-proxy",
  alias: "closeai-proxy",
  baseUrl: "https://api.openai-proxy.org/v1/chat/completions",
  modelsUrl: "https://api.openai-proxy.org/v1/models",
  models: [],
  passthroughModels: true,
});
