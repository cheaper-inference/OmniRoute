import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const siliconflowCnProvider = buildOpenAiCompatibleRegistryEntry({
  id: "siliconflow-cn",
  alias: "siliconflow-cn",
  baseUrl: "https://api.siliconflow.cn/v1/chat/completions",
  modelsUrl: "https://api.siliconflow.cn/v1/models",
  models: [],
  passthroughModels: true,
});
