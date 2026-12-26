import { readDiscoveryReconciliation } from "@/lib/providerModels/discoveryReconciliation";
import type { ProviderMessageTranslator } from "../providerPageHelpers";

export function describeModelDiscovery(raw: unknown, t: ProviderMessageTranslator) {
  const discovery = readDiscoveryReconciliation(raw);
  if (!discovery) return { logs: [], excludedHeadline: null };

  const batch = discovery.excludedByPolicy["batch-api"] ?? 0;
  const unsupported = discovery.excludedByPolicy["unsupported-api-surface"] ?? 0;
  const gateway = discovery.excludedByPolicy["gateway-auto-only"] ?? 0;
  const excluded = batch + unsupported + gateway;
  const logs = [
    t("modelDiscoverySummary", {
      accepted: discovery.discoveredModelCount,
      total: discovery.providerModelCount,
    }),
  ];
  if (batch) logs.push(t("modelDiscoveryBatchExcluded", { count: batch }));
  if (unsupported) logs.push(t("modelDiscoveryUnsupportedSurface", { count: unsupported }));
  if (gateway) logs.push(t("modelDiscoveryGatewayAutoOnly", { count: gateway }));
  if (discovery.unusableModelCount) {
    logs.push(t("modelDiscoveryUnusableRows", { count: discovery.unusableModelCount }));
  }

  return {
    logs,
    excludedHeadline: excluded ? t("modelDiscoveryExcludedHeadline", { count: excluded }) : null,
  };
}

export function completedModelImportStatus(
  t: ProviderMessageTranslator,
  addedCount: number,
  outcomeKind: string,
  excludedHeadline: string | null
): string {
  if (addedCount > 0) return t("importSuccessCount", { count: addedCount });
  if (outcomeKind === "no-listing") return t("providerPublishesNoModelList");
  return excludedHeadline ?? t("allModelsAlreadyImported");
}
