import { readSyncedOpencodeFamilyModelIds } from "./models";
import { getModelCatalogCacheVersion } from "./readCache";
import { getModelsDevPricing, getSyncedCapability } from "../modelsDevSync";

export interface OpencodeFreeCatalog {
  /** Catalog version this snapshot was built from; a bump invalidates it. */
  readonly version: number;
  /** Free ids from the synced catalog, or `null` when no catalog has been synced. */
  readonly free: ReadonlySet<string> | null;
}

/** Provider ids whose live catalog feeds the `opencode` family (canonical + aliases). */
const OPENCODE_CATALOG_PROVIDER_IDS = ["opencode-zen", "opencode"] as const;

/** The free ids the synced catalog implies, or `null` when nothing has been synced. */
function deriveFreeIdsFromCatalog(): Set<string> | null {
  try {
    const available = readSyncedOpencodeFamilyModelIds();
    if (available.size === 0) return null;
    const free = new Set<string>();
    const pricing = getModelsDevPricing();
    const byProvider =
      pricing[OPENCODE_CATALOG_PROVIDER_IDS[0]] ?? pricing[OPENCODE_CATALOG_PROVIDER_IDS[1]];
    for (const id of available) {
      const cost = byProvider?.[id];
      if (!cost || cost.input !== 0 || cost.output !== 0) continue;
      const status = getSyncedCapability(OPENCODE_CATALOG_PROVIDER_IDS[0], id)?.status;
      if (status === "deprecated") continue;
      free.add(id);
    }
    return free;
  } catch {
    // No DB / no synced pricing yet: no catalog, fall back to the legacy heuristic.
    return null;
  }
}

/** Reuse the caller's snapshot only while its catalog version is current.
 * Version errors propagate. Only catalog data failures use the unsynced fallback. */
export function readOpencodeFamilyCatalog(
  previous: OpencodeFreeCatalog | null
): OpencodeFreeCatalog {
  const version = getModelCatalogCacheVersion();
  if (previous && previous.version === version) return previous;
  return { version, free: deriveFreeIdsFromCatalog() };
}
