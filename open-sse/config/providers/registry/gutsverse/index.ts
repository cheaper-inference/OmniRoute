import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

/**
 * Guts Verse (https://gutsverse.com): API gateway that passes OpenAI-compatible Chat
 * Completions requests to third-party model providers, with a Bearer API key.
 *
 * `GET /v1/models` is public (200 for any or no key), so it serves discovery but cannot tell a
 * valid key from a wrong one. Key checks use `GET /v1/key`, which needs a key and generates
 * nothing (https://gutsverse.com/docs/api/usage). The list gives prices in USD per token
 * (https://gutsverse.com/docs/models).
 *
 * The seed below is the offline fallback, copied from that list on 2026-12-29. The ids are other
 * vendors' model names, so they need the `gutsverse/` prefix and never catch a bare model id.
 */
const API_BASE_URL = "https://api.gutsverse.com/v1";

export const gutsverseProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "gutsverse",
  alias: "gutsverse",
  baseUrl: `${API_BASE_URL}/chat/completions`,
  modelsUrl: `${API_BASE_URL}/models`,
  testKeyModelsUrl: `${API_BASE_URL}/key`,
  passthroughModels: true,
  manualRoutingOnly: true,
  catalogPricing: "usd-per-token",
  models: [
    {
      id: "deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      contextLength: 1000000,
      maxOutputTokens: 384000,
      supportsVision: true,
    },
    {
      id: "deepseek-v4-pro",
      name: "DeepSeek V4 Pro",
      contextLength: 1048576,
      maxOutputTokens: 393216,
    },
    { id: "glm-5.4", name: "GLM-5.4", contextLength: 1000000, maxOutputTokens: 131072 },
    {
      id: "glm-5.3-flash",
      name: "GLM-5.3 Flash",
      contextLength: 1000000,
      maxOutputTokens: 131072,
      supportsVision: true,
    },
    {
      id: "minimax-m4",
      name: "MiniMax M4",
      contextLength: 1000000,
      maxOutputTokens: 262144,
      supportsVision: true,
    },
  ].map((model) => ({
    ...model,
    toolCalling: true,
    supportsReasoning: true,
    requiresProviderPrefix: true,
  })),
});
