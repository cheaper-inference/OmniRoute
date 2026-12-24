import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

/**
 * Sidehop (https://sidehop.com) — OpenAI-compatible inference API for open-weight and
 * uncensored models. OpenAI-compatible `/v1` with streaming, tool calling and
 * `response_format` JSON schema.
 *
 * `GET https://api.sidehop.com/v1/models` is public and returns every model with its prices
 * and capabilities, so `modelsUrl` drives dashboard discovery and `passthroughModels` keeps
 * every other id usable. Chat needs the API key (401 without one).
 *
 * Key validation probes `GET /v1/chat/completions` instead of the keyless model list, which
 * answers 200 for any key (as BharatCode does). Measured 2026-12-22: that GET answers 405 for
 * any key, so the shared validator falls through to its chat probe (`max_tokens: 1` on the
 * first seed model), and `POST /v1/chat/completions` answers 401 for a bad key and 200 for a
 * good one.
 *
 * Seed list taken from `GET https://api.sidehop.com/v1/models` on 2026-12-21: every model
 * served on `/v1/chat/completions`. `jev-1.14` is left out because it is served on
 * `/v1/decisions`, not chat. Context windows come from the same list (2026-12-24).
 *
 * That list names no input modalities, only tool calls and streaming, so
 * `minimax-m3.1-flash` is marked text-only until Sidehop documents image input for it.
 *
 * The seed ids are other vendors' models, so Sidehop is reached only by explicit prefix
 * (`sidehop/<model>`): every seed id sets requiresProviderPrefix and the entry is
 * manualRoutingOnly, as modapi does. A bare `glm-5.3` never starts routing here.
 */
export const sidehopProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "sidehop",
  alias: "sidehop",
  baseUrl: "https://api.sidehop.com/v1/chat/completions",
  modelsUrl: "https://api.sidehop.com/v1/models",
  testKeyModelsUrl: "https://api.sidehop.com/v1/chat/completions",
  models: [
    {
      id: "deepseek-v4.1-flash-1214",
      name: "DeepSeek V4.1 Flash (1214)",
      contextLength: 1048576,
      requiresProviderPrefix: true,
    },
    {
      id: "kimi-k3.1-pro",
      name: "Kimi K3.1 Pro",
      contextLength: 1048576,
      requiresProviderPrefix: true,
    },
    {
      id: "deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      contextLength: 1048576,
      requiresProviderPrefix: true,
    },
    {
      id: "deepseek-v4-pro",
      name: "DeepSeek V4 Pro",
      contextLength: 1000000,
      requiresProviderPrefix: true,
    },
    {
      id: "deepseek-v3.2",
      name: "DeepSeek V3.2",
      contextLength: 163840,
      requiresProviderPrefix: true,
    },
    {
      id: "deepseek-v4.1-flash-1017",
      name: "DeepSeek V4.1 Flash (1017)",
      contextLength: 1048576,
      requiresProviderPrefix: true,
    },
    { id: "kimi-k3", name: "Kimi K3", contextLength: 1048576, requiresProviderPrefix: true },
    { id: "glm-5.4", name: "GLM-5.4", contextLength: 1000000, requiresProviderPrefix: true },
    { id: "glm-5.3", name: "GLM-5.3", contextLength: 1048576, requiresProviderPrefix: true },
    {
      id: "glm-5.3-flash",
      name: "GLM-5.3 Flash",
      contextLength: 262144,
      requiresProviderPrefix: true,
    },
    {
      id: "minimax-m3.1-flash",
      name: "MiniMax M3.1 Flash",
      contextLength: 1000000,
      supportsVision: false,
      requiresProviderPrefix: true,
    },
    {
      id: "muse-ember-1.1",
      name: "Muse Ember 1.1",
      contextLength: 1048576,
      requiresProviderPrefix: true,
    },
    {
      id: "mistral-5-flash",
      name: "Mistral 5 Flash",
      contextLength: 1048576,
      requiresProviderPrefix: true,
    },
    {
      id: "muse-glimmer-1.5",
      name: "Muse Glimmer 1.5",
      contextLength: 1048576,
      requiresProviderPrefix: true,
    },
    {
      id: "gpt-oss-120b",
      name: "gpt-oss-120b",
      contextLength: 131072,
      requiresProviderPrefix: true,
    },
    { id: "gpt-oss-20b", name: "gpt-oss-20b", contextLength: 131072, requiresProviderPrefix: true },
    { id: "qwen3.5-9b", name: "Qwen3.5 9B", contextLength: 262144, requiresProviderPrefix: true },
    {
      id: "qwen3-235b-a22b-2507",
      name: "Qwen3 235B A22B (2507)",
      contextLength: 131072,
      requiresProviderPrefix: true,
    },
    {
      id: "qwen4-35b-a3b",
      name: "Qwen4 35B A3B",
      contextLength: 1048576,
      requiresProviderPrefix: true,
    },
    { id: "gemma-4-31b", name: "Gemma 4 31B", contextLength: 262144, requiresProviderPrefix: true },
    {
      id: "gemma-4-26b-a4b",
      name: "Gemma 4 26B A4B",
      contextLength: 262144,
      requiresProviderPrefix: true,
    },
    {
      id: "deepseek-v4.1-flash-uncensored",
      name: "DeepSeek V4.1 Flash Uncensored",
      contextLength: 1048576,
      requiresProviderPrefix: true,
    },
    {
      id: "glm-5.3-flash-uncensored",
      name: "GLM-5.3 Flash Uncensored",
      contextLength: 262144,
      requiresProviderPrefix: true,
    },
    {
      id: "abliterated-large-flash-v2",
      name: "Abliterated Large Flash v2",
      contextLength: 1000000,
      requiresProviderPrefix: true,
    },
    {
      id: "abliterated-large-v2",
      name: "Abliterated Large v2",
      contextLength: 1000000,
      requiresProviderPrefix: true,
    },
    {
      id: "abliterated-large-flash",
      name: "Abliterated Large Flash",
      contextLength: 1000000,
      requiresProviderPrefix: true,
    },
    {
      id: "deepseek-v4.1-flash-1017-uncensored",
      name: "DeepSeek V4.1 Flash (1017) Uncensored",
      contextLength: 1000000,
      requiresProviderPrefix: true,
    },
    {
      id: "qwen3.6-plus-uncensored",
      name: "Qwen3.6 Plus Uncensored",
      contextLength: 1000000,
      requiresProviderPrefix: true,
    },
    {
      id: "gemma-4-26b-a4b-uncensored",
      name: "Gemma 4 26B A4B Uncensored",
      contextLength: 262144,
      requiresProviderPrefix: true,
    },
    {
      id: "glm-4.7-flash-heretic",
      name: "GLM-4.7 Flash Heretic",
      contextLength: 200000,
      requiresProviderPrefix: true,
    },
    {
      id: "venice-uncensored-1.2",
      name: "Venice Uncensored 1.2",
      contextLength: 128000,
      requiresProviderPrefix: true,
    },
    {
      id: "venice-uncensored-role-play",
      name: "Venice Uncensored Role-Play",
      contextLength: 128000,
      requiresProviderPrefix: true,
    },
    {
      id: "kimi-k3.1-pro-abliterated",
      name: "Kimi K3.1 Pro Abliterated",
      contextLength: 1048576,
      requiresProviderPrefix: true,
    },
  ],
  passthroughModels: true,
  manualRoutingOnly: true,
});
