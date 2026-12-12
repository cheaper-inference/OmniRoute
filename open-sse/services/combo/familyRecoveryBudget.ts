import { AsyncLocalStorage } from "node:async_hooks";
import { parseModel } from "../model.ts";
import { estimateCandidateCost } from "./candidateBudget.ts";
import { lookupBlendedCandidateCost } from "./candidateCost.ts";

export interface ComboFamilyBudget {
  readonly maxEstimatedCost: number;
  readonly estimatedInputTokens: number;
}

const budgetScope = new AsyncLocalStorage<ComboFamilyBudget>();

/** Bound inline model substitution to the same per-attempt estimate as the ordered targets. */
export function createComboFamilyBudget(
  cap: number | undefined,
  estimatedInputTokens: number,
  candidates: readonly { costPer1MTokens: number }[]
): ComboFamilyBudget | undefined {
  if (!cap || candidates.length === 0) return undefined;
  const lowestEstimate = candidates.reduce(
    (lowest, candidate) => Math.min(lowest, estimateCandidateCost(candidate, estimatedInputTokens)),
    Number.POSITIVE_INFINITY
  );
  return { maxEstimatedCost: Math.max(cap, lowestEstimate), estimatedInputTokens };
}

/** Both the combo quality loop and its downstream chat-core recovery share this request scope. */
export function withComboFamilyBudget<T>(
  budget: ComboFamilyBudget | undefined,
  dispatch: () => T
): T {
  return budget ? budgetScope.run(budget, dispatch) : dispatch();
}

export function getComboFamilyBudget(): ComboFamilyBudget | undefined {
  return budgetScope.getStore();
}

export async function isFamilyRecoveryWithinBudget(
  provider: string,
  candidate: string,
  budget: ComboFamilyBudget
): Promise<boolean> {
  const { getPricingForModel } = await import("@/lib/db/settings");
  const model = parseModel(candidate).model || candidate;
  const costPer1MTokens = await lookupBlendedCandidateCost(provider, model, async (id, modelId) => {
    const pricing = await getPricingForModel(id, modelId);
    const input = pricing?.input;
    return typeof input === "number" || (typeof input === "string" && input.trim())
      ? pricing
      : null;
  });
  // Unlike the original candidate pool, an implicit replacement cannot inherit an unknown price.
  return (
    costPer1MTokens !== null &&
    estimateCandidateCost({ costPer1MTokens }, budget.estimatedInputTokens) <=
      budget.maxEstimatedCost
  );
}
