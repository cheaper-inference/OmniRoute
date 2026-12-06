import { ApiError, readJson, errorKey, money } from "../teams/helpers";

export { ApiError, readJson, errorKey, money };

export type BudgetPeriod = "daily" | "weekly" | "monthly" | "total";
export type RuleKind = "per_member" | "pooled";
export type PersonStatus = "ok" | "near" | "blocked" | "exempt";
export type PeopleFilter = "all" | "override" | "expiring" | "near" | "blocked";
export type BudgetMode = "set" | "add" | "none" | "block";

export const PERIODS: BudgetPeriod[] = ["daily", "weekly", "monthly", "total"];
export const FILTERS: PeopleFilter[] = ["all", "override", "expiring", "near", "blocked"];
export const SEARCH_DEBOUNCE_MS = 300;

export interface GroupRule {
  id: string;
  scopeId: string;
  kind: RuleKind;
  period: BudgetPeriod;
  amountUsd: number | null;
  groupName: string;
  memberCount: number;
}
export interface Group {
  id: string;
  name: string;
  isActive: boolean;
  memberCount: number;
}
export interface PersonRow {
  keyId: string;
  keyName: string;
  upn: string | null;
  displayName: string | null;
  override: {
    id: string;
    amountUsd: number | null;
    period: BudgetPeriod;
    endsAt: string | null;
  } | null;
  /** Every live override rule id of the key. */
  overrideIds: string[];
  allowance: {
    amountUsd: number | null;
    period: BudgetPeriod;
    label: string;
    spentUsd: number;
  } | null;
  status: PersonStatus;
}
export interface Effective {
  keyId: string;
  allowances: Array<{
    period: BudgetPeriod;
    amountUsd: number;
    source: "override" | "group";
    label: string;
    spentUsd: number;
    remainingUsd: number;
    resetAtMs: number;
  }>;
  pools: Array<{
    label: string;
    period: BudgetPeriod;
    amountUsd: number;
    spentUsd: number;
    resetAtMs: number;
  }>;
  exempt: boolean;
  replaced: Array<{ label: string; period: BudgetPeriod; amountUsd: number }>;
  otherLimits: string[];
}

/** Name shown for a person: directory name, then key name. */
export function personName(row: Pick<PersonRow, "displayName" | "keyName" | "upn">): string {
  return row.displayName || row.keyName || row.upn || "";
}

/** Percentage of the budget used, clamped to 0-100. A zero budget counts as full. */
export function usagePercent(spent: number, limit: number | null): number {
  if (limit === null) return 0;
  if (limit <= 0) return 100;
  return Math.min(100, Math.max(0, (spent / limit) * 100));
}

export function statusKey(status: PersonStatus): string {
  return { ok: "statusOk", near: "statusNear", blocked: "statusBlocked", exempt: "statusExempt" }[
    status
  ];
}

export function statusVariant(status: PersonStatus): "success" | "warning" | "error" | "default" {
  return { ok: "success", near: "warning", blocked: "error", exempt: "default" }[status] as
    "success" | "warning" | "error" | "default";
}

/** What "Add $X to current" will store: the current amount (0 when none) plus the addition. */
export function addToCurrent(current: number | null, addition: number): number {
  return Math.round(((current ?? 0) + addition) * 1e6) / 1e6;
}

/** End of the chosen local day as an ISO string; "" or an invalid date gives null. */
export function endsAtFromDate(date: string): string | null {
  if (!date) return null;
  const d = new Date(`${date}T23:59:59`);
  return Number.isFinite(d.getTime()) ? d.toISOString() : null;
}

export interface PersonFormInput {
  mode: BudgetMode;
  amount: string;
  period: BudgetPeriod;
  endsAt: string;
}

/** i18n key of the first problem, or "" when the input is valid. */
export function validatePersonForm(input: PersonFormInput, now = Date.now()): string {
  if (input.mode === "set" || input.mode === "add") {
    const amount = Number(input.amount);
    if (input.amount.trim() === "" || !Number.isFinite(amount) || amount <= 0) {
      return "invalidAmount";
    }
  }
  if (input.mode !== "none" && input.endsAt) {
    const ends = endsAtFromDate(input.endsAt);
    if (ends === null || new Date(ends).getTime() <= now) return "invalidEndsAt";
  }
  return "";
}

/** Body for POST /api/budget-rules/overrides. "Block" is a budget of zero. */
export function buildOverrideBody(keyIds: string[], input: PersonFormInput) {
  if (input.mode === "none") return { keyIds, op: "exempt", period: "total" };
  const endsAt = endsAtFromDate(input.endsAt);
  const base = { keyIds, period: input.period, ...(endsAt ? { endsAt } : {}) };
  if (input.mode === "block") return { ...base, op: "set", amountUsd: 0 };
  return { ...base, op: input.mode, amountUsd: Number(input.amount) };
}
