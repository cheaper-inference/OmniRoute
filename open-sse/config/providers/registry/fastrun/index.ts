import type { RegistryEntry, RegistryModel } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.fastrun.si/v1";

/**
 * Offline fallback seed: the models on https://docs.fastrun.si/models (checked 2026-12-18).
 * `GET /v1/models` requires the API key, so live discovery runs through `modelsUrl` with the
 * connection's Bearer key and stays authoritative; `passthroughModels` accepts any served id.
 *
 * Every model takes text in and gives text out, with streaming, tool calling, structured
 * outputs and automatic prompt caching. Each seed entry sets `supportsVision: false`, so the
 * image-capable static specs of the same lab models (Kimi K3.1 Pro, GLM 5.3 Flash) do not make
 * fastrun look vision-capable. `supportedThinkingEfforts` is the `reasoning_effort`
 * vocabulary from https://docs.fastrun.si/guides/reasoning; `alwaysReasons` marks the models
 * that refuse `none`. fastrun returns the reasoning text in `message.reasoning` /
 * `delta.reasoning`, which the OpenAI response path already reads.
 *
 * The ids carry their model maker's prefix (`deepseek/`, `google/`, ...), so seed entries are
 * prefix-only: the static catalog never makes a bare id infer fastrun. Use `fastrun/<id>`.
 */
const FASTRUN_SEED_MODELS: RegistryModel[] = (
  [
    {
      id: "deepseek/deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      contextLength: 1_048_576,
      maxOutputTokens: 393_216,
      toolCalling: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["none", "low", "high", "max"],
    },
    {
      id: "deepseek/deepseek-v4.1-flash-1017",
      name: "DeepSeek V4.1 Flash 1017",
      contextLength: 1_048_576,
      maxOutputTokens: 393_216,
      toolCalling: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["none", "low", "high", "max"],
    },
    {
      id: "google/gemma-4-31b-it",
      name: "Gemma 4 31B Instruct",
      contextLength: 131_072,
      maxOutputTokens: 16_384,
      toolCalling: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["none", "low", "medium", "high"],
    },
    {
      id: "z-ai/glm-5.3",
      name: "GLM 5.3",
      contextLength: 1_048_576,
      maxOutputTokens: 131_072,
      toolCalling: true,
      supportsReasoning: true,
      alwaysReasons: true,
      supportedThinkingEfforts: ["low", "high", "max"],
    },
    {
      id: "z-ai/glm-5.3-flash",
      name: "GLM 5.3 Flash",
      contextLength: 1_048_576,
      maxOutputTokens: 131_072,
      toolCalling: true,
      supportsReasoning: true,
      alwaysReasons: true,
      supportedThinkingEfforts: ["low", "high", "max"],
    },
    {
      id: "z-ai/glm-5.4",
      name: "GLM 5.4",
      contextLength: 1_048_576,
      maxOutputTokens: 943_718,
      toolCalling: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["none", "low", "high"],
    },
    {
      id: "moonshotai/kimi-k3.1-pro",
      name: "Kimi K3.1 Pro",
      contextLength: 1_048_576,
      maxOutputTokens: 1_048_575,
      toolCalling: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["none", "low", "high", "max"],
    },
    {
      id: "qwen/qwen4-35b-a3b",
      name: "Qwen4 35B A3B",
      contextLength: 1_048_576,
      maxOutputTokens: 262_144,
      toolCalling: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["none", "low", "high", "xhigh"],
    },
  ] satisfies Omit<RegistryModel, "requiresProviderPrefix" | "supportsVision">[]
).map((model) => ({ ...model, requiresProviderPrefix: true, supportsVision: false }));

/**
 * fastrun (https://fastrun.si) — pay-per-token OpenAI-compatible API for open models.
 * Chat Completions only here: fastrun has no Responses API, Anthropic Messages, embeddings,
 * images or audio endpoints. Key validation and discovery use the authenticated `/v1/models`.
 */
export const fastrunProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "fastrun",
  alias: "fastrun",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: FASTRUN_SEED_MODELS,
});
