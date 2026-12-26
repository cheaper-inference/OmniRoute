import type { RegistryEntry, RegistryModel } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";
import { normalizeBaseUrl } from "../../../../utils/urlSanitize.ts";

export const NODEHELIX_API_BASE_URL = "https://nodehelix.io/api/v1";
export const NODEHELIX_CHAT_URL = `${NODEHELIX_API_BASE_URL}/chat/completions`;
export const NODEHELIX_MODELS_URL = `${NODEHELIX_API_BASE_URL}/models`;
export const NODEHELIX_VALIDATION_MODEL = "deepseek-v4.1-flash-economy";

/**
 * Shape a NodeHelix base URL override into its `/api/v1/chat/completions` route.
 * Accepts the root origin (`https://nodehelix.io`), `/api`, `/api/v1`, `/api/v1/models`,
 * or a full `/chat/completions` URL. Shared by key validation and DefaultExecutor so
 * both paths always target the exact same endpoint.
 */
export function resolveNodeHelixChatUrl(baseUrl?: string | null): string {
  const normalized = normalizeBaseUrl(baseUrl);
  if (!normalized) return NODEHELIX_CHAT_URL;
  if (normalized.endsWith("/chat/completions")) return normalized;
  const withoutModels = normalized.replace(/\/models$/, "");
  if (withoutModels.endsWith("/v1")) return `${withoutModels}/chat/completions`;
  if (withoutModels.endsWith("/api")) return `${withoutModels}/v1/chat/completions`;
  return `${withoutModels}/api/v1/chat/completions`;
}

const NODEHELIX_NON_CHAT_MODEL_PREFIXES = ["seedance-", "seedream-"] as const;

/**
 * Filter out non-chat media generation models (image/video) returned by
 * `GET https://nodehelix.io/api/v1/models` so chat discovery lists LLM models only.
 */
export function isNodeHelixChatModelId(modelId: unknown): boolean {
  if (typeof modelId !== "string") return false;
  const normalized = modelId.trim().toLowerCase();
  if (!normalized) return false;
  return !NODEHELIX_NON_CHAT_MODEL_PREFIXES.some((prefix) => normalized.startsWith(prefix));
}

/**
 * Offline fallback seed from https://nodehelix.io/pricing.json and
 * GET https://nodehelix.io/api/v1/models (checked 2026-12-19).
 *
 * All entries require the `nodehelix/` prefix so bare model names never shadow
 * direct vendor providers; callers address them as `nodehelix/<model>`.
 */
export const NODEHELIX_SEED_MODELS: RegistryModel[] = (
  [
    {
      id: "deepseek-v4.1-flash-economy",
      name: "DeepSeek V4.1 Flash Economy",
      contextLength: 1_024_000,
      maxOutputTokens: 32_768,
      toolCalling: true,
      supportsVision: true,
    },
    {
      id: "deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      contextLength: 1_024_000,
      maxOutputTokens: 32_768,
      toolCalling: true,
      supportsVision: true,
    },
    {
      id: "deepseek-v4-pro",
      name: "DeepSeek V4 Pro",
      contextLength: 1_024_000,
      maxOutputTokens: 32_768,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: false,
    },
    {
      id: "deepseek-v4-flash",
      name: "DeepSeek V4 Flash",
      contextLength: 1_048_576,
      maxOutputTokens: 32_768,
      toolCalling: true,
      supportsVision: false,
    },
    {
      id: "glm-5.4",
      name: "GLM 5.4",
      contextLength: 1_024_000,
      maxOutputTokens: 32_768,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
    },
    {
      id: "glm-5.3-flash",
      name: "GLM 5.3 Flash",
      contextLength: 1_024_000,
      maxOutputTokens: 32_768,
      toolCalling: true,
      supportsVision: true,
    },
    {
      id: "glm-5.2",
      name: "GLM 5.2",
      contextLength: 1_024_000,
      maxOutputTokens: 32_768,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: false,
    },
    {
      id: "seed-2.1-turbo",
      name: "Seed 2.1 Turbo",
      contextLength: 256_000,
      maxOutputTokens: 32_768,
      toolCalling: true,
      supportsVision: true,
    },
    {
      id: "seed-2.0-pro",
      name: "Seed 2.0 Pro",
      contextLength: 256_000,
      maxOutputTokens: 32_768,
      toolCalling: true,
      supportsVision: true,
    },
    {
      id: "seed-2.0-lite",
      name: "Seed 2.0 Lite",
      contextLength: 256_000,
      maxOutputTokens: 32_768,
      supportsVision: true,
    },
    {
      id: "seed-2.0-mini",
      name: "Seed 2.0 Mini",
      contextLength: 256_000,
      maxOutputTokens: 32_768,
      supportsVision: true,
    },
    {
      id: "seed-2.0-code",
      name: "Seed 2.0 Code",
      contextLength: 262_144,
      maxOutputTokens: 32_768,
      toolCalling: true,
      supportsVision: true,
    },
  ] satisfies Omit<RegistryModel, "requiresProviderPrefix">[]
).map((model) => ({ ...model, requiresProviderPrefix: true }));

/**
 * NodeHelix (https://nodehelix.io): AI inference gateway with OpenAI-compatible
 * Chat Completions (`POST /api/v1/chat/completions`), native Anthropic Messages
 * (`POST /api/v1/messages` and `POST /v1/messages`), and prepaid IDR billing.
 *
 * `GET https://nodehelix.io/api/v1/models` is public and includes image/video rows
 * alongside chat models, so key validation probes the authenticated chat endpoint
 * and live discovery filters out non-chat media model IDs.
 */
export const nodehelixProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "nodehelix",
  alias: "nodehelix",
  baseUrl: NODEHELIX_CHAT_URL,
  modelsUrl: NODEHELIX_MODELS_URL,
  passthroughModels: true,
  models: NODEHELIX_SEED_MODELS,
});
