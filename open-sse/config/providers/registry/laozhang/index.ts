import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const laozhangProvider = buildOpenAiCompatibleRegistryEntry({
  id: "laozhang",
  alias: "lz",
  baseUrl: "https://api.laozhang.ai/v1/chat/completions",
  modelsUrl: "https://api.laozhang.ai/v1/models",
  models: [],
  passthroughModels: true,
});
