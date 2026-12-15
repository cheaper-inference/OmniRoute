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
 */
export const modapiProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "modapi",
  alias: "modapi",
  baseUrl: "https://modapi.ai/v1/chat/completions",
  modelsUrl: "https://modapi.ai/v1/models",
  models: [
    { id: "gpt-6.3-astra", name: "GPT-6.3 Astra" },
    { id: "gpt-6.2-sol", name: "GPT-6.2 Sol" },
    { id: "gpt-6.2-astra", name: "GPT-6.2 Astra" },
    { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5" },
    { id: "claude-opus-5-5", name: "Claude Opus 5.5" },
    { id: "claude-haiku-5-5", name: "Claude Haiku 5.5" },
    { id: "gemini-4-hydrogen", name: "Gemini 4 Hydrogen" },
    { id: "deepseek-v4.1-flash", name: "DeepSeek V4.1 Flash" },
    { id: "glm-5.3", name: "GLM-5.3" },
    { id: "kimi-k3", name: "Kimi K3" },
    { id: "grok-4.7", name: "Grok 4.7" },
  ],
  passthroughModels: true,
});
