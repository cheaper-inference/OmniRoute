import type { RegistryEntry, RegistryModel } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://xindu.xyz/v1";

/**
 * Verified fallback seed for Xindu (https://xindu.xyz).
 * Live discovery remains authoritative via `GET https://xindu.xyz/v1/models` and
 * `passthroughModels: true`. Every entry requires the `xindu/` provider prefix so
 * bare model IDs never shadow direct vendor providers.
 */
const XINDU_SEED_MODELS: RegistryModel[] = (
  [
    { id: "deepseek-v3.2", name: "DeepSeek V3.2" },
    { id: "gpt-5.4", name: "GPT-5.4" },
    { id: "gpt-5.4-mini", name: "GPT-5.4 Mini" },
    { id: "claude-sonnet-4-6", name: "Claude Sonnet 4.6" },
    { id: "claude-opus-4-6", name: "Claude Opus 4.6" },
    { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro" },
    { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash" },
  ] satisfies Omit<RegistryModel, "requiresProviderPrefix">[]
).map((model) => ({ ...model, requiresProviderPrefix: true }));

/**
 * Xindu (https://xindu.xyz) — unified OpenAI-compatible AI inference gateway.
 *
 * `manualRoutingOnly: true` ensures Xindu is selected only when explicitly addressed
 * as `xindu/<model>` (or as an explicit combo target), enforcing the provider-prefix
 * boundary for live-discovered `/v1/models` IDs as well as the bundled seed IDs.
 */
export const xinduProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "xindu",
  alias: "xindu",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  defaultContextLength: 128_000,
  passthroughModels: true,
  manualRoutingOnly: true,
  models: XINDU_SEED_MODELS,
});
