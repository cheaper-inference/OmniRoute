import {
  getAntigravityModelFallbacks,
  isDiscoverableAntigravityModelId,
  resolveAntigravityModelId,
} from "@omniroute/open-sse/config/antigravityModelAliases.ts";
import {
  isAntigravityClaudeTierFamilyBase,
  isAntigravityLiteralTierModelId,
} from "@omniroute/open-sse/utils/antigravityLiteralModelIds.ts";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import { getMitmAlias } from "./mitmAlias";
import {
  getCustomModels,
  getSyncedAvailableModelsByConnection,
  SYNCED_AVAILABLE_MODELS_MALFORMED,
} from "../models";
import { getRawProviderConnections } from "../providers";
import { getActiveSyncedCatalog } from "./activeSyncedCatalog";
import { admitConnectionModels, readConnectionAdmissionRef } from "./freeOnlyAdmission";

export const AGY_EFFORTS = ["low", "medium", "high", "xhigh"] as const;
type AgyEffort = (typeof AGY_EFFORTS)[number];
type TierAccounts = Map<AgyEffort, string[]>;

export function isAgyEffortBaseCandidate(id: string): boolean {
  if (!/^(?:gemini|claude)-[a-z0-9][a-z0-9.-]{0,119}$/.test(id)) return false;
  if (id.startsWith("claude-")) return isAntigravityClaudeTierFamilyBase(`agy/${id}`);
  return (
    !/(?:^|-)(?:claude|tiered|sonar|disabled|low|medium|high|xhigh)(?:-|$)/.test(id) &&
    !id.endsWith("-extra") &&
    isDiscoverableAntigravityModelId(id)
  );
}

// The merged live catalog contains IDE/registry rows; only raw CLI discovery proves tier access.
export async function getAgyEffortInventory(): Promise<Map<string, TierAccounts>> {
  const families = new Map<string, TierAccounts>();
  const [stored, connections] = await Promise.all([
    getSyncedAvailableModelsByConnection("agy"),
    getRawProviderConnections({ provider: "agy", isActive: true }, undefined, undefined, [
      "id",
      "provider_specific_data",
    ]),
  ]);
  if (stored[SYNCED_AVAILABLE_MODELS_MALFORMED]) return families;
  const aliases: Record<string, unknown> = await getMitmAlias("antigravity").catch(() => ({}));
  const exactBases = new Set<string>();
  for (const connection of connections) {
    const ref = readConnectionAdmissionRef(connection);
    if (!ref || !Object.hasOwn(stored, ref.id)) continue;
    const rows = stored[ref.id];
    const admitted = new Set(admitConnectionModels("agy", rows, ref.freeOnly));
    for (const row of rows) {
      if (isAgyEffortBaseCandidate(row.id)) exactBases.add(row.id);
      const effort = AGY_EFFORTS.find((tier) => row.id.endsWith(`-${tier}`));
      if (!effort) continue;
      const family = row.id.slice(0, -effort.length - 1);
      if (!isAgyEffortBaseCandidate(family) || !isDiscoverableAntigravityModelId(row.id)) continue;
      // ChatCore strips Claude suffixes it does not recognize as literal AGY SKUs.
      if (family.startsWith("claude-") && !isAntigravityLiteralTierModelId("agy", row.id)) continue;
      if (
        row.supportedEndpoints?.length &&
        !row.supportedEndpoints.some((endpoint) => endpoint === "chat" || endpoint === "responses")
      )
        continue;
      // A display alias or executor fallback chain cannot promise the exact discovered SKU.
      const alias = aliases?.[row.id];
      if (
        resolveAntigravityModelId(row.id) !== row.id ||
        getAntigravityModelFallbacks(row.id).length > 1 ||
        (typeof alias === "string" &&
          alias &&
          alias !== row.id &&
          alias !== `antigravity/${row.id}`)
      )
        continue;
      const tiers = families.get(family) ?? new Map<AgyEffort, string[]>();
      families.set(family, tiers);
      const ids = tiers.get(effort) ?? [];
      tiers.set(effort, ids);
      const settings = connection.providerSpecificData;
      if (
        !admitted.has(row) ||
        isModelExcludedByConnection(`agy/${family}`, settings) ||
        isModelExcludedByConnection(`agy/${row.id}`, settings)
      )
        continue;
      ids.push(ref.id);
    }
  }
  for (const [family, tiers] of families) {
    // A singleton suffix may be a literal product name. Count before applying account filters.
    if (tiers.size < 2 || exactBases.has(family)) {
      families.delete(family);
      continue;
    }
    for (const [effort, ids] of tiers) {
      if (ids.length === 0) tiers.delete(effort);
    }
  }
  if (families.size === 0) return families;

  // A literal base in the resolver's shared catalog or in operator config takes precedence.
  const [live, custom] = await Promise.all([
    getActiveSyncedCatalog("antigravity"),
    getCustomModels("agy"),
  ]);
  for (const row of live.models) {
    if (row.catalogOrigin !== "registry") families.delete(row.id);
  }
  for (const row of Array.isArray(custom) ? custom : []) {
    if (typeof row?.id === "string" && row.source !== "endpoint-override") {
      families.delete(row.id.trim().toLowerCase());
    }
  }
  return families;
}
