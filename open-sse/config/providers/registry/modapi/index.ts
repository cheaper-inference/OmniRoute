import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

/**
 * ModAPI (https://modapi.ai) — pay-as-you-go API gateway with one key for OpenAI, Anthropic,
 * Google, DeepSeek, GLM, Kimi, Grok and other chat models. OpenAI-compatible `/v1`.
 *
 * `GET https://modapi.ai/v1/models` needs the API key (401 without one), so `modelsUrl` drives
 * dashboard discovery once a key is saved, and `passthroughModels` keeps every other id usable.
 * The live list also carries image, video, speech, embedding and rerank ids; the seed is kept to
 * chat models on purpose.
 *
 * Each seed id answered a Chat Completions request on 2026-12-15.
 *
 * The seed ids are other vendors' models, so ModAPI is reached only by explicit prefix
 * (`modapi/<model>`): every seed id sets requiresProviderPrefix and the entry is
 * manualRoutingOnly, as lightning-ai does. A bare `gpt-6.2-sol` never starts routing here.
 */
export const modapiProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "modapi",
  alias: "modapi",
  baseUrl: "https://modapi.ai/v1/chat/completions",
  modelsUrl: "https://modapi.ai/v1/models",
  models: [
    { id: "gpt-6.3-astra", name: "GPT-6.3 Astra", requiresProviderPrefix: true },
    { id: "gpt-6.2-sol", name: "GPT-6.2 Sol", requiresProviderPrefix: true },
    { id: "gpt-6.2-astra", name: "GPT-6.2 Astra", requiresProviderPrefix: true },
    { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", requiresProviderPrefix: true },
    { id: "claude-opus-5-5", name: "Claude Opus 5.5", requiresProviderPrefix: true },
    { id: "claude-haiku-5-5", name: "Claude Haiku 5.5", requiresProviderPrefix: true },
    { id: "gemini-4-hydrogen", name: "Gemini 4 Hydrogen", requiresProviderPrefix: true },
    { id: "deepseek-v4.1-flash", name: "DeepSeek V4.1 Flash", requiresProviderPrefix: true },
    { id: "glm-5.3", name: "GLM-5.3", requiresProviderPrefix: true },
    { id: "kimi-k3", name: "Kimi K3", requiresProviderPrefix: true },
    { id: "grok-4.7", name: "Grok 4.7", requiresProviderPrefix: true },
  ],
  passthroughModels: true,
  manualRoutingOnly: true,
});
