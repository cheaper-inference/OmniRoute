import {
  computeFreeModelTotals,
  freeTypesInBucket,
  isCountingGated,
  type FreeModelBudget,
  type FreeModelTotals,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.data.ts";
import type { MergedEntry } from "@/lib/radar/applyFeed";
import type { FreeTierSummaryRow } from "@/shared/types/freeTierSummary";
import { compareStringsByCodeUnit } from "@/shared/utils/compareStringsByCodeUnit";

export type BudgetEntry = Omit<FreeTierSummaryRow, "inRelease" | "routable">;
type KnownBudgetEntry = MergedEntry & Pick<FreeModelBudget, "freeType">;

const HARD_STOP_BY_KEY = new Map(
  FREE_MODEL_BUDGETS.map((entry) => [
    `${entry.provider}:${entry.modelId}`,
    entry.hardStopGuaranteed,
  ])
);
const STEADY_MONTHLY = freeTypesInBucket("steady-monthly");

/** Project a recognized free-tier regime onto the summary's budget fields. */
export function toBudgetEntry(entry: KnownBudgetEntry): BudgetEntry {
  return {
    provider: entry.provider,
    modelId: entry.modelId,
    displayName: entry.displayName,
    monthlyTokens: entry.monthlyTokens,
    creditTokens: entry.creditTokens,
    freeType: entry.freeType,
    poolKey: entry.poolKey,
    tos: entry.tos,
    trainsOnPrompts: entry.trainsOnPrompts,
    eligibilityGate: entry.eligibilityGate,
    gates: entry.gates,
    // This guarantee is curated in the release catalog.
    hardStopGuaranteed: HARD_STOP_BY_KEY.get(`${entry.provider}:${entry.modelId}`),
    enabled: entry.enabled,
  };
}

export function hasKnownGates(
  entry: BudgetEntry
): entry is FreeModelBudget & { enabled?: boolean } {
  return entry.eligibilityGate !== "other" && !entry.gates?.includes("other");
}

/** Keep future gates out of the real and social totals while preserving their quotas in the summary. */
export function computeBudgetTotals(
  entries: BudgetEntry[] | undefined,
  excludeTosAvoid: boolean
): Omit<FreeModelTotals, "perModel"> & { perModel: BudgetEntry[] } {
  const knownEntries = entries?.filter(hasKnownGates);
  const totals = computeFreeModelTotals({ entries: knownEntries, excludeTosAvoid });
  if (!entries || knownEntries?.length === entries.length) return totals;

  const perModel = entries
    .filter((entry) => entry.enabled !== false && !(excludeTosAvoid && entry.tos === "avoid"))
    .sort((a, b) => b.monthlyTokens - a.monthlyTokens);
  const gated = perModel.filter(
    (entry) =>
      STEADY_MONTHLY.has(entry.freeType) && (!hasKnownGates(entry) || isCountingGated(entry))
  );
  // Use the same pool deduplication across all counting gates, including future gates.
  const gatedTotals = computeFreeModelTotals({
    entries: gated.map(({ gates: _gates, eligibilityGate: _eligibilityGate, ...entry }) => entry),
  });
  return {
    ...totals,
    gatedRecurringTokens: gatedTotals.steadyRecurringTokens,
    gatedProviders: [...new Set(gated.map((entry) => entry.provider))].sort(
      compareStringsByCodeUnit
    ),
    modelCount: perModel.length,
    perModel,
  };
}

export function toBudgetEntries(entries: MergedEntry[]): BudgetEntry[] {
  return entries
    .filter((entry): entry is KnownBudgetEntry => entry.freeType !== "other")
    .map(toBudgetEntry);
}
