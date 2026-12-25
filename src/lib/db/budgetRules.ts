import { randomUUID } from "node:crypto";
import { getDbInstance } from "./core";
import { ensureApiKeyFallbackColumns } from "./apiKeyColumnFallbacks";
import type { BudgetPeriod, BudgetRule, BudgetRuleKind } from "@/lib/budget/types";
import { invalidateBudgetPlans } from "@/lib/budget/planCache";

export class BudgetRuleError extends Error {
  code: "duplicate" | "invalid_ends_at" | "invalid_amount" | "not_found";
  constructor(code: "duplicate" | "invalid_ends_at" | "invalid_amount" | "not_found") {
    super(code);
    this.name = "BudgetRuleError";
    this.code = code;
  }
}

export interface UpsertBudgetRuleInput {
  scopeType: "group" | "key";
  scopeId: string;
  kind: BudgetRuleKind;
  period: BudgetPeriod;
  amountUsd: number | null;
  endsAt?: string | null;
}

type RuleRow = {
  id: string;
  scope_type: "group" | "key";
  scope_id: string;
  kind: BudgetRuleKind;
  period: BudgetPeriod;
  amount_usd: number | null;
  ends_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
};

function toRule(r: RuleRow): BudgetRule {
  return {
    id: r.id,
    scopeType: r.scope_type,
    scopeId: r.scope_id,
    kind: r.kind,
    period: r.period,
    amountUsd: r.amount_usd,
    endsAt: r.ends_at,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    createdBy: r.created_by,
  };
}

function normaliseEndsAt(endsAt: string | null | undefined): string | null {
  if (endsAt === null || endsAt === undefined || endsAt === "") return null;
  const ms = new Date(endsAt).getTime();
  if (!Number.isFinite(ms)) throw new BudgetRuleError("invalid_ends_at");
  return new Date(ms).toISOString();
}

function isUniqueViolation(err: unknown): boolean {
  return (
    String((err as { code?: unknown })?.code ?? "").startsWith("SQLITE_CONSTRAINT") &&
    /UNIQUE/i.test(String((err as Error)?.message ?? ""))
  );
}

export function getBudgetRule(id: string): BudgetRule | undefined {
  const row = getDbInstance().prepare("SELECT * FROM budget_rules WHERE id = ?").get(id) as
    RuleRow | undefined;
  return row ? toRule(row) : undefined;
}

export function upsertBudgetRule(
  input: UpsertBudgetRuleInput,
  createdBy: string | null
): BudgetRule {
  const endsAt = normaliseEndsAt(input.endsAt);
  if (
    input.scopeType === "group" &&
    !(
      typeof input.amountUsd === "number" &&
      Number.isFinite(input.amountUsd) &&
      input.amountUsd > 0
    )
  ) {
    throw new BudgetRuleError("invalid_amount");
  }
  const db = getDbInstance();
  const now = new Date().toISOString();
  const existing = db
    .prepare(
      "SELECT id FROM budget_rules WHERE scope_type = ? AND scope_id = ? AND kind = ? AND period = ?"
    )
    .get(input.scopeType, input.scopeId, input.kind, input.period) as { id: string } | undefined;
  if (existing) {
    db.prepare(
      "UPDATE budget_rules SET amount_usd = ?, ends_at = ?, updated_at = ? WHERE id = ?"
    ).run(input.amountUsd, endsAt, now, existing.id);
    invalidateBudgetPlans();
    return getBudgetRule(existing.id)!;
  }
  const id = randomUUID();
  db.prepare(
    `INSERT INTO budget_rules
       (id, scope_type, scope_id, kind, period, amount_usd, ends_at, created_at, updated_at, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    input.scopeType,
    input.scopeId,
    input.kind,
    input.period,
    input.amountUsd,
    endsAt,
    now,
    now,
    createdBy
  );
  invalidateBudgetPlans();
  return getBudgetRule(id)!;
}

export function updateBudgetRule(
  id: string,
  patch: { amountUsd?: number; period?: BudgetPeriod }
): BudgetRule {
  const db = getDbInstance();
  if (!getBudgetRule(id)) throw new BudgetRuleError("not_found");
  try {
    db.prepare(
      `UPDATE budget_rules
          SET amount_usd = COALESCE(?, amount_usd),
              period = COALESCE(?, period),
              updated_at = ?
        WHERE id = ?`
    ).run(patch.amountUsd ?? null, patch.period ?? null, new Date().toISOString(), id);
  } catch (err) {
    if (isUniqueViolation(err)) throw new BudgetRuleError("duplicate");
    throw err;
  }
  invalidateBudgetPlans();
  return getBudgetRule(id)!;
}

export function deleteBudgetRules(ids: string[], scope?: "key" | "group"): number {
  if (ids.length === 0) return 0;
  const db = getDbInstance();
  const marks = ids.map(() => "?").join(",");
  const scopeClause = scope ? " AND scope_type = ?" : "";
  const params: unknown[] = scope ? [...ids, scope] : ids;
  const changes = db
    .prepare(`DELETE FROM budget_rules WHERE id IN (${marks})${scopeClause}`)
    .run(...params).changes;
  invalidateBudgetPlans();
  return changes;
}

export function listGroupRules(): Array<BudgetRule & { groupName: string; memberCount: number }> {
  const rows = getDbInstance()
    .prepare(
      `SELECT r.*, g.name AS group_name,
              (SELECT COUNT(*) FROM key_group_members m WHERE m.group_id = g.id) AS member_count
         FROM budget_rules r
         JOIN key_groups g ON g.id = r.scope_id
        WHERE r.scope_type = 'group'
        ORDER BY g.name, r.kind, r.period`
    )
    .all() as Array<RuleRow & { group_name: string; member_count: number }>;
  return rows.map((r) => ({ ...toRule(r), groupName: r.group_name, memberCount: r.member_count }));
}

export function listGroupsWithMemberCount(): Array<{
  id: string;
  name: string;
  isActive: boolean;
  memberCount: number;
}> {
  const rows = getDbInstance()
    .prepare(
      `SELECT g.id, g.name, g.is_active,
              (SELECT COUNT(*) FROM key_group_members m WHERE m.group_id = g.id) AS member_count
         FROM key_groups g
        ORDER BY g.name`
    )
    .all() as Array<{ id: string; name: string; is_active: number; member_count: number }>;
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    isActive: Boolean(r.is_active),
    memberCount: r.member_count,
  }));
}

function liveOverride(rule: BudgetRule, nowMs: number): boolean {
  return rule.endsAt === null || new Date(rule.endsAt).getTime() > nowMs;
}

export function hasAnyBudgetRule(): boolean {
  return getDbInstance().prepare("SELECT 1 FROM budget_rules LIMIT 1").get() !== undefined;
}

export function getRuleRowsForKey(
  apiKeyId: string,
  nowMs: number
): { overrides: BudgetRule[]; groupRules: Array<BudgetRule & { groupName: string }> } {
  const db = getDbInstance();
  const overrides = (
    db
      .prepare("SELECT * FROM budget_rules WHERE scope_type = 'key' AND scope_id = ?")
      .all(apiKeyId) as RuleRow[]
  )
    .map(toRule)
    .filter((r) => liveOverride(r, nowMs));
  const groupRows = db
    .prepare(
      `SELECT r.*, g.name AS group_name
         FROM key_group_members m
         JOIN key_groups g ON g.id = m.group_id AND g.is_active = 1
         JOIN budget_rules r ON r.scope_type = 'group' AND r.scope_id = g.id
        WHERE m.key_id = ?`
    )
    .all(apiKeyId) as Array<RuleRow & { group_name: string }>;
  return {
    overrides,
    groupRules: groupRows.map((r) => ({ ...toRule(r), groupName: r.group_name })),
  };
}

export function listBudgetKeys(q: { search?: string }): Array<{
  keyId: string;
  keyName: string;
  source: string;
  upn: string | null;
  displayName: string | null;
}> {
  const params: unknown[] = [];
  let where = "k.revoked_at IS NULL AND k.is_active != 0";
  const term = q.search?.trim();
  if (term) {
    const like = `%${term.replace(/[\\%_]/g, "\\$&")}%`;
    where +=
      " AND (k.name LIKE ? ESCAPE '\\' OR s.upn LIKE ? ESCAPE '\\' OR s.display_name LIKE ? ESCAPE '\\')";
    params.push(like, like, like);
  }
  const db = getDbInstance();
  // api_keys.is_active is added lazily; make sure it exists before filtering on it.
  ensureApiKeyFallbackColumns(db as Parameters<typeof ensureApiKeyFallbackColumns>[0]);
  const rows = db
    .prepare(
      `SELECT k.id AS key_id, k.name AS key_name, k.source AS source, s.upn AS upn,
              s.display_name AS display_name
         FROM api_keys k
         LEFT JOIN sso_identities s ON s.api_key_id = k.id
        WHERE ${where}
        ORDER BY k.name`
    )
    .all(...params) as Array<{
    key_id: string;
    key_name: string;
    source: string;
    upn: string | null;
    display_name: string | null;
  }>;
  return rows.map((r) => ({
    keyId: r.key_id,
    keyName: r.key_name,
    source: r.source,
    upn: r.upn,
    displayName: r.display_name,
  }));
}

export function getOverrideRules(keyIds: string[], nowMs: number): Map<string, BudgetRule[]> {
  const out = new Map<string, BudgetRule[]>();
  if (keyIds.length === 0) return out;
  const marks = keyIds.map(() => "?").join(",");
  const rows = getDbInstance()
    .prepare(`SELECT * FROM budget_rules WHERE scope_type = 'key' AND scope_id IN (${marks})`)
    .all(...keyIds) as RuleRow[];
  for (const row of rows) {
    const rule = toRule(row);
    if (!liveOverride(rule, nowMs)) continue;
    const list = out.get(rule.scopeId) ?? [];
    list.push(rule);
    out.set(rule.scopeId, list);
  }
  return out;
}

export function listRulesForGroup(groupId: string): BudgetRule[] {
  return (
    getDbInstance()
      .prepare("SELECT * FROM budget_rules WHERE scope_type = 'group' AND scope_id = ?")
      .all(groupId) as RuleRow[]
  ).map(toRule);
}

export function getMemberKeyIds(groupId: string): string[] {
  return (
    getDbInstance()
      .prepare("SELECT key_id FROM key_group_members WHERE group_id = ?")
      .all(groupId) as Array<{ key_id: string }>
  ).map((r) => r.key_id);
}

export function deleteRulesForGroup(groupId: string): number {
  const changes = getDbInstance()
    .prepare("DELETE FROM budget_rules WHERE scope_type = 'group' AND scope_id = ?")
    .run(groupId).changes;
  invalidateBudgetPlans();
  return changes;
}

export function deleteOverridesForKey(apiKeyId: string): number {
  const changes = getDbInstance()
    .prepare("DELETE FROM budget_rules WHERE scope_type = 'key' AND scope_id = ?")
    .run(apiKeyId).changes;
  invalidateBudgetPlans();
  return changes;
}

/**
 * Removes a key's "no limit" (NULL amount) override rows, or all its numeric ones. "No limit"
 * and a numeric personal budget contradict each other, so writing one removes the other.
 */
export function deleteKeyOverridesOfType(apiKeyId: string, type: "exempt" | "numeric"): number {
  const amountClause = type === "exempt" ? "amount_usd IS NULL" : "amount_usd IS NOT NULL";
  const changes = getDbInstance()
    .prepare(
      `DELETE FROM budget_rules WHERE scope_type = 'key' AND scope_id = ? AND ${amountClause}`
    )
    .run(apiKeyId).changes;
  if (changes > 0) invalidateBudgetPlans();
  return changes;
}

export function getExistingKeyIds(ids: string[]): Set<string> {
  const out = new Set<string>();
  const db = getDbInstance();
  for (let i = 0; i < ids.length; i += 500) {
    const chunk = ids.slice(i, i + 500);
    const marks = chunk.map(() => "?").join(",");
    const rows = db
      .prepare(`SELECT id FROM api_keys WHERE id IN (${marks})`)
      .all(...chunk) as Array<{ id: string }>;
    for (const r of rows) out.add(r.id);
  }
  return out;
}

export function groupExists(groupId: string): boolean {
  return (
    getDbInstance().prepare("SELECT 1 FROM key_groups WHERE id = ?").get(groupId) !== undefined
  );
}

export function keyUsageLimitEnabled(apiKeyId: string): boolean {
  const db = getDbInstance();
  ensureApiKeyFallbackColumns(db as Parameters<typeof ensureApiKeyFallbackColumns>[0]);
  const row = db
    .prepare("SELECT usage_limit_enabled AS v FROM api_keys WHERE id = ?")
    .get(apiKeyId) as { v: number | null } | undefined;
  return Number(row?.v ?? 0) === 1;
}

export function runInBudgetTransaction<T>(fn: () => T): T {
  return getDbInstance().transaction(fn)();
}
