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
  id: "google-ai-ultra-hermes",
  alias: "gau",
  format: "openai",
  executor: "google-ai-ultra-hermes",
  baseUrl: "https://generativelanguage.googleapis.com/v1beta/interactions:createPerUserQuota",
  authType: "oauth",
  authHeader: "bearer",
  defaultContextLength: 1048576,
  // The endpoint serves exactly these ids; its `/models` refuses a user token
  // (403 ACCESS_TOKEN_SCOPE_INSUFFICIENT), and Hermes' own client hardcodes the
  // same list. Ids are bare: the caller's `reasoning_effort` picks the
  // thinking level, and the executor falls back to each model's default.
  models: [
    {
      id: "gemini-4-hydrogen",
      name: "Gemini 4 Hydrogen",
      toolCalling: true,
      supportsVision: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh"],
      supportsXHighEffort: true,
    },
    {
      id: "gemini-4-carbon",
      name: "Gemini 4 Carbon",
      toolCalling: true,
      supportsVision: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high"],
    },
    {
      id: "gemini-4-neon",
      name: "Gemini 4 Neon",
      toolCalling: true,
      supportsVision: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh"],
      supportsXHighEffort: true,
    },
    {
      id: "gemini-3.5-flash-lite",
      name: "Gemini 3.5 Flash-Lite",
      toolCalling: true,
      supportsVision: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["minimal", "low", "medium", "high"],
    },
    {
      id: "gemini-flash-lite-latest",
      name: "Gemini Flash-Lite (Latest)",
      toolCalling: true,
      supportsVision: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["minimal", "low", "medium", "high"],
    },
  ],
};
