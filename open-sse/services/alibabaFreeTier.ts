/**
 * @file alibabaFreeTier.ts
 * @description Alibaba Model Studio free-tier drain detection, billing mode, and persisted model lockouts.
 *
 * @changes
 * - [2026-07-25] [Composer] - Delegate free-eligible filtering to probe-based discovery module
 * - [2026-07-24] [Composer] - Add free-vs-paid billing mode and permanent free-tier model drain handling
 */

import { isModelLocked, lockModel } from "./accountFallback.ts";
import {
  ALIBABA_FREE_DRAINED_LOCK_MS,
  getAlibabaBillingMode,
  getAlibabaFreeDrainedModels,
  isAlibabaModelFreeDrained,
  isAlibabaModelStudioProvider,
} from "./alibabaFreeTierCore.ts";

type AlibabaConnectionLike = {
  id: string;
  providerSpecificData?: Record<string, unknown> | null;
};

export {
  filterAlibabaFreeEligibleModels,
  isAlibabaFreeTierCapableModel,
} from "./alibabaFreeTierDiscovery.ts";

// Pure billing/drain helpers live in ./alibabaFreeTierCore.ts (shared with the
// discovery/quota modules). Re-exported so existing importers keep working.
export {
  ALIBABA_FREE_DRAINED_LOCK_MS,
  filterAlibabaFreeTierModels,
  getAlibabaBillingMode,
  getAlibabaFreeDrainedModels,
  isAlibabaFreeQuotaExhaustedError,
  isAlibabaModelFreeDrained,
  isAlibabaModelStudioProvider,
  mergeAlibabaFreeDrainedModels,
  shouldUseLiveAlibabaFreeModelDiscovery,
  type AlibabaBillingMode,
} from "./alibabaFreeTierCore.ts";

export {
  filterAlibabaFreeVisionEligibleModels,
  filterAlibabaFreeMultimodalEligibleModels,
  filterAlibabaFreeAudioEligibleModels,
  isAlibabaFreeTierVisionCapableModel,
  isAlibabaFreeTierMultimodalCapableModel,
  isAlibabaFreeTierAudioCapableModel,
} from "./alibabaFreeTierQuotaFetcher.ts";

export function rehydrateAlibabaFreeDrainedModelLocks(
  provider: string,
  connectionId: string,
  providerSpecificData: Record<string, unknown> | null | undefined
): void {
  if (
    !isAlibabaModelStudioProvider(provider) ||
    getAlibabaBillingMode(providerSpecificData) !== "free"
  ) {
    return;
  }
  for (const model of getAlibabaFreeDrainedModels(providerSpecificData)) {
    if (!isModelLocked(provider, connectionId, model)) {
      lockModel(
        provider,
        connectionId,
        model,
        "free_quota_exhausted",
        ALIBABA_FREE_DRAINED_LOCK_MS
      );
    }
  }
}

export async function isAlibabaFreeTierModelRoutable(
  provider: string,
  connectionId: string,
  model: string
): Promise<boolean> {
  if (!isAlibabaModelStudioProvider(provider) || !model) return true;
  if (isModelLocked(provider, connectionId, model)) return false;
  try {
    const { getProviderConnections } = await import("../../src/lib/db/providers.ts");
    const { buildAlibabaFreeTierFilterContext, isAlibabaFreeTierCapableModel } =
      await import("./alibabaFreeTierDiscovery.ts");
    const connections = await getProviderConnections({ provider });
    const connection = connections.find((entry) => entry.id === connectionId);
    if (!connection) return true;
    const providerSpecificData = connection.providerSpecificData as Record<string, unknown>;
    rehydrateAlibabaFreeDrainedModelLocks(provider, connectionId, providerSpecificData);
    if (getAlibabaBillingMode(providerSpecificData) === "free") {
      const filterContext = buildAlibabaFreeTierFilterContext(
        connections as unknown as readonly AlibabaConnectionLike[],
        connectionId
      );
      if (!isAlibabaFreeTierCapableModel(model, filterContext)) return false;
    }
    return !isAlibabaModelFreeDrained(provider, providerSpecificData, model);
  } catch {
    return !isModelLocked(provider, connectionId, model);
  }
}
