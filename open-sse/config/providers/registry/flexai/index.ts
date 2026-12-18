import type { RegistryEntry, RegistryModel } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.flex.ai/v1";

/**
 * Offline fallback seed: the chat models listed by GET https://api.flex.ai/v1/models
 * (checked 2026-12-09). That listing requires the API key, so live discovery runs through
 * `modelsUrl` with the connection's Bearer key and stays authoritative; `passthroughModels`
 * accepts any served id. `contextLength` mirrors `context_length`; `toolCalling`,
 * `supportsReasoning`, `alwaysReasons` and `supportsVision` mirror the `supports` values
 * `tool_use`, `reasoning`, `always_thinking` and `vision`. Seed entries are prefix-only, so
 * the static catalog never makes a bare id infer FlexAI; address them as `flexai/<id>`.
 */
const FLEXAI_SEED_MODELS: RegistryModel[] = (
  [
    {
      id: "DeepSeek-V4.1-Flash-1017",
      name: "DeepSeek V4.1 Flash 1017",
      contextLength: 1_048_576,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "DeepSeek-V4-Flash-0731",
      name: "DeepSeek V4 Flash 0731",
      contextLength: 1_048_576,
      toolCalling: true,
      supportsReasoning: true,
    },
    {
      id: "Ergo",
      name: "Ergo",
      contextLength: 1_048_576,
      toolCalling: true,
      supportsReasoning: true,
      alwaysReasons: true,
    },
    {
      id: "gemma-4-26B-A4B-it",
      name: "Gemma 4 26B A4B",
      contextLength: 262_144,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "GLM-5.2",
      name: "GLM 5.2",
      contextLength: 1_048_576,
      toolCalling: true,
      supportsReasoning: true,
    },
    {
      id: "GLM-5.3-Flash",
      name: "GLM 5.3 Flash",
      contextLength: 1_048_576,
      toolCalling: true,
      supportsReasoning: true,
      alwaysReasons: true,
      supportsVision: true,
    },
    {
      id: "gpt-oss-120b",
      name: "GPT-OSS 120B",
      contextLength: 131_072,
      toolCalling: true,
      supportsReasoning: true,
      alwaysReasons: true,
    },
    {
      id: "Meta-Llama-3.1-8B-Instruct-FP8",
      name: "Llama 3.1 8B Instruct",
      contextLength: 131_072,
      toolCalling: true,
    },
    {
      id: "Llama-3.3-70B-Instruct-FP8",
      name: "Llama 3.3 70B Instruct",
      contextLength: 131_072,
      toolCalling: true,
    },
    {
      id: "MiMo-V2.6-Flash-RL",
      name: "MiMo V2.6 Flash RL",
      contextLength: 1_048_576,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "MiniMax-M3.1-Flash",
      name: "MiniMax M3.1 Flash",
      contextLength: 1_048_576,
      toolCalling: true,
      supportsReasoning: true,
      alwaysReasons: true,
      supportsVision: true,
    },
    {
      id: "Mistral-Nemo-Instruct-2407-FP8",
      name: "Mistral Nemo 12B",
      contextLength: 131_072,
      toolCalling: true,
    },
    {
      id: "Muse-Glimmer-30B",
      name: "Muse Glimmer 30B",
      contextLength: 131_072,
      toolCalling: true,
      supportsReasoning: true,
      alwaysReasons: true,
      supportsVision: true,
    },
    {
      id: "NVIDIA-Nemotron-3.5-Lightning-30B-A3B",
      name: "Nemotron 3.5 Lightning 30B A3B",
      contextLength: 1_048_576,
      toolCalling: true,
      supportsReasoning: true,
    },
    {
      id: "Qwen3.5-9B",
      name: "Qwen3.5 9B",
      contextLength: 262_144,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "Qwen3.6-27B-FP8",
      name: "Qwen3.6-27B",
      contextLength: 262_144,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "Qwen3.8-27B",
      name: "Qwen3.8 27B",
      contextLength: 262_144,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "Qwen4-35B-A3B",
      name: "Qwen4 35B A3B",
      contextLength: 1_048_576,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "gemma-4-31b-it",
      name: "Gemma 4 31B IT",
      contextLength: 262_144,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "Qwen3-Coder-30B-A3B-Instruct-FP8",
      name: "Qwen3 Coder 30B A3B",
      contextLength: 262_144,
      toolCalling: true,
    },
    {
      id: "Qwen3.6-35B-A3B-FP8",
      name: "Qwen3.6-35B-A3B",
      contextLength: 262_144,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
  ] satisfies Omit<RegistryModel, "requiresProviderPrefix">[]
).map((model) => ({ ...model, requiresProviderPrefix: true }));

/** FlexAI (https://flex.ai) — OpenAI-compatible inference API for open-weight models. */
export const flexaiProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "flexai",
  alias: "flexai",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: FLEXAI_SEED_MODELS,
});
