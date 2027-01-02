import type { BudgetPeriod } from "./types";

// UTC window maths mirroring getBudgetWindow (src/domain/costRules.ts); weeks start on Monday.
// Kept standalone so this module has no DB or domain imports.
function windowBoundaryMs(
  period: Exclude<BudgetPeriod, "total">,
  nowMs: number,
  offset: 0 | 1
): number {
  const d = new Date(nowMs);
  const year = d.getUTCFullYear();
  const month = d.getUTCMonth();
  if (period === "monthly") return Date.UTC(year, month + offset, 1);
  const day = d.getUTCDate();
  if (period === "weekly") {
    const monday = day - ((d.getUTCDay() + 6) % 7);
    return Date.UTC(year, month, monday + 7 * offset);
  }
  return Date.UTC(year, month, day + offset);
}

export function windowStartMs(period: BudgetPeriod, nowMs: number): number {
  return period === "total" ? 0 : windowBoundaryMs(period, nowMs, 0);
}

export function windowResetMs(period: BudgetPeriod, nowMs: number): number | null {
  return period === "total" ? null : windowBoundaryMs(period, nowMs, 1);
}
