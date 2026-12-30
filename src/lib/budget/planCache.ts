import { getProcessStore } from "@/shared/utils/processSingleton";
import type { BudgetPlan } from "./types";

// Imports only processSingleton so the DB layer can invalidate without an import cycle.
const TTL_MS = 30_000;
const MAX_ENTRIES = 5000;

interface Entry {
  plan: BudgetPlan;
  cachedAtMs: number;
}

const plans = getProcessStore("budgetPlanCache", () => new Map<string, Entry>());

export function getCachedPlan(apiKeyId: string, nowMs: number): BudgetPlan | undefined {
  const entry = plans.get(apiKeyId);
  if (!entry) return undefined;
  const { plan, cachedAtMs } = entry;
  if (nowMs - cachedAtMs >= TTL_MS || (plan.expiresAtMs !== null && nowMs >= plan.expiresAtMs)) {
    plans.delete(apiKeyId);
    return undefined;
  }
  return plan;
}

export function setCachedPlan(apiKeyId: string, plan: BudgetPlan, nowMs: number): void {
  plans.delete(apiKeyId);
  while (plans.size >= MAX_ENTRIES) {
    const oldest = plans.keys().next();
    if (oldest.done) break;
    plans.delete(oldest.value);
  }
  plans.set(apiKeyId, { plan, cachedAtMs: nowMs });
}

interface HasRulesEntry {
  value: boolean;
  cachedAtMs: number;
}

const hasRulesState = getProcessStore("budgetHasRulesCache", () => ({
  entry: null as HasRulesEntry | null,
}));

export function getCachedHasRules(nowMs: number): boolean | undefined {
  const entry = hasRulesState.entry;
  if (!entry) return undefined;
  if (nowMs - entry.cachedAtMs >= TTL_MS) {
    hasRulesState.entry = null;
    return undefined;
  }
  return entry.value;
}

export function setCachedHasRules(value: boolean, nowMs: number): void {
  hasRulesState.entry = { value, cachedAtMs: nowMs };
}

export function invalidateBudgetPlans(): void {
  plans.clear();
  hasRulesState.entry = null;
}
