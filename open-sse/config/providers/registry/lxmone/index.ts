import type { RegistryEntry, RegistryModel } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://lxmone.xyz/v1";

/**
 * Offline fallback seed: live (`available: true`) language models checked 2026-12-31 on
 * https://lxmone.xyz/api/v1/docs/model-catalog?lang=en.
 * `GET /v1/models` requires the API key (returns 401 without one), so live discovery runs
 * through `modelsUrl` with the connection's Bearer key and stays authoritative;
 * `passthroughModels: true` admits any live model served on the account.
 *
 * The ids are standard upstream model names, so seed entries set `requiresProviderPrefix: true`:
 * bare ids never infer lxmone. Address them explicitly as `lxmone/<id>`.
 */
const LXMONE_SEED_MODELS: RegistryModel[] = (
  [
    {
      id: "gpt-6.2-sol",
      name: "GPT 6.2 Sol",
      supportsReasoning: true,
      alwaysReasons: true,
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh"],
    },
    {
      id: "gemini-4-hydrogen",
      name: "Gemini 4 Hydrogen",
      contextLength: 1_000_000,
      supportsReasoning: true,
      alwaysReasons: true,
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh"],
    },
    {
      id: "claude-fable-5-1-kiro",
      name: "Claude Fable 5.1 (Kiro)",
      supportsReasoning: false,
    },
    {
      id: "claude-opus-5-5-kiro",
      name: "Claude Opus 5.5 (Kiro)",
      supportsReasoning: false,
    },
    {
      id: "deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      supportsReasoning: true,
    },
  ] satisfies Omit<RegistryModel, "requiresProviderPrefix">[]
).map((model) => ({ ...model, requiresProviderPrefix: true }));

/**
 * lxmone.xyz (https://lxmone.xyz) — pay-as-you-go OpenAI-compatible gateway for chat and image
 * models. Chat Completions run on the default executor; key validation and model discovery use
 * the authenticated `/v1/models` endpoint.
 */
export const lxmoneProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "lxmone",
  alias: "lxmone",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: LXMONE_SEED_MODELS,
});
