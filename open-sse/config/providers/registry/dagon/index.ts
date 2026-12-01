import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry, getAnthropicCompatHeaders } from "../../shared.ts";

/**
 * Dagon Inference — OpenAI- and Anthropic-compatible gateway (https://inference.dagon.so).
 *
 * The default protocol is OpenAI Chat Completions with a Bearer key. The same host also
 * serves `/v1/responses` and the Anthropic Messages API on `/v1/messages`, which accepts the
 * key as `x-api-key`; both are declared as alternates so a connection can pick one through
 * `providerSpecificData.targetFormat`. `Anthropic-Version` is scoped to the Claude alternate
 * (the hcnsec arrangement) because `default.ts` only defaults it for `anthropic-compatible-*`
 * provider ids.
 *
 * `GET /v1/models` is public (200 for any or no key) and lists every model with its context
 * window, maximum output tokens, input modalities and supported endpoints, so it serves
 * discovery but cannot tell a valid key from an invalid one. Key checks use the authenticated
 * `GET /v1/key` instead (200 = valid, 401 = invalid). The fallback catalog below copies the
 * non-deprecated entries of the models list; live discovery replaces it once a key is connected.
 * Not every model is served on `/v1/messages`: the live catalog's `endpoints` field says which.
 * Every id requires the provider prefix because several of them reuse other vendors' model
 * names (`glm-5.3-flash`, `kimi-k3.1-pro`, `deepseek-v4.1-flash`, `minimax-m3.1-flash`).
 */
const API_BASE_URL = "https://inference.dagon.so/v1";

const LONG_CONTEXT = 1048576;
const MAX_OUTPUT = 65536;

export const dagonProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "dagon",
  alias: "dagon",
  baseUrl: `${API_BASE_URL}/chat/completions`,
  modelsUrl: `${API_BASE_URL}/models`,
  testKeyModelsUrl: `${API_BASE_URL}/key`,
  responsesBaseUrl: `${API_BASE_URL}/responses`,
  passthroughModels: true,
  alternateFormats: [
    {
      format: "claude",
      baseUrl: `${API_BASE_URL}/messages`,
      authHeader: "x-api-key",
      headers: getAnthropicCompatHeaders(),
      label: "Anthropic-compatible",
    },
    {
      format: "openai-responses",
      baseUrl: `${API_BASE_URL}/responses`,
      authHeader: "bearer",
      label: "OpenAI Responses",
    },
  ],
  models: [
    {
      id: "abliterated-model",
      name: "Abliterated Model",
      contextLength: 262144,
      supportsVision: true,
    },
    {
      id: "abliterated-model-large-flash",
      name: "Abliterated Model Large Flash",
      contextLength: LONG_CONTEXT,
      supportsVision: true,
    },
    {
      id: "abliterated-model-large-v2",
      name: "Abliterated Model Large v2",
      contextLength: 1000000,
    },
    { id: "glm-5.3-abliterated", name: "GLM-5.3 Abliterated", contextLength: LONG_CONTEXT },
    {
      id: "glm-5.3-flash-abliterated",
      name: "GLM-5.3 Flash Abliterated",
      contextLength: LONG_CONTEXT,
    },
    {
      id: "deepseek-v4.1-flash-abliterated",
      name: "DeepSeek V4.1 Flash Abliterated",
      contextLength: LONG_CONTEXT,
    },
    {
      id: "deepseek-v4.1-flash-fast",
      name: "DeepSeek V4.1 Flash Fast",
      contextLength: LONG_CONTEXT,
      supportsVision: true,
    },
    {
      id: "minimax-m3.1-flash",
      name: "MiniMax M3.1 Flash",
      contextLength: LONG_CONTEXT,
      supportsVision: true,
    },
    {
      id: "kimi-k3.1-pro",
      name: "Kimi K3.1 Pro",
      contextLength: LONG_CONTEXT,
      supportsVision: true,
    },
    {
      id: "glm-5.3-flash",
      name: "GLM-5.3 Flash",
      contextLength: LONG_CONTEXT,
      supportsVision: true,
    },
    {
      id: "kimi-k3.1-pro-abliterated",
      name: "Kimi K3.1 Pro Abliterated",
      contextLength: LONG_CONTEXT,
      supportsVision: true,
    },
    { id: "hy4", name: "HY4", contextLength: LONG_CONTEXT, supportsVision: true },
    {
      id: "deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      contextLength: LONG_CONTEXT,
      supportsVision: true,
    },
    {
      id: "arcium-blackthorn/qwen3.8-27b-bllm",
      name: "Arcium Blackthorn Qwen3.8 27B",
      contextLength: 32768,
      maxOutputTokens: 32768,
    },
    {
      id: "inkling-2-mini-uncensored",
      name: "Inkling 2 Mini Uncensored",
      contextLength: 262144,
      supportsVision: true,
    },
  ].map((model) => ({
    maxOutputTokens: MAX_OUTPUT,
    ...model,
    requiresProviderPrefix: true,
  })),
});
