import type { RegistryEntry } from "../../shared.ts";

/**
 * Google AI Ultra — the Hermes desktop client's Google access.
 *
 * Ultra tokens only answer on the Interactions endpoint with bare model ids, so
 * this provider speaks OpenAI in/out through its own executor instead of the
 * gemini `generateContent` surface. Sign-in and refresh live in
 * `src/lib/oauth/providers/googleAiUltra.ts` and
 * `open-sse/services/googleAiUltraAuth.ts`.
 */
export const googleAiUltraProvider: RegistryEntry = {
  id: "google-ai-ultra",
  alias: "gau",
  format: "openai",
  executor: "google-ai-ultra",
  baseUrl: "https://generativelanguage.googleapis.com/v1beta/interactions:createPerUserQuota",
  authType: "oauth",
  authHeader: "bearer",
  defaultContextLength: 1048576,
  models: [
    {
      id: "gemini-4-hydrogen",
      name: "Gemini 4 Hydrogen",
      toolCalling: true,
      supportsVision: true,
    },
    {
      id: "gemini-4-carbon",
      name: "Gemini 4 Carbon",
      toolCalling: true,
      supportsVision: true,
    },
    {
      id: "gemini-4-neon",
      name: "Gemini 4 Neon",
      toolCalling: true,
      supportsVision: true,
    },
  ],
};
