import { buildFamilyCandidateFilter, type ModelFamily } from "../autoCombo/modelFamily.ts";
import { getResolvedModelCapabilities } from "../modelCapabilities.ts";
import { dedupeTargetsByExecutionKey } from "./comboData.ts";
import {
  deriveRequestCompatibilityRequirements,
  isVisionIncompatibleTarget,
} from "./comboStructure.ts";
import { evaluateContextLimit } from "./contextOverrideGate.ts";
import { preferSessionAccountTarget } from "./sessionAccountContinuity.ts";
import type { ComboLike, ComboRelayOptions, ResolvedComboTarget } from "./types.ts";

type FamilyRequest = {
  body: Record<string, unknown>;
  /** The targets the usual order may start with, as the route lists them. */
  primaryTierKeys: ReadonlySet<string> | undefined;
  lookupConnectionId: ComboRelayOptions["lookupSessionAffinityConnectionId"];
};

/** 2 for the same account, 1 for another account of the same provider, 0 for another provider. */
function closeness(target: ResolvedComboTarget, other: ResolvedComboTarget): number {
  if (target.provider !== other.provider) return 0;
  return target.connectionId === other.connectionId ? 2 : 1;
}

/**
 * Whether a target can move up for this request. The quota cutoff and the request check only put
 * the others at the end of the usual order, so nothing here brings them back.
 */
function movableFor({ body, primaryTierKeys }: FamilyRequest) {
  const requirements = deriveRequestCompatibilityRequirements(body);
  return (target: ResolvedComboTarget): boolean => {
    const { executionKey, provider, modelStr: model } = target;
    if (!primaryTierKeys?.has(executionKey)) return false;
    if (isVisionIncompatibleTarget(target, requirements)) return false;
    const capabilities = getResolvedModelCapabilities({ provider, model });
    return evaluateContextLimit(capabilities, requirements, model) !== false;
  };
}

/**
 * The family's targets that can start this request, from the first to try to the last.
 * The usual order gives only the account. It ranks the models of an account by how fast they have
 * been, which changes from one turn to the next, so the model comes from the list of the route: a
 * conversation keeps its model and its prompt cache.
 */
function startingTargets(
  family: ModelFamily,
  targets: ResolvedComboTarget[],
  primaryTierKeys: FamilyRequest["primaryTierKeys"],
  canMove: (target: ResolvedComboTarget) => boolean
): ResolvedComboTarget[] {
  const isInFamily = buildFamilyCandidateFilter(family);
  const listed = new Map([...(primaryTierKeys ?? [])].map((key, index) => [key, index]));
  const usable = dedupeTargetsByExecutionKey(targets).filter(
    (target) => isInFamily({ provider: target.provider, model: target.modelStr }) && canMove(target)
  );
  const closestTo =
    (other: ResolvedComboTarget) => (a: ResolvedComboTarget, b: ResolvedComboTarget) =>
      closeness(b, other) - closeness(a, other);
  const [start] = usable.toSorted(closestTo(targets[0]));
  return usable
    .sort((a, b) => (listed.get(a.executionKey) ?? 0) - (listed.get(b.executionKey) ?? 0))
    .sort(closestTo(start));
}

/**
 * Puts the model family an `auto` route prefers (`autoConfig.preferFamily`) before the usual order.
 * It gets two tries, the second on another account if there is one. Three equal refusals in a row
 * end a combo, so the next target is from another provider.
 */
export async function placeFamilyFirst(
  combo: ComboLike,
  targets: ResolvedComboTarget[],
  request: FamilyRequest
): Promise<ResolvedComboTarget[]> {
  const family = combo.autoConfig?.preferFamily as ModelFamily | undefined;
  if (!family) return targets;
  const { primaryTierKeys, lookupConnectionId } = request;
  const canMove = movableFor(request);
  const [first, ...others] = await preferSessionAccountTarget(
    startingTargets(family, targets, primaryTierKeys, canMove),
    primaryTierKeys,
    lookupConnectionId
  );
  if (!first) return targets;
  const second = others.find((target) => target.connectionId !== first.connectionId) ?? others[0];
  const tried = [first.provider, second?.provider];
  const next = targets.find((target) => !tried.includes(target.provider) && canMove(target));
  return [...new Set([first, second, next, ...targets])].filter((target) => target !== undefined);
}
