import { getBooleanModelCapabilityOverride } from "@/lib/db/modelCapabilityOverrides";
import { getModelCompatVisionOverride } from "@/lib/db/models/compat";
import { getExactCustomModelVisionOverride } from "@/lib/db/models/customVisionOverride";
import {
  getCompatibleVisionCatalog,
  getSyncedAvailableModelVision,
} from "@/lib/db/models/syncedAvailableModelVision";
import { getProviderNodeIdByPrefixSync } from "@/lib/db/providers/nodePrefix";
import type { ModelCapabilityResolutionSnapshot } from "@/lib/modelCapabilityResolutionSnapshot";
import { matchSyncedEffort, scopeNodeModel } from "@/lib/providerModels/syncedEffort";

export { scopeNodeModel } from "@/lib/providerModels/syncedEffort";

function findCustomVisionOverride(
  owners: string[],
  ids: string[],
  snapshot: ModelCapabilityResolutionSnapshot | null | undefined
) {
  for (const owner of owners) {
    for (const id of ids) {
      const custom = snapshot
        ? snapshot.customVisionOverrides.get(owner)?.get(id)
        : getExactCustomModelVisionOverride(owner, id);
      if (typeof custom === "boolean") return custom;
    }
  }
  return null;
}

function nodeOverride(
  node: string,
  ids: string[],
  snapshot: ModelCapabilityResolutionSnapshot | null | undefined,
  persisted: boolean,
  prefix: string | null
) {
  // The generic custom-model lookup can match a suffix on a different node.
  const owners = prefix && getProviderNodeIdByPrefixSync(prefix) === node ? [node, prefix] : [node];
  const custom = findCustomVisionOverride(owners, ids, snapshot);
  if (custom !== null || !persisted) return custom;
  const compat = getModelCompatVisionOverride(node, ids, snapshot?.compatVisionOverrides);
  if (compat !== null) return compat;
  for (const id of ids) {
    const value = getBooleanModelCapabilityOverride(
      node,
      id,
      "vision",
      snapshot?.booleanCapabilityOverrides
    );
    if (value !== null) return value;
  }
  return null;
}

type VisionEvidence = {
  override?: boolean | null;
  synced?: boolean | null;
  model?: string;
};

/** Only this node can prove an image-bearing combo step is safe to pass through. */
export function getCompatibleVisionEvidence(
  node: string,
  model: string,
  snapshot?: ModelCapabilityResolutionSnapshot | null,
  persisted = true
): VisionEvidence | null {
  const { prefix, scoped } = scopeNodeModel(node, model);
  const ids = new Set([scoped, model, node + "/" + scoped]);
  // Some catalogs already qualify IDs with the node's routing prefix.
  if (prefix) ids.add(prefix + "/" + scoped);
  const direct = nodeOverride(node, [...ids], snapshot, persisted, prefix);
  if (direct !== null) return { override: direct };
  const bulk = snapshot?.syncedAvailableModelVision;
  const catalog = getCompatibleVisionCatalog(node, bulk);
  for (const id of ids) {
    const row = catalog?.get(id);
    if (row) return { synced: row.supportsVision ?? null, model: id };
    if (!catalog) {
      const synced = getSyncedAvailableModelVision(node, id, bulk);
      if (synced !== null) return { synced, model: id };
    }
  }
  if (!catalog) return null;
  const variant = matchSyncedEffort(node, scoped, catalog.values());
  if (!variant) return null;
  const base = variant.modelId;
  const { scoped: shortBase } = scopeNodeModel(node, base);
  const baseIds = new Set([base, shortBase, node + "/" + shortBase]);
  if (prefix) baseIds.add(prefix + "/" + shortBase);
  const override = nodeOverride(node, [...baseIds], snapshot, persisted, prefix);
  return { override, synced: catalog.get(base)?.supportsVision, model: base };
}
