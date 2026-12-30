/**
 * Provider model endpoint policy.
 *
 * Upstream `/models` responses often omit endpoint/modality metadata. In that
 * case, specialty models can otherwise be imported as chat models simply
 * because "chat" is OmniRoute's historical default. Keep the exceptional
 * provider knowledge here so discovery, import, and catalog projection agree.
 */

import { isCodexLiveModel, resolveCodexLiveModel } from "../config/codexLiveRegistry.ts";
import { splitCodexReasoningSuffix } from "../executors/codex/reasoningSuffix.ts";
import { isDecisionsOnlyModel, isDecisionsOnlyProvider } from "../config/decisionsProviders.ts";
import { MARTLLM_IMAGE_PROVIDER } from "../config/providers/registry/martllm/imageModels.ts";

export type ModelEndpointKind =
  "chat" | "image" | "video" | "embedding" | "rerank" | "non-chat" | "unknown";

export type ModelEndpointDecision = {
  kind: ModelEndpointKind;
  chatSelectable: boolean;
  reason: "explicit-endpoints" | "provider-policy" | "codex-live-registry" | "unclassified";
};

type EndpointAwareModel = {
  id: string;
  supportedEndpoints?: readonly string[];
};

const CHAT_ENDPOINTS = new Set([
  "chat",
  "chat-completions",
  "chat/completions",
  "messages",
  "responses",
]);
const EMBEDDING_ENDPOINTS = new Set(["embeddings", "embedding"]);
const RERANK_ENDPOINTS = new Set(["rerank", "reranking"]);
const IMAGE_ENDPOINTS = new Set(["image", "images", "images/generations"]);
const VIDEO_ENDPOINTS = new Set(["video", "videos", "videos/generations"]);

function normalizeEndpoint(endpoint: string): string {
  return endpoint.trim().toLowerCase().replace(/^\/+/, "").replace(/^v1\//, "");
}

function classifyExplicitEndpoints(
  supportedEndpoints: readonly string[] | undefined
): ModelEndpointDecision | null {
  if (!supportedEndpoints?.length) return null;

  const endpoints = supportedEndpoints.map(normalizeEndpoint).filter(Boolean);
  if (endpoints.some((endpoint) => CHAT_ENDPOINTS.has(endpoint))) {
    return { kind: "chat", chatSelectable: true, reason: "explicit-endpoints" };
  }
  if (endpoints.some((endpoint) => EMBEDDING_ENDPOINTS.has(endpoint))) {
    return { kind: "embedding", chatSelectable: false, reason: "explicit-endpoints" };
  }
  if (endpoints.some((endpoint) => RERANK_ENDPOINTS.has(endpoint))) {
    return { kind: "rerank", chatSelectable: false, reason: "explicit-endpoints" };
  }
  if (endpoints.some((endpoint) => IMAGE_ENDPOINTS.has(endpoint))) {
    return { kind: "image", chatSelectable: false, reason: "explicit-endpoints" };
  }
  if (endpoints.some((endpoint) => VIDEO_ENDPOINTS.has(endpoint))) {
    return { kind: "video", chatSelectable: false, reason: "explicit-endpoints" };
  }
  return { kind: "non-chat", chatSelectable: false, reason: "explicit-endpoints" };
}

function normalizeOpenAiModelId(modelId: string): string {
  return modelId.startsWith("openai/") ? modelId.slice("openai/".length) : modelId;
}

function classifyOpenAiModel(modelId: string): ModelEndpointDecision | null {
  const normalized = normalizeOpenAiModelId(modelId).toLowerCase();
  if (normalized.startsWith("text-embedding-")) {
    return { kind: "embedding", chatSelectable: false, reason: "provider-policy" };
  }
  if (
    normalized.startsWith("gpt-image-") ||
    normalized.startsWith("dall-e-") ||
    normalized === "chatgpt-image-latest"
  ) {
    return { kind: "image", chatSelectable: false, reason: "provider-policy" };
  }
  if (normalized.startsWith("sora-")) {
    return { kind: "video", chatSelectable: false, reason: "provider-policy" };
  }
  return null;
}

/**
 * OpenRouter appends a variant suffix to a base model id: `:free`, `:nitro`,
 * `:floor`, `:online`, `:extended`, `:thinking`. Almost all of them are routing
 * hints on the same chat model and stay chat-selectable. `:batch` is the
 * exception -- it names the Batch-API-only variant, and a chat completion
 * against it is rejected upstream with
 * `404 This model is only available through the Batch API. Use the
 * /api/beta/batches endpoint instead.` (issue #13596: 91 of those in 41 hours,
 * plus the `model not found - locking mode` failover churn behind them).
 *
 * OpenRouter's `/models` carries no endpoint metadata that separates the two,
 * so `classifyExplicitEndpoints` cannot decide it and the knowledge belongs
 * here with the rest of the exceptional provider policy. Deliberately an exact
 * suffix rather than "has a variant suffix": the other suffixes above are chat
 * models and excluding them would silently shrink the routable catalogue.
 */
const OPENROUTER_BATCH_SUFFIX = ":batch";

function classifyOpenRouterModel(modelId: string): ModelEndpointDecision | null {
  return modelId.trim().toLowerCase().endsWith(OPENROUTER_BATCH_SUFFIX)
    ? { kind: "non-chat", chatSelectable: false, reason: "provider-policy" }
    : null;
}

// An imported EVREN specialty row can carry a synthetic ["chat"] endpoint.
const EVREN_SPECIALTY_KINDS = new Map<string, ModelEndpointKind>([
  ["qwen3-embedding-8b", "embedding"],
  ["qwen3-reranker-8b", "rerank"],
  ["qwen3-asr-1.7b", "non-chat"],
  ["voxcpm2", "non-chat"],
  ["dots-ocr", "non-chat"],
  ["deepseek-ocr-2", "non-chat"],
  ["qwen3-guard-4b", "non-chat"],
]);

function classifyEvrenModel(
  provider: string | undefined,
  modelId: string
): ModelEndpointDecision | null {
  if (provider !== "evren") return null;
  const kind = EVREN_SPECIALTY_KINDS.get(modelId);
  return kind ? { kind, chatSelectable: false, reason: "provider-policy" } : null;
}

function isMartllmImageModel(provider: string | undefined, modelId: string): boolean {
  const { id, alias, models } = MARTLLM_IMAGE_PROVIDER;
  return (provider === id || provider === alias) && models.some((model) => model.id === modelId);
}

/** The text executor would rewrite a Codex reasoning suffix to this signaling-only model. */
export function resolveCodexLiveTarget(provider: string, modelId: string) {
  if (provider !== "codex" && provider !== "cx") return undefined;
  return resolveCodexLiveModel(provider, splitCodexReasoningSuffix(modelId).baseModel);
}

export function resolvesToCodexLiveModel(provider: string, modelId: string): boolean {
  return !!resolveCodexLiveTarget(provider, modelId);
}

function classifyOpenAiModelDecision(
  modelId: string,
  supportedEndpoints: readonly string[] | undefined,
  explicit: ModelEndpointDecision | null
): ModelEndpointDecision | null {
  const openAiDecision = classifyOpenAiModel(modelId);
  if (!openAiDecision) return null;
  // Old imported rows were persisted with `["chat"]` as a synthetic default
  // even when upstream `/models` supplied no endpoint metadata. Do not let
  // that default reclassify a known specialty model. A genuinely
  // multi-endpoint model can opt in by explicitly naming both its specialty
  // endpoint and a chat/Responses endpoint.
  const normalizedEndpoints = supportedEndpoints?.map(normalizeEndpoint) ?? [];
  const hasSpecialtyEndpoint =
    openAiDecision.kind === "image"
      ? normalizedEndpoints.some((endpoint) => IMAGE_ENDPOINTS.has(endpoint))
      : normalizedEndpoints.some((endpoint) => VIDEO_ENDPOINTS.has(endpoint));
  return explicit?.chatSelectable && hasSpecialtyEndpoint ? explicit : openAiDecision;
}

export function getModelEndpointDecision(
  provider: string | null | undefined,
  modelId: string,
  supportedEndpoints?: readonly string[]
): ModelEndpointDecision {
  const explicit = classifyExplicitEndpoints(supportedEndpoints);
  const providerId = provider?.trim().toLowerCase();
  // Decisions-only providers (TypeSafe Jev, #14498) are never chat models, even
  // when a stored row carries the synthetic `["chat"]` default.
  if (isDecisionsOnlyProvider(provider)) {
    return { kind: "non-chat", chatSelectable: false, reason: "provider-policy" };
  }
  if (providerId && isDecisionsOnlyModel(`${providerId}/${modelId}`)) {
    return { kind: "non-chat", chatSelectable: false, reason: "provider-policy" };
  }
  const evrenDecision = classifyEvrenModel(providerId, modelId);
  if (evrenDecision) return evrenDecision;
  if (isMartllmImageModel(providerId, modelId)) {
    return { kind: "image", chatSelectable: false, reason: "provider-policy" };
  }
  if (providerId === "openrouter") {
    // Unconditional, unlike the OpenAI branch below: there is no "batch"
    // endpoint name an upstream could declare alongside a chat one, and the
    // rows already stored for these carry the synthetic `["chat"]` default --
    // letting that win would keep importing exactly the variants this excludes.
    const openRouterDecision = classifyOpenRouterModel(modelId);
    if (openRouterDecision) return openRouterDecision;
  }
  if (providerId && resolvesToCodexLiveModel(providerId, modelId)) {
    return {
      kind: "non-chat",
      chatSelectable: false,
      reason: isCodexLiveModel(providerId, modelId) ? "codex-live-registry" : "provider-policy",
    };
  }
  if (providerId === "openai") {
    const openAiDecision = classifyOpenAiModelDecision(modelId, supportedEndpoints, explicit);
    if (openAiDecision) return openAiDecision;
  }

  return explicit ?? { kind: "unknown", chatSelectable: true, reason: "unclassified" };
}

/**
 * True when a model's own endpoint list names only non-chat endpoints
 * (`["audio-speech"]`, `["images-generations"]`, …). Unlike
 * `isChatSelectableModel`, provider id rules are not consulted, so a row stored
 * with the synthetic `["chat"]` default is never reported as non-chat here.
 */
export function declaresOnlyNonChatEndpoints(supportedEndpoints: unknown): boolean {
  if (!Array.isArray(supportedEndpoints)) return false;
  const endpoints = supportedEndpoints.filter(
    (endpoint): endpoint is string => typeof endpoint === "string"
  );
  return classifyExplicitEndpoints(endpoints)?.chatSelectable === false;
}

/**
 * True when the provider's own policy excludes the model from every endpoint
 * OmniRoute serves (OpenRouter's Batch-API-only `:batch` variants). Unlike a
 * provider-policy media decision (an OpenAI image, video or embedding model),
 * such a model must not be imported on any surface.
 */
export function isProviderExcludedModel(
  provider: string | null | undefined,
  model: EndpointAwareModel
): boolean {
  const decision = getModelEndpointDecision(provider, model.id, model.supportedEndpoints);
  return decision.reason === "provider-policy" && decision.kind === "non-chat";
}

export function isChatSelectableModel(
  provider: string | null | undefined,
  model: EndpointAwareModel
): boolean {
  return getModelEndpointDecision(provider, model.id, model.supportedEndpoints).chatSelectable;
}

export function filterChatSelectableModels<T extends EndpointAwareModel>(
  provider: string | null | undefined,
  models: readonly T[]
): T[] {
  return models.filter((model) => isChatSelectableModel(provider, model));
}
