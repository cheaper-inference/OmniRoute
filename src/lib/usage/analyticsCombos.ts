import type { ComboForecastUsageRow } from "../db/comboForecast";
import { roundCost } from "./analyticsPricing";

/** Requests, tokens and cost of each combo, most expensive first. */
export function buildComboUsage(rows: ComboForecastUsageRow[], rowCost: (row: object) => number) {
  const totals = new Map<
    string,
    { requests: number; promptTokens: number; completionTokens: number; cost: number }
  >();
  for (const row of rows) {
    const total = totals.get(row.comboName) ?? {
      requests: 0,
      promptTokens: 0,
      completionTokens: 0,
      cost: 0,
    };
    total.requests += row.requests;
    total.promptTokens += row.inputTokens;
    total.completionTokens += row.outputTokens;
    total.cost += rowCost({
      ...row,
      promptTokens: row.inputTokens,
      completionTokens: row.outputTokens,
    });
    totals.set(row.comboName, total);
  }
  return Array.from(totals, ([combo, total]) => ({
    combo,
    ...total,
    totalTokens: total.promptTokens + total.completionTokens,
    cost: roundCost(total.cost),
  })).sort((left, right) => right.cost - left.cost);
}
