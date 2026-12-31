import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

/**
 * PopNow — Unified OpenAI-compatible AI API (https://popnow.ai).
 *
 * Serves frontier chat models (Claude 5.5 Opus/Sonnet, GPT-6.1 Sol,
 * Gemini 4 Argon, DeepSeek V4/V4.1, Kimi K3/K3.1) alongside image, video,
 * music, and speech models billed pay-as-you-go in USD from one API key
 * (`POPNOW_API_KEY`). Live catalog and USD rates are published at
 * `https://popnow.ai/docs/chat` and `GET https://api.popnow.ai/v1/models`
 * (verified 2026-12-27) — the seed below is the offline fallback when live
 * discovery fails.
 */
export const popnowProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "popnow",
  alias: "popnow",
  baseUrl: "https://api.popnow.ai/v1/chat/completions",
  defaultContextLength: 128000,
  passthroughModels: true,
  models: [
    {
      id: "anthropic/claude-sonnet-5.5/chat",
      name: "Claude Sonnet 5.5",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1000000,
      maxOutputTokens: 128000,
    },
    {
      id: "anthropic/claude-opus-5.5/chat",
      name: "Claude Opus 5.5",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1000000,
      maxOutputTokens: 128000,
    },
    {
      id: "openai/gpt-6.1-sol/chat",
      name: "GPT-6.1 Sol",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1050000,
      maxOutputTokens: 128000,
    },
    {
      id: "google/gemini-4-argon/chat",
      name: "Gemini 4 Argon",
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
      maxOutputTokens: 393216,
    },
    {
      id: "deepseek/v4.1-flash/chat",
      name: "DeepSeek V4.1 Flash",
      toolCalling: true,
      supportsVision: false,
      contextLength: 1048576,
      maxOutputTokens: 131072,
    },
    {
      id: "deepseek/v4-flash/chat",
      name: "DeepSeek V4 Flash",
      toolCalling: true,
      supportsVision: false,
      contextLength: 1048576,
      maxOutputTokens: 65536,
    },
    {
      id: "moonshot/kimi-k3.1-pro/chat",
      name: "Kimi K3.1 Pro",
      toolCalling: true,
      supportsVision: true,
      contextLength: 262144,
      maxOutputTokens: 65536,
    },
    {
      id: "moonshot/kimi-k3/chat",
      name: "Kimi K3",
      toolCalling: true,
      supportsVision: true,
      contextLength: 262144,
      maxOutputTokens: 65536,
    },
  ].map((model) => ({ ...model, requiresProviderPrefix: true })),
});
