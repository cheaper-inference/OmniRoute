import type { DiscoveryReconciliationRecorder } from "@/lib/providerModels/discoveryReconciliation";
import { z } from "zod";
import { getAntigravityModelsDiscoveryUrls } from "@omniroute/open-sse/config/antigravityUpstream.ts";
import { isCheaperInferenceBatchVariant } from "@omniroute/open-sse/config/providers/registry/cheaperinference/modelPolicy.ts";
import {
  getGrokBuildModelsHeaders,
  GROK_BUILD_MODELS_URL,
  GROK_BUILD_SUPPORTED_REASONING_EFFORTS,
} from "@omniroute/open-sse/config/grokBuild.ts";
import { grok_cliProvider } from "@omniroute/open-sse/config/providers/registry/grok-cli/index.ts";
import { getWorkbuddyClientHeaders } from "@omniroute/open-sse/config/providerHeaderProfiles.ts";
import { getAntigravityContentHeaders } from "@omniroute/open-sse/services/antigravityHeaders.ts";
import { parseGeminiModelsList } from "@/lib/providerModels/geminiModelsParser";
import { buildClaudeModelsHeaders } from "@/lib/providerModels/claudeModelsHeaders";
import {
  CLINE_MODELS_ENDPOINT,
  CLINEPASS_MODELS_ENDPOINT,
  parseClineModels,
  parseClinepassRecommendedModels,
} from "@omniroute/open-sse/services/clinepassModels.ts";
import { buildClaudeCodeCompatibleHeaders } from "@omniroute/open-sse/services/claudeCodeCompatible.ts";
import {
  buildKimiCodeIdentityHeaders,
  getKimiCodeCliUserAgent,
  KIMI_CODING_MODELS_URL,
} from "@omniroute/open-sse/config/providers/registry/kimi/coding/runtime.ts";
import { ALIBABA_MODEL_STUDIO_MODELS } from "@omniroute/open-sse/config/providers/registry/alibaba/index.ts";
import { QWEN_CLOUD_TEXT_MODELS } from "@omniroute/open-sse/config/providers/registry/qwen-cloud/index.ts";
import { LLMTR_MODELS_URL } from "@omniroute/open-sse/config/providers/registry/llmtr/index.ts";
import { filterAlibabaFreeEligibleModels } from "@omniroute/open-sse/services/alibabaFreeTierDiscovery.ts";
import { shouldUseLiveAlibabaFreeModelDiscovery } from "@omniroute/open-sse/services/alibabaFreeTier.ts";
import { isDashscopeTextModelId } from "@omniroute/open-sse/services/dashscopeTextModels.ts";

import { buildOpencodeBackgroundHeaders } from "@omniroute/open-sse/utils/opencodeHeaders.ts";
import { getCodeBuddyCnUserAgent } from "@omniroute/open-sse/config/providerHeaderProfiles.ts";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { applyConnectionCustomHeaders } from "./connectionCustomHeaders";
import { asRecord, toNonEmptyString } from "./helpers";
import {
  CLOUDFLARE_MODELS_SEARCH_URL,
  nextCloudflareModelsPageUrl,
  parseCloudflareModelsSearch,
} from "./cloudflareModels";
import { buildChatPlaygroundModelsDiscoveryEntry } from "@omniroute/open-sse/services/chatplaygroundModels.ts";
import {
  normalizeCodeBuddyCnModelsResponse,
  normalizeOpenAiLikeModelsResponse,
  normalizeWorkbuddyModelsResponse,
} from "./normalizers";

/**
 * `type` values AI/ML API uses for models routable through /v1/chat/completions.
 *
 * `openai/chat-completions` is the current vocabulary (353 of 936 catalog rows on
 * 2026-09-03); `chat-completion` is the pre-rename spelling, kept so a future
 * rename in either direction cannot silently empty the provider's model list
 * again. Everything else the catalog publishes — video, image, TTS, STT,
 * `openai/responses/submit`, `anthropic/messages`, batches — is a different
 * upstream surface and must not reach a chat model picker.
 */
export const AIMLAPI_CHAT_MODEL_TYPES = new Set(["openai/chat-completions", "chat-completion"]);

const QWEN_CLOUD_TEXT_MODEL_IDS = new Set(QWEN_CLOUD_TEXT_MODELS.map((model) => model.id));
const ALIBABA_MODEL_STUDIO_MODEL_IDS = new Set(
  ALIBABA_MODEL_STUDIO_MODELS.map((model) => model.id)
);

export { isDashscopeTextModelId };

export function parseDashscopeTextModels(data: any): any[] {
  const models = Array.isArray(data?.data)
    ? data.data
    : Array.isArray(data?.models)
      ? data.models
      : [];
  return models.filter((model: any) => isDashscopeTextModelId(model?.id));
}

function parseCuratedDashscopeModels(
  data: any,
  catalogModels: typeof ALIBABA_MODEL_STUDIO_MODELS,
  allowedModelIds: ReadonlySet<string>
): any[] {
  const liveModelsById = new Map(
    parseDashscopeTextModels(data)
      .filter((model: any) => allowedModelIds.has(model.id))
      .map((model: any) => [model.id, model])
  );
  return catalogModels.flatMap((catalogModel) => {
    const liveModel = liveModelsById.get(catalogModel.id);
    return liveModel ? [liveModel] : [];
  });
}

export function parseAlibabaModelStudioModels(data: any): any[] {
  return parseCuratedDashscopeModels(
    data,
    ALIBABA_MODEL_STUDIO_MODELS,
    ALIBABA_MODEL_STUDIO_MODEL_IDS
  );
}

export function parseAlibabaModelStudioModelsForConnection(
  data: any,
  providerSpecificData?: Record<string, unknown> | null
): any[] {
  if (shouldUseLiveAlibabaFreeModelDiscovery(providerSpecificData)) {
    const models = parseDashscopeTextModels(data);
    const eligibleIds = new Set(
      filterAlibabaFreeEligibleModels(
        models.map((model: { id?: string }) => model.id).filter(Boolean) as string[],
        providerSpecificData
      )
    );
    return models.filter((model: { id?: string }) => model.id && eligibleIds.has(model.id));
  }
  return parseAlibabaModelStudioModels(data);
}

export function parseQwenCloudTextModels(data: any): any[] {
  return parseCuratedDashscopeModels(data, QWEN_CLOUD_TEXT_MODELS, QWEN_CLOUD_TEXT_MODEL_IDS);
}

// Perplexity's /v1/models lists the Agent API catalog (vendor-prefixed ids like
// "anthropic/claude-fable-5"), but chat requests always go to the classic
// /chat/completions endpoint, which only accepts the Sonar family. Filter
// discovery to Sonar-family ids so agent-style ids never surface as routable
// chat models (#11060). Bounded pattern — no ReDoS-prone quantifiers.
export function parsePerplexitySonarModels(data: any): any[] {
  const models = Array.isArray(data?.data)
    ? data.data
    : Array.isArray(data?.models)
      ? data.models
      : [];
  return models.filter(
    (model: any) => typeof model?.id === "string" && /^sonar(-|$)/.test(model.id)
  );
}

// Sidehop's public /v1/models also lists `jev-1.14`, which is served on
// `/v1/decisions` and can't chat. Each row names its route in `endpoint`, so keep
// rows served on /v1/chat/completions (and rows that name no endpoint), with the
// context window each row lists.
const SIDEHOP_CHAT_ENDPOINT = "/v1/chat/completions";

export function parseSidehopChatModels(data: any): any[] {
  const models = Array.isArray(data?.data) ? data.data : [];
  return models
    .filter(
      (model: any) =>
        typeof model?.id === "string" &&
        model.id.length > 0 &&
        (model.endpoint === undefined ||
          model.endpoint === null ||
          model.endpoint === SIDEHOP_CHAT_ENDPOINT)
    )
    .map((model: any) => ({
      id: model.id,
      name: model.id,
      ...(typeof model.context_length === "number" && model.context_length > 0
        ? { contextLength: model.context_length }
        : {}),
    }));
}

// EmpirioLabs AI's public /v1/models also lists image, video, speech and embedding
// models. Each entry names the routes it serves in `supported_endpoints`, so keep
// only the chat completions models and carry the catalog's context window, output
// limit and image input, which the synced catalog would otherwise lack.
const EMPIRIOLABS_CHAT_ENDPOINT = "POST /v1/chat/completions";

// Telnyx lists third-party models that need the caller's own vendor key next to
// the ones it hosts. Keep the hosted text models and their limits.
const TELNYX_TEXT_TASKS = new Set(["text-generation", "text-to-text"]);

export function parseTelnyxChatModels(data: any): any[] {
  const models = Array.isArray(data?.data) ? data.data : [];
  return models
    .filter(
      (model: any) =>
        typeof model?.id === "string" &&
        model.id.length > 0 &&
        model.owned_by === "Telnyx" &&
        TELNYX_TEXT_TASKS.has(model.task)
    )
    .map((model: any) => ({
      id: model.id,
      name: model.id,
      ...(typeof model.context_length === "number" && model.context_length > 0
        ? { contextLength: model.context_length }
        : {}),
      ...(typeof model.max_completion_tokens === "number" && model.max_completion_tokens > 0
        ? { outputTokenLimit: model.max_completion_tokens }
        : {}),
      ...(model.is_vision_supported === true ? { supportsVision: true } : {}),
    }));
}

export function parseEmpirioLabsChatModels(data: any): any[] {
  const models = Array.isArray(data?.data) ? data.data : [];
  return models
    .filter(
      (model: any) =>
        typeof model?.id === "string" &&
        model.id.length > 0 &&
        Array.isArray(model.supported_endpoints) &&
        model.supported_endpoints.includes(EMPIRIOLABS_CHAT_ENDPOINT)
    )
    .map((model: any) => ({
      id: model.id,
      name:
        typeof model.display_name === "string" && model.display_name
          ? model.display_name
          : model.id,
      ...(typeof model.context_window === "number" && model.context_window > 0
        ? { contextLength: model.context_window }
        : {}),
      ...(typeof model.max_output_tokens === "number" && model.max_output_tokens > 0
        ? { outputTokenLimit: model.max_output_tokens }
        : {}),
      ...(Array.isArray(model.input_modalities) && model.input_modalities.includes("image")
        ? { supportsVision: true }
        : {}),
    }));
}

// TrustedRouter's public /v1/models lists ~600+ rows across chat, responses,
// embeddings, rerank, video, image, and decision models. Each row carries a
// `trustedrouter` metadata block (`supports_chat`, `configuration_hidden`,
// `internal_only`, `synthetic_monitor`) alongside OpenRouter-style context,
// `top_provider.max_completion_tokens`, `architecture.input_modalities`, and
// `supported_parameters`. Keep visible chat models and preserve their limits
// and capabilities; embeddings are merged from EMBEDDING_PROVIDERS.trustedrouter.
/** Visible chat rows only: hidden, internal and synthetic-monitor rows are not offered. */
function isVisibleTrustedRouterChat(meta: Record<string, unknown>): boolean {
  return (
    meta.supports_chat === true &&
    meta.configuration_hidden !== true &&
    meta.internal_only !== true &&
    meta.synthetic_monitor !== true
  );
}

function positiveNumber(value: unknown): number | undefined {
  return typeof value === "number" && value > 0 ? value : undefined;
}

function trustedRouterRowToModel(id: string, model: Record<string, unknown>) {
  const topProvider = asRecord(model.top_provider);
  const architecture = asRecord(model.architecture);
  const inputModalities = Array.isArray(architecture.input_modalities)
    ? architecture.input_modalities
    : [];
  const supportedParams = Array.isArray(model.supported_parameters)
    ? model.supported_parameters
    : [];
  const contextLength =
    positiveNumber(model.context_length) ?? positiveNumber(topProvider.context_length);
  const outputTokenLimit = positiveNumber(topProvider.max_completion_tokens);

  return {
    id,
    name: typeof model.name === "string" && model.name ? model.name : id,
    ...(contextLength !== undefined ? { contextLength } : {}),
    ...(outputTokenLimit !== undefined ? { outputTokenLimit } : {}),
    ...(inputModalities.includes("image") ? { supportsVision: true } : {}),
    ...(supportedParams.includes("tools") ? { supportsTools: true } : {}),
    ...(supportedParams.includes("reasoning") ? { supportsThinking: true } : {}),
  };
}

export function parseTrustedRouterChatModels(data: unknown): Array<Record<string, unknown>> {
  const models = asRecord(data).data;
  const results: Array<Record<string, unknown>> = [];

  for (const raw of Array.isArray(models) ? models : []) {
    const model = asRecord(raw);
    const id = typeof model.id === "string" ? model.id : "";
    if (!id || !isVisibleTrustedRouterChat(asRecord(model.trustedrouter))) continue;
    results.push(trustedRouterRowToModel(id, model));
  }

  return results;
}

function parseLlmtrChatModels(data: unknown): Record<string, unknown>[] {
  const { data: rows } = asRecord(data);
  if (!Array.isArray(rows)) return [];

  return rows.flatMap((row: unknown) => {
    const model = asRecord(row);
    const id = toNonEmptyString(model.id);
    if (!id) return [];
    const operations = model.supported_operations;
    if (
      Array.isArray(operations) &&
      operations.length > 0 &&
      !operations.includes("CHAT_COMPLETIONS")
    ) {
      return [];
    }

    // Discovery stores upstream IDs. Public listings add the routing prefix.
    return [{ ...model, id, name: toNonEmptyString(model.name ?? model.display_name) ?? id }];
  });
}

export function parseRegistryModelsResponse(
  data: unknown,
  reconciliation?: DiscoveryReconciliationRecorder
): unknown[] {
  const response = data as { data?: unknown; models?: unknown } | null;
  const rows = Array.isArray(data)
    ? data
    : Array.isArray(response?.data)
      ? response.data
      : Array.isArray(response?.models)
        ? response.models
        : null;
  reconciliation?.reportPage(rows?.length ?? null);
  return rows ?? [];
}

// Every surface the gateway advertises in `supported_endpoints`. Discovery used to
// keep only the three chat spellings, so a model whose endpoints were embeddings /
// images / rerank / audio was dropped before the import could classify it — the
// "Import from /models" dialog then reported "all models already imported" while
// the provider listed hundreds more. Chat selectability is still decided later by
// filterChatSelectableModels / the endpoint policy, not here.
const CHEAPER_INFERENCE_SYNC_ENDPOINTS = new Set([
  "/v1/chat/completions",
  "/v1/completions",
  "/v1/responses",
  "/v1/messages",
  "/v1/embeddings",
  "/v1/images/generations",
  "/v1/images/edits",
  "/v1/rerank",
  "/v1/audio/speech",
  "/v1/audio/transcriptions",
  "/v1/audio/translations",
  "/v1/videos/generations",
  "/v1/moderations",
  "/v1/decisions",
  "/v1/realtime",
]);
const CHEAPER_INFERENCE_ENDPOINT_SHORT_NAMES: Record<string, string> = {
  "/v1/chat/completions": "chat",
  "/v1/messages": "messages",
  "/v1/responses": "responses",
  "/v1/completions": "completions",
  "/v1/embeddings": "embeddings",
  "/v1/images/generations": "images-generations",
  "/v1/images/edits": "images-generations",
  "/v1/rerank": "rerank",
  "/v1/audio/speech": "audio-speech",
  "/v1/audio/transcriptions": "audio-transcriptions",
  "/v1/audio/translations": "audio-transcriptions",
  "/v1/videos": "videos",
  "/v1/videos/generations": "videos",
  "/v1/moderations": "moderations",
  "/v1/decisions": "decisions",
  "/v1/realtime": "realtime",
};

function cheaperInferenceEndpointToShortName(endpoint: string): string | null {
  const path = endpoint.trim().replace(/^[A-Za-z]+\s+/, "");
  return CHEAPER_INFERENCE_ENDPOINT_SHORT_NAMES[path] ?? null;
}

const cheaperInferenceModelsRowSchema = z.looseObject({
  supported_endpoints: z.array(z.unknown()).optional(),
});

export function parseCheaperInferenceModels(
  data: unknown,
  reconciliation?: DiscoveryReconciliationRecorder
): unknown[] {
  const models = parseRegistryModelsResponse(data, reconciliation);
  return models.flatMap((model) => {
    const parsed = cheaperInferenceModelsRowSchema.safeParse(model);
    if (!parsed.success) return [];
    const row = parsed.data;
    const id =
      toNonEmptyString(row.id) || toNonEmptyString(row.name) || toNonEmptyString(row.model);
    if (!id) return [];
    const batchVariant = isCheaperInferenceBatchVariant("cheaperinference", id);
    if (
      row.supported_endpoints &&
      !row.supported_endpoints.some(
        (endpoint) =>
          typeof endpoint === "string" &&
          CHEAPER_INFERENCE_SYNC_ENDPOINTS.has(endpoint.trim().replace(/^[A-Za-z]+\s+/, ""))
      )
    ) {
      const batchOnly =
        batchVariant ||
        (row.supported_endpoints.length > 0 &&
          row.supported_endpoints.every(
            (endpoint) =>
              typeof endpoint === "string" && /\/(?:batch|batches)(?:\/|$)/i.test(endpoint)
          ));
      reconciliation?.exclude(
        batchOnly ? "batch-api" : "unsupported-api-surface",
        toNonEmptyString(row.id)
      );
      return [];
    }
    // The gateway declares its surface in snake_case (`supported_endpoints`)
    // and as full paths (e.g. "/v1/chat/completions"). Catalog filters and the
    // VS Code chat selector compare against short names ("chat", "audio-speech",
    // ...), so we map each path to its short name and drop unknown ones.
    const declaredEndpoints = row.supported_endpoints
      ? row.supported_endpoints.filter(
          (endpoint): endpoint is string => typeof endpoint === "string"
        )
      : typeof (row as Record<string, unknown>).endpoint === "string"
        ? [(row as Record<string, unknown>).endpoint as string]
        : [];
    const mappedEndpoints = Array.from(
      new Set(
        declaredEndpoints
          .map(cheaperInferenceEndpointToShortName)
          .filter((endpoint): endpoint is string => endpoint !== null)
      )
    );
    const withEndpoints =
      mappedEndpoints.length > 0 ? { ...row, supportedEndpoints: mappedEndpoints } : row;
    return batchVariant ? [{ ...withEndpoints, supportedInApi: true }] : [withEndpoints];
  });
}

export type ProviderModelsHeaderContext = {
  id?: string;
  authType?: string;
  providerSpecificData?: unknown;
  email?: string | null;
  accessToken?: string | null;
  apiKey?: string | null;
};

export type ProviderModelsConfigEntry = {
  url: string;
  method: "GET" | "POST";
  headers: Record<string, string>;
  authHeader?: string;
  authPrefix?: string;
  authQuery?: string;
  body?: unknown;
  buildHeaders?: (
    token: string,
    connection?: ProviderModelsHeaderContext
  ) => Record<string, string>;
  parseResponse: (data: any, reconciliation?: DiscoveryReconciliationRecorder) => any;
  reconcilesUpstreamRows?: boolean;
  /**
   * Page-numbered pagination: returns the next page URL derived from the current
   * one, or null on the last page. Without it only `nextPageToken` is followed.
   */
  nextPageUrl?: (data: any, currentUrl: string) => string | null;
  /**
   * Do not forward `providerSpecificData.customHeaders` on this discovery
   * request. Set when the catalog URL belongs to a third party that must never
   * receive the connection's headers (e.g. `fal-openrouter` reading OpenRouter's
   * public catalog: those headers were configured for fal, not openrouter.ai).
   */
  skipConnectionCustomHeaders?: boolean;
};

export function assembleProviderModelsHeaders(
  config: ProviderModelsConfigEntry,
  token: string,
  context?: ProviderModelsHeaderContext
): Record<string, string> {
  const headers = config.buildHeaders ? config.buildHeaders(token, context) : { ...config.headers };
  if (!config.buildHeaders && config.authHeader && !config.authQuery) {
    headers[config.authHeader] = (config.authPrefix || "") + token;
  }
  if (!config.skipConnectionCustomHeaders) {
    applyConnectionCustomHeaders(headers, context?.providerSpecificData);
  }
  return headers;
}

const DASHSCOPE_TEXT_MODELS_CONFIG: ProviderModelsConfigEntry = {
  url: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1/models",
  method: "GET",
  headers: { "Content-Type": "application/json" },
  authHeader: "Authorization",
  authPrefix: "Bearer ",
  parseResponse: parseDashscopeTextModels,
};

const ALIBABA_MODEL_STUDIO_MODELS_CONFIG: ProviderModelsConfigEntry = {
  ...DASHSCOPE_TEXT_MODELS_CONFIG,
  parseResponse: parseAlibabaModelStudioModels,
};

const QWEN_CLOUD_TEXT_MODELS_CONFIG: ProviderModelsConfigEntry = {
  ...DASHSCOPE_TEXT_MODELS_CONFIG,
  parseResponse: parseQwenCloudTextModels,
};

const QWEN_CLOUD_TOKEN_PLAN_TEXT_MODELS_CONFIG: ProviderModelsConfigEntry = {
  ...DASHSCOPE_TEXT_MODELS_CONFIG,
  url: "https://token-plan.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1/models",
  parseResponse: parseDashscopeTextModels,
};

function getKimiThinkingType(model: any): "only" | "both" | "no" | undefined {
  return model.supports_thinking_type === "only" ||
    model.supports_thinking_type === "both" ||
    model.supports_thinking_type === "no"
    ? model.supports_thinking_type
    : undefined;
}

function getKimiThinkingEfforts(model: any): {
  supportedThinkingEfforts?: string[];
  defaultThinkingEffort?: string;
} {
  const efforts = model.think_efforts;
  const supportedThinkingEfforts =
    efforts?.support === true && Array.isArray(efforts.valid_efforts)
      ? efforts.valid_efforts.filter(
          (effort: unknown): effort is string => typeof effort === "string" && effort.length > 0
        )
      : undefined;
  const defaultThinkingEffort =
    efforts?.support === true && typeof efforts.default_effort === "string"
      ? efforts.default_effort
      : undefined;
  return { supportedThinkingEfforts, defaultThinkingEffort };
}

function normalizeKimiCodingModel(model: any): any {
  const thinkingType = getKimiThinkingType(model);
  const supportsThinking = thinkingType ? thinkingType !== "no" : model.supports_reasoning === true;
  const { supportedThinkingEfforts, defaultThinkingEffort } = getKimiThinkingEfforts(model);
  const isAnthropic = model.protocol === "anthropic";
  const normalized: any = {
    id: model.id,
    name:
      typeof model.display_name === "string" && model.display_name.length > 0
        ? model.display_name
        : model.id,
    owned_by: "kimi-code",
    targetFormat: isAnthropic ? "claude" : "openai",
    upstreamProtocol: isAnthropic ? "anthropic" : "kimi",
    supportsThinking,
    supportsVision: model.supports_image_in === true,
    supportsVideo: model.supports_video_in === true,
    supportsTools: model.supports_tool_use !== false,
  };

  if (typeof model.context_length === "number") normalized.context_length = model.context_length;
  if (thinkingType === "only") normalized.alwaysThinking = true;
  if (supportedThinkingEfforts?.length) {
    normalized.supportedThinkingEfforts = supportedThinkingEfforts;
  }
  if (defaultThinkingEffort) normalized.defaultThinkingEffort = defaultThinkingEffort;
  return normalized;
}

export function parseKimiCodingModels(data: any): any[] {
  const models = Array.isArray(data?.data)
    ? data.data
    : Array.isArray(data?.models)
      ? data.models
      : [];

  return models
    .filter((model: any) => typeof model?.id === "string" && model.id.length > 0)
    .map(normalizeKimiCodingModel);
}

type GrokBuildModelRecord = Record<string, unknown>;

function asGrokBuildRecord(value: unknown): GrokBuildModelRecord {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as GrokBuildModelRecord)
    : {};
}

function grokBuildString(...values: unknown[]): string | undefined {
  return values
    .find((value): value is string => typeof value === "string" && value.trim().length > 0)
    ?.trim();
}

function grokBuildPositiveNumber(...values: unknown[]): number | undefined {
  return values.find(
    (value): value is number => typeof value === "number" && Number.isFinite(value) && value > 0
  );
}

/**
 * Ceiling the Grok Build backend actually serves. Requests above it are rejected
 * upstream, so the discovery layer never advertises more than this.
 */
const GROK_BUILD_MAX_CONTEXT_WINDOW = 500000;

/**
 * Largest tier in an advertised `context_windows` list.
 *
 * Grok Build reports every model with `context_window: 256000` plus a tier list
 * such as `[256000, 500000]`; the top tier is the window the backend actually
 * serves. Reading only the scalar pinned every model the registry does not know
 * (grok-4.7-build-fast) to half its capacity.
 */
function grokBuildLargestContextWindow(...values: unknown[]): number | undefined {
  let largest: number | undefined;
  for (const value of values) {
    if (!Array.isArray(value)) continue;
    for (const entry of value) {
      if (typeof entry !== "number" || !Number.isFinite(entry) || entry <= 0) continue;
      largest = largest === undefined ? entry : Math.max(largest, entry);
    }
  }
  return largest;
}

const GROK_CLI_REGISTRY_CONTEXT_BY_ID = new Map<string, number>(
  grok_cliProvider.models.flatMap((model) => {
    const window = model.contextLength;
    return typeof window === "number" && Number.isInteger(window) && window > 0
      ? ([[model.id, window]] as Array<[string, number]>)
      : [];
  })
);

function resolveGrokBuildInputTokenLimit(
  model: GrokBuildModelRecord,
  metadata: GrokBuildModelRecord,
  id: string
): number | undefined {
  // Registry first. Grok Build's /v1/models advertises contextWindow 256000 for every
  // model, yet the backend serves grok-4.6 up to 500k (prod: 88 successful requests
  // with 256k-485k input; upstream rejects at "> 500000 tokens"). Trusting the
  // advertised number pinned 256k auto:discovery overrides over the verified window.
  // Models the registry does not know take the larger of the advertised scalar and
  // the advertised tier list: upstream reports `context_window: 256000` next to
  // `context_windows: [256000, 500000]` for all four models (live 2026-10-23), so
  // reading only one of the two halves their capacity. The ceiling is the measured
  // upstream limit — requests above it are rejected — so a bogus tier list cannot
  // promise a window the backend will not serve.
  const advertisedScalar = grokBuildPositiveNumber(
    model.contextWindow,
    model.context_window,
    metadata.contextWindow,
    metadata.totalContextTokens
  );
  const advertisedBest = Math.max(
    advertisedScalar ?? 0,
    grokBuildLargestContextWindow(model.context_windows, metadata.context_windows) ?? 0
  );
  return (
    GROK_CLI_REGISTRY_CONTEXT_BY_ID.get(id) ??
    (advertisedBest > 0 ? Math.min(advertisedBest, GROK_BUILD_MAX_CONTEXT_WINDOW) : undefined)
  );
}

function getGrokBuildModelItems(data: unknown): unknown[] {
  const envelope = asGrokBuildRecord(data);
  if (Array.isArray(data)) return data;
  if (Array.isArray(envelope.data)) return envelope.data;
  return Array.isArray(envelope.models) ? envelope.models : [];
}

function hasGrokBuildReasoning(
  model: GrokBuildModelRecord,
  metadata: GrokBuildModelRecord
): boolean {
  const flags = [
    model.supportsReasoningEffort,
    model.supports_reasoning_effort,
    metadata.supportsReasoningEffort,
    metadata.supports_reasoning_effort,
  ];
  const effortLists = [
    model.reasoningEfforts,
    model.reasoning_efforts,
    metadata.reasoningEfforts,
    metadata.reasoning_efforts,
  ];
  return (
    flags.some((value) => value === true) ||
    grokBuildString(
      model.reasoningEffort,
      model.reasoning_effort,
      metadata.reasoningEffort,
      metadata.reasoning_effort
    ) !== undefined ||
    effortLists.some((value) => Array.isArray(value) && value.length > 0)
  );
}

function getGrokBuildReasoningEfforts(
  model: GrokBuildModelRecord,
  metadata: GrokBuildModelRecord
): string[] {
  const supported = new Set(GROK_BUILD_SUPPORTED_REASONING_EFFORTS);
  const effortLists = [
    model.reasoningEfforts,
    model.reasoning_efforts,
    metadata.reasoningEfforts,
    metadata.reasoning_efforts,
  ];
  const hasExplicitEffortList = effortLists.some((value) => Array.isArray(value));
  const discovered = effortLists
    .flatMap((value) => (Array.isArray(value) ? value : []))
    .map((value) => {
      if (typeof value === "string") return value;
      if (value && typeof value === "object") {
        const record = value as { value?: unknown; id?: unknown };
        const named = typeof record.value === "string" ? record.value.trim() : "";
        if (named) return named;
        return typeof record.id === "string" ? record.id : "";
      }
      return "";
    })
    .map((value) => value.trim().toLowerCase())
    .filter((value) => supported.has(value));
  if (hasExplicitEffortList) return [...new Set(discovered)];

  const singleEffort = grokBuildString(
    model.reasoningEffort,
    model.reasoning_effort,
    metadata.reasoningEffort,
    metadata.reasoning_effort
  )?.toLowerCase();
  if (singleEffort && supported.has(singleEffort)) return [singleEffort];
  // No list in the payload. The boolean only proves reasoning exists.
  // grok-4.5 advertises low/medium/high. xhigh is kept only when named.
  return hasGrokBuildReasoning(model, metadata) ? ["low", "medium", "high"] : [];
}

function normalizeGrokBuildModel(value: unknown): GrokBuildModelRecord | null {
  const model = asGrokBuildRecord(value);
  const metadata = asGrokBuildRecord(model._meta);
  const catalogId = grokBuildString(model.id);
  const id = grokBuildString(
    model.model,
    model.modelId,
    catalogId,
    metadata.model,
    metadata.modelId
  );
  const hidden = model.hidden === true || metadata.hidden === true;
  // grok-cli always uses OAuth session auth. Official Grok Build visibility
  // keeps supported_in_api=false models available to session users and only
  // hides them from API-key users.
  if (!id || hidden) return null;

  const backend = grokBuildString(
    model.apiBackend,
    model.api_backend,
    metadata.apiBackend,
    metadata.api_backend
  );
  // This provider currently executes against /v1/responses. Grok Build can
  // advertise chat_completions or messages backends too, but exposing those
  // here would route their request shape to the wrong upstream endpoint.
  if (backend !== "responses") return null;

  const inputTokenLimit = resolveGrokBuildInputTokenLimit(model, metadata, id);
  const outputTokenLimit = grokBuildPositiveNumber(
    model.maxCompletionTokens,
    model.max_completion_tokens
  );
  const description = grokBuildString(model.description);
  const supportsThinking = hasGrokBuildReasoning(model, metadata);
  const supportedThinkingEfforts = getGrokBuildReasoningEfforts(model, metadata);

  return {
    id,
    name: grokBuildString(model.name, id) || id,
    owned_by: "grok-cli",
    ...(description ? { description } : {}),
    ...(typeof inputTokenLimit === "number" ? { inputTokenLimit } : {}),
    ...(outputTokenLimit ? { outputTokenLimit } : {}),
    ...(supportsThinking ? { supportsThinking: true } : {}),
    ...(supportedThinkingEfforts.length > 0 ? { supportedThinkingEfforts } : {}),
    apiFormat: "responses",
    supportedEndpoints: ["responses"],
  };
}

function parseGrokBuildModels(data: unknown): GrokBuildModelRecord[] {
  return getGrokBuildModelItems(data)
    .map(normalizeGrokBuildModel)
    .filter((model): model is GrokBuildModelRecord => model !== null);
}

const KIMI_CODING_MODELS_CONFIG: ProviderModelsConfigEntry = {
  url: KIMI_CODING_MODELS_URL,
  method: "GET",
  headers: { Accept: "application/json" },
  buildHeaders: (token, connection) => {
    if (connection?.authType === "apikey" || connection?.authType === "api_key") {
      return {
        Accept: "application/json",
        "x-api-key": token,
      };
    }

    return {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      "User-Agent": getKimiCodeCliUserAgent(),
      ...buildKimiCodeIdentityHeaders(connection?.providerSpecificData || {}),
    };
  },
  parseResponse: parseKimiCodingModels,
};

const OPENCODE_DISCOVERY_PARSE = (data: any) => data.data || data.models || [];

/**
 * Stable background-identity seed for one connection. Prefers the workspace id
 * (all three spellings the providerSpecificData validator accepts) so
 * connections sharing a workspace group under one upstream identity, then
 * falls back to the connection id so a workspace-less connection still gets a
 * deterministic session instead of a fresh anonymous UUID per discovery call.
 */
function readOpencodeBackgroundSeed(connection?: ProviderModelsHeaderContext): string | null {
  const psd = connection?.providerSpecificData;
  if (psd && typeof psd === "object") {
    const record = psd as Record<string, unknown>;
    for (const key of ["openCodeGoWorkspaceId", "opencodeGoWorkspaceId", "workspaceId"] as const) {
      const value = record[key];
      if (typeof value === "string" && value.trim().length > 0) return value.trim();
    }
  }
  const id = connection?.id;
  return typeof id === "string" && id.trim().length > 0 ? id.trim() : null;
}

/**
 * Discovery entry for the opencode-family providers with the OpenCode CLI
 * identity headers attached (User-Agent + x-opencode-session/request/client/
 * project). Bare runtime fetches (UA "Bun fetch", no session header) are
 * exactly the shape OpenCode's operator warning names — enforcement of the
 * header is announced from 2026-09-06. The session id is a stable
 * per-workspace/connection fingerprint so background discovery groups under
 * one identity upstream instead of a fresh anonymous client per call.
 *
 * The catalog endpoint authenticates with `x-api-key`. Live probes on
 * 2026-10-23 (three accounts, zen and go) answered a bearer with
 * 401 {"code":"api_key_expired"} while the same key returned the full catalog
 * under `x-api-key` (85 zen models, 36 go models). Sending both headers still
 * 401s — the bearer branch wins — so the bearer must not be present here.
 * Inference keeps its own headers in `open-sse/executors/opencode.ts`, which
 * authenticates the Zen responses endpoint with `x-api-key` and the chat and
 * opencode-go responses endpoints with a bearer; that split is the executor's
 * concern and is left untouched here.
 */
function buildOpencodeModelsDiscoveryEntry(url: string): ProviderModelsConfigEntry {
  return {
    url,
    method: "GET",
    headers: { Accept: "application/json" },
    buildHeaders: (token, connection) => ({
      Accept: "application/json",
      "x-api-key": token,
      ...buildOpencodeBackgroundHeaders({ seed: readOpencodeBackgroundSeed(connection) }),
    }),
    parseResponse: OPENCODE_DISCOVERY_PARSE,
  };
}
// Also used, behind the XAI_OAUTH_LIVE_MODEL_DISCOVERY flag, to fetch a live
// catalog for xai-oauth (see getXaiOauthLiveModelsConfig below). Whether x.ai
// accepts an OAuth bearer at this endpoint is unverified — that is why
// xai-oauth is not registered in PROVIDER_MODELS_CONFIG below and stays on
// its frozen static seed (open-sse/config/providers/registry/xai/index.ts)
// unless the flag is explicitly turned on.
// x.ai /v1/models lists Grok Imagine media models next to the chat models without a
// type field. Tag them so they stay out of chat catalogs and auto/* pools.
function tagXaiMediaModel(model: unknown) {
  if (!model || typeof model !== "object") return model;
  const id = typeof (model as { id?: unknown }).id === "string" ? (model as { id: string }).id : "";
  if (/^grok-imagine-image/i.test(id)) {
    return { ...model, supportedEndpoints: ["images"], modelType: "image" };
  }
  if (/^grok-imagine-video/i.test(id)) return { ...model, supportedEndpoints: ["videos"] };
  return model;
}

export const XAI_MODELS_CONFIG: ProviderModelsConfigEntry = {
  url: "https://api.x.ai/v1/models",
  method: "GET",
  headers: { "Content-Type": "application/json" },
  authHeader: "Authorization",
  authPrefix: "Bearer ",
  parseResponse: (data) => {
    const models = data.data || data.models || [];
    return Array.isArray(models) ? models.map(tagXaiMediaModel) : models;
  },
};

/**
 * Resolve the live-discovery config for xai-oauth when the
 * XAI_OAUTH_LIVE_MODEL_DISCOVERY flag is on, or `undefined` when it is off
 * (or its resolution throws) so the caller falls back to the frozen static
 * seed — the flag defaults to "true" and fails closed on any error.
 */
export function getXaiOauthLiveModelsConfig(): ProviderModelsConfigEntry | undefined {
  try {
    return isFeatureFlagEnabled("XAI_OAUTH_LIVE_MODEL_DISCOVERY") ? XAI_MODELS_CONFIG : undefined;
  } catch {
    return undefined;
  }
}

// OpenRouter's /api/v1/models is public (200 with or without a key) and is also
// the catalog served by fal.ai's OpenRouter router. Shared so both entries stay
// in sync; only the real OpenRouter connection authenticates the probe.
const OPENROUTER_PUBLIC_MODELS_CONFIG: ProviderModelsConfigEntry = {
  url: "https://openrouter.ai/api/v1/models",
  method: "GET",
  headers: { "Content-Type": "application/json" },
  parseResponse: (data) => data.data || [],
};

// Provider models endpoints configuration
export const PROVIDER_MODELS_CONFIG: Record<string, ProviderModelsConfigEntry> = {
  alibaba: ALIBABA_MODEL_STUDIO_MODELS_CONFIG,
  "alibaba-cn": ALIBABA_MODEL_STUDIO_MODELS_CONFIG,
  claude: {
    url: "https://api.anthropic.com/v1/models?limit=1000",
    method: "GET",
    headers: {
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json",
    },
    buildHeaders: (_token, context) =>
      buildClaudeModelsHeaders({
        accessToken: context?.accessToken,
        apiKey: context?.apiKey,
      }),
    parseResponse: (data) => data.data || [],
  },
  gemini: {
    url: "https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authQuery: "key", // Use query param for API key
    parseResponse: (data) => parseGeminiModelsList(data),
  },
  huggingface: {
    url: "https://router.huggingface.co/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => normalizeOpenAiLikeModelsResponse(data, "huggingface"),
  },
  "qwen-cloud": QWEN_CLOUD_TEXT_MODELS_CONFIG,
  "qwen-cloud-token-plan": QWEN_CLOUD_TOKEN_PLAN_TEXT_MODELS_CONFIG,
  antigravity: {
    url: getAntigravityModelsDiscoveryUrls()[0],
    method: "POST",
    headers: getAntigravityContentHeaders("ide"),
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    body: {},
    parseResponse: (data) => data.models || [],
  },
  // #7016: AgentRouter rejects /v1/models unless the request carries the same
  // Claude Code wire image the chat path uses (it adopts the dynamic CC wire
  // image while keeping its own x-api-key auth — see #6056). Without these
  // headers the gateway WAF 4xx's the request and model import silently falls
  // back to the local catalog ("API unavailable — using local catalog").
  agentrouter: {
    url: "https://agentrouter.org/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    buildHeaders: (token: string) => {
      const wire = buildClaudeCodeCompatibleHeaders(token, false, undefined, {});
      const out: Record<string, string> = { ...wire };
      // Keep AgentRouter's own x-api-key auth scheme (#6056); the CC helper
      // adds a Bearer Authorization we must not send.
      for (const key of Object.keys(out)) {
        if (key.toLowerCase() === "authorization") delete out[key];
      }
      if (token) out["x-api-key"] = token;
      return out;
    },
    parseResponse: (data: any) => (Array.isArray(data) ? data : data?.data || data?.models || []),
  },
  openai: {
    url: "https://api.openai.com/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || [],
  },
  "grok-cli": {
    url: GROK_BUILD_MODELS_URL,
    method: "GET",
    headers: {},
    buildHeaders: (token, context) => {
      const providerData = asGrokBuildRecord(context?.providerSpecificData);
      return getGrokBuildModelsHeaders({
        token,
        userId: grokBuildString(providerData.userId),
        email: grokBuildString(context?.email, providerData.email),
        principalType: grokBuildString(providerData.principalType),
      });
    },
    parseResponse: parseGrokBuildModels,
  },
  openrouter: {
    ...OPENROUTER_PUBLIC_MODELS_CONFIG,
    authHeader: "Authorization",
    authPrefix: "Bearer ",
  },
  // fal's router serves the OpenRouter catalog but has no /models endpoint of
  // its own. Deliberately no authHeader, and no connection custom headers
  // either: the connection's fal key and headers must never reach openrouter.ai.
  "fal-openrouter": {
    ...OPENROUTER_PUBLIC_MODELS_CONFIG,
    skipConnectionCustomHeaders: true,
  },
  aimlapi: {
    // #5570: AI/ML API's live catalog lives at the public, auth-free /models
    // database endpoint (NOT /v1/models). The registry has no modelsUrl, so
    // without this entry the route falls back to the static seed.
    //
    // The two premises in the original #5570 comment went stale and silently
    // zeroed this provider out (936 catalog rows -> 0 discovered models -> the
    // 6-entry static seed):
    //   1. the response is NOT a bare array — it is the OpenAI-style envelope
    //      `{ "object": "list", "data": [...] }`, so `Array.isArray(data)` was
    //      false and every row was discarded before the filter even ran;
    //   2. the chat `type` vocabulary is now `openai/chat-completions`; the old
    //      `chat-completion` spelling matches 0 of 936 rows (verified against the
    //      live catalog 2026-09-03).
    // Both spellings are accepted below so a future vocabulary change degrades to
    // "older models missing" rather than "provider has no models", and the bare
    // array is still unwrapped for the same reason. Non-chat rows (video, image,
    // TTS, batches) are dropped outright — the previous `chat.length ? chat : all`
    // fallback would have surfaced 583 non-chat ids in a chat model picker, which
    // is what hid defect 2 from the tests.
    url: "https://api.aimlapi.com/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    parseResponse: (data) => {
      const rows = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
      return rows
        .filter((m) => AIMLAPI_CHAT_MODEL_TYPES.has(m?.type))
        .map((m) => ({ id: m?.id, name: m?.info?.name || m?.id }))
        .filter((m) => typeof m.id === "string" && m.id);
    },
  },
  thebai: {
    url: "https://api.theb.ai/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  fenayai: {
    url: "https://fenayai.com/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  chutes: {
    url: "https://llm.chutes.ai/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  kimi: {
    url: "https://api.moonshot.ai/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || [],
  },
  "kimi-coding": {
    ...KIMI_CODING_MODELS_CONFIG,
  },
  "kimi-coding-apikey": {
    ...KIMI_CODING_MODELS_CONFIG,
    buildHeaders: (token) => ({
      Accept: "application/json",
      "x-api-key": token,
    }),
  },
  anthropic: {
    url: "https://api.anthropic.com/v1/models",
    method: "GET",
    headers: {
      "Anthropic-Version": "2023-06-01",
      "Content-Type": "application/json",
    },
    authHeader: "x-api-key",
    parseResponse: (data) => data.data || [],
  },
  deepseek: {
    url: "https://api.deepseek.com/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  groq: {
    url: "https://api.groq.com/openai/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  blackbox: {
    url: "https://api.blackbox.ai/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  xai: XAI_MODELS_CONFIG,
  // xai-oauth intentionally NOT registered here: it stays on the frozen
  // static seed unless XAI_OAUTH_LIVE_MODEL_DISCOVERY is on (see
  // getXaiOauthLiveModelsConfig above) — keeping this map's keys in lockstep
  // with HARDCODED_MODELS_CONFIG_IDS (tests/unit/discovery-class.test.ts)
  // means the flag gate has to live at the lookup call site, not here.
  mistral: {
    url: "https://api.mistral.ai/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },

  together: {
    url: "https://api.together.xyz/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  // OpenVecta (https://openvecta.com/) — OpenAI-compatible `/v1/models` returning
  // { object: "list", data: [{ id, context_length, owned_by, … }, …] }. Bearer
  // token with the `ov_sk_…` prefix. Same discovery shape as Together AI /
  // Cerebras / NVIDIA NIM (live-fetch path; registry seed is the offline fallback).
  openvecta: {
    url: "https://api.openvecta.com/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  empiriolabs: {
    url: "https://api.empiriolabs.ai/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: parseEmpirioLabsChatModels,
  },
  telnyx: {
    url: "https://api.telnyx.com/v2/ai/openai/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: parseTelnyxChatModels,
  },
  trustedrouter: {
    url: "https://api.trustedrouter.com/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: parseTrustedRouterChatModels,
  },
  llmtr: {
    url: LLMTR_MODELS_URL,
    method: "GET",
    headers: {},
    parseResponse: parseLlmtrChatModels,
  },
  openference: {
    url: "https://api.openference.com/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  "openference-api": {
    url: "https://api.openference.com/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  fireworks: {
    url: "https://api.fireworks.ai/inference/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  cerebras: {
    url: "https://api.cerebras.ai/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  // Import exposes Cline's full official catalog but never mixes the separate
  // ClinePass subscription namespace into the Cline provider.
  cline: {
    url: CLINE_MODELS_ENDPOINT,
    method: "GET",
    headers: { Accept: "application/json" },
    parseResponse: parseClineModels,
  },
  // The full Cline catalog currently omits subscription entries. Keep ClinePass
  // import on the authoritative clinePass bucket instead of returning an empty list.
  clinepass: {
    url: CLINEPASS_MODELS_ENDPOINT,
    method: "GET",
    headers: { Accept: "application/json" },
    parseResponse: parseClinepassRecommendedModels,
  },
  // Perplexity's /v1/models lists the Agent API catalog (vendor-prefixed agent
  // ids), but chat only accepts the Sonar family on /chat/completions. Import
  // must keep Sonar-family ids only (#11060).
  perplexity: {
    url: "https://api.perplexity.ai/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: parsePerplexitySonarModels,
  },
  // Sidehop's /v1/models also lists jev-1.14 (served on /v1/decisions); keep chat rows only.
  sidehop: {
    url: "https://api.sidehop.com/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: parseSidehopChatModels,
  },
  // HIPS lists every model type on /v1/models; `hips.task` says which rows are chat models.
  hips: {
    url: "https://ai.hips.com/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => (data.data || []).filter((m) => m.hips?.task === "chat"),
  },
  cohere: {
    url: "https://api.cohere.com/v2/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  nvidia: {
    url: "https://integrate.api.nvidia.com/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  nebius: {
    url: "https://api.tokenfactory.nebius.com/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  kilocode: {
    url: "https://api.kilo.ai/api/openrouter/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  "ollama-cloud": {
    // Hosted Ollama lists directly callable models at /api/tags (#16823).
    url: "https://ollama.com/api/tags",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    // Ollama tag rows use name/model, not id; the synced catalog needs id.
    parseResponse: (data) => {
      const models = Array.isArray(data?.models)
        ? data.models
        : Array.isArray(data?.data)
          ? data.data
          : [];
      return models.flatMap((model: any) => {
        if (!model || typeof model !== "object") return [];
        const id = [model.id, model.model, model.name].find(
          (value) => typeof value === "string" && value.trim().length > 0
        );
        if (typeof id !== "string") return [];
        const normalizedId = id.trim();
        const name =
          typeof model.name === "string" && model.name.trim() ? model.name.trim() : normalizedId;
        return [{ ...model, id: normalizedId, name }];
      });
    },
  },
  "cloudflare-ai": {
    url: CLOUDFLARE_MODELS_SEARCH_URL,
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    // #4259: Cloudflare's `/ai/models/search` returns `{ id: "<uuid>", name: "@cf/..." }`.
    // `name` is the usable model slug; `id` is an internal UUID. Map `name`→id so the
    // dashboard/import surfaces callable model ids (`@cf/...`) instead of UUIDs.
    // The search is page-numbered and also lists embeddings/speech/classifiers.
    parseResponse: parseCloudflareModelsSearch,
    nextPageUrl: nextCloudflareModelsPageUrl,
  },
  synthetic: {
    url: "https://api.synthetic.new/openai/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  "kilo-gateway": {
    url: "https://api.kilo.ai/api/gateway/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  "command-code": {
    url: "https://api.commandcode.ai/provider/v1/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  // OpenCode CLI identity headers on both opencode-family entries (see
  // buildOpencodeModelsDiscoveryEntry above for why — bare "Bun fetch" calls
  // without x-opencode-session are what OpenCode's operator warning names).
  "opencode-zen": buildOpencodeModelsDiscoveryEntry("https://opencode.ai/zen/v1/models"),
  "opencode-go": buildOpencodeModelsDiscoveryEntry("https://opencode.ai/zen/go/v1/models"),
  // #21219 — z.ai's API-key provider serves an OpenAI-shaped model list on the
  // general /api/paas/v4/models surface (verified live 2026-11-25, Bearer auth,
  // 13 glm ids). Same key family as the coding-plan endpoints; the Anthropic-compat
  // /api/anthropic/v1/models surface returns the same ids, but this entry keeps the
  // general surface so both pay-as-you-go and coding-plan keys work. Mirror of the
  // working glm-cn entry (open.bigmodel.cn).
  zai: {
    url: "https://api.z.ai/api/paas/v4/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  "glm-cn": {
    url: "https://open.bigmodel.cn/api/coding/paas/v4/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  gitlawb: {
    url: "https://opengateway.gitlawb.com/v1/xiaomi-mimo/models",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => data.data || data.models || [],
  },
  chatplayground: buildChatPlaygroundModelsDiscoveryEntry(),
  cpl: buildChatPlaygroundModelsDiscoveryEntry(),
  // CodeBuddy CN's official CLI reads this authenticated product catalog. Keep
  // the registry snapshot as offline fallback and replace it with the account's
  // live chat roster after a successful discovery sync.
  "codebuddy-cn": {
    url: "https://copilot.tencent.com/v3/config",
    method: "GET",
    // A getter: the User-Agent follows the shared CodeBuddy CN version on every sync.
    get headers() {
      return {
        "Content-Type": "application/json",
        "User-Agent": getCodeBuddyCnUserAgent(),
        "X-Product": "SaaS",
        "X-IDE-Type": "CLI",
        "X-IDE-Name": "CLI",
        "x-requested-with": "XMLHttpRequest",
        "x-codebuddy-request": "1",
      };
    },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => normalizeCodeBuddyCnModelsResponse(data),
  },
  // WorkBuddy serves no OpenAI-shaped /models endpoint (/v1/models and
  // /v2/models both 404) and its bundled catalog is known to be stale, so the
  // roster is read from the authenticated config the official CLI itself uses.
  // The registry entry stays `models: []` + `passthroughModels: true`; this is
  // what fills the dashboard. See normalizeWorkbuddyModelsResponse for what was
  // verified live vs. taken from the shipped CLI catalog.
  workbuddy: {
    url: "https://www.workbuddy.ai/v3/config",
    method: "GET",
    headers: { "Content-Type": "application/json", ...getWorkbuddyClientHeaders() },
    authHeader: "Authorization",
    authPrefix: "Bearer ",
    parseResponse: (data) => normalizeWorkbuddyModelsResponse(data),
  },
};
