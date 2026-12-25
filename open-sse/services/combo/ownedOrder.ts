/**
 * Keeps the order across models that a router strategy decided (`RoutingDecision.ownedOrder`),
 * whatever the later combo stages do to it. Those stages still order the accounts and models
 * inside one group.
 */
import { firstAccountPreferenceTier, type AccountPreferences } from "./accountPreferences.ts";
import { selectFittingTargets } from "./comboStructure.ts";
import type { CompatFilterOptions } from "./outputLimitPolicy.ts";
import type { ResolvedComboTarget } from "./types.ts";

/** Execution key → place in the order; targets with the same rank belong together. */
export type OwnedRank = ReadonlyMap<string, number>;

const LAST = Number.MAX_SAFE_INTEGER;

/**
 * The execution keys of the targets that can't take this request, by the compatibility filter's
 * own check. None when no candidate can: then every one is offered.
 */
export function unfitKeys(
  targets: ResolvedComboTarget[],
  candidates: { executionKey: string }[],
  body: Record<string, unknown>,
  options: CompatFilterOptions
): ReadonlySet<string> {
  const fitting = new Set(
    selectFittingTargets(targets, body, options).map(({ executionKey }) => executionKey)
  );
  if (!candidates.some(({ executionKey }) => fitting.has(executionKey))) return new Set();
  return new Set(
    targets.map(({ executionKey }) => executionKey).filter((key) => !fitting.has(key))
  );
}

/**
 * The groups in order, then head targets in no group, then the fallback tail, then penalised
 * accounts, then targets that can't take the request. A target in both `head` and `tail` counts
 * as head.
 */
export function rankOwnedOrder(args: {
  head: ResolvedComboTarget[];
  tail: ResolvedComboTarget[];
  penalised: ReadonlySet<string>;
  unfit: ReadonlySet<string>;
  ownedOrder: string[][];
}): OwnedRank {
  const { head, tail, penalised, unfit, ownedOrder } = args;
  const ungrouped = ownedOrder.length;
  const groups = new Map(
    ownedOrder.flatMap((models, index) => models.map((modelStr) => [modelStr, index] as const))
  );
  const rank = new Map<string, number>();
  for (const { executionKey } of tail) rank.set(executionKey, ungrouped + 1);
  for (const { executionKey, modelStr } of head) {
    rank.set(executionKey, groups.get(modelStr) ?? ungrouped);
  }
  for (const executionKey of penalised) rank.set(executionKey, ungrouped + 2);
  for (const executionKey of unfit) rank.set(executionKey, ungrouped + 3);
  return rank;
}

/** A later stage can bind a target to an account, as `<key>@<connection>`. */
function rankOf(executionKey: string, rank: OwnedRank): number {
  for (let end = executionKey.length; end > 0; end = executionKey.lastIndexOf("@", end - 1)) {
    const own = rank.get(executionKey.slice(0, end));
    if (own !== undefined) return own;
  }
  return LAST;
}

/**
 * Stable. Binding the unpinned tail to its accounts repeats targets the head already has; a
 * repeat goes last, so a failed account isn't tried again before the next model.
 */
export function applyOwnedOrder(
  targets: ResolvedComboTarget[],
  rank: OwnedRank | undefined
): ResolvedComboTarget[] {
  if (!rank) return targets;
  const seen = new Set<string>();
  return targets
    .map((target) => {
      const repeated = seen.has(target.executionKey);
      seen.add(target.executionKey);
      return { target, rank: repeated ? LAST : rankOf(target.executionKey, rank) };
    })
    .sort((a, b) => a.rank - b.rank)
    .map(({ target }) => target);
}

/**
 * The accounts each model may be served by first. A strategy that owns the order ranks models of
 * every account tier, so the tier is per model instead of one for the whole pool.
 */
export function firstTierPerModel<T extends { modelStr: string; connectionId?: string | null }>(
  candidates: T[],
  prefs: AccountPreferences
): T[] {
  const models = [...new Set(candidates.map(({ modelStr }) => modelStr))];
  return models.flatMap((model) =>
    firstAccountPreferenceTier(
      candidates.filter(({ modelStr }) => modelStr === model),
      prefs
    )
  );
}
