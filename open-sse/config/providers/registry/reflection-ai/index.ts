import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.reflection.ai/openai/v1";

export const reflectionAiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "reflection-ai",
  alias: "reflection-ai",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
