import {
  isAstraSlug,
  ASTRA_CODEX_MAX_CONTEXT,
  GPT_6_3_ASTRA_EFFORTS,
  ASTRA_CODEX_DEFAULT_CONTEXT,
} from "@omniroute/open-sse/config/gpt62Models.ts";
import { readAstraMetadata, type CodexModelMetadata } from "@/shared/services/codexModelMetadata";
import {
  CODEX_CLI_RS_ORIGINATOR,
  getCodexClientVersion,
  getCodexDefaultHeaders,
  getCodexVersionTriple,
  refreshCodexClientVersion,
  type CodexClientVersionFetch,
} from "@omniroute/open-sse/config/codexClient.ts";
import {
  CODEX_LIVE_ENDPOINT,
  resolveCodexLiveModel,
  isCodexLiveModel,
} from "@omniroute/open-sse/config/codexLiveRegistry.ts";
import { applyCodexAccountHeaders } from "@omniroute/open-sse/services/codexAccountHeaders.ts";
import type { SyncedAvailableModel } from "@/lib/db/models";
import { declaredInputModalities } from "@/lib/providerModels/inputModalities";
import { readCodexReasoningMetadata } from "@/shared/reasoning/codexEfforts";
import type { DiscoveryFailure } from "@/shared/discovery/degradedCause";
import {
  classifyCodexDiscoveryModel,
  isCodexDiscoveryModelExcluded,
  type CodexDiscoveryMode,
  type CodexDiscoverySource,
  type CodexDiscoveryStatus,
} from "@/shared/services/codexDiscoveryPolicy";

export {
  CODEX_DISCOVERY_EXCLUDED_IDS,
  CODEX_DISCOVERY_EXCLUDED_ID_PREFIXES,
  isCodexDiscoveryModelExcluded,
} from "@/shared/services/codexDiscoveryPolicy";

export const CODEX_MODELS_URL = "https://chatgpt.com/backend-api/codex/models";
export const CODEX_GITHUB_MODELS_URL =
  "https://raw.githubusercontent.com/openai/codex/refs/heads/main/codex-rs/models-manager/models.json";
export const CODEX_GITHUB_CATALOG_CACHE_TTL_MS = 5 * 60 * 1000;

type JsonRecord = Record<string, unknown>;

export type CodexDiscoveryModel = CodexModelMetadata & {
  id: string;
  name: string;
  owned_by: "codex";
  apiFormat: "responses" | typeof CODEX_LIVE_ENDPOINT;
  supportedEndpoints: ["responses"] | [typeof CODEX_LIVE_ENDPOINT];
  endpointCapabilitySource?: SyncedAvailableModel["endpointCapabilitySource"];
  inputTokenLimit?: number;
  outputTokenLimit?: number;
  description?: string;
  supportedThinkingEfforts?: string[];
  defaultThinkingEffort?: string;
  supportsThinking?: boolean;
  supportsVision?: boolean;
  supportsAudio?: boolean;
  visibility?: string;
  supportedInApi?: boolean;
  minimalClientVersion?: string;
  discoverySource?: CodexDiscoverySource;
  discoveryStatus?: CodexDiscoveryStatus;
  compatibilityReason?: string;
};

export type CodexModelsFetch = CodexClientVersionFetch;

type CodexGithubCatalogCache = {
  models: CodexDiscoveryModel[];
  etag?: string;
  expiresAt: number;
};

let codexGithubCatalogCache: CodexGithubCatalogCache | null = null;

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function toNonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function firstPositiveNumber(...candidates: unknown[]): number | undefined {
  for (const candidate of candidates) {
    if (typeof candidate === "number" && Number.isFinite(candidate) && candidate > 0) {
      return candidate;
    }
  }
  return undefined;
}

export function buildCodexModelsUrl(clientVersion = getCodexClientVersion()): string {
  const url = new URL(CODEX_MODELS_URL);
  url.searchParams.set("client_version", clientVersion);
  return url.toString();
}

function getCodexModelItems(payload: unknown): unknown[] {
  const record = asRecord(payload);
  if (Array.isArray(record.models)) return record.models;
  if (Array.isArray(record.data)) return record.data;
  if (Array.isArray(payload)) return payload;

  // An error envelope is not a model map. Without this, `{"error":{...}}`
  // becomes a phantom model with id "error" and the caller counts it as a
  // successful live catalog. It yields no items, and fetchCodexDiscoveryModels
  // reports it as a failure (null) because it is not a recognised empty list.
  if (record.error) return [];

  const objectItems = Object.entries(record)
    .filter(([, value]) => value && typeof value === "object" && !Array.isArray(value))
    .map(([key, value]) => ({ id: key, ...asRecord(value) }));
  return objectItems.length > 0 ? objectItems : [];
}

/**
 * True only for an answer that is a model list and is empty: `[]`,
 * `{"models": []}` or `{"data": []}` with no error. Anything else that yields no
 * models (an error envelope, `{"detail": ...}`, an unknown shape) is a failure.
 */
function isEmptyCodexModelList(payload: unknown): boolean {
  if (Array.isArray(payload)) return payload.length === 0;
  const record = asRecord(payload);
  if (record.error) return false;
  const list = Array.isArray(record.models) ? record.models : record.data;
  return Array.isArray(list) && list.length === 0;
}

function getCodexModelMetadata(record: JsonRecord): {
  visibility?: string;
  supportedInApi?: boolean;
  minimalClientVersion?: string;
} {
  const visibility = toNonEmptyString(record.visibility)?.toLowerCase();
  const supportedInApi =
    typeof record.supported_in_api === "boolean"
      ? record.supported_in_api
      : typeof record.supportedInApi === "boolean"
        ? record.supportedInApi
        : undefined;
  const minimalClientVersion =
    toNonEmptyString(record.minimal_client_version) ||
    toNonEmptyString(record.minimalClientVersion) ||
    undefined;
  return {
    ...(visibility ? { visibility } : {}),
    ...(typeof supportedInApi === "boolean" ? { supportedInApi } : {}),
    ...(minimalClientVersion ? { minimalClientVersion } : {}),
  };
}

function getCodexModelId(record: JsonRecord): string | null {
  return (
    toNonEmptyString(record.slug) || toNonEmptyString(record.id) || toNonEmptyString(record.model)
  );
}

function getCodexModelName(record: JsonRecord, id: string): string {
  return (
    toNonEmptyString(record.display_name) ||
    toNonEmptyString(record.displayName) ||
    toNonEmptyString(record.name) ||
    toNonEmptyString(record.title) ||
    id
  );
}

function recordSupportsThinking(record: JsonRecord): boolean {
  return (
    Array.isArray(record.supported_reasoning_levels) && record.supported_reasoning_levels.length > 0
  );
}

function isImageModality(modality: unknown): boolean {
  return toNonEmptyString(modality)?.toLowerCase() === "image";
}

function recordSupportsVision(record: JsonRecord): boolean {
  return Array.isArray(record.input_modalities) && record.input_modalities.some(isImageModality);
}

function buildCodexDiscoveryModel(
  record: JsonRecord,
  source: CodexDiscoverySource = "live"
): CodexDiscoveryModel | null {
  const upstreamId = getCodexModelId(record);
  if (!upstreamId) return null;
  const codexLive = resolveCodexLiveModel("codex", upstreamId);
  if (codexLive && source !== "live") return null;
  const id = codexLive?.model ?? upstreamId;

  const metadata = getCodexModelMetadata(record);
  if (metadata.supportedInApi === false && !isAstraSlug(id)) return null;

  const topProvider = asRecord(record.top_provider);
  const limits = asRecord(record.limits);
  const model: CodexDiscoveryModel = {
    id,
    name: getCodexModelName(record, id),
    owned_by: "codex",
    ...(codexLive
      ? {
          apiFormat: CODEX_LIVE_ENDPOINT,
          supportedEndpoints: [CODEX_LIVE_ENDPOINT],
          endpointCapabilitySource: "inferred",
        }
      : { apiFormat: "responses", supportedEndpoints: ["responses"] }),
    ...readAstraMetadata(id, { ...record, discoverySource: source }),
    ...(source === "github" || isAstraSlug(id) ? { discoverySource: source } : {}),
    ...metadata,
    ...readCodexReasoningMetadata(record),
  };
  // The live Codex OAuth catalog reports BOTH `context_window` (the first
  // pricing tier, ~272K) and `max_context_window` (the real usable window,
  // ~872K). Requests well past the pricing tier succeed upstream, so the max
  // window must win whenever it is present; `context_window` is only a
  // fallback for catalogs that omit the max.
  const inputTokenLimit = firstPositiveNumber(
    record.inputTokenLimit,
    record.maxInputTokens,
    record.max_input_tokens,
    record.contextLength,
    record.context_length,
    record.max_context_window,
    record.context_window,
    topProvider.context_length,
    limits.input_tokens,
    limits.inputTokenLimit,
    limits.max_input_tokens
  );
  const outputTokenLimit = firstPositiveNumber(
    record.outputTokenLimit,
    record.maxOutputTokens,
    record.max_output_tokens,
    topProvider.max_completion_tokens,
    limits.output_tokens,
    limits.outputTokenLimit,
    limits.max_output_tokens
  );
  const description = toNonEmptyString(record.description);

  if (typeof inputTokenLimit === "number") model.inputTokenLimit = inputTokenLimit;
  if (typeof outputTokenLimit === "number") model.outputTokenLimit = outputTokenLimit;
  if (description) model.description = description;
  if (recordSupportsThinking(record)) model.supportsThinking = true;
  if (recordSupportsVision(record)) model.supportsVision = true;
  // The live Codex catalog describes inline content, not PDF/file acceptance.
  if (source === "live") {
    const inputs = declaredInputModalities({ input_modalities: record.input_modalities });
    if (inputs?.includes("audio")) model.supportsAudio = true;
  }

  return model;
}

export function normalizeCodexModelsResponse(
  payload: unknown,
  source: CodexDiscoverySource = "live"
): CodexDiscoveryModel[] {
  const deduped = new Map<string, CodexDiscoveryModel>();

  for (const item of getCodexModelItems(payload)) {
    const model = buildCodexDiscoveryModel(asRecord(item), source);
    if (model) deduped.set(model.id, model);
  }

  return Array.from(deduped.values());
}

export function normalizeCodexGithubCatalogResponse(payload: unknown): CodexDiscoveryModel[] {
  return normalizeCodexModelsResponse(payload, "github");
}

export function clearCodexGithubCatalogCacheForTests(): void {
  codexGithubCatalogCache = null;
}

function getFreshCodexGithubCatalogCache(
  now: number,
  cacheTtlMs: number
): CodexDiscoveryModel[] | null {
  const cache = codexGithubCatalogCache;
  if (cacheTtlMs > 0 && cache && cache.expiresAt > now) {
    return cache.models;
  }
  return null;
}

function buildCodexGithubCatalogHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };
  if (codexGithubCatalogCache?.etag) {
    headers["If-None-Match"] = codexGithubCatalogCache.etag;
  }
  return headers;
}

function getNotModifiedCodexGithubCatalog(
  response: Response,
  now: number,
  cacheTtlMs: number
): CodexDiscoveryModel[] | null {
  if (response.status !== 304 || !codexGithubCatalogCache) return null;

  codexGithubCatalogCache = {
    ...codexGithubCatalogCache,
    expiresAt: now + cacheTtlMs,
  };
  return codexGithubCatalogCache.models;
}

function storeCodexGithubCatalogCache(
  models: CodexDiscoveryModel[],
  response: Response,
  now: number,
  cacheTtlMs: number
): void {
  const etag = toNonEmptyString(response.headers.get("etag"));
  codexGithubCatalogCache = {
    models,
    ...(etag ? { etag } : {}),
    expiresAt: now + cacheTtlMs,
  };
}

type CodexLocalCatalogModel = {
  id: string;
  name?: string;
  apiFormat?: string;
  supportedEndpoints?: string[];
  contextLength?: number;
  maxInputTokens?: number;
  maxOutputTokens?: number;
};

function localCatalogModelToCodexDiscoveryModel(
  model: CodexLocalCatalogModel
): CodexDiscoveryModel {
  const inputTokenLimit = firstPositiveNumber(model.maxInputTokens, model.contextLength);
  const outputTokenLimit = firstPositiveNumber(model.maxOutputTokens);
  return {
    id: model.id,
    name: model.name || model.id,
    owned_by: "codex",
    apiFormat: "responses",
    supportedEndpoints: ["responses"],
    ...(typeof inputTokenLimit === "number" ? { inputTokenLimit } : {}),
    ...(typeof outputTokenLimit === "number" ? { outputTokenLimit } : {}),
  };
}

/**
 * Capacity limits (input/output token caps) merge CONSERVATIVELY: the smaller
 * of the pinned local-catalog value and the live-discovery value wins, never
 * the larger. Overpromising context lets a request run past what the account
 * can actually serve — the upstream truncates mid-conversation and can burn a
 * combo fallback. Underpromising only leaves capacity on the table, which is
 * a performance loss, not a broken request. When only one side has a value,
 * that value passes through unchanged (nothing to reconcile).
 *
 * This is the ONE deliberate exception to "live wins on overlapping fields"
 * below — name/apiFormat/supportedEndpoints/supportsThinking/supportsVision
 * etc. still take the live value unconditionally. Don't extend this
 * conservative rule to other fields without updating the policy comment on
 * mergeCodexLiveModelsWithLocalCatalog (#7012).
 */
function mergeCapacityLimitConservatively(
  pinnedValue: number | undefined,
  liveValue: number | undefined
): number | undefined {
  if (typeof pinnedValue === "number" && typeof liveValue === "number") {
    return Math.min(pinnedValue, liveValue);
  }
  return typeof liveValue === "number" ? liveValue : pinnedValue;
}

function mergeLiveAndLocalCodexModel(
  liveModel: CodexDiscoveryModel,
  localModel: CodexDiscoveryModel
): CodexDiscoveryModel {
  const merged: CodexDiscoveryModel = { ...localModel, ...liveModel };
  const inputTokenLimit = mergeCapacityLimitConservatively(
    isAstraSlug(liveModel.id) && liveModel.maxContextWindow
      ? ASTRA_CODEX_MAX_CONTEXT
      : localModel.inputTokenLimit,
    liveModel.inputTokenLimit
  );
  const outputTokenLimit = mergeCapacityLimitConservatively(
    localModel.outputTokenLimit,
    liveModel.outputTokenLimit
  );
  if (typeof inputTokenLimit === "number") {
    merged.inputTokenLimit = inputTokenLimit;
  } else {
    delete merged.inputTokenLimit;
  }
  if (typeof outputTokenLimit === "number") {
    merged.outputTokenLimit = outputTokenLimit;
  } else {
    delete merged.outputTokenLimit;
  }
  return merged;
}

/**
 * Live/GitHub discovery is the source of truth for "what exists".
 * Explicit filters (denylist / predicates) are the policy layer for "what we show".
 * Live wins on overlapping fields, EXCEPT capacity limits (input/output token
 * caps) — those merge conservatively, see mergeCapacityLimitConservatively.
 * Do NOT reintroduce curated-only allowlisting as the default path (#6862 / #6859).
 */
export function mergeCodexLiveModelsWithLocalCatalog(
  liveModels: CodexDiscoveryModel[],
  localCatalogModels: CodexLocalCatalogModel[]
): CodexDiscoveryModel[] {
  const merged = new Map<string, CodexDiscoveryModel>();

  for (const liveModel of liveModels) {
    if (!liveModel?.id) continue;
    merged.set(liveModel.id, liveModel);
  }

  for (const localModel of localCatalogModels) {
    if (!localModel.id) continue;
    const normalizedLocal = localCatalogModelToCodexDiscoveryModel(localModel);
    const existing = merged.get(localModel.id);
    if (existing) {
      merged.set(localModel.id, mergeLiveAndLocalCodexModel(existing, normalizedLocal));
    }
  }

  return Array.from(merged.values());
}

/** Static entries are only a fallback when no remote or cached inventory exists. */
export function buildCodexLocalFallbackCatalog(
  localCatalogModels: CodexLocalCatalogModel[],
  includeCandidates = false
): { models: CodexDiscoveryModel[]; candidateModels?: CodexDiscoveryModel[] } {
  const fallback = applyCodexDiscoveryFilters(
    localCatalogModels
      .filter((model) => !isCodexLiveModel("codex", model.id))
      .map(localCatalogModelToCodexDiscoveryModel)
  );
  const models = fallback.filter((model) => !isAstraSlug(model.id));
  if (!includeCandidates) return { models };
  const candidateModels = fallback
    .filter((model) => isAstraSlug(model.id))
    .map((model): CodexDiscoveryModel => ({
      ...model,
      discoveryStatus: "candidate",
      compatibilityReason: "account-unverified",
      contextWindow: ASTRA_CODEX_DEFAULT_CONTEXT,
      maxContextWindow: ASTRA_CODEX_MAX_CONTEXT,
      supportedThinkingEfforts: [...GPT_6_3_ASTRA_EFFORTS],
      defaultThinkingEffort: "low",
    }));
  return { models, candidateModels };
}

/** Return true to KEEP the model. */
export type CodexDiscoveryModelFilter = (model: CodexDiscoveryModel) => boolean;

/**
 * Apply policy filters after discovery merge. Default denylist runs first;
 * extraFilters are additional keep-predicates (all must pass).
 */
export function applyCodexDiscoveryFilters(
  models: CodexDiscoveryModel[],
  extraFilters: readonly CodexDiscoveryModelFilter[] = []
): CodexDiscoveryModel[] {
  return models.filter((model) => {
    if (isCodexDiscoveryModelExcluded(model)) return false;
    return extraFilters.every((keep) => keep(model));
  });
}

export type CodexDiscoveryCatalogResult = {
  activeModels: CodexDiscoveryModel[];
  candidateModels: CodexDiscoveryModel[];
};

/** Reconciles remote metadata with the pinned local fallback without auto-trusting it. */
export function reconcileCodexDiscoveryCatalog(
  remoteModels: CodexDiscoveryModel[],
  localCatalogModels: CodexLocalCatalogModel[],
  mode: CodexDiscoveryMode = "all",
  implementedClientVersion = getCodexClientVersion(),
  extraFilters: readonly CodexDiscoveryModelFilter[] = []
): CodexDiscoveryCatalogResult {
  const activeRemoteModels: CodexDiscoveryModel[] = [];
  const candidateModels: CodexDiscoveryModel[] = [];
  // A prerelease counts as its release here, as it does when an account is selected.
  const comparableVersion =
    getCodexVersionTriple(implementedClientVersion) ?? implementedClientVersion;

  for (const remoteModel of remoteModels) {
    const compatibility = classifyCodexDiscoveryModel(remoteModel, {
      source: remoteModel.discoverySource || "live",
      mode,
      implementedClientVersion: comparableVersion,
    });
    if (isAstraSlug(remoteModel.id) && remoteModel.discoverySource !== "live") {
      candidateModels.push({
        ...remoteModel,
        discoveryStatus: "candidate",
        compatibilityReason: "account-unverified",
      });
    } else if (compatibility.status === "active") {
      activeRemoteModels.push({ ...remoteModel, discoveryStatus: "active" });
    } else if (
      compatibility.status === "candidate" ||
      (isAstraSlug(remoteModel.id) && compatibility.status === "incompatible")
    ) {
      candidateModels.push({
        ...remoteModel,
        discoveryStatus: compatibility.status,
        compatibilityReason: compatibility.reason,
      });
    }
  }

  return {
    activeModels: applyCodexDiscoveryFilters(
      mergeCodexLiveModelsWithLocalCatalog(activeRemoteModels, localCatalogModels),
      extraFilters
    ),
    candidateModels,
  };
}

/** Convenience: return only the active models for existing callers. */
export function buildCodexDiscoveryCatalog(
  remoteModels: CodexDiscoveryModel[],
  localCatalogModels: CodexLocalCatalogModel[],
  extraFilters: readonly CodexDiscoveryModelFilter[] = [],
  mode: CodexDiscoveryMode = "all"
): CodexDiscoveryModel[] {
  return reconcileCodexDiscoveryCatalog(
    remoteModels,
    localCatalogModels,
    mode,
    undefined,
    extraFilters
  ).activeModels;
}

export type CuratedCodexCatalogResult = {
  models: CodexDiscoveryModel[];
  candidateModels: CodexDiscoveryModel[];
};

/**
 * Optional curated-only view (allowlist). NOT used by the default Codex
 * discovery route — kept for diagnostics / explicit call sites only.
 */
export function reconcileCuratedCodexCatalog(
  remoteModels: CodexDiscoveryModel[],
  curatedModels: CodexLocalCatalogModel[]
): CuratedCodexCatalogResult {
  const remoteById = new Map(remoteModels.map((model) => [model.id, model]));
  const curatedIds = new Set<string>();
  const models: CodexDiscoveryModel[] = [];

  for (const localModel of curatedModels) {
    if (!localModel.id) continue;
    curatedIds.add(localModel.id);
    const normalizedLocal = localCatalogModelToCodexDiscoveryModel(localModel);
    const remoteModel = remoteById.get(localModel.id);
    models.push(remoteModel ? { ...remoteModel, ...normalizedLocal } : normalizedLocal);
  }

  const candidateModels = remoteModels.filter((model) => !curatedIds.has(model.id));
  return { models, candidateModels };
}

export function enrichCodexModelsFromGithubCatalog(
  models: CodexDiscoveryModel[],
  githubCatalogModels: CodexDiscoveryModel[]
): CodexDiscoveryModel[] {
  const byId = new Map(githubCatalogModels.map((model) => [model.id, model]));
  const enriched = models.map((model) => {
    // Public release metadata cannot establish this account's effort, version or speed limits.
    if (isAstraSlug(model.id)) return model;
    const githubModel = byId.get(model.id);
    return githubModel ? { ...githubModel, ...model } : model;
  });
  // A non-empty live entitlement list is authoritative for membership and
  // order. GitHub rows may only fill metadata on those ids. Catalog models
  // the account did not return are used only when there is no live list.
  if (models.length > 0) return enriched;
  return [...githubCatalogModels];
}

/**
 * The live Codex catalog, or the reason it could not be read. The reason is a
 * code or an HTTP status — never a message, a body or an URL.
 */
export async function fetchCodexDiscoveryModels({
  accessToken,
  providerSpecificData,
  fetchImpl,
}: {
  accessToken: string | null;
  providerSpecificData?: Record<string, unknown> | null;
  fetchImpl: CodexModelsFetch;
}): Promise<{ models: CodexDiscoveryModel[]; failure?: DiscoveryFailure }> {
  if (!accessToken) return { models: [], failure: { code: "NO_CREDENTIAL" } };

  try {
    await refreshCodexClientVersion(fetchImpl);
    const workspaceId =
      toNonEmptyString(providerSpecificData?.workspaceId) ||
      toNonEmptyString(providerSpecificData?.chatgptAccountId) ||
      toNonEmptyString(providerSpecificData?.accountId);
    const headers: Record<string, string> = {
      ...getCodexDefaultHeaders(),
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      originator: CODEX_CLI_RS_ORIGINATOR,
    };
    if (workspaceId) headers["chatgpt-account-id"] = workspaceId;
    applyCodexAccountHeaders(headers, providerSpecificData);

    const response = await fetchImpl(buildCodexModelsUrl(), {
      method: "GET",
      headers,
    });

    if (!response.ok) return { models: [], failure: { status: response.status } };

    // A recognised, empty model list is reported as EMPTY_CATALOG: the account
    // may simply have nothing discoverable right now (measured 2026-10-23 on
    // both pro accounts, every client version). Every other body that yields no
    // models, including an unparseable one, carries no code at all, so callers
    // can still tell "answered with nothing" from "did not answer".
    const payload: unknown = await response.json();
    const models = normalizeCodexModelsResponse(payload);
    if (models.length > 0) return { models };
    return isEmptyCodexModelList(payload)
      ? { models: [], failure: { code: "EMPTY_CATALOG" } }
      : { models: [], failure: {} };
  } catch {
    return { models: [], failure: {} };
  }
}

/**
 * The public Codex catalog, or the reason it could not be read. The reason is a
 * code or an HTTP status — never a message, a body or an URL.
 */
export async function fetchCodexGithubCatalogModels({
  fetchImpl,
  now = Date.now(),
  cacheTtlMs = CODEX_GITHUB_CATALOG_CACHE_TTL_MS,
}: {
  fetchImpl: CodexModelsFetch;
  now?: number;
  cacheTtlMs?: number;
}): Promise<{ models: CodexDiscoveryModel[]; failure?: DiscoveryFailure }> {
  const cachedModels = getFreshCodexGithubCatalogCache(now, cacheTtlMs);
  if (cachedModels) return { models: cachedModels };

  try {
    const response = await fetchImpl(CODEX_GITHUB_MODELS_URL, {
      method: "GET",
      headers: buildCodexGithubCatalogHeaders(),
    });

    const notModifiedModels = getNotModifiedCodexGithubCatalog(response, now, cacheTtlMs);
    if (notModifiedModels) return { models: notModifiedModels };

    if (!response.ok) return { models: [], failure: { status: response.status } };

    const models = normalizeCodexGithubCatalogResponse(await response.json());
    if (models.length === 0) return { models: [], failure: { code: "EMPTY_CATALOG" } };

    storeCodexGithubCatalogCache(models, response, now, cacheTtlMs);
    return { models };
  } catch {
    return { models: codexGithubCatalogCache?.models || [], failure: {} };
  }
}
