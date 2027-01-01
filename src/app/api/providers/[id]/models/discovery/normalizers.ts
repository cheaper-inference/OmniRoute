import { z } from "zod";
import { SAFE_OUTBOUND_FETCH_PRESETS, safeOutboundFetch } from "@/shared/network/safeOutboundFetch";
import { getProviderOutboundGuard } from "@/shared/network/outboundUrlGuardPolicy";
import {
  getAntigravityModelsDiscoveryUrls,
  getAntigravityFetchAvailableModelsUrls,
} from "@omniroute/open-sse/config/antigravityUpstream.ts";
import { getAntigravityContentHeaders } from "@omniroute/open-sse/services/antigravityHeaders.ts";
import { resolveAntigravityClientVersion } from "@omniroute/open-sse/services/antigravityClientProfile.ts";
import {
  getClientVisibleAntigravityModelName,
  isDiscoverableAntigravityModelId,
  sortByAntigravityCatalogOrder,
  toClientAntigravityModelId,
} from "@omniroute/open-sse/config/antigravityModelAliases.ts";
import {
  getClientVisibleAgyModelName,
  isDiscoverableAgyModelId,
} from "@omniroute/open-sse/config/agyModels.ts";
import {
  normalizeAntigravityClientProfile,
  type AntigravityClientProfile,
} from "@/shared/constants/antigravityClientProfile";
import {
  ensureAntigravityProjectAssigned,
  isUsableAntigravityProjectId,
} from "@omniroute/open-sse/services/antigravityProjectBootstrap.ts";
import { persistDiscoveredAntigravityProjectId } from "@omniroute/open-sse/services/antigravityProjectPersist.ts";
import { createAntigravityCliFetch } from "@omniroute/open-sse/utils/antigravityGoFetch.ts";
import { collapseProviderPrefix } from "@/shared/utils/modelIdPrefix";
import { hasPayloadPaidEvidence } from "@/shared/utils/payloadFreeEvidence";
import { requiresLiveFreeEvidence } from "@/shared/utils/freeModels";
import { asRecord, toNonEmptyString } from "./helpers";
import type { DiscoveryFailure } from "@/shared/discovery/degradedCause";

const antigravityDiscoveryInflight = new Map<
  string,
  Promise<{ models: Array<{ id: string; name: string }>; failure?: DiscoveryFailure }>
>();

type AntigravityDiscoveryModel = {
  id: string;
  name: string;
  isInternal?: boolean;
  /** Listed in the selector groups of the account's own response. */
  offeredByAccount?: true;
  /** Token window advertised by the upstream discovery payload, when present. */
  inputTokenLimit?: number;
  outputTokenLimit?: number;
};

/**
 * Forward discovery-advertised token windows when the upstream payload carries
 * them. Field names are probed defensively (payload shape is not contractual);
 * absent/non-numeric fields yield no entry, so nothing downstream changes.
 */
function extractDiscoveryTokenLimits(item: Record<string, unknown>): {
  inputTokenLimit?: number;
  outputTokenLimit?: number;
} {
  const limits: { inputTokenLimit?: number; outputTokenLimit?: number } = {};
  const input = item.inputTokenLimit ?? item.contextWindow ?? item.maxTokens;
  if (typeof input === "number" && Number.isFinite(input) && input > 0) {
    limits.inputTokenLimit = input;
  }
  const output = item.outputTokenLimit ?? item.maxOutputTokens;
  if (typeof output === "number" && Number.isFinite(output) && output > 0) {
    limits.outputTokenLimit = output;
  }
  return limits;
}

// Sentinel thinkingLevel used by Cloud Code `:fetchAvailableModels` for client-side
// Orchestrator planner/worker modes (normal reasoning tiers use 1..4).
const ANTIGRAVITY_ORCHESTRATOR_THINKING_LEVEL = 100;

/**
 * Extract the account-selectable model ids from `:fetchAvailableModels`'s `agentModelSorts`.
 * Cloud Code keeps internal/auxiliary/legacy models in `models` without `isInternal: true`
 * and omits them from `agentModelSorts` for consumer accounts while still listing whatever
 * models an Enterprise account can select. Returns `null` when `agentModelSorts` is absent.
 */
function extractAgentModelSortIds(data: unknown): Set<string> | null {
  const listOf = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);
  const sorts = asRecord(data).agentModelSorts;
  if (!Array.isArray(sorts)) return null;
  const ids = sorts
    .flatMap((sort) => listOf(asRecord(sort).groups))
    .flatMap((group) => listOf(asRecord(group).modelIds))
    .filter((id): id is string => typeof id === "string")
    .map((id) => id.trim())
    .filter((id) => id.length > 0);
  return ids.length > 0 ? new Set(ids) : null;
}

function isInternalOrClientOnlyItem(item: Record<string, unknown>): boolean {
  return item.isInternal === true || item.thinkingLevel === ANTIGRAVITY_ORCHESTRATOR_THINKING_LEVEL;
}

function applyAgentModelSortsFilter(
  models: AntigravityDiscoveryModel[],
  sortIds: Set<string> | null
): AntigravityDiscoveryModel[] {
  if (!sortIds) return models;
  const matched = models
    .filter((model) => sortIds.has(model.id))
    .map((model) => ({ ...model, offeredByAccount: true as const }));
  return matched.length > 0 ? matched : models;
}

export function normalizeAntigravityModelsResponse(data: unknown): AntigravityDiscoveryModel[] {
  const payload = asRecord(data).models;
  const sortIds = extractAgentModelSortIds(data);

  if (Array.isArray(payload)) {
    const normalized = payload
      .map((value) => {
        const item = asRecord(value);
        const id =
          typeof item.id === "string"
            ? item.id
            : typeof item.name === "string"
              ? item.name
              : typeof item.model === "string"
                ? item.model
                : "";
        const name =
          typeof item.displayName === "string"
            ? item.displayName
            : typeof item.name === "string"
              ? item.name
              : id;
        return id
          ? {
              id,
              name,
              ...extractDiscoveryTokenLimits(item),
              ...(isInternalOrClientOnlyItem(item) ? { isInternal: true } : {}),
            }
          : null;
      })
      .filter((value): value is AntigravityDiscoveryModel => Boolean(value));
    return applyAgentModelSortsFilter(normalized, sortIds);
  }

  const modelsById = asRecord(payload);
  const normalized = Object.entries(modelsById)
    .map(([id, value]) => {
      const item = asRecord(value);
      const name =
        typeof item.displayName === "string"
          ? item.displayName
          : typeof item.name === "string"
            ? item.name
            : id;
      return id
        ? {
            id,
            name,
            ...extractDiscoveryTokenLimits(item),
            ...(isInternalOrClientOnlyItem(item) ? { isInternal: true } : {}),
          }
        : null;
    })
    .filter((value): value is AntigravityDiscoveryModel => Boolean(value));
  return applyAgentModelSortsFilter(normalized, sortIds);
}

export function filterUserCallableAntigravityModels(
  models: AntigravityDiscoveryModel[],
  provider: "antigravity" | "agy" = "antigravity"
) {
  return sortByAntigravityCatalogOrder(
    models.filter(
      (model) =>
        model.isInternal !== true &&
        (provider === "agy"
          ? isDiscoverableAgyModelId(model.id, model.offeredByAccount === true)
          : isDiscoverableAntigravityModelId(model.id, model.offeredByAccount === true))
    )
  );
}

/**
 * Antigravity serves Gemini through Cloud Code generateContent, which accepts
 * inline image/audio/video/PDF parts. Discovery carries no modality fields, so
 * without this declaration media combos dropped every Antigravity Gemini target.
 */
const ANTIGRAVITY_GEMINI_INPUT_TYPES = ["text", "image", "audio", "video", "pdf"];

export function mapAntigravityModelForClient(
  model: {
    id: string;
    name: string;
    inputTokenLimit?: number;
    outputTokenLimit?: number;
    offeredByAccount?: true;
  },
  provider: "antigravity" | "agy" = "antigravity"
): {
  id: string;
  name: string;
  inputTokenLimit?: number;
  outputTokenLimit?: number;
  supportedInputTypes?: string[];
  offeredByAccount?: true;
} {
  const clientId = toClientAntigravityModelId(model.id);
  return {
    ...(/^gemini-/i.test(clientId)
      ? { supportedInputTypes: [...ANTIGRAVITY_GEMINI_INPUT_TYPES] }
      : {}),
    id: clientId,
    name:
      provider === "agy"
        ? getClientVisibleAgyModelName(clientId, model.name)
        : getClientVisibleAntigravityModelName(clientId, model.name),
    ...(typeof model.inputTokenLimit === "number"
      ? { inputTokenLimit: model.inputTokenLimit }
      : {}),
    ...(typeof model.outputTokenLimit === "number"
      ? { outputTokenLimit: model.outputTokenLimit }
      : {}),
    // Kept on the model card so the import step applies the same rule as discovery.
    ...(model.offeredByAccount === true ? { offeredByAccount: true as const } : {}),
  };
}

function discoverAntigravityProject(
  accessToken: string,
  fetchImpl: Parameters<typeof ensureAntigravityProjectAssigned>[1],
  profile: AntigravityClientProfile,
  authMethod: unknown
) {
  return ensureAntigravityProjectAssigned(
    accessToken,
    fetchImpl,
    profile,
    undefined,
    undefined,
    authMethod
  );
}

export async function fetchAntigravityDiscoveryModelsCached(
  accessToken: string,
  connectionId: string,
  proxy: unknown,
  providerSpecificData?: unknown,
  provider: "antigravity" | "agy" = "antigravity"
): Promise<{
  models: Array<{
    id: string;
    name: string;
    inputTokenLimit?: number;
    outputTokenLimit?: number;
    supportedInputTypes?: string[];
  }>;
  failure?: DiscoveryFailure;
}> {
  const { clientProfile, authMethod } = asRecord(providerSpecificData);
  const profile = normalizeAntigravityClientProfile(clientProfile);
  const cacheKey = `${provider}:${connectionId}:${accessToken.substring(0, 16)}:${profile}`;
  const inflight = antigravityDiscoveryInflight.get(cacheKey);
  if (inflight) return inflight;

  const promise = (async () => {
    await resolveAntigravityClientVersion(profile);
    const cliFetch = createAntigravityCliFetch(profile, { provider });
    const discovered = await discoverAntigravityProject(accessToken, cliFetch, profile, authMethod);
    if (isUsableAntigravityProjectId(discovered)) {
      // #8491: persist the recovered id so it survives the next token refresh
      // or process restart instead of being silently rediscovered every time.
      await persistDiscoveredAntigravityProjectId(
        connectionId,
        discovered,
        asRecord(providerSpecificData)
      );
    }

    // The first attempt that produced no model explains the fallback.
    let failure: DiscoveryFailure | undefined;

    for (const discoveryUrl of [
      ...getAntigravityFetchAvailableModelsUrls(),
      ...getAntigravityModelsDiscoveryUrls(),
    ]) {
      try {
        const response = await safeOutboundFetch(discoveryUrl, {
          ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
          guard: getProviderOutboundGuard(),
          proxyConfig: proxy,
          method: "POST",
          headers: getAntigravityContentHeaders(profile, accessToken, authMethod),
          body: JSON.stringify({}),
          ...(profile === "cli" ? { fetchFn: cliFetch } : {}),
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.warn(
            `[models] ${provider} discovery failed at ${discoveryUrl} (${response.status}): ${errorText}`
          );
          failure = failure ?? { status: response.status };
          continue;
        }

        const models = filterUserCallableAntigravityModels(
          normalizeAntigravityModelsResponse(await response.json()),
          provider
        ).map((model) => mapAntigravityModelForClient(model, provider));
        if (models.length > 0) {
          return { models };
        }
        failure = failure ?? { code: "EMPTY_CATALOG" };
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.warn(`[models] ${provider} discovery threw for ${discoveryUrl}: ${message}`);
        failure = failure ?? {};
      }
    }

    return { models: [], ...(failure ? { failure } : {}) };
  })().finally(() => {
    antigravityDiscoveryInflight.delete(cacheKey);
  });

  antigravityDiscoveryInflight.set(cacheKey, promise);
  return promise;
}

export function normalizeDataRobotCatalogResponse(
  data: unknown
): Array<{ id: string; name: string }> {
  const items = Array.isArray(asRecord(data).data) ? (asRecord(data).data as unknown[]) : [];

  return items
    .map((value) => {
      const item = asRecord(value);
      const model =
        toNonEmptyString(item.model) || toNonEmptyString(item.id) || toNonEmptyString(item.name);
      if (!model) return null;
      if (item.isActive === false) return null;
      const name =
        toNonEmptyString(item.label) ||
        toNonEmptyString(item.displayName) ||
        toNonEmptyString(item.name) ||
        model;
      return { id: model, name };
    })
    .filter((value): value is { id: string; name: string } => Boolean(value));
}

// Upstream fields that declare supported reasoning efforts (#15762). Only these are carried
// through so the sync extractor sees them; spreading the whole record would alter other flows.
const OPENAI_LIKE_EFFORT_DECLARATION_KEYS = [
  "reasoning",
  "supported_reasoning_levels",
  "thinking",
  "metadata",
  "capabilities",
  "supportedThinkingEfforts",
  "reasoning_options",
  "vendors",
] as const;

function pickEffortDeclarations(item: Record<string, unknown>): Record<string, unknown> {
  const picked: Record<string, unknown> = {};
  for (const key of OPENAI_LIKE_EFFORT_DECLARATION_KEYS) {
    if (item[key] !== undefined && item[key] !== null) picked[key] = item[key];
  }
  return picked;
}

// Preserve live free evidence for providers without catalog rows (SiliconFlow, Nous Portal:
// an unsuffixed free id has nothing else, #19562) and other providers' paid vetoes through
// discovery. Project only the fields consumed by payloadFreeEvidence.
function pickPricingEvidence(item: Record<string, unknown>): Record<string, unknown> {
  const picked: Record<string, unknown> = {};
  for (const key of ["pricing", "isFree", "is_free", "free", "tags"] as const) {
    if (item[key] !== undefined && item[key] !== null) picked[key] = item[key];
  }
  return picked;
}

// The model limits that the sync extractor reads. Only a positive finite number is a limit.
function pickTokenLimits(item: Record<string, unknown>): Record<string, unknown> {
  // An image, video or audio model may report the cap of one prompt here (Poe: 150 to 2000). As a
  // chat window it would refuse a conversation that reaches the provider today.
  const outputs = modelStringList.safeParse(
    item.output_modalities ?? asRecord(item.architecture).output_modalities
  ).data;
  if (outputs?.length && !outputs.some((output) => output.toLowerCase() === "text")) return {};
  const picked: Record<string, unknown> = {};
  for (const key of ["context_length", "max_model_len", "max_output_tokens"] as const) {
    const value = item[key];
    if (typeof value === "number" && Number.isFinite(value) && value > 0) picked[key] = value;
  }
  return picked;
}

const modelStringList = z.array(z.string().trim().min(1)).max(100);
const nousEndpointsByModality = new Map([
  ["text", "chat"],
  ["image", "images"],
  ["embedding", "embeddings"],
  ["embeddings", "embeddings"],
]);

function readNousModelEndpoints(
  item: Record<string, unknown>,
  architecture: Record<string, unknown>,
  modality: string | null
): string[] {
  const declared = modelStringList.safeParse(item.supportedEndpoints).data;
  if (declared?.length) return declared;

  // Only the output side determines which endpoint serves the model. Image input can be chat.
  const [, output] = modality?.split("->", 2) ?? [];
  const outputs = modelStringList.safeParse(
    item.output_modalities ?? architecture.output_modalities
  ).data;
  const modelKinds = [toNonEmptyString(item.kind), toNonEmptyString(item.type)];
  const evidence = outputs?.length ? outputs : (output?.split("+") ?? modelKinds);
  return evidence.flatMap((value) => {
    const endpoint = nousEndpointsByModality.get(value?.trim().toLowerCase() ?? "");
    return endpoint ? [endpoint] : [];
  });
}

function pickNousModelCapabilities(item: Record<string, unknown>): Record<string, unknown> {
  const architecture = asRecord(item.architecture);
  const modality = toNonEmptyString(architecture.modality) || toNonEmptyString(item.modality);
  const inputModalities = modelStringList.safeParse(
    item.input_modalities ?? architecture.input_modalities
  ).data;
  const supportedEndpoints = readNousModelEndpoints(item, architecture, modality);
  return {
    ...(modality ? { modality } : {}),
    ...(inputModalities ? { input_modalities: inputModalities } : {}),
    ...(supportedEndpoints.length
      ? { supportedEndpoints, endpointCapabilitySource: "declared" }
      : {}),
  };
}

export function normalizeOpenAiLikeModelsResponse(
  data: unknown,
  fallbackOwner: string
): Array<{ id: string; name: string; owned_by: string }> {
  const payload = asRecord(data);
  const isNousCatalog = fallbackOwner === "nous-research";
  const items = Array.isArray(data)
    ? data
    : Array.isArray(payload.data)
      ? (payload.data as unknown[])
      : Array.isArray(payload.models)
        ? (payload.models as unknown[])
        : [];

  return items
    .map((value) => {
      const item = asRecord(value);
      const rawId =
        toNonEmptyString(item.id) || toNonEmptyString(item.model) || toNonEmptyString(item.name);
      if (!rawId) return null;
      const id = isNousCatalog ? collapseProviderPrefix(rawId, ["nous", fallbackOwner]) : rawId;
      const name =
        toNonEmptyString(item.display_name) ||
        toNonEmptyString(item.displayName) ||
        toNonEmptyString(item.name) ||
        id;
      const ownedBy =
        toNonEmptyString(item.owned_by) || toNonEmptyString(item.provider) || fallbackOwner;
      return {
        ...pickEffortDeclarations(item),
        ...(isNousCatalog ? pickNousModelCapabilities(item) : {}),
        ...(requiresLiveFreeEvidence(fallbackOwner) || hasPayloadPaidEvidence(item)
          ? pickPricingEvidence(item)
          : {}),
        ...pickTokenLimits(item),
        id,
        name,
        owned_by: ownedBy,
      };
    })
    .filter((value): value is { id: string; name: string; owned_by: string } => Boolean(value));
}

/** Read the shared Tencent product-config envelope and discard media-only rows. */
function getTencentConfigModels(data: unknown): Record<string, unknown>[] {
  const root = asRecord(data);
  const inner = asRecord(root.data);
  const payload = inner.models ?? root.models;
  const items: unknown[] = Array.isArray(payload)
    ? payload
    : payload && typeof payload === "object"
      ? Object.entries(asRecord(payload)).map(([id, value]) => ({ id, ...asRecord(value) }))
      : [];

  return items.map(asRecord).filter((item) => !isTencentMediaOnlyModel(item));
}

/**
 * Tencent product configs can list image/video generation entries beside chat
 * models. Only media-only tags identify entries that cannot serve chat.
 *
 * WorkBuddy includes image and video entries in its shipped catalog. The latest
 * CodeBuddy CN CLI catalog similarly tags Hunyuan image models.
 */
const TENCENT_MEDIA_GENERATION_TAGS = new Set([
  "text-to-image",
  "image-to-image",
  "text-to-video",
  "image-to-video",
]);

/**
 * Keep untagged entries and mixed-capability entries; drop only rows whose tags
 * all describe media generation.
 */
function isTencentMediaOnlyModel(item: Record<string, unknown>): boolean {
  const tags = item.tags;
  if (!Array.isArray(tags) || tags.length === 0) return false;
  return tags.every((tag) => typeof tag === "string" && TENCENT_MEDIA_GENERATION_TAGS.has(tag));
}

/**
 * WorkBuddy's authenticated `GET /v3/config` response provides its current
 * account-specific catalog under `data.models`.
 */
export function normalizeWorkbuddyModelsResponse(
  data: unknown
): Array<{ id: string; name: string; owned_by: string }> {
  return getTencentConfigModels(data).flatMap((item) => {
    const id = toNonEmptyString(item.id) || toNonEmptyString(item.model);
    if (!id) return [];
    const name = toNonEmptyString(item.name) || toNonEmptyString(item.displayName) || id;
    return [{ id, name, owned_by: "workbuddy" }];
  });
}

/**
 * CodeBuddy CN's authenticated `GET /v3/config` response includes the official
 * CLI model metadata used to populate OmniRoute's synced catalog.
 */
export function normalizeCodeBuddyCnModelsResponse(data: unknown): Array<Record<string, unknown>> {
  return getTencentConfigModels(data).flatMap((item) => {
    const id = toNonEmptyString(item.id) || toNonEmptyString(item.model);
    if (!id) return [];
    const name = toNonEmptyString(item.name) || toNonEmptyString(item.displayName) || id;
    const maxInputTokens =
      typeof item.maxInputTokens === "number" ? item.maxInputTokens : undefined;
    const maxOutputTokens =
      typeof item.maxOutputTokens === "number" ? item.maxOutputTokens : undefined;

    return [
      {
        id,
        name,
        owned_by: "codebuddy-cn",
        modelType: "chat",
        ...(maxInputTokens !== undefined
          ? { contextWindow: maxInputTokens, inputTokenLimit: maxInputTokens }
          : {}),
        ...(maxOutputTokens !== undefined ? { outputTokenLimit: maxOutputTokens } : {}),
        ...(typeof item.supportsToolCall === "boolean"
          ? { supportsTools: item.supportsToolCall }
          : {}),
        ...(typeof item.supportsImages === "boolean"
          ? { supportsVision: item.supportsImages }
          : {}),
        ...(typeof item.supportsReasoning === "boolean"
          ? { supportsThinking: item.supportsReasoning }
          : {}),
      },
    ];
  });
}

export function normalizeSapModelsResponse(
  data: unknown
): Array<{ id: string; name: string; owned_by: string }> {
  const payload = asRecord(data);
  const items = Array.isArray(payload.resources) ? (payload.resources as unknown[]) : [];

  return items
    .map((value) => {
      const item = asRecord(value);
      const id =
        toNonEmptyString(item.model) || toNonEmptyString(item.id) || toNonEmptyString(item.name);
      if (!id) return null;
      const name =
        toNonEmptyString(item.displayName) ||
        toNonEmptyString(item.display_name) ||
        toNonEmptyString(item.name) ||
        id;
      const ownedBy = toNonEmptyString(item.provider) || "sap";
      return { id, name, owned_by: ownedBy };
    })
    .filter((value): value is { id: string; name: string; owned_by: string } => Boolean(value));
}

export function normalizeAzureModelsResponse(
  data: unknown,
  fallbackOwner = "azure-ai"
): Array<{ id: string; name: string; owned_by: string }> {
  const payload = asRecord(data);
  const items = Array.isArray(data)
    ? data
    : Array.isArray(payload.data)
      ? (payload.data as unknown[])
      : Array.isArray(payload.models)
        ? (payload.models as unknown[])
        : Array.isArray(payload.value)
          ? (payload.value as unknown[])
          : Array.isArray(payload.deployments)
            ? (payload.deployments as unknown[])
            : [];

  return items
    .map((value) => {
      const item = asRecord(value);
      const id =
        toNonEmptyString(item.id) ||
        toNonEmptyString(item.deployment_name) ||
        toNonEmptyString(item.deploymentName) ||
        toNonEmptyString(item.name) ||
        toNonEmptyString(item.model);
      if (!id) return null;
      const name =
        toNonEmptyString(item.display_name) ||
        toNonEmptyString(item.displayName) ||
        toNonEmptyString(item.name) ||
        id;
      const ownedBy =
        toNonEmptyString(item.owned_by) || toNonEmptyString(item.provider) || fallbackOwner;
      return { id, name, owned_by: ownedBy };
    })
    .filter((value): value is { id: string; name: string; owned_by: string } => Boolean(value));
}
