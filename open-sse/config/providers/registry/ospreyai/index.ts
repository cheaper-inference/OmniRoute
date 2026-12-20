import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const ospreyaiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "ospreyai",
  alias: "ospreyai",
  baseUrl: "https://open.ospreyai.cn/v1/chat/completions",
  modelsUrl: "https://open.ospreyai.cn/v1/models",
  models: [],
  passthroughModels: true,
});
