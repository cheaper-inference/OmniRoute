import { AsyncLocalStorage } from "node:async_hooks";
import { parseModel } from "../model.ts";
import { estimateCandidateCost } from "./candidateBudget.ts";
import { lookupBlendedCandidateCost, type PricingLookup } from "./candidateCost.ts";

export interface ComboFamilyBudget {
  readonly maxEstimatedCost: number;
  readonly estimatedInputTokens: number;
  /** Price source the dispatcher injects; open-sse does not read src/lib/db itself. */
  readonly getPricing?: PricingLookup;
}

const budgetScope = new AsyncLocalStorage<{
  budget?: ComboFamilyBudget;
  comboOwnsContextFallback: boolean;
}>();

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
  dispatch: () => T,
  getPricing?: PricingLookup,
  comboOwnsContextFallback = false
): T {
  if (!budget && !comboOwnsContextFallback) return dispatch();
  return budgetScope.run(
    { budget: budget && getPricing ? { ...budget, getPricing } : budget, comboOwnsContextFallback },
    dispatch
  );
}

export function getComboFamilyBudget(): ComboFamilyBudget | undefined {
  return budgetScope.getStore()?.budget;
}

export function comboOwnsContextOverflowFallback(): boolean {
  return budgetScope.getStore()?.comboOwnsContextFallback === true;
}

export async function isFamilyRecoveryWithinBudget(
  provider: string,
  candidate: string,
  budget: ComboFamilyBudget
): Promise<boolean> {
  const { getPricing } = budget;
  // Without an injected price source the sibling has no established price.
  if (!getPricing) return false;
  const model = parseModel(candidate).model || candidate;
  const costPer1MTokens = await lookupBlendedCandidateCost(provider, model, async (id, modelId) => {
    const pricing = await getPricing(id, modelId);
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
