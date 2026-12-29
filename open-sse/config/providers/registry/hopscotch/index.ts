import type { RegistryEntry } from "../../shared.ts";

/**
 * Hopscotch: OpenAI-compatible LLM router (https://hopscotchlabs.ai).
 *
 * Bearer API keys from https://platform.hopscotchlabs.ai/keys. Model ids are pinned as
 * `<serving-provider>/<model>` (for example `z-ai/glm-5.3`); a bare id is rejected
 * with 400 `model_id_not_pinned`. The live catalog is `GET /v1/models` (needs the
 * key); the seed below is the offline fallback (verified 2026-12-17). The ids reuse
 * vendor prefixes, so they are reachable only as `hopscotch/<id>` and never shadow
 * a direct vendor provider. This entry covers chat models. Hopscotch also serves
 * `/v1/embeddings`; it has no curated embeddings entry here, so those requests use the
 * generic endpoint derived from `baseUrl`.
 */
export const hopscotchProvider: RegistryEntry = {
  id: "hopscotch",
  alias: "hopscotch",
  format: "openai",
  executor: "default",
  baseUrl: "https://api.hopscotchlabs.ai/v1/chat/completions",
  authType: "apikey",
  authHeader: "bearer",
  defaultContextLength: 128000,
  passthroughModels: true,
  models: [
    {
      id: "z-ai/glm-5.3",
      name: "GLM-5.3",
      requiresProviderPrefix: true,
      toolCalling: true,
      contextLength: 1000000,
      maxOutputTokens: 128000,
    },
    {
      id: "google-aistudio/gemini-4-neon",
      name: "Gemini 4 Neon",
      requiresProviderPrefix: true,
      supportsVision: true,
      contextLength: 1048576,
      maxOutputTokens: 65536,
    },
  ],
};
