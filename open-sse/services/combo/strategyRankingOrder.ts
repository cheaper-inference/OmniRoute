/**
 * #20624: an explicit router strategy that ranks the whole pool (latency) only returned
 * its winner, so the fallback tail after it kept the weighted cost/quota order and a
 * failure of the fastest model could fall back to the slowest one. When the strategy
 * exposes its full ranking, the tail follows it.
 */
import { parseModel } from "../model.ts";

interface RankableTarget {
  provider: string;
  modelStr: string;
}

export interface StrategyRankingEntry {
  provider: string;
  model: string;
}

const modelKey = (provider: string, model: string): string => `${provider}\u0000${model}`;

const targetModelKey = (target: RankableTarget): string =>
  modelKey(target.provider, parseModel(target.modelStr).model || target.modelStr);

/**
 * Stable re-sort of `targets` by the best position of their provider/model in `ranking`.
 * Accounts of one model keep their relative order, models the ranking does not list keep
 * their order after the ranked ones, and without a ranking the input order is kept.
 */
export function orderByStrategyRanking<T extends RankableTarget>(
  targets: readonly T[],
  ranking: readonly StrategyRankingEntry[] | undefined
): T[] {
  if (!ranking || ranking.length === 0) return [...targets];
  const position = new Map<string, number>();
  ranking.forEach((entry, index) => {
    const key = modelKey(entry.provider, entry.model);
    if (!position.has(key)) position.set(key, index);
  });
  return targets
    .map((target, index) => ({
      target,
      index,
      rank: position.get(targetModelKey(target)) ?? Number.POSITIVE_INFINITY,
    }))
    .sort((a, b) => (a.rank === b.rank ? a.index - b.index : a.rank - b.rank))
    .map((entry) => entry.target);
}
