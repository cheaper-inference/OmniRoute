import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

/**
 * SparkRay — Unified OpenAI-compatible AI API (https://sparkray.ai).
 *
 * Serves 70+ live chat models (Claude 5.6/5.5, GPT 6.3/6.2/6, Gemini 4/3.8,
 * DeepSeek V4/V4.1, GLM 5.4/5.3, Grok 4.7, Kimi K3.1, MiniMax M4, Mistral,
 * Qwen4) billed pay-as-you-go in USD from a single API key (`SPARKRAY_API_KEY`).
 * Live catalog & USD rates published at `https://sparkray.ai/api/agent` and
 * `GET https://api.sparkray.ai/v1/models` (verified 2026-12-26) — the seed
 * below is the offline fallback when the live fetch fails.
 */
export const sparkrayProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "sparkray",
  alias: "sparkray",
  baseUrl: "https://api.sparkray.ai/v1/chat/completions",
  defaultContextLength: 128000,
  passthroughModels: true,
  models: [
    {
      id: "anthropic/claude-sonnet-5.6/chat",
      name: "Claude Sonnet 5.6",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1000000,
      maxOutputTokens: 128000,
    },
    {
      id: "anthropic/claude-opus-5.6/chat",
      name: "Claude Opus 5.6",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1000000,
      maxOutputTokens: 128000,
    },
    {
      id: "anthropic/claude-haiku-5.5/chat",
      name: "Claude Haiku 5.5",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1000000,
      maxOutputTokens: 64000,
    },
    {
      id: "openai/gpt-6.3-astra/chat",
      name: "GPT 6.3 Astra",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1050000,
      maxOutputTokens: 128000,
    },
    {
      id: "openai/gpt-6.2-sol/chat",
      name: "GPT 6.2 Sol",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1050000,
      maxOutputTokens: 128000,
    },
    {
      id: "google/gemini-4-neon/chat",
      name: "Gemini 4 Neon",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1048576,
      maxOutputTokens: 65536,
    },
    {
      id: "deepseek/v4-pro/chat",
      name: "DeepSeek V4 Pro",
      toolCalling: true,
      supportsVision: false,
      contextLength: 1048576,
      maxOutputTokens: 384000,
    },
    {
      id: "deepseek/v4.1-flash/chat",
      name: "DeepSeek V4.1 Flash",
      toolCalling: true,
      supportsVision: false,
      contextLength: 1048576,
      maxOutputTokens: 384000,
    },
    {
      id: "zai/glm-5.4/chat",
      name: "GLM 5.4",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1000000,
      maxOutputTokens: 131072,
    },
    {
      id: "xai/grok-4.7/chat",
      name: "Grok 4.7",
      toolCalling: true,
      supportsVision: true,
      contextLength: 500000,
      maxOutputTokens: 225000,
    },
  ].map((model) => ({ ...model, requiresProviderPrefix: true })),
});
