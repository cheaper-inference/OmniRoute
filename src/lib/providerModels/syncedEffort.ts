import { splitSyncedEffortSuffix } from "@omniroute/open-sse/services/model.ts";
import {
  getLearnedReasoningEffort,
  getLearnedReasoningEffortForModel,
} from "@omniroute/open-sse/services/learnedReasoningEffortCaps.ts";
import { isOpenAICompatibleProvider } from "@/shared/constants/providers";

type EffortCandidate = { id?: unknown; supportedThinkingEfforts?: unknown };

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
  for (const candidate of models) {
    const id = candidate?.id;
    if (typeof id !== "string" || !id || !modelId.startsWith(id + "-")) continue;
    const learned = learnedSyncedEfforts(providerId, id);
    const tiers = candidate.supportedThinkingEfforts;
    const attempt = splitSyncedEffortSuffix(
      modelId,
      learned ? [...learned] : Array.isArray(tiers) ? tiers : []
    );
    if (attempt.effort && attempt.baseModel === id) return { modelId: id, effort: attempt.effort };
  }
  return null;
}
