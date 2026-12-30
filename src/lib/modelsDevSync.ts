/**
 * modelsDevSync.ts — Fetch model specs, pricing, and capabilities from models.dev
 *
 * models.dev (https://github.com/anomalyco/models.dev) is an open-source database
 * of AI model specifications maintained by the SST/OpenCode team (MIT license).
 *
 * API: https://models.dev/api.json
 * - 109 providers, 4,146+ models
 * - Data: pricing, capabilities, limits, modalities, metadata
 *
 * Resolution order (highest → lowest):
 *   1. User overrides (`pricing` namespace)
 *   2. models.dev sync (`models_dev_pricing` namespace)
 *   3. LiteLLM sync (`pricing_synced` namespace)
 *   4. Hardcoded defaults (`pricing.ts`)
 *
 * Settings UI (`modelsDevSyncEnabled`) controls the periodic sync by default.
 * `MODELS_DEV_SYNC_ENABLED=0|false|off|no` is a hard kill switch: it wins over
 * the DB setting so an operator can recover a wedged process (dashboard /
 * /healthz frozen on the same event loop — #10052) without the UI. Unset =
 * honor settings. `1|true|on|yes` forces sync on even if the setting is off.
 */

import { MAX_TIMER_TIMEOUT_MS } from "@/shared/utils/runtimeTimeouts";
import { getDbInstance } from "./db/core";
import { invalidateDbCache, getModelCatalogCacheVersion } from "./db/cacheInvalidation";
import { backupDbFile } from "./db/backup";
import { rebuildModelsDevTierIntelligence } from "./db/modelIntelligence";
import { preserveStoredModalitySets } from "./db/models/capabilityModalities";

import {
  transformModelsDevToPricing,
  transformModelsDevToCapabilities,
} from "./modelsDevSync/transform";
import type {
  PricingModels,
  PricingByProvider,
  ModelCapabilityEntry,
  CapabilitiesByProvider,
  ModelsDevData,
} from "./modelsDevSync/transform";

// Re-export the pure transform layer (moved to ./modelsDevSync/transform)
// so this module's public API is unchanged.
export {
  mapProviderId,
  transformModelsDevToPricing,
  transformModelsDevToCapabilities,
} from "./modelsDevSync/transform";
export type {
  ModelCapabilityEntry,
  CapabilitiesByProvider,
  PricingByProvider,
} from "./modelsDevSync/transform";

// ─── Types ───────────────────────────────────────────────

interface SyncStatus {
  enabled: boolean;
  lastSync: string | null;
  lastSyncModelCount: number;
  lastSyncCapabilityCount: number;
  nextSync: string | null;
  intervalMs: number;
}

interface SyncResult {
  success: boolean;
  modelCount: number;
  providerCount: number;
  capabilityCount: number;
  dryRun: boolean;
  data?: { pricing: PricingByProvider; capabilities: CapabilitiesByProvider };
  error?: string;
}

// ─── Configuration ───────────────────────────────────────

const MODELS_DEV_API_URL = "https://models.dev/api.json";

const parsedInterval = parseInt(process.env.MODELS_DEV_SYNC_INTERVAL || "86400", 10);
// Node arms a delay above MAX_TIMER_TIMEOUT_MS as 1ms, which would sync every millisecond.
const SYNC_INTERVAL_MS =
  Number.isFinite(parsedInterval) && parsedInterval > 0
    ? Math.min(parsedInterval * 1000, MAX_TIMER_TIMEOUT_MS)
    : 86400 * 1000;

/** Parse MODELS_DEV_SYNC_ENABLED. Invalid / empty → unset (honor DB settings). */
export function readModelsDevSyncEnvFlag(
  value: string | undefined = process.env.MODELS_DEV_SYNC_ENABLED
): "true" | "false" | "unset" {
  if (value == null) return "unset";
  const normalized = value.trim().toLowerCase();
  if (normalized === "") return "unset";
  if (normalized === "1" || normalized === "true" || normalized === "yes" || normalized === "on") {
    return "true";
  }
  if (normalized === "0" || normalized === "false" || normalized === "no" || normalized === "off") {
    return "false";
  }
  return "unset";
}

export function isModelsDevSyncEnvDisabled(): boolean {
  return readModelsDevSyncEnvFlag() === "false";
}

export function isModelsDevSyncEnvForcedOn(): boolean {
  return readModelsDevSyncEnvFlag() === "true";
}

// ─── Periodic sync state ─────────────────────────────────
//
// #22427: Next serves the instrumentation bundle and the management-route bundle from
// separately evaluated module instances in the same process. Module-local scheduler
// state therefore gives each bundle its own timer: boot starts one, `POST
// /api/settings/models-dev` starts a second, and stopping through either only clears
// one of them. The timer is a process-wide resource, so keep it on globalThis. A
// Symbol.for key is stable across bundle boundaries and across separately evaluated
// copies of this module.
type ModelsDevPeriodicState = {
  timer: ReturnType<typeof setInterval> | null;
  abortController: AbortController | null;
  promise: Promise<SyncResult> | null;
  token: { stopped: boolean } | null;
  lastSyncTime: string | null;
  lastSyncModelCount: number;
  lastSyncCapabilityCount: number;
  intervalMs: number;
};

const MODELS_DEV_PERIODIC_STATE = Symbol.for("omniroute.modelsDev.periodicState");

function modelsDevPeriodicState(): ModelsDevPeriodicState {
  const store = globalThis as unknown as Record<symbol, ModelsDevPeriodicState | undefined>;
  let state = store[MODELS_DEV_PERIODIC_STATE];
  if (!state) {
    state = {
      timer: null,
      abortController: null,
      promise: null,
      token: null,
      lastSyncTime: null,
      lastSyncModelCount: 0,
      lastSyncCapabilityCount: 0,
      intervalMs: SYNC_INTERVAL_MS,
    };
    store[MODELS_DEV_PERIODIC_STATE] = state;
  }
  return state;
}

const periodicSync = modelsDevPeriodicState();
let cachedData: ModelsDevData | null = null;
let cachedEtag: string | null = null;
let cacheTime = 0;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
let cachedCapabilities: CapabilitiesByProvider | null = null;
let cachedCapabilitiesLoadedAll = false;
const MODELS_DEV_ABORT_ERROR = "AbortError";

function createAbortError(): Error {
  const error = new Error("models.dev sync aborted");
  error.name = MODELS_DEV_ABORT_ERROR;
  return error;
}

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === MODELS_DEV_ABORT_ERROR;
}

function createAbortedSyncResult(dryRun: boolean): SyncResult {
  return {
    success: false,
    modelCount: 0,
    providerCount: 0,
    capabilityCount: 0,
    dryRun,
    error: "aborted",
  };
}

async function sleepWithAbort(ms: number, signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) {
    throw createAbortError();
  }

  await new Promise<void>((resolve, reject) => {
    const timeout = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);

    const onAbort = () => {
      clearTimeout(timeout);
      reject(createAbortError());
    };

    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

// ─── Core: Fetch ─────────────────────────────────────────

/** A catalog body larger than this is refused (the real one is a few MiB). */
const MAX_CATALOG_BYTES = 16 * 1024 * 1024;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** Guards the full-replace pricing save: an empty or foreign body must never reach it. */
function isUsableCatalog(data: unknown): data is ModelsDevData {
  if (!isPlainObject(data)) return false;
  const providers = Object.values(data);
  return (
    providers.every(isPlainObject) &&
    providers.some((p) => isPlainObject(p.models) && Object.keys(p.models).length > 0)
  );
}

/**
 * Read the body as UTF-8 text, counting bytes as they arrive. Returns null as soon as the count
 * crosses MAX_CATALOG_BYTES (the reader is cancelled), so an undeclared or understated length
 * never buffers the whole body.
 */
async function readCatalogText(response: Response): Promise<string | null> {
  const body = response.body;
  if (!body) return "";
  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > MAX_CATALOG_BYTES) {
      await reader.cancel().catch(() => undefined);
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

/**
 * Fetch raw data from models.dev API.
 * Uses in-memory cache with 24h TTL to avoid repeated fetches. After the TTL the last
 * ETag is sent back, so an unchanged catalog (304) costs no body. A response that is too
 * large or is not a usable catalog throws and leaves the cached catalog in place.
 */
export async function fetchModelsDev(signal?: AbortSignal): Promise<ModelsDevData> {
  // Return cached data if still fresh
  if (cachedData && Date.now() - cacheTime < CACHE_TTL_MS) {
    return cachedData;
  }

  const response = await fetch(MODELS_DEV_API_URL, {
    signal: signal ?? AbortSignal.timeout(30000),
    ...(cachedData && cachedEtag ? { headers: { "If-None-Match": cachedEtag } } : {}),
  });
  if (response.status === 304 && cachedData) {
    cacheTime = Date.now();
    return cachedData;
  }
  if (!response.ok) {
    throw new Error(`models.dev fetch failed [${response.status}]: ${response.statusText}`);
  }
  if (Number(response.headers.get("content-length")) > MAX_CATALOG_BYTES) {
    throw new Error("models.dev response too large");
  }
  const text = await readCatalogText(response);
  if (text === null) throw new Error("models.dev response too large");
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`models.dev returned invalid JSON (${text.slice(0, 100)}...)`);
  }
  if (!isUsableCatalog(data)) throw new Error("models.dev returned an unusable catalog");
  cachedData = data;
  cachedEtag = response.headers.get("etag");
  cacheTime = Date.now();
  return data;
}

// ─── DB: models.dev pricing namespace ────────────────────

function toRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

/**
 * Rebuild the persisted models_dev_tier intelligence rows from the current
 * model_capabilities table. Called after capabilities saves that changed rows
 * (diff writes with actual changes and incremental upserts alike). Failures are
 * swallowed with a console.warn — the capabilities save that already
 * committed must never be rolled back by a downstream rebuild error.
 */
function _triggerTierRebuild(caller: string): void {
  try {
    rebuildModelsDevTierIntelligence();
  } catch (err) {
    console.warn(
      `[MODELS_DEV] models_dev_tier rebuild failed after ${caller} (capabilities unaffected):`,
      err instanceof Error ? err.message : String(err)
    );
  }
}

function parseReasoningEfforts(value: unknown): string[] | null {
  if (typeof value !== "string" || value.length === 0) return null;
  try {
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed)) return null;
    const efforts = parsed.filter(
      (entry): entry is string => typeof entry === "string" && entry.length > 0
    );
    return efforts.length > 0 ? efforts : null;
  } catch {
    return null;
  }
}

function mapCapabilityRecord(record: Record<string, unknown>): ModelCapabilityEntry {
  return {
    tool_call: record.tool_call === 1 ? true : record.tool_call === 0 ? false : null,
    reasoning: record.reasoning === 1 ? true : record.reasoning === 0 ? false : null,
    attachment: record.attachment === 1 ? true : record.attachment === 0 ? false : null,
    structured_output:
      record.structured_output === 1 ? true : record.structured_output === 0 ? false : null,
    temperature: record.temperature === 1 ? true : record.temperature === 0 ? false : null,
    modalities_input: typeof record.modalities_input === "string" ? record.modalities_input : "[]",
    modalities_output:
      typeof record.modalities_output === "string" ? record.modalities_output : "[]",
    knowledge_cutoff: typeof record.knowledge_cutoff === "string" ? record.knowledge_cutoff : null,
    release_date: typeof record.release_date === "string" ? record.release_date : null,
    last_updated: typeof record.last_updated === "string" ? record.last_updated : null,
    status: typeof record.status === "string" ? record.status : null,
    family: typeof record.family === "string" ? record.family : null,
    open_weights: record.open_weights === 1 ? true : record.open_weights === 0 ? false : null,
    limit_context: typeof record.limit_context === "number" ? record.limit_context : null,
    limit_input: typeof record.limit_input === "number" ? record.limit_input : null,
    limit_output: typeof record.limit_output === "number" ? record.limit_output : null,
    interleaved_field:
      typeof record.interleaved_field === "string" ? record.interleaved_field : null,
    reasoning_efforts: parseReasoningEfforts(record.reasoning_efforts),
  };
}

// #8697: getModelsDevPricing() re-ran the SELECT + JSON.parse of ~180 blobs on
// every call — called once per catalog model (up to ~6091x) instead of once per
// request, freezing the whole server 41-54s on a cold /v1/models rebuild.
// Memoized here, invalidated via the same modelCatalogCacheVersion signal
// save/clearModelsDevPricing already bump through invalidateDbCache("pricing") —
// reusing the existing pattern (getCachedRawProviderConnections et al. in
// db/readCache.ts) instead of introducing a new invalidation mechanism.
let pricingMemo: PricingByProvider | null = null;
let pricingMemoVersion = -1; // -1: never equals a real cacheVersion (starts at 0), guarantees a miss on the first call

/**
 * Read synced pricing from `models_dev_pricing` namespace.
 * Results are memoized until `saveModelsDevPricing` / `clearModelsDevPricing`.
 */
export function getModelsDevPricing(): PricingByProvider {
  // Kill switch: skip the SQL + JSON.parse scan entirely so a leftover
  // models_dev_pricing namespace cannot pin the event loop (#9685 / #10052).
  if (isModelsDevSyncEnvDisabled()) {
    return {};
  }

  const currentVersion = getModelCatalogCacheVersion();
  if (pricingMemo !== null && pricingMemoVersion === currentVersion) {
    return pricingMemo;
  }

  const db = getDbInstance();
  const rows = db
    .prepare("SELECT key, value FROM key_value WHERE namespace = 'models_dev_pricing'")
    .all();
  const synced: PricingByProvider = {};
  for (const row of rows) {
    const record = toRecord(row);
    const key = typeof record.key === "string" ? record.key : null;
    const rawValue = typeof record.value === "string" ? record.value : null;
    if (!key || rawValue === null) continue;
    try {
      synced[key] = JSON.parse(rawValue) as PricingModels;
    } catch {
      console.warn(`[MODELS_DEV] Corrupted pricing data for provider "${key}", skipping`);
    }
  }
  pricingMemo = synced;
  pricingMemoVersion = currentVersion;
  return synced;
}

export interface ModelsDevSaveResult {
  /** True when at least one provider/row was added, updated, or removed. */
  changed: boolean;
  added: number;
  updated: number;
  removed: number;
}

/**
 * Save synced pricing to `models_dev_pricing` namespace.
 *
 * Diff-based: only providers whose serialized blob is new or changed are
 * written, and providers dropped upstream are deleted. A no-op sync must not
 * touch the DB at all — the full replace this used to perform re-wrote the
 * entire namespace on every boot and every 6h cycle, pinning the event loop
 * behind pre-write file backups and a table-wide DELETE+INSERT for zero
 * semantic change.
 */
export function saveModelsDevPricing(data: PricingByProvider): ModelsDevSaveResult {
  const db = getDbInstance();
  const existing = new Map<string, string>();
  for (const row of db
    .prepare("SELECT key, value FROM key_value WHERE namespace = 'models_dev_pricing'")
    .all() as Array<{ key: string; value: string }>) {
    existing.set(row.key, row.value);
  }

  const upsert = db.prepare(
    "INSERT INTO key_value (namespace, key, value) VALUES ('models_dev_pricing', ?, ?) " +
      "ON CONFLICT(namespace, key) DO UPDATE SET value = excluded.value"
  );
  const delOne = db.prepare(
    "DELETE FROM key_value WHERE namespace = 'models_dev_pricing' AND key = ?"
  );

  let added = 0;
  let updated = 0;
  let removed = 0;
  db.transaction(() => {
    for (const [provider, models] of Object.entries(data)) {
      const blob = JSON.stringify(models);
      const prev = existing.get(provider);
      if (prev === blob) continue;
      upsert.run(provider, blob);
      if (prev === undefined) added += 1;
      else updated += 1;
    }
    for (const provider of existing.keys()) {
      if (!Object.hasOwn(data, provider)) {
        delOne.run(provider);
        removed += 1;
      }
    }
  })();

  const result: ModelsDevSaveResult = {
    changed: added + updated + removed > 0,
    added,
    updated,
    removed,
  };
  if (result.changed) {
    backupDbFile("pre-write");
    invalidateDbCache("pricing");
  }
  return result;
}

/**
 * Clear all models.dev synced pricing data.
 */
export function clearModelsDevPricing(): void {
  const db = getDbInstance();
  db.prepare("DELETE FROM key_value WHERE namespace = 'models_dev_pricing'").run();
  backupDbFile("pre-write");
  invalidateDbCache("pricing");
}

// ─── DB: model_capabilities table ────────────────────────

/**
 * Ensure the model_capabilities table exists.
 * Call this before any capability operations.
 */
export function ensureCapabilitiesTable(): void {
  const db = getDbInstance();
  db.exec(`
    CREATE TABLE IF NOT EXISTS model_capabilities (
      provider TEXT NOT NULL,
      model_id TEXT NOT NULL,
      tool_call BOOLEAN,
      reasoning BOOLEAN,
      attachment BOOLEAN,
      structured_output BOOLEAN,
      temperature BOOLEAN,
      modalities_input TEXT,
      modalities_output TEXT,
      knowledge_cutoff TEXT,
      release_date TEXT,
      last_updated TEXT,
      status TEXT,
      family TEXT,
      open_weights BOOLEAN,
      limit_context INTEGER,
      limit_input INTEGER,
      limit_output INTEGER,
      interleaved_field TEXT,
      reasoning_efforts TEXT,
      last_synced TEXT,
      PRIMARY KEY (provider, model_id)
    )
  `);
}

function defineEnumerableDataProperty<T extends object>(
  target: T,
  key: string,
  value: unknown
): void {
  Object.defineProperty(target, key, {
    value,
    writable: true,
    enumerable: true,
    configurable: true,
  });
}

function capabilitiesFromRows(rows: unknown[]): CapabilitiesByProvider {
  const result: CapabilitiesByProvider = {};

  for (const row of rows) {
    const record = toRecord(row);
    const prov = typeof record.provider === "string" ? record.provider : null;
    const mid = typeof record.model_id === "string" ? record.model_id : null;
    if (!prov || !mid) continue;

    if (!Object.hasOwn(result, prov)) {
      defineEnumerableDataProperty(result, prov, {});
    }
    defineEnumerableDataProperty(result[prov], mid, mapCapabilityRecord(record));
  }

  return result;
}

/**
 * Uncached full-table models.dev capability read for build-local snapshots.
 * Shares mapping with the ordinary all-row API but never mutates the module-global
 * `cachedCapabilities` / `cachedCapabilitiesLoadedAll` runtime cache.
 */
export function loadAllSyncedCapabilitiesUncached(): CapabilitiesByProvider {
  const db = getDbInstance();
  ensureCapabilitiesTable();
  const rows = db.prepare("SELECT * FROM model_capabilities").all();
  return capabilitiesFromRows(rows);
}

/**
 * Reasoning tiers already resident in this process. A catalog/discovery read
 * must use this instead of `getSyncedCapabilities()` — that path opens SQLite
 * and runs migrations.
 */
export function peekCachedReasoningEfforts(provider: string, modelId: string): string[] | null {
  if (!cachedCapabilitiesLoadedAll || !cachedCapabilities) return null;
  const efforts = cachedCapabilities[provider]?.[modelId]?.reasoning_efforts;
  return efforts && efforts.length > 0 ? [...efforts] : null;
}

/**
 * Read synced capabilities from `model_capabilities` table.
 */
export function getSyncedCapabilities(provider?: string, modelId?: string): CapabilitiesByProvider {
  if (cachedCapabilitiesLoadedAll) {
    if (!provider) {
      return cachedCapabilities || {};
    }

    if (!modelId) {
      return cachedCapabilities?.[provider] ? { [provider]: cachedCapabilities[provider] } : {};
    }

    const providerCaps = cachedCapabilities?.[provider];
    return providerCaps?.[modelId] ? { [provider]: { [modelId]: providerCaps[modelId] } } : {};
  }

  const db = getDbInstance();
  ensureCapabilitiesTable();

  let query = "SELECT * FROM model_capabilities";
  const params: (string | number)[] = [];

  if (provider) {
    query += " WHERE provider = ?";
    params.push(provider);
    if (modelId) {
      query += " AND model_id = ?";
      params.push(modelId);
    }
  }

  const result = capabilitiesFromRows(db.prepare(query).all(...params));

  if (!provider && !modelId) {
    cachedCapabilities = result;
    cachedCapabilitiesLoadedAll = true;
  }

  return result;
}

/**
 * Resolved providers/aliases to also try when looking up a synced capability.
 * Required because models.dev has historically stored capability rows under one
 * side of an alias pair while the catalog & combo targets reference the other.
 * Without this fallback such combos end up with `context_length: null` in the
 * catalog.
 */
const SYNCED_CAPABILITY_FALLBACK_ALIASES: Record<string, string[]> = {
  "opencode-go": ["opencode-zen"],
};

function lookupSyncedCapabilityWithFallbacks(
  provider: string,
  lookup: (provider: string) => ModelCapabilityEntry | null
): ModelCapabilityEntry | null {
  const direct = lookup(provider);
  if (direct) return direct;

  const fallbacks = SYNCED_CAPABILITY_FALLBACK_ALIASES[provider];
  if (fallbacks) {
    for (const alt of fallbacks) {
      const found = lookup(alt);
      if (found) return found;
    }
  }

  return null;
}

const CAPABILITY_MEMO_MAX = 4096;
const lookupMemo = new Map<string, ModelCapabilityEntry | null>();
let memoDb: unknown = null;
let memoVersion = -1;
let tableEnsuredDb: unknown = null;

export function getSyncedCapability(
  provider: string,
  modelId: string,
  bulk?: CapabilitiesByProvider | null
): ModelCapabilityEntry | null {
  if (!provider || !modelId) return null;

  if (bulk) {
    return lookupSyncedCapabilityWithFallbacks(provider, (p) => bulk[p]?.[modelId] ?? null);
  }

  // Fast path: every provider is in the in-memory cache, skip SQLite entirely.
  if (cachedCapabilitiesLoadedAll) {
    return lookupSyncedCapabilityWithFallbacks(
      provider,
      (p) => cachedCapabilities?.[p]?.[modelId] ?? null
    );
  }

  // Cold path: hit SQLite once per (provider, model), misses included. Every capability
  // write calls invalidateDbCache("model-capabilities"), which moves the catalog version.
  const db = getDbInstance();
  const version = getModelCatalogCacheVersion();
  if (memoDb !== db || memoVersion !== version) {
    lookupMemo.clear();
    memoDb = db;
    memoVersion = version;
  }
  const memoKey = `${provider}\0${modelId}`;
  const memoized = lookupMemo.get(memoKey);
  if (memoized !== undefined) return memoized;

  if (tableEnsuredDb !== db) {
    ensureCapabilitiesTable();
    tableEnsuredDb = db;
  }
  // Prepare the statement once, reuse for every alias.
  const stmt = db.prepare(
    "SELECT * FROM model_capabilities WHERE provider = ? AND model_id = ? LIMIT 1"
  );
  const found = lookupSyncedCapabilityWithFallbacks(provider, (p) => {
    const row = stmt.get(p, modelId);
    if (!row) return null;
    return mapCapabilityRecord(toRecord(row));
  });
  // Model names come from request bodies: bound the memo (drop it whole when full).
  if (lookupMemo.size >= CAPABILITY_MEMO_MAX) lookupMemo.clear();
  lookupMemo.set(memoKey, found);
  return found;
}

/**
 * Null-safe comparison of two capability entries across every persisted field.
 * `modalities_*` are stored/compared as JSON strings; `reasoning_efforts` is a
 * parsed array on one side and an array on the other, so both are canonicalized
 * through JSON.stringify before comparing.
 */
const CAPABILITY_COMPARE_FIELDS = [
  "tool_call",
  "reasoning",
  "attachment",
  "structured_output",
  "temperature",
  "modalities_input",
  "modalities_output",
  "knowledge_cutoff",
  "release_date",
  "last_updated",
  "status",
  "family",
  "open_weights",
  "limit_context",
  "limit_input",
  "limit_output",
  "interleaved_field",
] as const satisfies ReadonlyArray<keyof ModelCapabilityEntry>;

function capabilityEntriesEqual(a: ModelCapabilityEntry, b: ModelCapabilityEntry): boolean {
  return (
    CAPABILITY_COMPARE_FIELDS.every((field) => a[field] === b[field]) &&
    JSON.stringify(a.reasoning_efforts ?? null) === JSON.stringify(b.reasoning_efforts ?? null)
  );
}

const CAPABILITY_DIFF_UPSERT_SQL = `
    INSERT INTO model_capabilities (
      provider, model_id, tool_call, reasoning, attachment, structured_output,
      temperature, modalities_input, modalities_output, knowledge_cutoff,
      release_date, last_updated, status, family, open_weights,
      limit_context, limit_input, limit_output, interleaved_field, reasoning_efforts, last_synced
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(provider, model_id) DO UPDATE SET
      tool_call=excluded.tool_call,
      reasoning=excluded.reasoning,
      attachment=excluded.attachment,
      structured_output=excluded.structured_output,
      temperature=excluded.temperature,
      modalities_input=excluded.modalities_input,
      modalities_output=excluded.modalities_output,
      knowledge_cutoff=excluded.knowledge_cutoff,
      release_date=excluded.release_date,
      last_updated=excluded.last_updated,
      status=excluded.status,
      family=excluded.family,
      open_weights=excluded.open_weights,
      limit_context=excluded.limit_context,
      limit_input=excluded.limit_input,
      limit_output=excluded.limit_output,
      interleaved_field=excluded.interleaved_field,
      reasoning_efforts=excluded.reasoning_efforts,
      last_synced=excluded.last_synced
    WHERE (
      model_capabilities.tool_call, model_capabilities.reasoning,
      model_capabilities.attachment, model_capabilities.structured_output,
      model_capabilities.temperature, model_capabilities.modalities_input,
      model_capabilities.modalities_output, model_capabilities.knowledge_cutoff,
      model_capabilities.release_date, model_capabilities.last_updated,
      model_capabilities.status, model_capabilities.family, model_capabilities.open_weights,
      model_capabilities.limit_context, model_capabilities.limit_input,
      model_capabilities.limit_output, model_capabilities.interleaved_field,
      model_capabilities.reasoning_efforts
    ) IS NOT (
      excluded.tool_call, excluded.reasoning, excluded.attachment, excluded.structured_output,
      excluded.temperature, excluded.modalities_input, excluded.modalities_output,
      excluded.knowledge_cutoff, excluded.release_date, excluded.last_updated,
      excluded.status, excluded.family, excluded.open_weights,
      excluded.limit_context, excluded.limit_input, excluded.limit_output,
      excluded.interleaved_field, excluded.reasoning_efforts
    )
  `;

type CapabilityTarget = { provider: string; modelId: string; cap: ModelCapabilityEntry };

function toSqliteBool(value: boolean | null): number | null {
  return value === null ? null : value ? 1 : 0;
}

/** Positional parameters for CAPABILITY_DIFF_UPSERT_SQL, in column order. */
function capabilityUpsertParams(
  provider: string,
  modelId: string,
  cap: ModelCapabilityEntry,
  now: string
): unknown[] {
  return [
    provider,
    modelId,
    toSqliteBool(cap.tool_call),
    toSqliteBool(cap.reasoning),
    toSqliteBool(cap.attachment),
    toSqliteBool(cap.structured_output),
    toSqliteBool(cap.temperature),
    cap.modalities_input,
    cap.modalities_output,
    cap.knowledge_cutoff,
    cap.release_date,
    cap.last_updated,
    cap.status,
    cap.family,
    toSqliteBool(cap.open_weights),
    cap.limit_context,
    cap.limit_input,
    cap.limit_output,
    cap.interleaved_field,
    cap.reasoning_efforts ? JSON.stringify(cap.reasoning_efforts) : null,
    now,
  ];
}

function buildCapabilityTargets(data: CapabilitiesByProvider): Map<string, CapabilityTarget> {
  const target = new Map<string, CapabilityTarget>();
  for (const [provider, models] of Object.entries(data)) {
    for (const [modelId, cap] of Object.entries(models)) {
      target.set(`${provider}|${modelId}`, { provider, modelId, cap });
    }
  }
  return target;
}

function loadExistingCapabilities(
  db: ReturnType<typeof getDbInstance>
): Map<string, ModelCapabilityEntry> {
  const existing = new Map<string, ModelCapabilityEntry>();
  for (const row of db.prepare("SELECT * FROM model_capabilities").all() as Array<
    Record<string, unknown>
  >) {
    existing.set(`${row.provider}|${row.model_id}`, mapCapabilityRecord(row));
  }
  return existing;
}

/**
 * Save synced capabilities to `model_capabilities` table.
 *
 * Diff-based: only rows that are new, semantically changed (last_synced is
 * excluded from the comparison, so a refresh-only pass is a no-op), or removed
 * from models.dev are written. The full replace this used to perform deleted
 * and re-inserted the entire table (11k+ rows) on every boot and every 6h
 * cycle, pinning the event loop and forcing a models_dev_tier rebuild for zero
 * semantic change. The null-safe `WHERE ... IS NOT` predicate from
 * upsertSyncedCapabilities is reused so stale rows are never counted as
 * changes.
 */
export function saveModelsDevCapabilities(data: CapabilitiesByProvider): ModelsDevSaveResult {
  const db = getDbInstance();
  ensureCapabilitiesTable();

  const upsert = db.prepare(CAPABILITY_DIFF_UPSERT_SQL);
  const del = db.prepare("DELETE FROM model_capabilities WHERE provider = ? AND model_id = ?");

  const target = buildCapabilityTargets(data);
  const existing = loadExistingCapabilities(db);

  const now = new Date().toISOString();
  let added = 0;
  let updated = 0;
  let removed = 0;
  db.transaction(() => {
    for (const [pk, { provider, modelId, cap }] of target) {
      const prev = existing.get(pk);
      if (prev && capabilityEntriesEqual(prev, cap)) continue;
      upsert.run(...capabilityUpsertParams(provider, modelId, cap, now));
      if (prev) updated += 1;
      else added += 1;
    }
    for (const pk of existing.keys()) {
      if (!target.has(pk)) {
        const sep = pk.indexOf("|");
        del.run(pk.slice(0, sep), pk.slice(sep + 1));
        removed += 1;
      }
    }
  })();

  const result: ModelsDevSaveResult = {
    changed: added + updated + removed > 0,
    added,
    updated,
    removed,
  };
  cachedCapabilities = data;
  cachedCapabilitiesLoadedAll = true;
  if (result.changed) {
    backupDbFile("pre-write");
    invalidateDbCache("model-capabilities");
    _triggerTierRebuild("saveModelsDevCapabilities");
  }
  return result;
}

/**
 * Insert-or-replace one provider's capability rows without wiping the table.
 * Used by the OpenRouter live catalog walk so architecture.input_modalities
 * survive into the next combo LCD (#12613).
 */
export function upsertSyncedCapabilities(
  provider: string,
  models: Record<string, ModelCapabilityEntry>
): void {
  if (!provider || Object.keys(models).length === 0) return;
  const db = getDbInstance();
  ensureCapabilitiesTable();
  const insert = db.prepare(`
    INSERT INTO model_capabilities (
      provider, model_id, tool_call, reasoning, attachment, structured_output,
      temperature, modalities_input, modalities_output, knowledge_cutoff,
      release_date, last_updated, status, family, open_weights,
      limit_context, limit_input, limit_output, interleaved_field, reasoning_efforts, last_synced
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(provider, model_id) DO UPDATE SET
      tool_call=excluded.tool_call,
      reasoning=excluded.reasoning,
      attachment=excluded.attachment,
      structured_output=excluded.structured_output,
      temperature=excluded.temperature,
      modalities_input=excluded.modalities_input,
      modalities_output=excluded.modalities_output,
      knowledge_cutoff=excluded.knowledge_cutoff,
      release_date=excluded.release_date,
      last_updated=excluded.last_updated,
      status=excluded.status,
      family=excluded.family,
      open_weights=excluded.open_weights,
      limit_context=excluded.limit_context,
      limit_input=excluded.limit_input,
      limit_output=excluded.limit_output,
      interleaved_field=excluded.interleaved_field,
      reasoning_efforts=excluded.reasoning_efforts,
      last_synced=excluded.last_synced
    WHERE (
      model_capabilities.tool_call, model_capabilities.reasoning,
      model_capabilities.attachment, model_capabilities.structured_output,
      model_capabilities.temperature, model_capabilities.modalities_input,
      model_capabilities.modalities_output, model_capabilities.knowledge_cutoff,
      model_capabilities.release_date, model_capabilities.last_updated,
      model_capabilities.status, model_capabilities.family, model_capabilities.open_weights,
      model_capabilities.limit_context, model_capabilities.limit_input,
      model_capabilities.limit_output, model_capabilities.interleaved_field,
      model_capabilities.reasoning_efforts
    ) IS NOT (
      excluded.tool_call, excluded.reasoning, excluded.attachment, excluded.structured_output,
      excluded.temperature, excluded.modalities_input, excluded.modalities_output,
      excluded.knowledge_cutoff, excluded.release_date, excluded.last_updated,
      excluded.status, excluded.family, excluded.open_weights,
      excluded.limit_context, excluded.limit_input, excluded.limit_output,
      excluded.interleaved_field, excluded.reasoning_efforts
    )
  `);
  const now = new Date().toISOString();
  let changed = false;
  let persistedModels = models;
  const tx = db.transaction(() => {
    persistedModels = preserveStoredModalitySets(provider, models);
    for (const [modelId, cap] of Object.entries(persistedModels)) {
      const info = insert.run(
        provider,
        modelId,
        cap.tool_call === null ? null : cap.tool_call ? 1 : 0,
        cap.reasoning === null ? null : cap.reasoning ? 1 : 0,
        cap.attachment === null ? null : cap.attachment ? 1 : 0,
        cap.structured_output === null ? null : cap.structured_output ? 1 : 0,
        cap.temperature === null ? null : cap.temperature ? 1 : 0,
        cap.modalities_input,
        cap.modalities_output,
        cap.knowledge_cutoff,
        cap.release_date,
        cap.last_updated,
        cap.status,
        cap.family,
        cap.open_weights === null ? null : cap.open_weights ? 1 : 0,
        cap.limit_context,
        cap.limit_input,
        cap.limit_output,
        cap.interleaved_field,
        cap.reasoning_efforts ? JSON.stringify(cap.reasoning_efforts) : null,
        now
      );
      // A catalog read must not invalidate its own generation just by refreshing
      // last_synced. The null-safe SQL predicate counts only semantic changes.
      if (info.changes > 0) changed = true;
    }
  });
  tx();
  if (cachedCapabilities) {
    cachedCapabilities[provider] = {
      ...(cachedCapabilities[provider] || {}),
      ...persistedModels,
    };
  }
  if (changed) {
    invalidateDbCache("model-capabilities");
    // Only a semantic capability change can move a tier; the OpenRouter catalog
    // walk calls this on every read and must not re-derive the table each time.
    _triggerTierRebuild("upsertSyncedCapabilities");
  }
}

/**
 * Clear all synced capability data.
 */
export function clearModelsDevCapabilities(): void {
  const db = getDbInstance();
  ensureCapabilitiesTable();
  const info = db.prepare("DELETE FROM model_capabilities").run();
  backupDbFile("pre-write");
  cachedCapabilities = {};
  cachedCapabilitiesLoadedAll = true;
  if (info.changes > 0) invalidateDbCache("model-capabilities");
}

// ─── Main sync function ──────────────────────────────────

/**
 * Fetch, transform, and save pricing + capabilities from models.dev.
 */
export async function syncModelsDev(opts?: {
  dryRun?: boolean;
  syncCapabilities?: boolean;
  maxRetries?: number;
  signal?: AbortSignal;
}): Promise<SyncResult> {
  const dryRun = opts?.dryRun ?? false;
  const syncCapabilities = opts?.syncCapabilities ?? true;
  const maxRetries = opts?.maxRetries ?? 3;
  const signal = opts?.signal;

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    if (signal?.aborted) {
      return createAbortedSyncResult(dryRun);
    }

    try {
      const raw = await fetchModelsDev(signal);
      const pricing = transformModelsDevToPricing(raw);
      const capabilities = syncCapabilities ? transformModelsDevToCapabilities(raw) : {};

      const modelCount = Object.values(pricing).reduce(
        (sum, models) => sum + Object.keys(models).length,
        0
      );
      const providerCount = Object.keys(pricing).length;
      const capabilityCount = syncCapabilities
        ? Object.values(capabilities).reduce((sum, models) => sum + Object.keys(models).length, 0)
        : 0;

      if (signal?.aborted) {
        return createAbortedSyncResult(dryRun);
      }

      if (!dryRun) {
        const pricingSave = saveModelsDevPricing(pricing);
        if (syncCapabilities) {
          ensureCapabilitiesTable();
          const capabilitiesSave = saveModelsDevCapabilities(capabilities);
          // Only a semantic capability change can move a tier; a no-op sync
          // must not re-derive the whole models_dev_tier table.
          if (capabilitiesSave.changed) _triggerTierRebuild("syncModelsDev");
          if (pricingSave.changed || capabilitiesSave.changed) {
            console.log(
              `[MODELS_DEV] diff write: pricing +${pricingSave.added}/~${pricingSave.updated}/-${pricingSave.removed}, capabilities +${capabilitiesSave.added}/~${capabilitiesSave.updated}/-${capabilitiesSave.removed}`
            );
          }
        }
        periodicSync.lastSyncTime = new Date().toISOString();
        periodicSync.lastSyncModelCount = modelCount;
        periodicSync.lastSyncCapabilityCount = capabilityCount;
      }

      return {
        success: true,
        modelCount,
        providerCount,
        capabilityCount,
        dryRun,
        ...(dryRun ? { data: { pricing, capabilities } } : {}),
      };
    } catch (err) {
      if (signal?.aborted || isAbortError(err)) {
        return createAbortedSyncResult(dryRun);
      }

      lastError = err instanceof Error ? err : new Error(String(err));

      if (attempt < maxRetries) {
        const delayMs = Math.pow(2, attempt) * 1000; // Exponential backoff: 1s, 2s, 4s
        console.warn(
          `[MODELS_DEV] Sync attempt ${attempt + 1} failed, retrying in ${delayMs}ms:`,
          lastError.message
        );
        try {
          await sleepWithAbort(delayMs, signal);
        } catch (sleepError) {
          if (signal?.aborted || isAbortError(sleepError)) {
            return createAbortedSyncResult(dryRun);
          }
          throw sleepError;
        }
      }
    }
  }

  const message = lastError?.message || "Unknown error";
  console.warn(`[MODELS_DEV] Sync failed after ${maxRetries + 1} attempts:`, message);
  return {
    success: false,
    modelCount: 0,
    providerCount: 0,
    capabilityCount: 0,
    dryRun,
    error: message,
  };
}

// ─── Periodic sync ───────────────────────────────────────

/**
 * Start periodic models.dev sync (non-blocking).
 */
export function startPeriodicSync(intervalMs?: number): void {
  if (periodicSync.timer) return; // Already running

  const interval = intervalMs ?? SYNC_INTERVAL_MS;
  periodicSync.intervalMs = interval;
  const syncToken = { stopped: false };
  periodicSync.token = syncToken;
  console.log(`[MODELS_DEV] Starting periodic sync every ${interval / 1000}s`);

  const launchSync = () => {
    if (syncToken.stopped) {
      return Promise.resolve(createAbortedSyncResult(false));
    }

    if (periodicSync.promise) return periodicSync.promise;

    const controller = new AbortController();
    periodicSync.abortController = controller;
    const promise = syncModelsDev({ signal: controller.signal }).finally(() => {
      if (periodicSync.abortController === controller) {
        periodicSync.abortController = null;
      }
      if (periodicSync.promise === promise) {
        periodicSync.promise = null;
      }
    });
    periodicSync.promise = promise;
    return promise;
  };

  // Initial sync (non-blocking)
  launchSync()
    .then((result) => {
      if (result.success) {
        console.log(
          `[MODELS_DEV] Initial sync complete: ${result.modelCount} pricing entries, ${result.capabilityCount} capabilities from ${result.providerCount} providers`
        );
      }
    })
    .catch((err) => {
      console.warn("[MODELS_DEV] Initial sync error:", err instanceof Error ? err.message : err);
    });

  periodicSync.timer = setInterval(() => {
    launchSync()
      .then((result) => {
        if (result.success) {
          console.log(`[MODELS_DEV] Periodic sync complete: ${result.modelCount} pricing entries`);
        }
      })
      .catch((err) => {
        console.warn("[MODELS_DEV] Periodic sync error:", err instanceof Error ? err.message : err);
      });
  }, interval);

  if (
    periodicSync.timer &&
    typeof periodicSync.timer === "object" &&
    "unref" in periodicSync.timer
  ) {
    (periodicSync.timer as { unref?: () => void }).unref?.();
  }
}

/**
 * Stop periodic sync and cleanup timer.
 */
export function stopPeriodicSync(): void {
  if (periodicSync.token) {
    periodicSync.token.stopped = true;
    periodicSync.token = null;
  }

  if (periodicSync.abortController) {
    periodicSync.abortController.abort();
    periodicSync.abortController = null;
  }

  if (periodicSync.timer) {
    clearInterval(periodicSync.timer);
    periodicSync.timer = null;
    console.log("[MODELS_DEV] Periodic sync stopped");
  }
}

/**
 * Get current sync status.
 */
export function getSyncStatus(): SyncStatus {
  // If the sync timer is active, it's enabled.
  const enabled = periodicSync.timer !== null;
  return {
    enabled,
    lastSync: periodicSync.lastSyncTime,
    lastSyncModelCount: periodicSync.lastSyncModelCount,
    lastSyncCapabilityCount: periodicSync.lastSyncCapabilityCount,
    nextSync:
      periodicSync.timer && periodicSync.lastSyncTime
        ? new Date(
            new Date(periodicSync.lastSyncTime).getTime() + periodicSync.intervalMs
          ).toISOString()
        : null,
    intervalMs: periodicSync.intervalMs,
  };
}

// ─── Init (called from instrumentation-node.ts) ───────────────────

/**
 * Initialize models.dev sync if enabled.
 */
export async function initModelsDevSync(): Promise<void> {
  if (isModelsDevSyncEnvDisabled()) {
    console.log("[MODELS_DEV] Disabled (MODELS_DEV_SYNC_ENABLED=0)");
    return;
  }

  const { getSettings } = await import("@/lib/db/settings");
  const settings = await getSettings();

  if (!isModelsDevSyncEnvForcedOn() && settings.modelsDevSyncEnabled !== true) {
    console.log("[MODELS_DEV] Disabled (enable via Settings > AI or MODELS_DEV_SYNC_ENABLED=1)");
    return;
  }

  const interval = settings.modelsDevSyncInterval as number | undefined;
  startPeriodicSync(interval);
}
