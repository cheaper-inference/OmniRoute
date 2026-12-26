import type { BudgetPeriod } from "./types";

// UTC window maths mirroring getBudgetWindow (src/domain/costRules.ts); weeks start on Monday.
// Kept standalone so this module has no DB or domain imports.
function utc(year: number, month: number, day: number): number {
  return Date.UTC(year, month, day);
}

export function windowStartMs(period: BudgetPeriod, nowMs: number): number {
  if (period === "total") return 0;
  const d = new Date(nowMs);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth();
  const day = d.getUTCDate();
  if (period === "weekly") return utc(y, m, day - ((d.getUTCDay() + 6) % 7));
  if (period === "monthly") return utc(y, m, 1);
  return utc(y, m, day);
}

export function windowResetMs(period: BudgetPeriod, nowMs: number): number | null {
  if (period === "total") return null;
  const d = new Date(nowMs);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth();
  const day = d.getUTCDate();
  if (period === "weekly") return utc(y, m, day - ((d.getUTCDay() + 6) % 7) + 7);
  if (period === "monthly") return utc(y, m + 1, 1);
  return utc(y, m, day + 1);
}
