import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry, getAnthropicCompatHeaders } from "../../shared.ts";

const API_ROOT = "https://api.beatapi.io/v1";

/**
 * BeatAPI (https://beatapi.io) — unified OpenAI-compatible gateway.
 *
 * Exposes OpenAI Chat Completions (/v1/chat/completions), OpenAI Responses (/v1/responses),
 * native Anthropic Messages (/v1/messages), and a public model list (GET /v1/models).
 * Key validation targets the authenticated GET /v1/tasks?limit=1 endpoint (401 when missing/invalid).
 */
export const beatapiProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "beatapi",
  alias: "beatapi",
  baseUrl: `${API_ROOT}/chat/completions`,
  responsesBaseUrl: `${API_ROOT}/responses`,
  modelsUrl: `${API_ROOT}/models`,
  testKeyModelsUrl: `${API_ROOT}/tasks?limit=1`,
  models: [],
  passthroughModels: true,
  alternateFormats: [
    {
      format: "openai-responses",
      baseUrl: `${API_ROOT}/responses`,
      authHeader: "bearer",
      label: "Responses-compatible",
    },
    {
      format: "claude",
      baseUrl: `${API_ROOT}/messages`,
      authHeader: "x-api-key",
      headers: getAnthropicCompatHeaders(),
      preserveThinkingSignatures: true,
      label: "Anthropic-compatible",
    },
  ],
});
