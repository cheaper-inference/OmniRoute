import { splitSyncedEffortSuffix } from "@omniroute/open-sse/services/model.ts";
import {
  getLearnedReasoningEffort,
  getLearnedReasoningEffortForModel,
} from "@omniroute/open-sse/services/learnedReasoningEffortCaps.ts";
import { isOpenAICompatibleProvider } from "@/shared/constants/providers";
import { getProviderNodePrefixSync } from "@/lib/db/providers/nodePrefix";

type EffortCandidate = { id?: unknown; supportedThinkingEfforts?: unknown };

/** Strip a routing qualifier only when it belongs to this compatible node. */
export function scopeNodeModel(node: string, model: string) {
  const prefix = isOpenAICompatibleProvider(node) ? getProviderNodePrefixSync(node) : null;
  const slash = model.indexOf("/");
  const head = slash > 0 ? model.slice(0, slash) : "";
  const scoped =
    slash > 0 &&
    isOpenAICompatibleProvider(node) &&
    (head === node || head.toLowerCase() === prefix?.toLowerCase())
      ? model.slice(slash + 1)
      : model;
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
