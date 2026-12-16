import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://discovery-api.intern-ai.org.cn/v1";

export const atriaAsiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "atria-asi",
  alias: "atria-asi",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [{ id: "Atria-Dawn", name: "Atria Dawn" }],
});
