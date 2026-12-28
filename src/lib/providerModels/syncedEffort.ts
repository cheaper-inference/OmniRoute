import { splitSyncedEffortSuffix } from "@omniroute/open-sse/services/model.ts";
import {
  getLearnedReasoningEffort,
  getLearnedReasoningEffortForModel,
} from "@omniroute/open-sse/services/learnedReasoningEffortCaps.ts";
import { isOpenAICompatibleProvider } from "@/shared/constants/providers";
import { isCompatibleProviderConnectionId } from "@/shared/utils/compatibleProviderId";
import { getProviderNodePrefixSync } from "@/lib/db/providers/nodePrefix";

type EffortCandidate = { id?: unknown; supportedThinkingEfforts?: unknown };

/**
 * Drop repeated segments belonging to the matched node (#2778), while keeping
 * other vendor namespaces (#493). A namespace identical to the node's own
 * prefix is treated as routing metadata, matching the dispatch contract (#6772).
 */
export function stripOwnedNodeRoutingSegments(
  model: string,
  routingIds: readonly unknown[],
  publicPrefix?: string | null
) {
  const owned = new Set(
    routingIds.filter((value): value is string => typeof value === "string" && value !== "")
  );
  const prefixKey = publicPrefix?.toLowerCase();
  let scoped = model;
  for (let slash = scoped.indexOf("/"); slash > 0; slash = scoped.indexOf("/")) {
    const segment = scoped.slice(0, slash);
    if (!owned.has(segment) && segment.toLowerCase() !== prefixKey) break;
    scoped = scoped.slice(slash + 1);
  }
  return scoped;
}

/** Strip routing qualifiers only when they belong to this compatible node. */
export function scopeNodeModel(node: string, model: string) {
  if (!isCompatibleProviderConnectionId(node)) return { prefix: null, scoped: model };
  const prefix = getProviderNodePrefixSync(node);
  // Public-prefix ownership is case-insensitive; model IDs and internal node IDs are not.
  const scoped = stripOwnedNodeRoutingSegments(model, [node], prefix);
  return { prefix, scoped };
}

// An effort learned on another node must not create or suppress a variant.
export function learnedSyncedEfforts(providerId: string, modelId: string) {
  return isOpenAICompatibleProvider(providerId)
    ? getLearnedReasoningEffort(providerId, modelId)
    : getLearnedReasoningEffortForModel(modelId);
}

/** Callers check exact catalog IDs first. */
export function matchSyncedEffort(
  providerId: string,
  modelId: string,
  models: Iterable<EffortCandidate>
): { modelId: string; effort: string } | null {
  const { scoped: request } = scopeNodeModel(providerId, modelId);
  for (const candidate of models) {
    const id = candidate?.id;
    if (typeof id !== "string" || !id) continue;
    const { scoped: base } = scopeNodeModel(providerId, id);
    if (!request.startsWith(base + "-")) continue;
    const learned = learnedSyncedEfforts(providerId, id);
    const tiers = candidate.supportedThinkingEfforts;
    const attempt = splitSyncedEffortSuffix(
      request,
      learned ? [...learned] : Array.isArray(tiers) ? tiers : []
    );
    if (attempt.effort && attempt.baseModel === base)
      return { modelId: id, effort: attempt.effort };
  }
  return null;
}
