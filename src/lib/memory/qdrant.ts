import { getSettings } from "@/lib/db/settings";
import { createEmbeddingResponse } from "@/lib/embeddings/service";
import {
  QdrantTimeoutError,
  createTimedAbort,
  drainResponseBody,
  getQdrantSyncTimeouts,
  qdrantMutatingWrite,
  raceWithAbort,
  readBoundedErrorText,
  readJsonWithAbort,
  toAbortError,
  withBoundedQdrantFetch,
  _setQdrantTimeoutsForTest,
  type QdrantOperationOptions,
  type QdrantWriteMode,
} from "./qdrantTransport";

export {
  getQdrantSyncTimeouts,
  _setQdrantTimeoutsForTest,
  raceWithAbort,
  type QdrantOperationOptions,
  type QdrantWriteMode,
};

type JsonRecord = Record<string, unknown>;

/**
 * Vector quantization mode for the memory collection (F4.4 / Q1).
 * - `none`: float32 vectors (default, unchanged behavior).
 * - `int8`: scalar int8 quantization (~4× less vector RAM, rescore preserves quality).
 * - `binary`: binary quantization (up to ~32× less, lossier — opt-in for scale).
 */
export type QdrantQuantization = "none" | "int8" | "binary";

const QDRANT_QUANTIZATION_MODES: readonly QdrantQuantization[] = ["none", "int8", "binary"];

export type QdrantConfig = {
  enabled: boolean;
  host: string;
  port: number;
  apiKey: string | null;
  collection: string;
  embeddingModel: string;
  quantization: QdrantQuantization;
  vectorSize: number;
  hnswEfConstruct: number;
};

/**
 * Build the Qdrant `quantization_config` block for collection creation.
 * Returns `undefined` for `none` so the create body stays byte-identical to the
 * pre-quantization behavior (no silent change for existing deployments).
 * Reference: Qdrant scalar/binary quantization + rescore docs.
 */
export function buildQuantizationConfig(
  quantization: QdrantQuantization
): Record<string, unknown> | undefined {
  switch (quantization) {
    case "int8":
      return { scalar: { type: "int8", always_ram: true, quantile: 0.99 } };
    case "binary":
      return { binary: { always_ram: true } };
    case "none":
    default:
      return undefined;
  }
}

/**
 * Build the Qdrant search `params` block. When the collection is quantized we
 * request `rescore: true` so the original vectors refine the quantized shortlist
 * (preserves recall). Returns `undefined` for `none` (no `params` sent).
 */
export function searchQuantizationParams(
  quantization: QdrantQuantization
): Record<string, unknown> | undefined {
  if (quantization === "none") return undefined;
  return { quantization: { rescore: true } };
}

export function normalizeQdrantConfig(settings: Record<string, unknown>): QdrantConfig {
  // Env-var fallbacks (cluster profile: docker compose --profile memory).
  // Settings-table values take precedence when present, so users who configure
  // Qdrant via the Settings UI are not overridden by the container hostname.
  const envHost = typeof process.env.QDRANT_HOST === "string" ? process.env.QDRANT_HOST.trim() : "";
  const envPortRaw = process.env.QDRANT_PORT;
  const envPort =
    typeof envPortRaw === "string" && envPortRaw.trim().length > 0
      ? Math.round(Number(envPortRaw) || 6333)
      : undefined;
  const envApiKey =
    typeof process.env.QDRANT_API_KEY === "string" && process.env.QDRANT_API_KEY.trim().length > 0
      ? process.env.QDRANT_API_KEY.trim()
      : undefined;
  const envCollection =
    typeof process.env.QDRANT_COLLECTION === "string" &&
    process.env.QDRANT_COLLECTION.trim().length > 0
      ? process.env.QDRANT_COLLECTION.trim()
      : undefined;

  const host =
    (typeof settings.qdrantHost === "string" ? settings.qdrantHost.trim() : "") || envHost || "";
  const portRaw = settings.qdrantPort;
  const port =
    typeof portRaw === "number" && Number.isFinite(portRaw)
      ? Math.round(portRaw)
      : typeof portRaw === "string"
        ? Math.round(Number(portRaw) || 6333)
        : (envPort ?? 6333);
  const apiKey =
    (typeof settings.qdrantApiKey === "string" && settings.qdrantApiKey.trim().length > 0
      ? settings.qdrantApiKey.trim()
      : null) ??
    envApiKey ??
    null;
  const collection =
    (typeof settings.qdrantCollection === "string" && settings.qdrantCollection.trim().length > 0
      ? settings.qdrantCollection.trim()
      : null) ??
    envCollection ??
    "omniroute_memory";
  const embeddingModel =
    (typeof settings.qdrantEmbeddingModel === "string" &&
    settings.qdrantEmbeddingModel.trim().length > 0
      ? settings.qdrantEmbeddingModel.trim()
      : null) ??
    (typeof process.env.QDRANT_EMBEDDING_MODEL === "string" &&
    process.env.QDRANT_EMBEDDING_MODEL.trim().length > 0
      ? process.env.QDRANT_EMBEDDING_MODEL.trim()
      : null) ??
    "openai/text-embedding-3-small";
  const enabled = settings.qdrantEnabled === true;
  const quantizationRaw = settings.qdrantQuantization;
  const quantization: QdrantQuantization =
    typeof quantizationRaw === "string" &&
    (QDRANT_QUANTIZATION_MODES as readonly string[]).includes(quantizationRaw)
      ? (quantizationRaw as QdrantQuantization)
      : "none";

  // Vector size + HNSW ef_construct are deployment-time constants. They are
  // read here so the env vars documented in .env.example (QDRANT_VECTOR_SIZE,
  // QDRANT_HNSW_EF_CONSTRUCT) have a single source of truth and don't get
  // flagged as DOC_ONLY by check-env-doc-sync.
  const vectorSizeRaw =
    typeof settings.qdrantVectorSize === "number"
      ? settings.qdrantVectorSize
      : typeof settings.qdrantVectorSize === "string"
        ? Number(settings.qdrantVectorSize)
        : Number(process.env.QDRANT_VECTOR_SIZE) || 1536;
  const vectorSize = Number.isFinite(vectorSizeRaw) && vectorSizeRaw > 0 ? vectorSizeRaw : 1536;

  const hnswEfRaw =
    typeof settings.qdrantHnswEfConstruct === "number"
      ? settings.qdrantHnswEfConstruct
      : typeof settings.qdrantHnswEfConstruct === "string"
        ? Number(settings.qdrantHnswEfConstruct)
        : Number(process.env.QDRANT_HNSW_EF_CONSTRUCT) || 128;
  const hnswEfConstruct = Number.isFinite(hnswEfRaw) && hnswEfRaw > 0 ? hnswEfRaw : 128;

  return {
    enabled,
    host,
    port,
    apiKey,
    collection,
    embeddingModel,
    quantization,
    vectorSize,
    hnswEfConstruct,
  };
}

export async function getQdrantConfig(): Promise<QdrantConfig> {
  const settings = (await getSettings()) as Record<string, unknown>;
  return normalizeQdrantConfig(settings);
}

function baseUrl(cfg: QdrantConfig): string {
  const host = cfg.host.replace(/\/+$/, "");
  const withProto =
    host.startsWith("http://") || host.startsWith("https://") ? host : `http://${host}`;
  try {
    const url = new URL(withProto);
    if (!url.port) url.port = String(cfg.port);
    return url.toString().replace(/\/+$/, "");
  } catch {
    return `${withProto}:${cfg.port}`;
  }
}

export type QdrantCollectionMetadata =
  { exists: false } | { exists: true; vectorSize: number; vectorName: string | null };

type CollectionMetadataFetchResult =
  { status: "missing" } | { status: "error" } | { status: "ok"; data: unknown };

function parseCollectionMetadata(data: unknown): QdrantCollectionMetadata | null {
  const vectors = (data as { result?: { config?: { params?: { vectors?: unknown } } } } | null)
    ?.result?.config?.params?.vectors;
  if (!vectors || typeof vectors !== "object" || Array.isArray(vectors)) return null;
  const record = vectors as Record<string, unknown>;
  if (typeof record.size === "number") {
    return { exists: true, vectorSize: record.size, vectorName: null };
  }

  const vectorName = Object.keys(record)[0];
  const named = vectorName ? (record[vectorName] as { size?: unknown } | undefined) : null;
  if (typeof named?.size !== "number") return null;
  return { exists: true, vectorSize: named.size, vectorName };
}

export async function getQdrantCollectionMetadata(options?: {
  allowDisabled?: boolean;
}): Promise<QdrantCollectionMetadata | null> {
  const cfg = await getQdrantConfig();
  if ((!cfg.enabled && !options?.allowDisabled) || !cfg.host) return null;

  const outcome = await withBoundedQdrantFetch<CollectionMetadataFetchResult>(
    baseUrl(cfg),
    cfg.apiKey,
    `/collections/${encodeURIComponent(cfg.collection)}`,
    { method: "GET" },
    async (res, waitSignal) => {
      if (res.status === 404) {
        await drainResponseBody(res, waitSignal);
        return { status: "missing" };
      }
      if (!res.ok) {
        await drainResponseBody(res, waitSignal);
        return { status: "error" };
      }
      return { status: "ok", data: await readJsonWithAbort(res, waitSignal) };
    }
  );
  if (outcome.status === "missing") return { exists: false };
  if (outcome.status === "error") return null;
  return parseCollectionMetadata(outcome.data);
}

export async function checkQdrantHealth(options?: { allowDisabled?: boolean }): Promise<{
  ok: boolean;
  latencyMs: number;
  error?: string;
  collection?: QdrantCollectionMetadata;
}> {
  const cfg = await getQdrantConfig();
  const start = Date.now();
  if ((!cfg.enabled && !options?.allowDisabled) || !cfg.host) {
    return { ok: false, latencyMs: 0, error: "not_configured" };
  }

  try {
    const ready = await withBoundedQdrantFetch(
      baseUrl(cfg),
      cfg.apiKey,
      "/readyz",
      { method: "GET" },
      async (res, waitSignal) => {
        if (!res.ok) {
          const error = await readBoundedErrorText(res, waitSignal);
          return { ok: false as const, error: error.slice(0, 200) };
        }
        await drainResponseBody(res, waitSignal);
        return { ok: true as const };
      }
    );
    const latencyMs = Date.now() - start;
    if (!ready.ok) {
      return { ok: false, latencyMs, error: ready.error };
    }
    const collection = await getQdrantCollectionMetadata(options);
    return { ok: true, latencyMs, ...(collection ? { collection } : {}) };
  } catch (err) {
    return {
      ok: false,
      latencyMs: Date.now() - start,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

function buildQdrantErrorResult(
  start: number,
  err: unknown
): { ok: false; latencyMs: number; error: string; timedOut?: boolean; timeoutMs?: number } {
  const base = {
    ok: false as const,
    latencyMs: Date.now() - start,
    error: err instanceof Error ? err.message : String(err),
  };
  if (err instanceof QdrantTimeoutError) {
    return { ...base, timedOut: true, timeoutMs: err.timeoutMs };
  }
  return base;
}

async function ensureCollection(
  cfg: QdrantConfig,
  vectorSize: number,
  signal?: AbortSignal
): Promise<void> {
  const collectionPath = `/collections/${encodeURIComponent(cfg.collection)}`;
  const exists = await withBoundedQdrantFetch(
    baseUrl(cfg),
    cfg.apiKey,
    collectionPath,
    { method: "GET", signal },
    async (res, waitSignal) => {
      await drainResponseBody(res, waitSignal);
      return res.ok;
    }
  );
  if (exists) return;

  // Quantization only applies to NEW collections — an existing collection is left
  // untouched (the GET above returns early). Switching modes on a populated
  // collection is a destructive recreate+reindex that must be an explicit UI action.
  const quantizationConfig = buildQuantizationConfig(cfg.quantization);
  await withBoundedQdrantFetch(
    baseUrl(cfg),
    cfg.apiKey,
    collectionPath,
    {
      method: "PUT",
      signal,
      body: JSON.stringify({
        vectors: { size: vectorSize, distance: "Cosine" },
        ...(quantizationConfig ? { quantization_config: quantizationConfig } : {}),
      }),
    },
    async (createRes, waitSignal) => {
      if (!createRes.ok) {
        const text = await readBoundedErrorText(createRes, waitSignal);
        throw new Error(text || `Failed to create collection (${createRes.status})`);
      }
      await drainResponseBody(createRes, waitSignal);
    }
  );
}

async function getCollectionVectorName(
  cfg: QdrantConfig,
  signal?: AbortSignal
): Promise<string | null> {
  const data = await withBoundedQdrantFetch(
    baseUrl(cfg),
    cfg.apiKey,
    `/collections/${encodeURIComponent(cfg.collection)}`,
    { method: "GET", signal },
    async (res, waitSignal) => {
      if (!res.ok) {
        await drainResponseBody(res, waitSignal);
        return null;
      }
      return await readJsonWithAbort<{
        result?: { config?: { params?: { vectors?: unknown } } };
      }>(res, waitSignal);
    }
  );
  const vectors = data?.result?.config?.params?.vectors;
  if (!vectors || typeof vectors !== "object" || Array.isArray(vectors)) {
    return null;
  }
  const record = vectors as Record<string, unknown>;
  // Unnamed/single-vector config: { size, distance, ... } (not a named map)
  if (
    Object.prototype.hasOwnProperty.call(record, "size") &&
    (typeof record.size === "number" || typeof record.size === "string")
  ) {
    return null;
  }
  const names = Object.keys(record);
  if (names.length === 0) return null;
  return names[0] || null;
}

async function embedText(cfg: QdrantConfig, text: string, signal?: AbortSignal): Promise<number[]> {
  if (signal?.aborted) {
    throw toAbortError(signal.reason);
  }
  const modelStr = cfg.embeddingModel.trim();
  if (!modelStr.includes("/")) {
    throw new Error(`Invalid embedding model '${modelStr}'. Use provider/model format.`);
  }

  const res = await raceWithAbort(
    createEmbeddingResponse(
      {
        model: modelStr,
        input: text,
      },
      { signal }
    ),
    signal,
    (lateRes) => {
      void drainResponseBody(lateRes);
    }
  );
  if (!res.ok) {
    const txt = await raceWithAbort(res.text(), signal).catch(() => "");
    throw new Error(txt.slice(0, 300) || `Embeddings request failed (${res.status})`);
  }
  const data = (await raceWithAbort(res.json(), signal).catch(() => null)) as any;
  const vec = data?.data?.[0]?.embedding;
  if (!Array.isArray(vec) || vec.length === 0) {
    throw new Error("Embedding response missing vector");
  }
  return vec as number[];
}

export interface SemanticMemoryPointInput {
  id: string;
  apiKeyId: string;
  sessionId: string;
  key: string;
  content: string;
  metadata: JsonRecord;
  createdAt: string;
  expiresAt: string | null;
}

function fullUpsertPayload(input: SemanticMemoryPointInput): JsonRecord {
  const createdAtUnix = Math.floor(new Date(input.createdAt).getTime() / 1000);
  const expiresAtUnix = input.expiresAt
    ? Math.floor(new Date(input.expiresAt).getTime() / 1000)
    : null;
  return {
    kind: "omniroute_memory",
    memoryId: input.id,
    apiKeyId: input.apiKeyId || "",
    sessionId: input.sessionId || "",
    type: "semantic",
    key: input.key || "",
    content: input.content || "",
    metadata: input.metadata || {},
    createdAtUnix,
    expiresAtUnix,
  };
}

export async function upsertSemanticMemoryPoint(
  input: SemanticMemoryPointInput,
  options: QdrantOperationOptions = {}
): Promise<{
  ok: boolean;
  latencyMs: number;
  error?: string;
  timedOut?: boolean;
  timeoutMs?: number;
}> {
  const start = Date.now();
  const timeoutMs = options.timeoutMs ?? getQdrantSyncTimeouts().syncMs;
  const { signal, cleanup } = createTimedAbort(timeoutMs, options.signal);
  try {
    const cfg = await raceWithAbort(getQdrantConfig(), signal);
    if (!cfg.enabled || !cfg.host) return { ok: false, latencyMs: 0, error: "not_configured" };

    const vector = await embedText(cfg, `${input.key}\n\n${input.content}`, signal);
    await ensureCollection(cfg, vector.length, signal);
    const vectorName = await getCollectionVectorName(cfg, signal);

    if (signal.aborted) {
      throw toAbortError(signal.reason);
    }

    const writeRes = await qdrantMutatingWrite(
      baseUrl(cfg),
      cfg.apiKey,
      `/collections/${encodeURIComponent(cfg.collection)}/points?wait=true`,
      {
        method: "PUT",
        signal,
        timeoutMs,
        mode: "upsert",
        onWriteStarted: options.onWriteStarted,
        onLateWriteSettled: options.onLateWriteSettled,
        body: JSON.stringify({
          points: [
            {
              id: input.id,
              vector: vectorName ? { [vectorName]: vector } : vector,
              payload: fullUpsertPayload(input),
            },
          ],
        }),
      }
    );

    const latencyMs = Date.now() - start;
    if (!writeRes.ok) {
      return { ok: false, latencyMs, error: writeRes.error };
    }
    return { ok: true, latencyMs };
  } catch (err) {
    return buildQdrantErrorResult(start, err);
  } finally {
    cleanup();
  }
}

/**
 * Non-text fields an edit can update in place without touching the vector.
 * `key` and `content` are omitted so only full upserts ever mutate embedded text alongside the vector.
 */
function editablePayload(input: SemanticMemoryPointInput): JsonRecord {
  return {
    apiKeyId: input.apiKeyId || "",
    sessionId: input.sessionId || "",
    metadata: input.metadata || {},
    expiresAtUnix: input.expiresAt ? Math.floor(new Date(input.expiresAt).getTime() / 1000) : null,
  };
}

function isRemotePayloadTextMatching(
  remotePayload: unknown,
  input: SemanticMemoryPointInput
): boolean {
  if (remotePayload == null || typeof remotePayload !== "object") return false;
  const record = remotePayload as Record<string, unknown>;
  return record.content === input.content && record.key === input.key;
}

type ExistingPointCheck =
  { status: "match" } | { status: "upsert_needed" } | { status: "error"; error: string };

async function inspectExistingPoint(
  cfg: QdrantConfig,
  collectionPath: string,
  input: SemanticMemoryPointInput,
  signal: AbortSignal,
  timeoutMs: number
): Promise<ExistingPointCheck> {
  return await withBoundedQdrantFetch(
    baseUrl(cfg),
    cfg.apiKey,
    `${collectionPath}/points/${encodeURIComponent(input.id)}`,
    { method: "GET", signal, timeoutMs: Math.min(timeoutMs, getQdrantSyncTimeouts().fetchMs) },
    async (existingRes, waitSignal) => {
      if (existingRes.status === 404) {
        await drainResponseBody(existingRes, waitSignal);
        return { status: "upsert_needed" } as const;
      }
      if (!existingRes.ok) {
        const error = await readBoundedErrorText(existingRes, waitSignal);
        return { status: "error", error } as const;
      }
      // Fail closed on malformed JSON; upgrade to full upsert unless remote key/content match SQLite.
      try {
        const data = (await raceWithAbort(existingRes.json(), waitSignal)) as {
          result?: { payload?: Record<string, unknown> };
        } | null;
        return isRemotePayloadTextMatching(data?.result?.payload, input)
          ? ({ status: "match" } as const)
          : ({ status: "upsert_needed" } as const);
      } catch {
        if (waitSignal.aborted) throw toAbortError(waitSignal.reason);
        return {
          status: "error",
          error: "Invalid JSON response from Qdrant point lookup",
        } as const;
      }
    }
  );
}

async function upsertForSync(
  input: SemanticMemoryPointInput,
  options: QdrantOperationOptions,
  signal: AbortSignal | undefined,
  timeoutMs: number
): Promise<{
  ok: boolean;
  latencyMs: number;
  mode?: "payload" | "upsert";
  error?: string;
  timedOut?: boolean;
  timeoutMs?: number;
}> {
  const res = await upsertSemanticMemoryPoint(input, {
    signal,
    timeoutMs,
    onWriteStarted: options.onWriteStarted,
    onLateWriteSettled: options.onLateWriteSettled,
  });
  return { ...res, ...(res.ok ? { mode: "upsert" as const } : {}) };
}

/**
 * Re-sync an updated memory to Qdrant.
 * When the embedded text (`key`/`content`) changed, re-embeds via `upsertSemanticMemoryPoint`.
 * Otherwise checks the existing remote point (`GET /points/{id}`): updates non-text payload
 * fields in place only when the remote point exists and its stored `key`/`content` match `input`;
 * upgrades to a full upsert on `404` or text drift, and fails closed on malformed lookup JSON.
 */
export async function syncSemanticMemoryPoint(
  input: SemanticMemoryPointInput,
  options: QdrantOperationOptions & { reembed?: boolean } = {}
): Promise<{
  ok: boolean;
  latencyMs: number;
  mode?: "payload" | "upsert";
  error?: string;
  timedOut?: boolean;
  timeoutMs?: number;
}> {
  const timeoutMs = options.timeoutMs ?? getQdrantSyncTimeouts().syncMs;
  if (options.reembed) {
    return await upsertForSync(input, options, options.signal, timeoutMs);
  }

  const start = Date.now();
  const { signal, cleanup } = createTimedAbort(timeoutMs, options.signal);
  try {
    const cfg = await raceWithAbort(getQdrantConfig(), signal);
    if (!cfg.enabled || !cfg.host) return { ok: false, latencyMs: 0, error: "not_configured" };

    const collectionPath = `/collections/${encodeURIComponent(cfg.collection)}`;
    const check = await inspectExistingPoint(cfg, collectionPath, input, signal, timeoutMs);
    if (check.status === "upsert_needed") {
      return await upsertForSync(input, options, signal, timeoutMs);
    }
    if (check.status === "error") {
      return { ok: false, latencyMs: Date.now() - start, error: check.error };
    }
    if (signal.aborted) {
      throw toAbortError(signal.reason);
    }

    const writeRes = await qdrantMutatingWrite(
      baseUrl(cfg),
      cfg.apiKey,
      `${collectionPath}/points/payload?wait=true`,
      {
        method: "POST",
        signal,
        timeoutMs,
        mode: "payload",
        onWriteStarted: options.onWriteStarted,
        onLateWriteSettled: options.onLateWriteSettled,
        body: JSON.stringify({ payload: editablePayload(input), points: [input.id] }),
      }
    );

    const latencyMs = Date.now() - start;
    if (!writeRes.ok) {
      return { ok: false, latencyMs, error: writeRes.error };
    }
    return { ok: true, latencyMs, mode: "payload" };
  } catch (err) {
    return buildQdrantErrorResult(start, err);
  } finally {
    cleanup();
  }
}

function buildSearchRequestBody(
  cfg: QdrantConfig,
  vector: number[],
  vectorName: string | null,
  topK: number,
  scope?: { apiKeyId?: string; sessionId?: string | null; allowDisabled?: boolean }
): string {
  const searchParams = searchQuantizationParams(cfg.quantization);
  return JSON.stringify({
    vector: vectorName ? { name: vectorName, vector } : vector,
    limit: Math.max(1, Math.min(20, topK)),
    ...(searchParams ? { params: searchParams } : {}),
    filter: {
      must: [
        { key: "kind", match: { value: "omniroute_memory" } },
        ...(scope?.apiKeyId ? [{ key: "apiKeyId", match: { value: scope.apiKeyId } }] : []),
        ...(scope?.sessionId
          ? [{ key: "sessionId", match: { value: String(scope.sessionId) } }]
          : []),
      ],
    },
    with_payload: true,
  });
}

function mapSearchResults(
  data: unknown
): Array<{ id: string; score: number; payload?: JsonRecord }> {
  const raw = (data as { result?: unknown } | null)?.result;
  if (!Array.isArray(raw)) return [];
  return raw.map((entry: unknown) => {
    const r = entry as { id?: unknown; score?: unknown; payload?: unknown };
    return {
      id: String(r.id),
      score: typeof r.score === "number" ? r.score : 0,
      payload: r.payload && typeof r.payload === "object" ? (r.payload as JsonRecord) : undefined,
    };
  });
}

export async function searchSemanticMemory(
  query: string,
  topK = 5,
  scope?: { apiKeyId?: string; sessionId?: string | null; allowDisabled?: boolean }
): Promise<{
  ok: boolean;
  latencyMs: number;
  results?: Array<{ id: string; score: number; payload?: JsonRecord }>;
  error?: string;
}> {
  const cfg = await getQdrantConfig();
  if ((!cfg.enabled && !scope?.allowDisabled) || !cfg.host) {
    return { ok: false, latencyMs: 0, error: "not_configured" };
  }
  const start = Date.now();
  try {
    const vector = await embedText(cfg, query);
    await ensureCollection(cfg, vector.length);
    const vectorName = await getCollectionVectorName(cfg);

    const searchOutcome = await withBoundedQdrantFetch(
      baseUrl(cfg),
      cfg.apiKey,
      `/collections/${encodeURIComponent(cfg.collection)}/points/search`,
      {
        method: "POST",
        body: buildSearchRequestBody(cfg, vector, vectorName, topK, scope),
      },
      async (res, waitSignal) => {
        if (!res.ok) {
          return { ok: false as const, error: await readBoundedErrorText(res, waitSignal) };
        }
        return { ok: true as const, data: await readJsonWithAbort(res, waitSignal) };
      }
    );

    const latencyMs = Date.now() - start;
    if (!searchOutcome.ok) {
      return { ok: false, latencyMs, error: searchOutcome.error };
    }
    return { ok: true, latencyMs, results: mapSearchResults(searchOutcome.data) };
  } catch (err) {
    return {
      ok: false,
      latencyMs: Date.now() - start,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function deleteSemanticMemoryPoint(
  id: string,
  options: QdrantOperationOptions = {}
): Promise<{
  ok: boolean;
  latencyMs: number;
  error?: string;
  timedOut?: boolean;
  timeoutMs?: number;
}> {
  const start = Date.now();
  const timeoutMs = options.timeoutMs ?? getQdrantSyncTimeouts().deleteMs;
  const { signal, cleanup } = createTimedAbort(timeoutMs, options.signal);
  try {
    const cfg = await raceWithAbort(getQdrantConfig(), signal);
    if (!cfg.enabled || !cfg.host) return { ok: false, latencyMs: 0, error: "not_configured" };

    const writeRes = await qdrantMutatingWrite(
      baseUrl(cfg),
      cfg.apiKey,
      `/collections/${encodeURIComponent(cfg.collection)}/points/delete?wait=true`,
      {
        method: "POST",
        signal,
        timeoutMs,
        mode: "delete",
        onWriteStarted: options.onWriteStarted,
        onLateWriteSettled: options.onLateWriteSettled,
        body: JSON.stringify({ points: [id] }),
      }
    );
    const latencyMs = Date.now() - start;
    if (!writeRes.ok) {
      return { ok: false, latencyMs, error: writeRes.error };
    }
    return { ok: true, latencyMs };
  } catch (err) {
    return buildQdrantErrorResult(start, err);
  } finally {
    cleanup();
  }
}

async function countExpiredQdrantPoints(
  cfg: QdrantConfig,
  filter: Record<string, unknown>
): Promise<{ ok: boolean; count: number; error?: string }> {
  return await withBoundedQdrantFetch(
    baseUrl(cfg),
    cfg.apiKey,
    `/collections/${encodeURIComponent(cfg.collection)}/points/count`,
    {
      method: "POST",
      body: JSON.stringify({ filter, exact: true }),
    },
    async (res, waitSignal) => {
      if (!res.ok) {
        return { ok: false, count: 0, error: await readBoundedErrorText(res, waitSignal) };
      }
      const data = await readJsonWithAbort<{ result?: { count?: unknown } }>(res, waitSignal);
      const rawCount = data?.result?.count;
      const count =
        typeof rawCount === "number" && Number.isFinite(rawCount)
          ? Math.max(0, Math.round(rawCount))
          : 0;
      return { ok: true, count };
    }
  );
}

export async function cleanupSemanticMemoryPoints(input: {
  retentionDays: number;
}): Promise<{ ok: boolean; deletedCount: number; latencyMs: number; error?: string }> {
  const cfg = await getQdrantConfig();
  if (!cfg.enabled || !cfg.host)
    return { ok: false, deletedCount: 0, latencyMs: 0, error: "not_configured" };

  const retentionDays =
    typeof input.retentionDays === "number" && Number.isFinite(input.retentionDays)
      ? Math.max(1, Math.min(3650, Math.round(input.retentionDays)))
      : 30;

  const start = Date.now();
  try {
    const nowUnix = Math.floor(Date.now() / 1000);
    const cutoffUnix = nowUnix - retentionDays * 24 * 60 * 60;

    const filter: Record<string, unknown> = {
      must: [{ key: "kind", match: { value: "omniroute_memory" } }],
      should: [
        { key: "expiresAtUnix", range: { lt: nowUnix } },
        { key: "createdAtUnix", range: { lt: cutoffUnix } },
      ],
    };

    // Count first (so we can show an actual number in the dashboard)
    const countOutcome = await countExpiredQdrantPoints(cfg, filter);
    if (!countOutcome.ok) {
      return {
        ok: false,
        deletedCount: 0,
        latencyMs: Date.now() - start,
        error: countOutcome.error,
      };
    }

    if (countOutcome.count === 0) {
      return { ok: true, deletedCount: 0, latencyMs: Date.now() - start };
    }

    const delOutcome = await withBoundedQdrantFetch(
      baseUrl(cfg),
      cfg.apiKey,
      `/collections/${encodeURIComponent(cfg.collection)}/points/delete?wait=true`,
      {
        method: "POST",
        body: JSON.stringify({ filter }),
      },
      async (res, waitSignal) => {
        if (!res.ok) {
          return { ok: false as const, error: await readBoundedErrorText(res, waitSignal) };
        }
        await drainResponseBody(res, waitSignal);
        return { ok: true as const };
      }
    );
    if (!delOutcome.ok) {
      return {
        ok: false,
        deletedCount: 0,
        latencyMs: Date.now() - start,
        error: delOutcome.error,
      };
    }

    return { ok: true, deletedCount: countOutcome.count, latencyMs: Date.now() - start };
  } catch (err) {
    return {
      ok: false,
      deletedCount: 0,
      latencyMs: Date.now() - start,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
