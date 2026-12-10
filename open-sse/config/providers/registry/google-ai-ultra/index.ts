import type { RegistryEntry } from "../../shared.ts";
import { buildGeminiGenerateContentUrl } from "../../shared.ts";
import { geminiProvider } from "../gemini/index.ts";

/**
 * Google AI Ultra — the Hermes desktop client's Google access.
 *
 * Same upstream surface and models as `gemini`, but authenticated with the
 * account's AI Ultra OAuth token (Bearer) instead of an AI Studio API key.
 * Sign-in and refresh live in `src/lib/oauth/providers/googleAiUltra.ts` and
 * `open-sse/services/googleAiUltraAuth.ts`.
 */
export const googleAiUltraProvider: RegistryEntry = {
  id: "google-ai-ultra",
  alias: "gau",
  format: "gemini",
  executor: "default",
  baseUrl: "https://generativelanguage.googleapis.com/v1beta/models",
  urlBuilder: buildGeminiGenerateContentUrl,
  authType: "oauth",
  authHeader: "bearer",
  defaultContextLength: 1048576,
  models: geminiProvider.models,
};
