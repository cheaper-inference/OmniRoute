import { getDbInstance } from "../db/core";
import { resolveCallLogRetentionDays } from "./callLogRetention";
import {
  buildExcludeCategoriesSqlCondition,
  buildHideInternalSqlCondition,
} from "./callLogs/classification";
import type { CallLogCategory } from "@/shared/utils/callLogCategories";

export const RESOLVED_ACCOUNT_SQL =
  "COALESCE(NULLIF(pc.name, ''), NULLIF(pc.email, ''), cl.account)";

export const CALL_LOG_ACCOUNT_JOIN =
  "LEFT JOIN provider_connections pc ON pc.id = cl.connection_id";

/**
 * Pushes a `column LIKE %value%` condition (mirrors the correlationId/sessionTag substring-match
 * precedent). Extracted so getCallLogs stays under the max-lines-per-function ratchet — #8249.
 */
function pushLikeFilter(
  conditions: string[],
  params: Record<string, unknown>,
  column: string,
  paramKey: string,
  value: unknown
) {
  if (!value) return;
  conditions.push(`cl.${column} LIKE @${paramKey}`);
  params[paramKey] = `%${value}%`;
}

/**
 * Pushes a `column = value` condition. Unlike the substring filters it can seek an index
 * (idx_cl_correlation_id for the exact correlation id).
 */
function pushEqualsFilter(
  conditions: string[],
  params: Record<string, unknown>,
  column: string,
  paramKey: string,
  value: unknown
) {
  if (!value) return;
  conditions.push(`cl.${column} = @${paramKey}`);
  params[paramKey] = String(value);
}

export type CallLogFilter = {
  status?: string | number;
  model?: string;
  provider?: string;
  account?: string;
  connectionId?: string;
  apiKey?: string;
  correlationId?: string;
  /** Equality match that can seek idx_cl_correlation_id (the substring filter cannot). */
  correlationIdExact?: string;
  sessionTag?: string;
  combo?: string | boolean;
  excludeTests?: boolean;
  hideInternal?: boolean;
  excludeCategories?: CallLogCategory[];
  since?: string | Date;
  until?: string | Date;
  search?: string;
  limit?: number;
  offset?: number;
};

function appendStatusFilter(
  conditions: string[],
  params: Record<string, unknown>,
  status: CallLogFilter["status"]
) {
  if (!status) return;
  if (status === "error") {
    conditions.push(
      "(cl.status >= 400 OR (cl.error_summary IS NOT NULL AND (cl.request_type IS NULL OR cl.request_type <> 'upstream_http_attempt' OR cl.error_summary <> 'No HTTP response observed')) OR (cl.request_type = 'upstream_http_attempt' AND cl.status = 0 AND cl.error_summary IS NULL))"
    );
  } else if (status === "ok") {
    conditions.push("cl.status >= 200 AND cl.status < 300");
  } else {
    const statusCode = Number.parseInt(String(status), 10);
    if (!Number.isNaN(statusCode)) {
      conditions.push("cl.status = @statusCode");
      params.statusCode = statusCode;
    }
  }
}

/**
 * /dashboard/logs persistent visibility filters. Both are static NULL-safe predicates
 * from ./callLogs/classification — no user input reaches SQL.
 */
function visibilityConditions(filter: CallLogFilter): string[] {
  const conditions: string[] = [];
  if (filter.hideInternal === true) {
    conditions.push(buildHideInternalSqlCondition());
  }
  const excludeCategoriesSql = buildExcludeCategoriesSqlCondition(filter.excludeCategories);
  if (excludeCategoriesSql) {
    conditions.push(excludeCategoriesSql);
  }
  return conditions;
}

export function buildCallLogFilterSql(filter: CallLogFilter) {
  const conditions: string[] = [];
  const params: Record<string, unknown> = {};

  appendStatusFilter(conditions, params, filter.status);

  if (filter.model) {
    conditions.push("(cl.model LIKE @modelQ OR cl.requested_model LIKE @modelQ)");
    params.modelQ = `%${filter.model}%`;
  }
  if (filter.provider) {
    conditions.push("cl.provider LIKE @providerQ");
    params.providerQ = `%${filter.provider}%`;
  }
  if (filter.account) {
    conditions.push(`(cl.account LIKE @accountQ OR ${RESOLVED_ACCOUNT_SQL} LIKE @accountQ)`);
    params.accountQ = `%${filter.account}%`;
  }
  if (filter.connectionId) {
    conditions.push("cl.connection_id = @connectionId");
    params.connectionId = filter.connectionId;
  }
  if (filter.apiKey) {
    conditions.push("(cl.api_key_name LIKE @apiKeyQ OR cl.api_key_id LIKE @apiKeyQ)");
    params.apiKeyQ = `%${filter.apiKey}%`;
  }
  pushLikeFilter(conditions, params, "correlation_id", "correlationId", filter.correlationId);
  pushEqualsFilter(
    conditions,
    params,
    "correlation_id",
    "correlationIdExact",
    filter.correlationIdExact
  );
  pushLikeFilter(conditions, params, "session_tag", "sessionTag", filter.sessionTag);
  if (filter.combo) {
    conditions.push("cl.combo_name IS NOT NULL");
  }
  if (filter.excludeTests) {
    // Home "Recent Requests" is an allowlist of real provider inference, not a
    // blacklist of known backend log types. Persisted provider requests enter via
    // the public gateway namespaces (/v1/* or /api/v1/*); internal management work
    // (connection tests, model sync, and future /api/providers/* jobs) does not.
    // Apply this before LIMIT so backend rows can never displace real traffic.
    conditions.push(`(cl.path LIKE '/v1/%' OR cl.path LIKE '/api/v1/%')`);
  }
  conditions.push(...visibilityConditions(filter));
  if (filter.since) {
    conditions.push("cl.timestamp >= @since");
    params.since = filter.since instanceof Date ? filter.since.toISOString() : String(filter.since);
  }
  if (filter.until) {
    conditions.push("cl.timestamp <= @until");
    params.until = filter.until instanceof Date ? filter.until.toISOString() : String(filter.until);
  }
  if (filter.search) {
    conditions.push(`(
      cl.model LIKE @searchQ OR cl.path LIKE @searchQ OR cl.account LIKE @searchQ OR
      ${RESOLVED_ACCOUNT_SQL} LIKE @searchQ OR
      cl.requested_model LIKE @searchQ OR cl.provider LIKE @searchQ OR
      cl.api_key_name LIKE @searchQ OR cl.api_key_id LIKE @searchQ OR
      cl.combo_name LIKE @searchQ OR CAST(cl.status AS TEXT) LIKE @searchQ
      OR cl.combo_step_id LIKE @searchQ OR cl.combo_execution_key LIKE @searchQ
      OR cl.error_summary LIKE @searchQ
      OR cl.correlation_id LIKE @searchQ
    )`);
    params.searchQ = `%${filter.search}%`;
  }

  return { where: conditions.length ? `WHERE ${conditions.join(" AND ")}` : "", params };
}

export type CallLogTotals = {
  count: number;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  durationMs: number;
  averageDurationMs: number | null;
  averageTtftMs: number | null;
  buyerCostMicro: number;
  buyerCostCount: number;
  /** Days a request stays in `call_logs`; usage and cost totals elsewhere can go further back. */
  retentionDays: number;
};

/** Aggregate persisted summaries across the same filter as the page query. */
export function getCallLogTotals(filter: CallLogFilter): CallLogTotals {
  const { where, params } = buildCallLogFilterSql(filter);
  const totals = getDbInstance()
    .prepare(
      `SELECT COUNT(*) AS count,
        TOTAL(cl.tokens_in) AS inputTokens,
        TOTAL(cl.tokens_out) AS outputTokens,
        TOTAL(cl.tokens_cache_read) AS cacheReadTokens,
        TOTAL(cl.tokens_cache_creation) AS cacheWriteTokens,
        TOTAL(cl.duration) AS durationMs,
        AVG(cl.duration) AS averageDurationMs,
        AVG(cl.ttft_ms) AS averageTtftMs,
        TOTAL(cl.buyer_cost_micro) AS buyerCostMicro,
        COUNT(cl.buyer_cost_micro) AS buyerCostCount
      FROM call_logs cl
      ${filter.account || filter.search ? CALL_LOG_ACCOUNT_JOIN : ""}
      ${where}`
    )
    .get(params) as Omit<CallLogTotals, "retentionDays">;
  return { ...totals, retentionDays: resolveCallLogRetentionDays() };
}

/**
 * Persisted rows that match every other filter but are hidden by `hideInternal` /
 * `excludeCategories`. `undefined`, without a query, when neither is active.
 */
export function getHiddenCallLogCount(filter: CallLogFilter): number | undefined {
  const visible = visibilityConditions(filter);
  if (visible.length === 0) return undefined;
  const { where, params } = buildCallLogFilterSql({
    ...filter,
    hideInternal: false,
    excludeCategories: undefined,
  });
  // The visibility predicates are NULL-safe, so NOT is their exact complement.
  const hidden = `NOT (${visible.join(" AND ")})`;
  const row = getDbInstance()
    .prepare(
      `SELECT COUNT(*) AS count
      FROM call_logs cl
      ${filter.account || filter.search ? CALL_LOG_ACCOUNT_JOIN : ""}
      ${where ? `${where} AND ${hidden}` : `WHERE ${hidden}`}`
    )
    .get(params) as { count: number };
  return row.count;
}
