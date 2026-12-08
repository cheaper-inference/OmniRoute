import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const dmxapiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "dmxapi",
  alias: "dmxapi",
  baseUrl: "https://www.dmxapi.cn/v1/chat/completions",
  modelsUrl: "https://www.dmxapi.cn/v1/models",
  models: [],
  passthroughModels: true,
});
