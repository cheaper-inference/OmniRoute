/** Vision declarations from per-connection synced catalogs (#14081). */
import type { SqliteAdapter } from "../adapters/types";
import { getDbInstance } from "../core";
import { getModelCatalogCacheVersion } from "../readCache";
import { syncedAvailableModelRepositories } from "../repositories/syncedAvailableModelRepositories";
import { normalizeSyncedAvailableModels } from "./synced";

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
}

function collectVisionDeclarations(
  providerId: string,
  rawValue: string | null
): Array<readonly [string, boolean]> {
  if (!rawValue) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawValue);
  } catch {
    return [];
  }
  return normalizeSyncedAvailableModels(parsed, providerId).flatMap(({ id, supportsVision }) =>
    typeof supportsVision === "boolean" ? [[id, supportsVision] as const] : []
  );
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
    const declaration = collectVisionDeclarations(providerId, value).find(([id]) => id === modelId);
    if (declaration?.[1] === true) return true;
    if (declaration) verdict = false;
  }
  return verdict;
}

// Throwing bulk read (no `catch → empty map` absorber): a failed read
// reaches the caller's catch, so failures are never stored.
function buildVisionVerdicts(
  db: SyncedAvailableModelVisionDatabase
): SyncedAvailableModelVisionMap {
  const rows = legacy.listAllCatalogs(db);
  const verdicts = new Map<string, Map<string, boolean>>();
  for (const { key, value } of rows) {
    if (!key || !value) continue;
    const rowProviderId = key.split(":")[0];
    if (!rowProviderId) continue;
    const declarations = collectVisionDeclarations(rowProviderId, value);
    if (declarations.length === 0) continue;
    let byModel = verdicts.get(rowProviderId);
    if (!byModel) {
      byModel = new Map();
      verdicts.set(rowProviderId, byModel);
    }
    for (const [id, vision] of declarations) {
      // A provider-level lookup may use any connection that confirms vision.
      byModel.set(id, vision || byModel.get(id) === true);
    }
  }
  return verdicts;
}

// One stored generation: the full provider verdict map with the catalog
// version it was built from. Replacement on version change frees the previous
// map, so the memo never grows past a single entry.
let cachedVisionVerdicts: {
  version: number;
  verdicts: SyncedAvailableModelVisionMap;
} | null = null;

/** Test-only view of the stored verdict generations (0 or 1). */
export function getSyncedVisionVerdictMemoSizeForTests(): number {
  return cachedVisionVerdicts ? 1 : 0;
}

/** Test-only reset so hermetic suites start from an empty memo. */
export function resetSyncedVisionVerdictMemoForTests(): void {
  cachedVisionVerdicts = null;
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
    return buildVisionVerdicts(options.getDatabase?.() ?? getDbInstance());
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
    const current = getModelCatalogCacheVersion();
    if (cachedVisionVerdicts?.version === current) {
      return readVerdictFromMap(cachedVisionVerdicts.verdicts, providerId, modelId);
    }
    const verdicts = buildVisionVerdicts(getDbInstance());
    cachedVisionVerdicts = { version: current, verdicts };
    return readVerdictFromMap(verdicts, providerId, modelId);
  } catch {
    return null;
  }
}
