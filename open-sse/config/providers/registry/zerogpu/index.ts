import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.herogpu.com/v1";

export const zeroGpuProvider = buildOpenAiCompatibleRegistryEntry({
  id: "zerogpu",
  alias: "zerogpu",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
