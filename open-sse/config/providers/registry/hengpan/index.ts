import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const hengpanProvider = buildOpenAiCompatibleRegistryEntry({
  id: "hengpan",
  alias: "hengpan",
  baseUrl: "https://www.hengpanmedia.com/gateway/v1/chat/completions",
  modelsUrl: "https://www.hengpanmedia.com/gateway/v1/models",
  models: [],
  passthroughModels: true,
});
