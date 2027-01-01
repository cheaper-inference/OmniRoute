import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

// Public OpenAI-shaped list at /v1/models (never deducts credits); see https://runcomputer.id/docs.
const API_ROOT = "https://api.runcomputer.id/v1";

export const runComputerProvider = buildOpenAiCompatibleRegistryEntry({
  id: "runcomputer",
  alias: "runcomputer",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  // /v1/models answers 200 without a key, so it cannot check one. The credits endpoint takes the
  // same Bearer key and answers 401 to a missing, invalid or revoked one (same docs page).
  testKeyModelsUrl: "https://api.runcomputer.id/v1/credits",
  // Same browser-shaped UA the usage fetcher sends: the host's Cloudflare answered error 1010
  // to non-browser agents, so key validation must not probe with a bare fetcher UA either.
  extraHeaders: { "User-Agent": "OmniRoute/1.0 (+https://omniroute.online)" },
  passthroughModels: true,
  models: [],
});
