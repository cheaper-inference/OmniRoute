import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

// Public OpenAI-shaped list at /v1/models (context_length, max_output_tokens,
// supported_parameters per model); see https://openkodo.ai/docs/api.
const API_ROOT = "https://api.openkodo.ai/v1";

export const openKodoProvider = buildOpenAiCompatibleRegistryEntry({
  id: "openkodo",
  alias: "openkodo",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  // /v1/models answers 200 without a key, so it cannot check one. The usage endpoint takes the
  // same Bearer key and answers 401 to a missing, invalid or revoked one (same docs page).
  testKeyModelsUrl: "https://api.openkodo.ai/api/plugin/usage",
  passthroughModels: true,
  models: [],
});
