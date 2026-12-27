import type { RegistryEntry } from "../../shared.ts";

/**
 * Nodecode — OpenAI-compatible gateway (https://nodecode.ai).
 *
 * Serves Cyber v1 (`nodecode-cyber-v1`), a security-focused open-weight model
 * (DeepSeek V4.1 Flash 1214 with the refusal direction abliterated): 1,048,576
 * token context, 131,072 max output, tool calls and vision. Live catalog at
 * `GET https://api.nodecode.ai/v1/models` (verified 2026-12-15) — the seed
 * below is the offline fallback when the live fetch fails.
 */
export const nodecodeProvider: RegistryEntry = {
  id: "nodecode",
  alias: "nodecode",
  format: "openai",
  executor: "default",
  baseUrl: "https://api.nodecode.ai/v1/chat/completions",
  authType: "apikey",
  authHeader: "bearer",
  defaultContextLength: 1048576,
  passthroughModels: true,
  models: [
    {
      id: "nodecode-cyber-v1",
      name: "Cyber v1",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1048576,
      maxOutputTokens: 131072,
    },
  ],
};
