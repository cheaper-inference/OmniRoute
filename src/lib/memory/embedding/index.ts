import {
  EMBEDDING_PROVIDERS,
  getEmbeddingDimension,
} from "@omniroute/open-sse/config/embeddingRegistry.ts";
import { getProviderCredentials } from "@/sse/services/auth";
import type { MemorySettingsExtended } from "@/shared/schemas/memory";
import {
  getEmbeddingProvider,
  deriveEmbeddingProviderForChatProvider,
} from "@omniroute/open-sse/config/embeddingRegistry.ts";
import type {
  EmbeddingResolution,
  EmbeddingResult,
  EmbeddingError,
  EmbeddingProviderListing,
} from "./types";
import { embedRemote } from "./remote";
import { embedStatic } from "./staticPotion";
import { embedTransformers } from "./transformersLocal";
import { buildCacheKey, get as cacheGet, set as cacheSet } from "./cache";
import { resolveMemoryCustomEmbeddingProvider } from "./customProvider";
import { listProviderNodeModalityListings } from "./nodeModalityListings";
import { getAllActiveSyncedModels } from "@/lib/db/models/activeSyncedCatalog";
import { getAllCustomModels } from "@/lib/db/models";
import { inferKnownEmbeddingDimensions } from "@/lib/providerModels/modelDiscovery";

const STATIC_MODEL = process.env.MEMORY_STATIC_MODEL || "minishlab/potion-base-8M";
const TRANSFORMERS_MODEL = process.env.MEMORY_TRANSFORMERS_MODEL || "Xenova/all-MiniLM-L6-v2";

/** Build an EmbeddingResolution for "no source available" cases. */
function noSource(reason: string): EmbeddingResolution {
  return {
    source: null,
    model: null,
    dimensions: null,
    signature: "null:null:null",
    reason,
  };
}

/** Build a signature string. */
function makeSignature(
  source: "remote" | "static" | "transformers" | null,
  model: string | null,
  dim: number | null
): string {
  return `${source ?? "null"}:${model ?? "null"}:${dim ?? "null"}`;
}

/**
 * Look up a remote model's vector size from the embedding registry.
 * Returns null when the model is unknown / has no recorded dimensions so
 * callers can keep the lazy-probe path (#8074).
 */
function resolveRemoteDimensions(model: string): number | null {
  const dim = getEmbeddingDimension(model);
  return typeof dim === "number" ? dim : null;
}

/**
 * Fill in the vector width the lazy probe was waiting for.
 *
 * `dimensions` is null for every source the hard-coded registry does not
 * describe — a self-hosted endpoint by definition — and the only thing that can
 * answer it is an embedding that has actually come back. Callers that hold one
 * pass its length here; the signature is rebuilt the same way the resolution
 * built it, so reindex detection still sees a model change as a change. (#12154)
 */
export function withMeasuredDimensions(
  resolution: EmbeddingResolution,
  dimensions: number
): EmbeddingResolution {
  if (
    resolution.dimensions !== null ||
    !resolution.source ||
    !Number.isInteger(dimensions) ||
    dimensions <= 0
  ) {
    return resolution;
  }
  return {
    ...resolution,
    dimensions,
    signature: makeSignature(
      resolution.source,
      resolution.identity ?? resolution.model,
      dimensions
    ),
    reason: `${resolution.reason} [dim=${dimensions} measured]`,
  };
}

/** Build the remote EmbeddingResolution used by both explicit + auto paths. */
function remoteResolution(model: string, reasonPrefix: string): EmbeddingResolution {
  const dimensions = resolveRemoteDimensions(model);
  return {
    source: "remote",
    model,
    dimensions,
    signature: makeSignature("remote", model, dimensions),
    reason:
      dimensions !== null
        ? `${reasonPrefix}: ${model} (dim=${dimensions})`
        : `${reasonPrefix}: ${model} (dim=unknown, will probe at embed time)`,
  };
}

function customRemoteResolution(settings: MemorySettingsExtended): EmbeddingResolution | null {
  const customBaseUrl = settings.customBaseUrl?.trim() ?? "";
  const customModelId = settings.customModelId?.trim() ?? "";
  if (!customBaseUrl && !customModelId) return null;
  if (!customBaseUrl || !customModelId) return noSource("custom embedding endpoint is incomplete");
  const identity = `${customBaseUrl.replace(/\/+$/, "")}|${customModelId}`;
  return {
    source: "remote",
    model: `memory-custom/${customModelId}`,
    dimensions: null,
    identity,
    signature: makeSignature("remote", identity, null),
    reason: "custom remote provider configured (dim=unknown, will probe at embed time)",
  };
}

/**
 * Resolve which embedding source is active for the given settings (D4).
 * Pure: no heavy I/O. Provider key check done via synchronous registry lookup.
 */
export function resolveEmbeddingSource(settings: MemorySettingsExtended): EmbeddingResolution {
  const source = settings.embeddingSource ?? "auto";

  const customResolution = customRemoteResolution(settings);
  if (customResolution && (source === "remote" || source === "auto")) {
    return customResolution;
  }

  if (source === "remote") {
    // Explicit remote — check if the configured model has a key
    const model = settings.embeddingProviderModel ?? null;
    if (!model) {
      return {
        source: null,
        model: null,
        dimensions: null,
        signature: makeSignature(null, null, null),
        reason: "no_key: embeddingProviderModel not configured",
      };
    }
    // We can't do async here, so we report it as potentially available
    // and the caller will attempt embed + get no_key error on failure.
    // Dimensions come from the embedding registry when known so sqlite-vec
    // can create `vec_memories` before the first embed (#8074).
    return remoteResolution(model, "remote provider configured");
  }

  if (source === "static") {
    if (settings.staticEnabled !== true) {
      return {
        source: null,
        model: null,
        dimensions: null,
        signature: makeSignature(null, null, null),
        reason: "static disabled in settings",
      };
    }
    return {
      source: "static",
      model: STATIC_MODEL,
      dimensions: 256,
      signature: makeSignature("static", STATIC_MODEL, 256),
      reason: "static (potion-base-8M) explicitly selected",
    };
  }

  if (source === "transformers") {
    if (settings.transformersEnabled !== true) {
      return {
        source: null,
        model: null,
        dimensions: null,
        signature: makeSignature(null, null, null),
        reason: "transformers disabled in settings",
      };
    }
    return {
      source: "transformers",
      model: TRANSFORMERS_MODEL,
      dimensions: 384,
      signature: makeSignature("transformers", TRANSFORMERS_MODEL, 384),
      reason: "transformers.js (MiniLM-L6-v2) explicitly selected",
    };
  }

  // auto: (1) remote if model configured and provider has key in registry
  // (2) static if staticEnabled
  // (3) transformers if transformersEnabled
  // (4) null
  if (source === "auto") {
    // Try remote first — check if embeddingProviderModel is set
    const providerModel = settings.embeddingProviderModel ?? null;
    if (providerModel) {
      const slashIdx = providerModel.indexOf("/");
      const providerId = slashIdx > 0 ? providerModel.slice(0, slashIdx) : null;
      if (providerId && EMBEDDING_PROVIDERS[providerId]) {
        // We defer the actual hasKey check to listEmbeddingProviders (async).
        // For resolveEmbeddingSource (sync), we report "possibly remote" when model is set.
        // If no key, embed will return EmbeddingError{reason:"no_key"}.
        // Dimensions are resolved from the registry when known (#8074).
        return remoteResolution(providerModel, `auto: provider ${providerId} configured`);
      }
    }

    if (settings.staticEnabled === true) {
      return {
        source: "static",
        model: STATIC_MODEL,
        dimensions: 256,
        signature: makeSignature("static", STATIC_MODEL, 256),
        reason: "auto: potion-base-8M (static) available",
      };
    }

    if (settings.transformersEnabled === true) {
      return {
        source: "transformers",
        model: TRANSFORMERS_MODEL,
        dimensions: 384,
        signature: makeSignature("transformers", TRANSFORMERS_MODEL, 384),
        reason: "auto: transformers.js (MiniLM-L6-v2) available",
      };
    }

    return noSource("auto: no embedding source available");
  }

  return noSource("unknown embedding source");
}

/**
 * Generate an embedding for the given text using the active source.
 * Caches results in memory (D6).
 */
export async function embed(
  text: string,
  settings: MemorySettingsExtended
): Promise<EmbeddingResult | EmbeddingError> {
  const resolution = resolveEmbeddingSource(settings);

  if (!resolution.source) {
    return {
      source: "remote",
      model: null,
      reason: "unknown",
      message: resolution.reason,
    };
  }

  const cacheKey = buildCacheKey(
    resolution.source,
    resolution.identity ?? resolution.model,
    resolution.dimensions,
    text
  );

  const cached = cacheGet(cacheKey);
  if (cached) {
    return {
      vector: cached,
      source: resolution.source,
      model: resolution.model ?? "",
      dimensions: cached.length,
      latencyMs: 0,
      cached: true,
    };
  }

  let result: EmbeddingResult | EmbeddingError;

  if (resolution.source === "remote") {
    let customProvider;
    try {
      customProvider = resolveMemoryCustomEmbeddingProvider(settings);
    } catch (error: unknown) {
      return {
        source: "remote",
        model: resolution.model,
        reason: "request_failed",
        message:
          error instanceof Error
            ? error.message
            : "Custom embedding endpoint is invalid or blocked",
      };
    }
    result = await embedRemote(text, resolution.model ?? "", customProvider);
  } else if (resolution.source === "static") {
    result = await embedStatic(text);
  } else {
    result = await embedTransformers(text);
  }

  if ("vector" in result) {
    cacheSet(cacheKey, result.vector);
  }

  return result;
}

/**
 * Embed with a single retry (#13601).
 *
 * A failed embedding write used to skip vectorization immediately — one
 * transient failure (slow potion load, brief remote 5xx) left the memory
 * stored but never vectorized until the next reindex sweep. The retry covers
 * error results only; a thrown error still propagates to the caller's catch
 * (scheduleVectorUpsert marks needs_reindex there, as before).
 */
export async function embedWithRetry(
  text: string,
  settings: MemorySettingsExtended,
  embedFn: (
    text: string,
    settings: MemorySettingsExtended
  ) => Promise<EmbeddingResult | EmbeddingError> = embed,
  maxAttempts = 2
): Promise<EmbeddingResult | EmbeddingError> {
  let last: EmbeddingResult | EmbeddingError | null = null;
  for (let attempt = 1; attempt <= Math.max(1, maxAttempts); attempt++) {
    const result = await embedFn(text, settings);
    if ("vector" in result) return result;
    last = result;
  }
  return last as EmbeddingResult | EmbeddingError;
}

interface DiscoveredEmbeddingRow {
  id?: unknown;
  name?: unknown;
  source?: unknown;
  modelType?: unknown;
  apiFormat?: unknown;
  supportedEndpoints?: unknown;
  endpointCapabilitySource?: unknown;
  dimensions?: unknown;
}

type ListedEmbeddingModel = { id: string; name: string; dimensions: number | null };

function hasOperatorNonEmbeddingOverride(row: DiscoveredEmbeddingRow): boolean {
  const isOperatorOverride =
    row.endpointCapabilitySource === "operator" || row.source === "endpoint-override";
  if (!isOperatorOverride) return false;
  if (Array.isArray(row.supportedEndpoints)) {
    return !row.supportedEndpoints.includes("embeddings");
  }
  return (
    (typeof row.modelType === "string" && row.modelType !== "embedding") ||
    (typeof row.apiFormat === "string" && row.apiFormat !== "embeddings")
  );
}

function isEmbeddingDiscoveredRow(row: DiscoveredEmbeddingRow): boolean {
  if (row.endpointCapabilitySource === "operator" && Array.isArray(row.supportedEndpoints)) {
    return row.supportedEndpoints.includes("embeddings");
  }
  if (row.modelType === "embedding" || row.apiFormat === "embeddings") return true;
  return Array.isArray(row.supportedEndpoints) && row.supportedEndpoints.includes("embeddings");
}

function applyDiscoveredEmbeddingRow(
  byRawId: Map<string, ListedEmbeddingModel>,
  providerId: string,
  row: DiscoveredEmbeddingRow
): void {
  if (!row || typeof row !== "object" || typeof row.id !== "string") return;
  const rawId = row.id.trim();
  if (!rawId) return;

  if (hasOperatorNonEmbeddingOverride(row)) {
    byRawId.delete(rawId);
    return;
  }

  const existing = byRawId.get(rawId);
  if (!existing && !isEmbeddingDiscoveredRow(row)) return;

  const rowDims =
    typeof row.dimensions === "number" && Number.isFinite(row.dimensions) && row.dimensions > 0
      ? row.dimensions
      : null;
  const name = (typeof row.name === "string" && row.name.trim()) || existing?.name || rawId;
  byRawId.set(rawId, {
    id: `${providerId}/${rawId}`,
    name,
    dimensions: rowDims ?? existing?.dimensions ?? inferKnownEmbeddingDimensions(rawId) ?? null,
  });
}

function applyDiscoveredEmbeddingRows(
  byRawId: Map<string, ListedEmbeddingModel>,
  providerId: string,
  rows: DiscoveredEmbeddingRow[] | undefined
): void {
  if (!Array.isArray(rows)) return;
  for (const row of rows) {
    applyDiscoveredEmbeddingRow(byRawId, providerId, row);
  }
}

function mergeDiscoveredEmbeddingModels(
  providerId: string,
  curatedModels: Array<{ id: string; name: string; dimensions?: number }>,
  syncedRows: DiscoveredEmbeddingRow[] | undefined,
  customRows: DiscoveredEmbeddingRow[] | undefined
): ListedEmbeddingModel[] {
  const byRawId = new Map<string, ListedEmbeddingModel>();
  for (const m of curatedModels) {
    byRawId.set(m.id, {
      id: `${providerId}/${m.id}`,
      name: m.name,
      dimensions: m.dimensions ?? inferKnownEmbeddingDimensions(m.id) ?? null,
    });
  }
  applyDiscoveredEmbeddingRows(byRawId, providerId, syncedRows);
  applyDiscoveredEmbeddingRows(byRawId, providerId, customRows);
  return Array.from(byRawId.values());
}

async function readSyncedEmbeddingCatalog(): Promise<
  Record<string, DiscoveredEmbeddingRow[] | undefined>
> {
  try {
    return (await getAllActiveSyncedModels()) as Record<string, DiscoveredEmbeddingRow[]>;
  } catch {
    return {};
  }
}

async function readCustomEmbeddingCatalog(): Promise<
  Record<string, DiscoveredEmbeddingRow[] | undefined>
> {
  const out: Record<string, DiscoveredEmbeddingRow[] | undefined> = {};
  try {
    const raw = (await getAllCustomModels()) as Record<string, unknown>;
    for (const [providerId, rows] of Object.entries(raw)) {
      if (Array.isArray(rows)) out[providerId] = rows as DiscoveredEmbeddingRow[];
    }
  } catch {
    return {};
  }
  return out;
}

async function hasEmbeddingProviderCredentials(providerId: string): Promise<boolean> {
  try {
    const creds = await getProviderCredentials(providerId, null, null, null, {
      serviceKind: "embedding",
    });
    if (!creds || ("allRateLimited" in creds && creds.allRateLimited)) return false;
    return ("apiKey" in creds && !!creds.apiKey) || ("accessToken" in creds && !!creds.accessToken);
  } catch {
    return false;
  }
}

async function collectDerivableEmbeddingProviders(): Promise<EmbeddingProviderListing[]> {
  const listings: EmbeddingProviderListing[] = [];
  try {
    const { REGISTRY } = await import("@omniroute/open-sse/config/providerRegistry.ts");
    const chatRegistry = REGISTRY as Record<string, { baseUrl?: string } | undefined>;
    // Cheap sync pass first: which providers CAN derive an endpoint at all.
    const derivable = Object.keys(chatRegistry).filter(
      (id) =>
        !getEmbeddingProvider(id) && deriveEmbeddingProviderForChatProvider(id, chatRegistry[id])
    );
    // Credential lookups only for derivable candidates (a handful), not the whole registry.
    for (const id of derivable) {
      if (await hasEmbeddingProviderCredentials(id)) {
        listings.push({ provider: id, hasKey: true, models: [] });
      }
    }
  } catch {
    // Listing enhancement is best-effort; never fail the endpoint.
  }
  return listings;
}

/**
 * List providers that have embedding models, marking which ones have a configured API key.
 * Aggregates from EMBEDDING_PROVIDERS (enriched with synced/custom embedding models) + local provider_nodes.
 */
export async function listEmbeddingProviders(): Promise<EmbeddingProviderListing[]> {
  const [nodeListings, syncedByProvider, customByProvider] = await Promise.all([
    listProviderNodeModalityListings("embeddings"),
    readSyncedEmbeddingCatalog(),
    readCustomEmbeddingCatalog(),
  ]);

  const result: EmbeddingProviderListing[] = [];
  const seenProviders = new Set<string>();

  for (const [providerId, config] of Object.entries(EMBEDDING_PROVIDERS)) {
    seenProviders.add(providerId);
    result.push({
      provider: providerId,
      hasKey: await hasEmbeddingProviderCredentials(providerId),
      models: mergeDiscoveredEmbeddingModels(
        providerId,
        config.models,
        syncedByProvider[providerId],
        customByProvider[providerId]
      ),
    });
  }

  for (const listing of nodeListings) {
    if (seenProviders.has(listing.provider)) continue;
    seenProviders.add(listing.provider);
    result.push(listing);
  }

  result.push(...(await collectDerivableEmbeddingProviders()));
  return result;
}
