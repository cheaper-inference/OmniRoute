/** Vision declarations from per-connection synced catalogs (#14081). */
import type { SqliteAdapter } from "../adapters/types";
import { isOpenAICompatibleProvider } from "@/shared/constants/providers";
import { readActiveCatalogConnections } from "../providers";
import { collectModelsForConnections, overlayCustomModels } from "./activeSyncedCatalog";
import { readCustomModelsByProvider, type CustomModelsByProvider } from "./customVisionOverride";
import { admitSyncedModelsByConnection, readConnectionAdmissionRef } from "./freeOnlyAdmission";
import { getSyncedAtFreshThrough } from "./syncedCatalogFreshness";
import { getDbInstance } from "../core";
import { getModelCatalogCacheVersion } from "../cacheInvalidation";
import { syncedAvailableModelRepositories } from "../repositories/syncedAvailableModelRepositories";
import { normalizeSyncedAvailableModels, type SyncedAvailableModel } from "./synced";

// Reads the `syncedAvailableModels` rows through the SQLite-only legacy access of
// SyncedAvailableModelRepository: capability resolution is synchronous, and an
// injected database must still be honored.
const legacy = syncedAvailableModelRepositories.legacySync.syncedModels;

/** Provider → model → declared vision support. Missing declarations have no entry. */
export type SyncedAvailableModelVisionMap = ReadonlyMap<string, ReadonlyMap<string, boolean>>;
export type SyncedAvailableModelVisionDatabase = Pick<SqliteAdapter, "prepare">;

export interface SyncedAvailableModelVisionReadOptions {
  /** Narrow test seam; production uses the canonical DB singleton. */
  getDatabase?: () => SyncedAvailableModelVisionDatabase;
  /** Reuse the parsed rows when the caller already built a capability snapshot. */
  customModelsByProvider?: CustomModelsByProvider;
}

type EffortRow = Pick<SyncedAvailableModel, "id" | "supportedThinkingEfforts" | "supportsVision">;

// Keep exact IDs even when vision is undeclared. The boolean map alone cannot
// distinguish a real suffixed SKU from a synthetic effort variant.
class VisionIndex extends Map<string, Map<string, boolean>> {
  readonly compatibleModels = new Map<string, Map<string, EffortRow>>();
  freshThrough = Infinity;
}

type Catalogs = Record<string, SyncedAvailableModel[]>;

// Use the same selection as getActiveSyncedCatalog: first admitted active
// connection, node-wide discovery when none is synced, then picker overlays.
function indexCompatibleNodes(
  index: VisionIndex,
  catalogs: Map<string, Catalogs>,
  includeRuntimeCatalog: boolean,
  customModelsByProvider?: CustomModelsByProvider
) {
  if (!includeRuntimeCatalog) return;
  const custom = customModelsByProvider ?? readCustomModelsByProvider();
  const nodes = new Set([
    ...catalogs.keys(),
    ...Object.keys(custom).filter(isOpenAICompatibleProvider),
  ]);
  if (!nodes.size) return;
  const connections = readActiveCatalogConnections();
  for (const node of nodes) {
    const stored = catalogs.get(node) ?? {};
    const refs = connections
      .filter((row) => row.provider === node)
      .flatMap((row) => readConnectionAdmissionRef(row) ?? []);
    const admitted = admitSyncedModelsByConnection(node, stored, refs);
    const active = collectModelsForConnections(
      admitted.byConnection,
      refs.map((ref) => ref.id)
    );
    const served = overlayCustomModels(node, active, custom[node]);
    if (!served.length && admitted.freeOnlyExhausted) {
      const lastFresh = refs.reduce(
        (latest, ref) => Math.max(latest, getSyncedAtFreshThrough(ref.syncedModelsAt)),
        -Infinity
      );
      index.freshThrough = Math.min(index.freshThrough, lastFresh);
    }
    const models =
      served.length || admitted.freeOnlyExhausted
        ? served
        : overlayCustomModels(node, Object.values(stored).flat(), custom[node]);
    index.compatibleModels.set(
      node,
      new Map(
        models.map(({ id, supportedThinkingEfforts, supportsVision }) => [
          id,
          { id, supportedThinkingEfforts, supportsVision },
        ])
      )
    );
  }
}

function readCatalog(providerId: string, rawValue: string | null): SyncedAvailableModel[] {
  if (!rawValue) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawValue);
  } catch {
    return [];
  }
  return normalizeSyncedAvailableModels(parsed, providerId);
}

function readVerdictFromMap(
  verdicts: SyncedAvailableModelVisionMap,
  providerId: string,
  modelId: string
): boolean | null {
  return verdicts.get(providerId)?.get(modelId) ?? null;
}

function readVerdictDirect(
  db: SyncedAvailableModelVisionDatabase,
  providerId: string,
  modelId: string
): boolean | null {
  const values = legacy.listProviderCatalogValues(db, providerId);
  let verdict: boolean | null = null;
  for (const value of values) {
    const declaration = readCatalog(providerId, value).find(
      (row) => row.id === modelId && typeof row.supportsVision === "boolean"
    );
    if (declaration?.supportsVision === true) return true;
    if (declaration) verdict = false;
  }
  return verdict;
}

// Throwing bulk read (no `catch → empty map` absorber): a failed read
// reaches the caller's catch, so failures are never stored.
function buildVisionVerdicts(
  db: SyncedAvailableModelVisionDatabase,
  includeRuntimeCatalog = true,
  customModelsByProvider?: CustomModelsByProvider
): VisionIndex {
  const rows = legacy.listAllCatalogs(db);
  const verdicts = new VisionIndex();
  const catalogs = new Map<string, Catalogs>();
  for (const { key, value } of rows) {
    if (!key || !value) continue;
    const rowProviderId = key.split(":")[0];
    if (!rowProviderId) continue;
    const catalog = readCatalog(rowProviderId, value);
    if (includeRuntimeCatalog && isOpenAICompatibleProvider(rowProviderId)) {
      const byConnection = catalogs.get(rowProviderId) ?? Object.create(null);
      byConnection[key.slice(rowProviderId.length + 1)] = catalog;
      catalogs.set(rowProviderId, byConnection);
    }
    const byModel = verdicts.get(rowProviderId) ?? new Map<string, boolean>();
    for (const { id, supportsVision: vision } of catalog) {
      if (typeof vision !== "boolean") continue;
      // A provider-level lookup may use any connection that confirms vision.
      byModel.set(id, vision || byModel.get(id) === true);
    }
    if (byModel.size) verdicts.set(rowProviderId, byModel);
  }
  indexCompatibleNodes(verdicts, catalogs, includeRuntimeCatalog, customModelsByProvider);
  return verdicts;
}

// One stored generation: the full provider verdict map with the catalog
// version it was built from. Replacement on version change frees the previous
// map, so the memo never grows past a single entry.
let cachedVisionVerdicts: {
  version: number;
  verdicts: VisionIndex;
} | null = null;

/** Test-only view of the stored verdict generations (0 or 1). */
export function getSyncedVisionVerdictMemoSizeForTests(): number {
  return cachedVisionVerdicts ? 1 : 0;
}

/** Test-only reset so hermetic suites start from an empty memo. */
export function resetSyncedVisionVerdictMemoForTests(): void {
  cachedVisionVerdicts = null;
}

function currentVisionIndex(): SyncedAvailableModelVisionMap {
  const version = getModelCatalogCacheVersion();
  if (
    cachedVisionVerdicts?.version !== version ||
    Date.now() > cachedVisionVerdicts.verdicts.freshThrough
  ) {
    cachedVisionVerdicts = { version, verdicts: buildVisionVerdicts(getDbInstance()) };
  }
  return cachedVisionVerdicts.verdicts;
}

export function getCompatibleVisionCatalog(
  providerId: string,
  bulk?: SyncedAvailableModelVisionMap | null
): ReadonlyMap<string, EffortRow> | undefined {
  try {
    const index = bulk ?? currentVisionIndex();
    return index instanceof VisionIndex ? index.compatibleModels.get(providerId) : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Bulk-load every provider's synced-available-model vision verdicts with one
 * SQLite query, unioned across all of a provider's connections. Mirrors
 * `listCustomModelVisionOverrides()` so catalog/snapshot generation stays a
 * single bulk read instead of N+1 queries.
 */
export function listSyncedAvailableModelVision(
  options: SyncedAvailableModelVisionReadOptions = {}
): SyncedAvailableModelVisionMap {
  try {
    return buildVisionVerdicts(
      options.getDatabase?.() ?? getDbInstance(),
      !options.getDatabase,
      options.customModelsByProvider
    );
  } catch {
    return new Map();
  }
}

/**
 * Resolve one provider+model synced-available-model vision verdict. A
 * supplied bulk map avoids a SQLite read for request/build-local capability
 * resolution (mirrors `getCustomModelVisionOverride()`).
 *
 * Any explicit `true` wins across connections. An explicit `false` is used
 * when no connection confirms vision. With no declaration the result is `null`.
 */
export function getSyncedAvailableModelVision(
  providerId: string,
  modelId: string,
  bulk?: SyncedAvailableModelVisionMap | null,
  options: SyncedAvailableModelVisionReadOptions = {}
): boolean | null {
  if (!providerId || !modelId) return null;
  if (bulk) {
    try {
      return readVerdictFromMap(bulk, providerId, modelId);
    } catch {
      return null;
    }
  }
  // An injected database belongs to another store than the singleton memo:
  // read it directly without touching or polluting the stored generation.
  if (options.getDatabase) {
    try {
      return readVerdictDirect(options.getDatabase(), providerId, modelId);
    } catch {
      return null;
    }
  }
  try {
    return readVerdictFromMap(currentVisionIndex(), providerId, modelId);
  } catch {
    return null;
  }
}
