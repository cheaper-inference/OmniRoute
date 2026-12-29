// Counts describe rows observed during live discovery, not the cache, local catalog,
// caller projection or the later set of selected import rows.
export interface DiscoveryReconciliation {
  providerModelCount: number;
  discoveredModelCount: number;
  excludedByPolicy: Partial<Record<DiscoveryExclusion, number>>;
  unusableModelCount: number;
  excludedModelIds?: string[];
  excludedModelIdsTruncated?: true;
}

export type DiscoveryExclusion = "batch-api" | "unsupported-api-surface" | "gateway-auto-only";

const SUPPORTED_REASONS: DiscoveryExclusion[] = [
  "batch-api",
  "unsupported-api-surface",
  "gateway-auto-only",
];
const MAX_REPORTED_IDS = 2048;
const MODEL_ID = /^[A-Za-z0-9_./@:+-]{1,240}$/;

function reportableModelId(id: unknown): id is string {
  return typeof id === "string" && MODEL_ID.test(id) && !id.includes("://");
}

export function createDiscoveryReconciliation(includeExcludedModelIds: boolean) {
  let providerModelCount = 0;
  let complete = true;
  const excludedByPolicy: DiscoveryReconciliation["excludedByPolicy"] = {};
  const excludedModelIds = new Set<string>();
  let truncated = false;

  return {
    reportPage(rowCount: number | null): void {
      if (rowCount === null) complete = false;
      else providerModelCount += rowCount;
    },
    exclude(reason: DiscoveryExclusion, id: unknown): void {
      excludedByPolicy[reason] = (excludedByPolicy[reason] ?? 0) + 1;
      if (!includeExcludedModelIds || !reportableModelId(id) || excludedModelIds.has(id)) return;
      if (excludedModelIds.size < MAX_REPORTED_IDS) excludedModelIds.add(id);
      else truncated = true;
    },
    result(discoveredModelCount: number): DiscoveryReconciliation | null {
      if (!complete) return null;
      const excluded = Object.values(excludedByPolicy).reduce((sum, count) => sum + count, 0);
      return {
        providerModelCount,
        discoveredModelCount,
        excludedByPolicy: { ...excludedByPolicy },
        unusableModelCount: Math.max(0, providerModelCount - discoveredModelCount - excluded),
        ...(includeExcludedModelIds ? { excludedModelIds: [...excludedModelIds] } : {}),
        ...(truncated ? { excludedModelIdsTruncated: true } : {}),
      };
    },
  };
}

function count(value: unknown): number | undefined {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : undefined;
}

// These diagnostics flow to sync and the UI. Forward only counters, not opt-in IDs,
// even if the incoming response contains them.
export function readDiscoveryReconciliation(
  raw: unknown
): Omit<DiscoveryReconciliation, "excludedModelIds" | "excludedModelIdsTruncated"> | null {
  if (typeof raw !== "object" || raw === null) return null;
  const row = raw as Record<string, unknown>;
  const providerModelCount = count(row.providerModelCount);
  const discoveredModelCount = count(row.discoveredModelCount);
  const unusableModelCount = count(row.unusableModelCount);
  if (
    providerModelCount === undefined ||
    discoveredModelCount === undefined ||
    unusableModelCount === undefined
  ) {
    return null;
  }
  const excludedByPolicy: DiscoveryReconciliation["excludedByPolicy"] = {};
  const reasons = row.excludedByPolicy;
  if (typeof reasons === "object" && reasons !== null) {
    for (const reason of SUPPORTED_REASONS) {
      const value = count((reasons as Record<string, unknown>)[reason]);
      if (value) excludedByPolicy[reason] = value;
    }
  }
  return { providerModelCount, discoveredModelCount, unusableModelCount, excludedByPolicy };
}

export type DiscoveryReconciliationRecorder = ReturnType<typeof createDiscoveryReconciliation>;

export function discoveryReconciliationPayload(
  recorder: DiscoveryReconciliationRecorder | null,
  discoveredModelCount: number
) {
  const discoveryReconciliation = recorder?.result(discoveredModelCount);
  return discoveryReconciliation ? { discoveryReconciliation } : {};
}
