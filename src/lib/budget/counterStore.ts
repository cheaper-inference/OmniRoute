import type { BudgetPeriod } from "./types";

export interface CounterKey {
  subjectType: "key" | "group";
  subjectId: string;
  period: BudgetPeriod;
  windowStart: number;
}

export interface BudgetCounterStore {
  add(keys: CounterKey[], amountUsd: number): void;
  set(key: CounterKey, spentUsd: number): void;
  markUnpriced(keys: CounterKey[], atMs: number): void;
  read(key: CounterKey): { spentUsd: number; unpricedAt: number | null };
  prune(nowMs: number): number;
  deleteSubject(subjectType: "key" | "group", subjectId: string): number;
}
