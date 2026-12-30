import type { RegistryEntry } from "../../shared.ts";

/**
 * Fluence — OpenAI-compatible inference API (https://inference.fluence.cloud).
 *
 * Serves open-weight and frontier models under their upstream ids (`deepseek/…`,
 * `z-ai/…`, `anthropic/…`). Live catalog at `GET https://api.fluence.cloud/v1/models`
 * (verified 2026-12-21) — the seed below is the offline fallback when the live
 * fetch fails. Prices in that catalog change by the minute, so no static price
 * row is kept.
 */
export const fluenceProvider: RegistryEntry = {
  id: "fluence",
  alias: "fluence",
  format: "openai",
  executor: "default",
  baseUrl: "https://api.fluence.cloud/v1/chat/completions",
  // The model list is public; this route needs a key and generates nothing.
  // https://inference.fluence.cloud/docs#key-limits
  testKeyModelsUrl: "https://api.fluence.cloud/v1/key",
  authType: "apikey",
  authHeader: "bearer",
  passthroughModels: true,
  models: [
    {
      id: "deepseek/deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      toolCalling: true,
      contextLength: 1048576,
      maxOutputTokens: 384000,
    },
    {
      id: "z-ai/glm-5.3-flash",
      name: "GLM 5.3 Flash",
      toolCalling: true,
      contextLength: 1048576,
      maxOutputTokens: 131072,
    },
  ],
};
