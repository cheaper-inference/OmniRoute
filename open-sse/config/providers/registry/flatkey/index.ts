import type { RegistryEntry, RegistryModel } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://router.flatkey.ai/v1";

/**
 * Offline fallback seed (checked 2026-12-28). IDs and context windows are from Flatkey's public
 * price list, https://flatkey.ai/api/models/price-index. Tool calling, image input and the
 * `reasoning_effort` levels are from the model table in
 * https://github.com/flatkey-ai/hermes-flatkey. `alwaysReasons` marks the models that cannot
 * stop thinking.
 *
 * The IDs are the model makers' own names, so seed entries are prefix-only: a bare `glm-5.4`
 * never infers Flatkey. Use `flatkey/<id>`.
 */
const FLATKEY_SEED_MODELS: RegistryModel[] = (
  [
    {
      id: "deepseek-v4-1-flash-1214",
      name: "DeepSeek V4.1 Flash 1214",
      contextLength: 1_000_000,
      supportedThinkingEfforts: ["none", "low", "medium", "high", "max"],
    },
    {
      id: "glm-5.4",
      name: "GLM 5.4",
      contextLength: 1_000_000,
      alwaysReasons: true,
      supportedThinkingEfforts: ["low", "high", "max"],
    },
    {
      id: "kimi-k3.1-pro",
      name: "Kimi K3.1 Pro",
      contextLength: 1_048_576,
      alwaysReasons: true,
      supportedThinkingEfforts: ["low", "high", "max"],
    },
    {
      id: "qwen4-max",
      name: "Qwen4 Max",
      contextLength: 991_808,
      supportedThinkingEfforts: ["low", "high", "xhigh"],
    },
    {
      id: "MiniMax-M4",
      name: "MiniMax M4",
      contextLength: 1_000_000,
      alwaysReasons: true,
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh", "max"],
    },
  ] satisfies RegistryModel[]
).map((model) => ({
  ...model,
  requiresProviderPrefix: true,
  toolCalling: true,
  supportsReasoning: true,
  supportsVision: true,
}));

/**
 * Flatkey (https://flatkey.ai): OpenAI-compatible gateway, one API key for chat, image and video
 * models, billed by use. OmniRoute uses its Chat Completions endpoint. `GET /v1/models` answers
 * 401 for a bad key, so it validates keys too. It lists every kind of model a key can use;
 * `parseFlatkeyChatModels` keeps the chat models.
 */
export const flatkeyProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "flatkey",
  alias: "flatkey",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: FLATKEY_SEED_MODELS,
});
