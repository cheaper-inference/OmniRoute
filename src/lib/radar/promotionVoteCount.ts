import type { PromotionFeedbackKind } from "./promotionsSchema";

export type PromotionVoteCounts = Record<PromotionFeedbackKind, number>;

export type SavedPromotionVote = {
  kind: PromotionFeedbackKind;
  since: string | null;
};

export function applyPromotionVoteCount(
  counts: PromotionVoteCounts,
  kind: PromotionFeedbackKind,
  since: string,
  previousVote: SavedPromotionVote | null
): PromotionVoteCounts {
  const previousKind = previousVote?.since === since ? previousVote.kind : null;
  if (previousKind === kind) return counts;

  const next = { ...counts, [kind]: counts[kind] + 1 };
  if (previousKind) next[previousKind] = Math.max(0, counts[previousKind] - 1);
  return next;
}
