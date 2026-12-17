/** Read-time marks that follow the batch-only rule in isChatAvailable. Combos are never written. */

import { isCheaperInferenceBatchVariant } from "@omniroute/open-sse/config/providers/registry/cheaperinference/modelPolicy.ts";
import { getActiveSyncedCatalog } from "@/lib/db/models/activeSyncedCatalog";
import { isExplicitModelStep } from "./staleModelRefs";
import { getComboModelProvider, getComboModelString } from "./steps";

export type BatchOnlyComboMember = { stepId: string | null; model: string; endpoint: "chat" };

type ComboLike = { id?: unknown; models?: unknown };
type BatchCandidate = { providerId: string; modelId: string; member: BatchOnlyComboMember };
type IsRoutableBatchId = (providerId: string, modelId: string) => boolean;

function collectCandidates(combo: ComboLike): BatchCandidate[] {
  if (!Array.isArray(combo.models)) return [];

  const candidates: BatchCandidate[] = [];
  const seen = new Set<string>();
  for (const step of combo.models as unknown[]) {
    if (!isExplicitModelStep(step)) continue;
    const providerId = getComboModelProvider(step);
    const model = getComboModelString(step);
    if (!providerId || !model || model.includes("*")) continue;

    const prefix = `${providerId}/`;
    const modelId = model.startsWith(prefix) ? model.slice(prefix.length) : model;
    if (!isCheaperInferenceBatchVariant(providerId, modelId)) continue;

    const stepId =
      typeof step === "object" && step !== null && "id" in step && typeof step.id === "string"
        ? step.id
        : null;
    const key = JSON.stringify([stepId, model]);
    if (seen.has(key)) continue;
    seen.add(key);
    candidates.push({ providerId, modelId, member: { stepId, model, endpoint: "chat" } });
  }
  return candidates;
}

function unverifiedMembers(
  candidates: BatchCandidate[],
  isRoutableBatchId: IsRoutableBatchId
): BatchOnlyComboMember[] {
  return candidates
    .filter(({ providerId, modelId }) => !isRoutableBatchId(providerId, modelId))
    .map(({ member }) => member);
}

export function collectBatchOnlyComboMembers(
  combo: ComboLike,
  isRoutableBatchId: IsRoutableBatchId
): BatchOnlyComboMember[] {
  return unverifiedMembers(collectCandidates(combo), isRoutableBatchId);
}

export async function withBatchOnlyComboMembers<T extends ComboLike>(
  combos: readonly T[]
): Promise<Array<T & { batchOnlyMembers: BatchOnlyComboMember[] }>> {
  const candidates = combos.map(collectCandidates);
  const providers = new Set(
    candidates.flatMap((steps) => steps.map(({ providerId }) => providerId))
  );
  const routableIdsByProvider = new Map<string, Set<string>>();

  try {
    for (const providerId of providers) {
      const { models } = await getActiveSyncedCatalog(providerId);
      const routableIds = models
        .filter((model) => model.supportedInApi === true)
        .map(({ id }) => id);
      routableIdsByProvider.set(providerId, new Set(routableIds));
    }
  } catch (error) {
    console.warn("Error flagging batch-only combo members:", error);
    return combos.map((combo) => ({ ...combo, batchOnlyMembers: [] }));
  }

  return combos.map((combo, index) => ({
    ...combo,
    batchOnlyMembers: unverifiedMembers(
      candidates[index],
      (providerId, modelId) => routableIdsByProvider.get(providerId)?.has(modelId) === true
    ),
  }));
}
