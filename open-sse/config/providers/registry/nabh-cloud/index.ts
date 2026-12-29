import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.nabh.cloud/v1";

export const nabhCloudProvider = buildOpenAiCompatibleRegistryEntry({
  id: "nabh-cloud",
  alias: "nabh-cloud",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [{ id: "gpt-oss-20b", name: "GPT OSS 20B" }],
});
