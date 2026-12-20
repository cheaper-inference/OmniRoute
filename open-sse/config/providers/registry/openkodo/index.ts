import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

// Public OpenAI-shaped list at /v1/models (context_length, max_output_tokens,
// supported_parameters per model); see https://openkodo.ai/docs/api.
const API_ROOT = "https://api.openkodo.ai/v1";

export const openKodoProvider = buildOpenAiCompatibleRegistryEntry({
  id: "openkodo",
  alias: "openkodo",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
