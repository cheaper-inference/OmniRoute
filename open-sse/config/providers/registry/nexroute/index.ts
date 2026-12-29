import type { RegistryEntry, RegistryModel } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://nexroute.run/v1";

/**
 * Offline fallback seed: the chat models of GET https://nexroute.run/v1/models (checked
 * 2026-12-28). That listing is public, so live discovery reads it without a key through
 * `modelsUrl` and stays authoritative; `passthroughModels` accepts any served id.
 * `toolCalling` and `supportsReasoning` mirror the `tools` and `reasoning` values of the
 * same listing's public reference, both stated for every model; no NexRoute chat model reads
 * images, so every seed entry sets `supportsVision: false`. NexRoute publishes no context or output limits, so none are
 * claimed here. Seed entries are prefix-only, so the static catalog never makes a bare id
 * infer NexRoute; address them as `nexroute/<id>`.
 */
const NEXROUTE_SEED_MODELS: RegistryModel[] = (
  [
    {
      id: "gemma-4-26b-a4b-it",
      name: "Gemma 4 26B A4B",
      toolCalling: true,
      supportsReasoning: true,
    },
    {
      id: "gemma-sea-lion-v4-27b-it",
      name: "Gemma Sea Lion v4 27B",
    },
    {
      id: "glm-4.7-flash",
      name: "GLM 4.7 Flash",
      toolCalling: true,
      supportsReasoning: true,
    },
    {
      id: "gpt-oss-120b",
      name: "GPT-OSS 120B",
      toolCalling: true,
      supportsReasoning: true,
    },
    {
      id: "gpt-oss-20b",
      name: "GPT-OSS 20B",
      toolCalling: true,
      supportsReasoning: true,
    },
    {
      id: "granite-4.0-h-micro",
      name: "Granite 4.0 H Micro",
      toolCalling: true,
    },
    {
      id: "llama-3.3-70b-instruct-fp8-fast",
      name: "Llama 3.3 70B Instruct FP8",
      toolCalling: true,
    },
    {
      id: "llama-4-scout-17b-16e-instruct",
      name: "Llama 4 Scout 17B 16E",
      toolCalling: true,
    },
    {
      id: "phonellm-mini-alpha-2",
      name: "PhonELLM Mini Alpha 2",
      toolCalling: true,
    },
    {
      id: "qwen2.5-coder-32b-instruct",
      name: "Qwen2.5 Coder 32B",
    },
    {
      id: "qwen3.8-27b",
      name: "Qwen3.8 27B",
      toolCalling: true,
      supportsReasoning: true,
    },
  ] satisfies Omit<RegistryModel, "requiresProviderPrefix" | "supportsVision">[]
).map((model) => ({
  // An omitted flag is not `false` to the capability resolver: it falls back to optimistic
  // heuristics. Both are stated for every model.
  toolCalling: false,
  supportsReasoning: false,
  ...model,
  requiresProviderPrefix: true,
  supportsVision: false,
}));

/**
 * NexRoute (https://nexroute.run) — pay-as-you-go OpenAI-compatible aggregator of open models.
 * The seed covers Chat Completions; the service also answers `/v1/embeddings`,
 * `/v1/images/generations`, `/v1/audio/transcriptions` and `/v1/audio/speech`, which
 * OmniRoute reaches through its media providers rather than this registry entry.
 */
export const nexrouteProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "nexroute",
  alias: "nexroute",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: NEXROUTE_SEED_MODELS,
});
