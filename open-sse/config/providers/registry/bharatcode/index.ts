import type { RegistryEntry, RegistryModel } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://bharatcode.ai/api/model/v1";

/**
 * Offline fallback seed from GET https://bharatcode.ai/api/model/v1/models (checked 2026-12-09).
 * Live discovery stays authoritative via `modelsUrl` plus `passthroughModels: true`.
 *
 * `requiresProviderPrefix` is mandatory here: the bare ids `glm-5.3-flash` and
 * `deepseek-v4.1-flash` are also seeded by zai, cloudgpu, opencode-go, codebuddy-cn and
 * qwen-cloud-token-plan, so an unprefixed seed would shadow another provider's model.
 */
const BHARATCODE_SEED_MODELS: RegistryModel[] = (
  [
    {
      id: "glm-5.3-flash",
      name: "GLM-5.3 Flash",
      contextLength: 262_144,
      maxOutputTokens: 32_000,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "deepseek-v4.1-flash",
      name: "BharatCode DeepSeek V4.1 Flash (1017)",
      contextLength: 1_000_000,
      maxOutputTokens: 32_000,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
  ] satisfies Omit<RegistryModel, "requiresProviderPrefix">[]
).map((model) => ({ ...model, requiresProviderPrefix: true }));

/**
 * BharatCode (https://bharatcode.ai) - Indian OpenAI-compatible gateway, `bc_live_` Bearer keys.
 *
 * `GET /api/model/v1/models` answers 200 without a key, so registry key validation cannot
 * reject a bad key: the first chat answers 401 invalid_credentials instead. There is no
 * authenticated GET probe to point `testKeyModelsUrl` at.
 *
 * `qwen-3.8-27b` was retired (HTTP 410 retired_model) in favour of `glm-5.3-flash`.
 * `deepseek-v4.1-flash` is Pro-plan only; a free/student key answers 403 on it.
 */
export const bharatcodeProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "bharatcode",
  alias: "bharatcode",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  defaultContextLength: 262_144,
  passthroughModels: true,
  models: BHARATCODE_SEED_MODELS,
});
