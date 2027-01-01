export type BudgetPeriod = "daily" | "weekly" | "monthly" | "total";
export type BudgetRuleKind = "per_member" | "pooled";

export interface BudgetRule {
  id: string;
  scopeType: "group" | "key";
  scopeId: string;
  kind: BudgetRuleKind;
  period: BudgetPeriod;
  amountUsd: number | null;
  endsAt: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string | null;
}

export interface AllowanceLimit {
  period: BudgetPeriod;
  amountUsd: number;
  source: "override" | "group";
  ruleId: string;
  label: string;
  updatedAtMs: number;
}

export interface PoolLimit {
  groupId: string;
  label: string;
  period: BudgetPeriod;
  amountUsd: number;
  ruleId: string;
}

export interface BudgetPlan {
  allowances: AllowanceLimit[];
  pools: PoolLimit[];
  trackedPeriods: BudgetPeriod[];
  exempt: boolean;
  hasRules: boolean;
  expiresAtMs: number | null;
}

export interface BudgetVerdict {
  allowed: boolean;
  reason: "allowance_exceeded" | "pool_exceeded" | "unpriced_usage" | "budget_unavailable" | null;
  limit: AllowanceLimit | PoolLimit | null;
  spentUsd: number;
  resetAtMs: number | null;
}
