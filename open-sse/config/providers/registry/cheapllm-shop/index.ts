import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const cheapllmShopProvider = buildOpenAiCompatibleRegistryEntry({
  id: "cheapllm-shop",
  alias: "cheapllm-shop",
  baseUrl: "https://cheapllm.shop/v1/chat/completions",
  modelsUrl: "https://cheapllm.shop/v1/models",
  models: [],
  passthroughModels: true,
});
