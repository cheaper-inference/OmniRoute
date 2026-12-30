/** Canonical comparison and write helpers for connection-scoped synced model catalogs. */

import type { SyncedAvailableModelRepository } from "@/domain/persistence/syncedAvailableModelRepository";
import { backupDbFile } from "../backup";
import { invalidateDbCache, invalidateModelCatalogCache } from "../cacheInvalidation";
import { syncedAvailableModelRepositories } from "../repositories/syncedAvailableModelRepositories";
import { getContextWindowReconcile } from "@/lib/contextWindowBridge";
import { notifyTierCacheClear } from "@omniroute/open-sse/services/tierPricingBridge.ts";
import { usesCatalogPricing } from "./syncedCatalogPricing";

// Connection catalogs persist behind SyncedAvailableModelRepository. These helpers keep
// their original sync/async shape over the SQLite-only legacy access, so every write,
// its pre-write backup and the model-catalog cache invalidation still run in the same
// turn; canonical comparison and the post-sync reconcile stay here.
const legacy = syncedAvailableModelRepositories.legacySync.syncedModels;

/** Async persistence contract; it never backs up or invalidates caches on its own. */
export function getSyncedAvailableModelRepository(): SyncedAvailableModelRepository {
  return syncedAvailableModelRepositories.syncedModels;
}

type ModelNormalizer<T> = (models: unknown) => T[];

// #11016: the Feature 5004 reconciler copies provider-declared windows
// (`inputTokenLimit`, captured at /models discovery) into `auto:discovery`
// overrides — the only source the REQUEST-TIME token-limit chain trusts for a
// freshly synced model that models.dev has not indexed yet. Before this, the
// reconcile ran only at startup + every 24h, so a model synced mid-cycle was
// enforced at the provider's static `defaultContextLength` (128K for
// OpenRouter) for up to a day even though the catalog advertised its real
// window (measured: `openrouter/stealth/ox-alpha` advertised 1,048,576,
// enforced 128,000). Run the reconcile opportunistically right after a synced
// catalog write changes, debounced + fire-and-forget so the sync request is
// never blocked (dynamic import: `contextWindowResolver` reads this module via
// `getAllSyncedAvailableModels`, so a static import would be circular).
let reconcileAfterSyncTimer: ReturnType<typeof setTimeout> | null = null;
const pendingReconcileProviders = new Set<string>();

// #18048: a real trailing debounce. The old `setTimeout(0)` ran one GLOBAL pass per
// changed write, so a 100-connection cycle chained many multi-second event-loop
// blocks. Now a burst collapses into one pass restricted to the touched providers.
export const POST_SYNC_RECONCILE_DEBOUNCE_MS = 5000;

function flushPostSyncReconcile(): void {
  reconcileAfterSyncTimer = null;
  const providers = Array.from(pendingReconcileProviders);
  pendingReconcileProviders.clear();
  if (providers.length === 0) return;
  void (async () => {
    let run = getContextWindowReconcile();
    if (!run) {
      const m = await import("../../contextWindowResolver");
      run = m.runContextWindowReconcile;
    }
    await run({ providers });
  })().catch(() => {
    // Swallow — the periodic reconcile still runs; sync must never fail on it.
  });
}

export function scheduleReconcileAfterSyncWrite(
  providerId: string,
  debounceMs: number = POST_SYNC_RECONCILE_DEBOUNCE_MS
): void {
  pendingReconcileProviders.add(providerId);
  if (reconcileAfterSyncTimer) clearTimeout(reconcileAfterSyncTimer);
  reconcileAfterSyncTimer = setTimeout(flushPostSyncReconcile, debounceMs);
  reconcileAfterSyncTimer.unref?.();
}

/** Providers waiting for the next debounced post-sync reconcile (test hook). */
export function getPendingPostSyncReconcileProviders(): string[] {
  return Array.from(pendingReconcileProviders);
}

/** Cancel the pending post-sync reconcile and forget its providers (test hook). */
export function cancelPendingPostSyncReconcile(): void {
  if (reconcileAfterSyncTimer) clearTimeout(reconcileAfterSyncTimer);
  reconcileAfterSyncTimer = null;
  pendingReconcileProviders.clear();
}

type WindowCarrier = { id?: unknown; contextWindow?: unknown; inputTokenLimit?: unknown };

/** id→window signature: the only fields the context-window reconcile reads. */
function windowSignature(models: unknown[] | null): string {
  if (!models) return "";
  const entries: string[] = [];
  for (const m of models as WindowCarrier[]) {
    const w = m?.contextWindow ?? m?.inputTokenLimit;
    if (typeof w === "number") entries.push(`${String(m.id)}=${w}`);
  }
  return entries.sort().join("|");
}

export function finishSyncedAvailableModelsWrite(providerId: string): void {
  backupDbFile("pre-write");
  invalidateModelCatalogCache();
  // These rows carry the provider's prices, so the price table and the cost tiers are out of date.
  if (!usesCatalogPricing(providerId)) return;
  invalidateDbCache("pricing");
  try {
    notifyTierCacheClear();
  } catch {
    // fail-open: a missed tier refresh must never break a model sync
  }
}

/**
 * Delete all synced models for every connection belonging to a provider.
 * Returns the number of connection-scoped synced model lists removed.
 */
export async function deleteSyncedAvailableModelsForProvider(providerId: string): Promise<number> {
  const changes = legacy.removeProviderCatalogs(providerId);
  if (changes > 0) finishSyncedAvailableModelsWrite(providerId);
  return changes;
}

export function persistCanonicalSyncedAvailableModels<T>(
  key: string,
  normalizedModels: T[],
  normalizeModels: ModelNormalizer<T>
): boolean {
  const existingValue = legacy.readConnectionCatalog(key);
  let existingModels: T[] | null = null;
  if (existingValue !== null) {
    try {
      existingModels = normalizeModels(JSON.parse(existingValue));
    } catch {
      existingModels = null;
    }
  }

  const unchanged =
    (normalizedModels.length > 0 &&
      existingModels !== null &&
      JSON.stringify(existingModels) === JSON.stringify(normalizedModels)) ||
    (normalizedModels.length === 0 && existingValue === null);
  if (unchanged) return false;

  if (normalizedModels.length === 0) {
    legacy.removeConnectionCatalog(key);
  } else {
    legacy.writeConnectionCatalog(key, JSON.stringify(normalizedModels));
  }
  const providerId = key.split(":")[0];
  finishSyncedAvailableModelsWrite(providerId);
  // Skip when no declared window changed: the reconcile would only re-scan for nothing.
  if (windowSignature(existingModels) !== windowSignature(normalizedModels)) {
    scheduleReconcileAfterSyncWrite(providerId);
  }
  return true;
}
