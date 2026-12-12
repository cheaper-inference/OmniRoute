import { getBooleanModelCapabilityOverride } from "@/lib/db/modelCapabilityOverrides";
import { getModelCompatVisionOverride } from "@/lib/db/models/compat";
import { getExactCustomModelVisionOverride } from "@/lib/db/models/customVisionOverride";
import {
  getCompatibleVisionCatalog,
  getSyncedAvailableModelVision,
} from "@/lib/db/models/syncedAvailableModelVision";
import { getProviderNodePrefixSync } from "@/lib/db/providers/nodePrefix";
import type { ModelCapabilityResolutionSnapshot } from "@/lib/modelCapabilityResolutionSnapshot";
import { matchSyncedEffort } from "@/lib/providerModels/syncedEffort";

function nodeOverride(
  node: string,
  ids: string[],
  snapshot: ModelCapabilityResolutionSnapshot | null | undefined,
  persisted: boolean
) {
  // The generic custom-model lookup can match a suffix on a different node.
  for (const id of ids) {
    const custom = snapshot
      ? snapshot.customVisionOverrides.get(node)?.get(id)
      : getExactCustomModelVisionOverride(node, id);
    if (typeof custom === "boolean") return custom;
  }
  if (persisted) {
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
  }
  return null;
}

type VisionEvidence = {
  override?: boolean | null;
  synced?: boolean | null;
  model?: string;
};

/** A vendor path is part of the ID unless the step's own node qualifies it. */
export function scopeNodeModel(node: string, model: string) {
  const prefix = getProviderNodePrefixSync(node);
  const slash = model.indexOf("/");
  const head = slash > 0 ? model.slice(0, slash) : "";
  const scoped =
    head === node || head.toLowerCase() === prefix?.toLowerCase() ? model.slice(slash + 1) : model;
  return { prefix, scoped };
}

/** Only this node can prove an image-bearing combo step is safe to pass through. */
export function getCompatibleVisionEvidence(
  node: string,
  model: string,
  snapshot?: ModelCapabilityResolutionSnapshot | null,
  persisted = true
): VisionEvidence | null {
  const { prefix, scoped } = scopeNodeModel(node, model);
  const ids = new Set([scoped, model]);
  // Some catalogs already qualify IDs with the node's routing prefix.
  if (prefix) ids.add(prefix + "/" + scoped);
  const direct = nodeOverride(node, [...ids], snapshot, persisted);
  if (direct !== null) return { override: direct };
  const bulk = snapshot?.syncedAvailableModelVision;
  const catalog = getCompatibleVisionCatalog(node, bulk);
  for (const id of ids) {
    const synced = getSyncedAvailableModelVision(node, id, bulk);
    if (synced !== null || catalog?.has(id)) return { synced, model: id };
  }
  if (!catalog) return null;
  const variant = matchSyncedEffort(node, scoped, catalog.values());
  if (!variant) return null;
  const base = variant.modelId;
  const baseIds = [base, node + "/" + base];
  if (prefix) baseIds.push(prefix + "/" + base);
  const override = nodeOverride(node, baseIds, snapshot, persisted);
  return { override, synced: catalog.get(base)?.supportsVision, model: base };
}
