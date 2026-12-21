import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.pipellm.ai/v1";

export const pipeLlmProvider = buildOpenAiCompatibleRegistryEntry({
  id: "pipellm",
  alias: "pipellm",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
