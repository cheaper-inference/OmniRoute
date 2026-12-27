/**
 * pricingSync.ts — External pricing sync engine.
 *
 * Fetches pricing data from external sources (LiteLLM) and stores it
 * in a separate namespace (`pricing_synced`) so user overrides are
 * never touched.
 *
 * Resolution order: user overrides > synced external > hardcoded defaults
 *
 * Opt-in via PRICING_SYNC_ENABLED=true (default: false).
 */

import { z } from "zod";
import { PROVIDER_ID_TO_ALIAS } from "@omniroute/open-sse/config/providerModels.ts";
import { MAX_TIMER_TIMEOUT_MS } from "@/shared/utils/runtimeTimeouts";
import type { SyncedPricingRepository } from "@/domain/persistence/syncedPricingRepository";
import { invalidateDbCache, getModelCatalogCacheVersion } from "./db/readCache";
import { backupDbFile } from "./db/backup";
import { LITELLM_PROVIDER_MAP, remapHistoricalLitellmRows } from "./litellmProviderMap";
import { syncedPricingRepositories } from "./db/repositories/syncedPricingRepositories";

// ─── Types ───────────────────────────────────────────────

type PricingEntry = {
  input: number;
  output: number;
  cached?: number;
  cache_creation?: number;
  mode?: string;
  // Non-token pricing dimensions (absolute USD, NOT scaled ×1e6).
  input_cost_per_second?: number;
  output_cost_per_second?: number;
  input_cost_per_image?: number;
  output_cost_per_image?: number;
  input_cost_per_pixel?: number;
  output_cost_per_pixel?: number;
  input_cost_per_character?: number;
  output_cost_per_character?: number;
  input_cost_per_video_per_second?: number;
  output_cost_per_video_per_second?: number;
  search_unit_cost?: number;
  ocr_cost_per_page?: number;
  ocr_cost_per_annotated_page?: number;
};

type PricingModels = Record<string, PricingEntry>;
type PricingByProvider = Record<string, PricingModels>;

interface LiteLLMModelInfo {
  input_cost_per_token?: number;
  output_cost_per_token?: number;
  cache_read_input_token_cost?: number;
  cache_creation_input_token_cost?: number;
  litellm_provider?: string;
  mode?: string;
  // Non-token pricing dimensions (absolute USD, NOT scaled ×1e6).
  input_cost_per_second?: number;
  output_cost_per_second?: number;
  input_cost_per_image?: number;
  output_cost_per_image?: number;
  input_cost_per_pixel?: number;
  output_cost_per_pixel?: number;
  input_cost_per_character?: number;
  output_cost_per_character?: number;
  input_cost_per_video_per_second?: number;
  output_cost_per_video_per_second?: number;
  search_unit_cost?: number;
  ocr_cost_per_page?: number;
  ocr_cost_per_annotated_page?: number;
  annotation_cost_per_page?: number;
}

interface SyncStatus {
  enabled: boolean;
  lastSync: string | null;
  lastSyncModelCount: number;
  nextSync: string | null;
  intervalMs: number;
  sources: string[];
}

interface SyncResult {
  success: boolean;
  modelCount: number;
  providerCount: number;
  source: string;
  dryRun: boolean;
  data?: PricingByProvider;
  error?: string;
}

// ─── Configuration ───────────────────────────────────────

const SUPPORTED_SOURCES = ["litellm", "freetheai"] as const;
type SupportedSource = (typeof SUPPORTED_SOURCES)[number];

const parsedInterval = parseInt(process.env.PRICING_SYNC_INTERVAL || "86400", 10);
// Node arms a delay above MAX_TIMER_TIMEOUT_MS as 1ms, which would sync every millisecond.
const SYNC_INTERVAL_MS =
  Number.isFinite(parsedInterval) && parsedInterval > 0
    ? Math.min(parsedInterval * 1000, MAX_TIMER_TIMEOUT_MS)
    : 86400 * 1000;
const SYNC_SOURCES = (process.env.PRICING_SYNC_SOURCES || "litellm")
  .split(",")
  .map((s) => s.trim())
  .filter((s): s is SupportedSource => SUPPORTED_SOURCES.includes(s as SupportedSource));

const LITELLM_PRICING_URL =
  "https://raw.githubusercontent.com/BerriAI/litellm/main/model_prices_and_context_window.json";

// ─── Periodic sync state ─────────────────────────────────

let syncTimer: ReturnType<typeof setInterval> | null = null;
let lastSyncTime: string | null = null;
let lastSyncModelCount = 0;
let activeSyncIntervalMs = SYNC_INTERVAL_MS;

// ─── Core: Fetch + Transform ─────────────────────────────

/**
 * Fetch raw pricing data from LiteLLM GitHub.
 */
export async function fetchLiteLLMPricing(): Promise<Record<string, LiteLLMModelInfo>> {
  const response = await fetch(LITELLM_PRICING_URL, {
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) {
    throw new Error(`LiteLLM fetch failed [${response.status}]: ${response.statusText}`);
  }
  const text = await response.text();
  try {
    return JSON.parse(text) as Record<string, LiteLLMModelInfo>;
  } catch {
    throw new Error(`LiteLLM returned invalid JSON (${text.slice(0, 100)}...)`);
  }
}

/**
 * Transform LiteLLM raw data → OmniRoute PricingByProvider format.
 *
 * Conversion: cost_per_token × 1_000_000 → $/1M tokens (OmniRoute format).
 * Ingests both chat (token) AND non-token modes (image / audio / rerank /
 * video / embedding). Token pricing is scaled to $/1M; non-token fields
 * (per-image, per-second, per-character, search-unit, …) are carried through
 * verbatim as absolute USD.
 */
export function transformToOmniRoute(raw: Record<string, LiteLLMModelInfo>): PricingByProvider {
  const result: PricingByProvider = {};

  for (const [modelKey, info] of Object.entries(raw)) {
    const NON_TOKEN_FIELDS = [
      "input_cost_per_second",
      "output_cost_per_second",
      "input_cost_per_image",
      "output_cost_per_image",
      "input_cost_per_pixel",
      "output_cost_per_pixel",
      "input_cost_per_character",
      "output_cost_per_character",
      "input_cost_per_video_per_second",
      "output_cost_per_video_per_second",
      "search_unit_cost",
      "ocr_cost_per_page",
      "ocr_cost_per_annotated_page",
    ] as const;

    const hasToken = info.input_cost_per_token != null || info.output_cost_per_token != null;
    const annotationRate = info.annotation_cost_per_page;
    const hasAnnotationRate =
      typeof annotationRate === "number" && Number.isFinite(annotationRate) && annotationRate >= 0;
    const hasNonToken = NON_TOKEN_FIELDS.some((f) => info[f] != null) || hasAnnotationRate;
    if (!hasToken && !hasNonToken) continue;

    const inputCost = (info.input_cost_per_token || 0) * 1_000_000;
    const outputCost = (info.output_cost_per_token || 0) * 1_000_000;

    const entry: PricingEntry = {
      input: Math.round(inputCost * 1000) / 1000,
      output: Math.round(outputCost * 1000) / 1000,
    };
    if (info.mode) entry.mode = info.mode;

    if (info.cache_read_input_token_cost != null) {
      entry.cached = Math.round(info.cache_read_input_token_cost * 1_000_000 * 1000) / 1000;
    }
    if (info.cache_creation_input_token_cost != null) {
      entry.cache_creation =
        Math.round(info.cache_creation_input_token_cost * 1_000_000 * 1000) / 1000;
    }

    for (const f of NON_TOKEN_FIELDS) {
      const v = info[f];
      if (typeof v === "number" && Number.isFinite(v)) entry[f] = v;
    }
    // LiteLLM's upstream spelling differs; retain an explicit canonical value, including zero.
    if (entry.ocr_cost_per_annotated_page === undefined && hasAnnotationRate) {
      entry.ocr_cost_per_annotated_page = annotationRate;
    }

    // Extract model name (strip provider prefix from key)
    // LiteLLM keys look like: "openai/gpt-4o", "anthropic/claude-3-opus"
    const slashIdx = modelKey.indexOf("/");
    const modelName = slashIdx >= 0 ? modelKey.slice(slashIdx + 1) : modelKey;

    // Map to OmniRoute providers
    const litellmProvider = info.litellm_provider || "";
    const omniRouteProviders = LITELLM_PROVIDER_MAP[litellmProvider];

    if (omniRouteProviders) {
      for (const provider of omniRouteProviders) {
        if (!result[provider]) result[provider] = {};
        result[provider][modelName] = entry;
      }
    } else if (litellmProvider) {
      // Use litellm_provider as-is for unknown providers
      if (!result[litellmProvider]) result[litellmProvider] = {};
      result[litellmProvider][modelName] = entry;
    }
  }

  return result;
}

// ─── FreeTheAi (#24246) ──────────────────────────────────

// Keyless public catalog; USD per 1M tokens, the same unit OmniRoute stores.
// (`/v1/models` carries per-offer prices too, but answers 401 without an API key.)
const FREETHEAI_PRICING_URL = "https://freetheai.org/api/public/prices";

const freeTheAiPricesSchema = z.object({
  models: z.array(z.unknown()),
});

const freeTheAiPriceRowSchema = z.object({
  slug: z.string().trim().min(1),
  input_usd_per_mtok: z.number().finite().nonnegative(),
  output_usd_per_mtok: z.number().finite().nonnegative(),
});

/**
 * Fetch the FreeTheAi public price list.
 */
export async function fetchFreeTheAiPrices(): Promise<unknown> {
  const response = await fetch(FREETHEAI_PRICING_URL, {
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) {
    throw new Error(`FreeTheAi fetch failed [${response.status}]: ${response.statusText}`);
  }
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`FreeTheAi returned invalid JSON (${text.slice(0, 100)}...)`);
  }
}

// Synced rows are keyed by the registry alias (`fta`), the same bucket the catalog
// prices and user overrides use, so a user price always wins in every read path.
const FREETHEAI_PRICING_PROVIDER = PROVIDER_ID_TO_ALIAS.freetheai;

/**
 * Validate the FreeTheAi price list and map it to `fta/<slug>` rows, unrounded.
 * Rows without finite, non-negative input and output prices are skipped:
 * a price is never guessed. FreeTheAi publishes no cache price, so none is set.
 * Sub-provider ids (`freetheai/<sub>/<model>`) resolve to the slug through the
 * cost calculator's last-path-segment lookup.
 */
export function transformFreeTheAiPrices(raw: unknown): PricingByProvider {
  const parsed = freeTheAiPricesSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error("FreeTheAi returned an unexpected price list shape");
  }
  const models: PricingModels = {};
  for (const row of parsed.data.models) {
    const price = freeTheAiPriceRowSchema.safeParse(row);
    if (!price.success) continue;
    const { input_usd_per_mtok: input, output_usd_per_mtok: output } = price.data;
    // 0/0 is how the catalog lists models billed per request: leave them unpriced.
    if (input === 0 && output === 0) continue;
    models[price.data.slug] = { input, output };
  }
  if (Object.keys(models).length === 0) {
    throw new Error("FreeTheAi returned no valid prices");
  }
  return { [FREETHEAI_PRICING_PROVIDER]: models };
}

// ─── DB: Synced pricing namespace ────────────────────────
//
// Persistence lives behind SyncedPricingRepository. The functions below stay
// synchronous (SQLite-only legacy access): getSyncedPricing() is on the per-model
// pricing lookup path, and every write is followed by its backup and cache
// invalidation in the same turn. This module keeps the memo, the truncation guard,
// the backup and the cache invalidation.
const legacy = syncedPricingRepositories.legacySync;

/** Async persistence contract; it never backs up, invalidates caches or remaps aliases. */
export function getSyncedPricingRepository(): SyncedPricingRepository {
  return syncedPricingRepositories.syncedPricing;
}

// getSyncedPricing() re-ran the SELECT + JSON.parse of the pricing_synced
// blobs on every call — resolveCatalogPricing() calls it per model lookup, so
// each call rebuilt a fresh object and findInsensitive() (WeakMap keyed by
// object identity) rebuilt its lowercase index per lookup, emitting hundreds
// of 'case-insensitive key collision' warnings per second and pinning CPU.
// Memoized here, invalidated via the same modelCatalogCacheVersion signal
// saveSyncedPricing/clearSyncedPricing already bump through
// invalidateDbCache("pricing") — mirrors getModelsDevPricing() in
// modelsDevSync.ts.
let pricingMemo: PricingByProvider | null = null;
let pricingMemoVersion = -1; // -1: never equals a real cacheVersion (starts at 0), guarantees a miss on the first call

/**
 * Read synced pricing from `pricing_synced` namespace.
 */
export function getSyncedPricing(): PricingByProvider {
  const currentVersion = getModelCatalogCacheVersion();
  if (pricingMemo !== null && pricingMemoVersion === currentVersion) {
    return pricingMemo;
  }

  const synced = readStoredPricingRows();
  remapHistoricalLitellmRows(synced);
  pricingMemo = synced;
  pricingMemoVersion = currentVersion;
  return synced;
}

/** The `pricing_synced` rows as stored: no alias remap, so each model is present once. */
function readStoredPricingRows(): PricingByProvider {
  return legacy.list() as PricingByProvider;
}

function countPricingModels(map: PricingByProvider): number {
  return Object.values(map).reduce((sum, models) => sum + Object.keys(models).length, 0);
}

/** Stored rows a run with these sources replaces; carried-over rows are not at risk. */
function countReplacedStoredRows(stored: PricingByProvider, sources: SupportedSource[]): number {
  const ftaCount = Object.keys(stored[FREETHEAI_PRICING_PROVIDER] ?? {}).length;
  const total = countPricingModels(stored);
  if (sources.includes("litellm") && sources.includes("freetheai")) return total;
  return sources.includes("freetheai") ? ftaCount : total - ftaCount;
}

/**
 * A truncated upstream file must not replace a good map: saveSyncedPricing() is a full
 * replace. Half the stored size still passes, so real removals sync. The stored side is
 * counted before the historical-alias remap, which would list some models twice.
 */
function assertFetchedPriceMapNotTruncated(
  modelCount: number,
  sources: SupportedSource[] = ["litellm"]
): void {
  const storedCount = countReplacedStoredRows(readStoredPricingRows(), sources);
  if (modelCount === 0 || modelCount * 2 < storedCount) {
    throw new Error(
      `Fetched price map rejected: ${modelCount} models, stored map has ${storedCount}`
    );
  }
}

/**
 * Save synced pricing to `pricing_synced` namespace (full replace).
 */
export function saveSyncedPricing(data: PricingByProvider): void {
  legacy.replaceAll(data);
  backupDbFile("pre-write");
  invalidateDbCache("pricing");
}

/**
 * Clear all synced pricing data.
 */
export function clearSyncedPricing(): void {
  legacy.clear();
  backupDbFile("pre-write");
  invalidateDbCache("pricing");
}

// ─── DB: Sync status namespace ───────────────────────────
//
// Persisted separately from `pricing_synced` because Next.js standalone
// builds load this module from independent webpack chunks (e.g. the
// instrumentation hook vs an API route handler) — each gets its OWN
// top-level module state. Module-level vars (`lastSyncTime`,
// `lastSyncModelCount`) are therefore invisible across those instances;
// persisting them to the DB lets any instance read the real status.

// The record (`pricing_sync_status` / `last_sync`) is read and written through
// SyncedPricingRepository's status operations.

function readPersistedSyncStatus(): { lastSyncTime: string; lastSyncModelCount: number } | null {
  return legacy.readStatus();
}

function writePersistedSyncStatus(lastSync: string, modelCount: number): void {
  legacy.writeStatus(lastSync, modelCount);
}

// ─── Main sync function ─────────────────────────────────

/**
 * saveSyncedPricing() is a full replace, so rows this run did not refresh must be carried
 * over: a freetheai-only run keeps every stored row, a run without freetheai keeps the
 * stored `fta` bucket. A run with litellm still drops providers LiteLLM removed.
 */
function carryOverUnrefreshedRows(
  fetched: PricingByProvider,
  sources: SupportedSource[]
): PricingByProvider {
  const stored = readStoredPricingRows();
  if (!sources.includes("litellm")) return { ...stored, ...fetched };
  const storedFta = stored[FREETHEAI_PRICING_PROVIDER];
  if (sources.includes("freetheai") || !storedFta) return fetched;
  return { [FREETHEAI_PRICING_PROVIDER]: storedFta, ...fetched };
}

async function fetchAndTransformSource(source: SupportedSource): Promise<PricingByProvider> {
  if (source === "freetheai") return transformFreeTheAiPrices(await fetchFreeTheAiPrices());
  return transformToOmniRoute(await fetchLiteLLMPricing());
}

/**
 * Fetch, transform, and save pricing from external sources.
 */
export async function syncPricingFromSources(opts?: {
  sources?: string[];
  dryRun?: boolean;
}): Promise<SyncResult> {
  const requestedSources = opts?.sources || SYNC_SOURCES;
  const dryRun = opts?.dryRun ?? false;

  // Validate sources
  const validSources = requestedSources.filter((s): s is SupportedSource =>
    SUPPORTED_SOURCES.includes(s as SupportedSource)
  );
  const invalidSources = requestedSources.filter(
    (s) => !SUPPORTED_SOURCES.includes(s as SupportedSource)
  );

  if (validSources.length === 0) {
    const supported = SUPPORTED_SOURCES.join(", ");
    return {
      success: false,
      modelCount: 0,
      providerCount: 0,
      source: requestedSources.join(","),
      dryRun,
      error: `No valid sources provided. Supported: ${supported}. Invalid: ${invalidSources.join(", ")}`,
    };
  }

  try {
    const aggregated: PricingByProvider = {};

    for (const source of validSources) {
      const transformed = await fetchAndTransformSource(source);
      for (const [provider, models] of Object.entries(transformed)) {
        if (!aggregated[provider]) aggregated[provider] = {};
        Object.assign(aggregated[provider], models);
      }
    }

    const modelCount = countPricingModels(aggregated);
    const providerCount = Object.keys(aggregated).length;

    if (!dryRun) {
      assertFetchedPriceMapNotTruncated(modelCount, validSources);
      saveSyncedPricing(carryOverUnrefreshedRows(aggregated, validSources));
      lastSyncTime = new Date().toISOString();
      lastSyncModelCount = modelCount;
      writePersistedSyncStatus(lastSyncTime, modelCount);
    }

    return {
      success: true,
      modelCount,
      providerCount,
      source: validSources.join(","),
      dryRun,
      ...(invalidSources.length > 0
        ? { warnings: [`Unknown sources ignored: ${invalidSources.join(", ")}`] }
        : {}),
      ...(dryRun ? { data: aggregated } : {}),
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn("[PRICING_SYNC] Sync failed:", message);
    return {
      success: false,
      modelCount: 0,
      providerCount: 0,
      source: requestedSources.join(","),
      dryRun,
      error: message,
    };
  }
}

// ─── Periodic sync ───────────────────────────────────────

/**
 * Start periodic pricing sync (non-blocking).
 */
export function startPeriodicSync(intervalMs?: number): void {
  if (syncTimer) return; // Already running

  const interval = intervalMs ?? SYNC_INTERVAL_MS;
  activeSyncIntervalMs = interval;
  console.log(`[PRICING_SYNC] Starting periodic sync every ${interval / 1000}s`);

  // Initial sync (non-blocking)
  syncPricingFromSources()
    .then((result) => {
      if (result.success) {
        console.log(
          `[PRICING_SYNC] Initial sync complete: ${result.modelCount} models from ${result.providerCount} providers`
        );
      }
    })
    .catch((err) => {
      console.warn("[PRICING_SYNC] Initial sync error:", err instanceof Error ? err.message : err);
    });

  syncTimer = setInterval(() => {
    syncPricingFromSources()
      .then((result) => {
        if (result.success) {
          console.log(`[PRICING_SYNC] Periodic sync complete: ${result.modelCount} models`);
        }
      })
      .catch((err) => {
        console.warn(
          "[PRICING_SYNC] Periodic sync error:",
          err instanceof Error ? err.message : err
        );
      });
  }, interval);

  if (syncTimer && typeof syncTimer === "object" && "unref" in syncTimer) {
    (syncTimer as { unref?: () => void }).unref?.();
  }
}

/**
 * Stop periodic sync and cleanup timer.
 */
export function stopPeriodicSync(): void {
  if (syncTimer) {
    clearInterval(syncTimer);
    syncTimer = null;
    console.log("[PRICING_SYNC] Periodic sync stopped");
  }
}

/**
 * Get current sync status.
 */
export function getSyncStatus(): SyncStatus {
  const enabled = process.env.PRICING_SYNC_ENABLED === "true";
  // `lastSyncTime`/`lastSyncModelCount` are only reliably populated on the
  // module instance that performed the sync (see note above
  // writePersistedSyncStatus) — fall back to the persisted DB record so
  // status reads from a different module instance still see it.
  const persisted = lastSyncTime === null ? readPersistedSyncStatus() : null;
  const effectiveLastSync = lastSyncTime ?? persisted?.lastSyncTime ?? null;
  const effectiveModelCount =
    lastSyncTime !== null ? lastSyncModelCount : (persisted?.lastSyncModelCount ?? 0);
  return {
    enabled,
    lastSync: effectiveLastSync,
    lastSyncModelCount: effectiveModelCount,
    nextSync:
      enabled && effectiveLastSync
        ? new Date(new Date(effectiveLastSync).getTime() + activeSyncIntervalMs).toISOString()
        : null,
    intervalMs: activeSyncIntervalMs,
    sources: SYNC_SOURCES,
  };
}

// ─── Init (called from instrumentation-node.ts) ───────────────────

/**
 * Initialize pricing sync if enabled.
 */
export async function initPricingSync(): Promise<void> {
  if (process.env.PRICING_SYNC_ENABLED !== "true") {
    console.log("[PRICING_SYNC] Disabled (set PRICING_SYNC_ENABLED=true to enable)");
    return;
  }
  startPeriodicSync();
}
