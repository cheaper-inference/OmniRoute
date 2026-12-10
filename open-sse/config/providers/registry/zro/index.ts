import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://zro.moonmath.ai/v1";

export const zroProvider = buildOpenAiCompatibleRegistryEntry({
  id: "zro",
  alias: "zro",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
