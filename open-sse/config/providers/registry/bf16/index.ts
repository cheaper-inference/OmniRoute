import type { RegistryEntry, RegistryModel } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry, getAnthropicCompatHeaders } from "../../shared.ts";

const API_ROOT = "https://api.bf16.ai/v1";

/**
 * Offline fallback seed from GET https://api.bf16.ai/v1/models (checked 2026-12-08).
 * Live discovery remains authoritative via `modelsUrl` and `passthroughModels: true`.
 * All entries require the `bf16/` provider prefix so bare model IDs never shadow other providers.
 */
const BF16_SEED_MODELS: RegistryModel[] = (
  [
    {
      id: "bf16/auto",
      name: "Smart Router (Balanced)",
      contextLength: 1_048_576,
      maxOutputTokens: 65_536,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "bf16/auto:fast",
      name: "Smart Router (Fast)",
      contextLength: 1_048_576,
      maxOutputTokens: 65_536,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "bf16/auto:coding",
      name: "Smart Router (Coding)",
      contextLength: 1_048_576,
      maxOutputTokens: 65_536,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "bf16/auto:reasoning",
      name: "Smart Router (Reasoning)",
      contextLength: 1_048_576,
      maxOutputTokens: 65_536,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "bf16/deepseek-v4.1-flash-1017-exl3-2.5bpw",
      name: "DeepSeek V4.1 Flash 1017 EXL3 2.5bpw (bf16)",
      contextLength: 1_048_576,
      maxOutputTokens: 65_536,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "deepseek/deepseek-v4.1-flash-uncensored",
      name: "DeepSeek V4.1 Flash (Uncensored)",
      contextLength: 1_048_576,
      maxOutputTokens: 130_000,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "deepseek/deepseek-v4.1-flash-uncensored-fast",
      name: "DeepSeek V4.1 Flash (Uncensored Fast)",
      contextLength: 1_048_576,
      maxOutputTokens: 130_000,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "moonshotai/kimi-k3.1-pro-uncensored",
      name: "Kimi K3.1 Pro (Uncensored)",
      contextLength: 1_048_576,
      maxOutputTokens: 131_072,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "qwen/qwen4-35b-a3b-uncensored",
      name: "Qwen4 35B-A3B (Uncensored)",
      contextLength: 1_048_576,
      maxOutputTokens: 131_072,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "zai-org/glm-5.3-flash-uncensored",
      name: "GLM-5.3 Flash Vision (Uncensored)",
      contextLength: 1_048_576,
      maxOutputTokens: 131_072,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "zai-org/glm-5.3-uncensored",
      name: "GLM-5.3 Flagship (Uncensored)",
      contextLength: 1_048_576,
      maxOutputTokens: 131_072,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: false,
    },
  ] satisfies Omit<RegistryModel, "requiresProviderPrefix">[]
).map((model) => ({ ...model, requiresProviderPrefix: true }));

/**
 * bf16.ai (https://bf16.ai) — prepaid API gateway for open-weight models.
 * Note: "bf16" is the provider brand name, not a numeric precision claim.
 *
 * Exposes OpenAI Chat Completions (/v1/chat/completions), OpenAI Responses (/v1/responses),
 * native Anthropic Messages (/v1/messages), and a keyless model list (GET /v1/models).
 * Key validation targets the authenticated GET /v1/me endpoint (401 when missing or invalid).
 */
export const bf16Provider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "bf16",
  alias: "bf16",
  baseUrl: `${API_ROOT}/chat/completions`,
  responsesBaseUrl: `${API_ROOT}/responses`,
  modelsUrl: `${API_ROOT}/models`,
  testKeyModelsUrl: `${API_ROOT}/me`,
  defaultContextLength: 1_048_576,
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
  models: BF16_SEED_MODELS,
});
