import {
  reconcileProvidersWithActiveSyncedCatalog,
  type ActiveSyncedCatalog,
} from "@/lib/db/models/activeSyncedCatalog";

/**
 * True when the provider has a fresh, authoritative synced catalog that no longer
 * lists `modelId`. Fail-open: no catalog, a stale catalog (#12849) or a provider that
 * opts out of authoritative catalogs all keep the model listed. Reuses the call-time
 * reconcile so `/v1/models` never advertises an id dispatch would reject.
 */
export async function isAliasTargetMissingFromLiveCatalog(
  providerId: string,
  modelId: string,
  catalogCache: Map<string, Promise<ActiveSyncedCatalog>>
): Promise<boolean> {
  const { excludedProviders } = await reconcileProvidersWithActiveSyncedCatalog(
    [providerId],
    modelId,
    catalogCache
  );
  return excludedProviders.length > 0;
}
