import { getDbInstance } from "./core";
import { ensureApiKeyFallbackColumns } from "./apiKeyColumnFallbacks";
import { parseApiKeyUsageLimitFields } from "./apiKeyUsageLimitFields";
import { hasColumn } from "./schemaColumns";

interface UsageCostRow {
  storedCost: number | null;
  unmeteredRequests: number | null;
  unpricedUnitRequests: number | null;
  provider: string | null;
  model: string | null;
  serviceTier: string | null;
  promptTokens: number | null;
  completionTokens: number | null;
  cacheReadTokens: number | null;
  cacheCreationTokens: number | null;
  reasoningTokens: number | null;
  oldestTimestamp: string | null;
}

/** Read only the policy fields needed for spend gauges. */
export function getApiKeySpendLimitMetadata(nowMs: number) {
  const db = getDbInstance();
  ensureApiKeyFallbackColumns(db);
  const rows = db
    .prepare(
      `SELECT id, usage_limit_enabled, daily_usage_limit_usd, weekly_usage_limit_usd,
              five_hour_usage_limit_usd, expires_at
       FROM api_keys
       WHERE usage_limit_enabled = 1
         AND COALESCE(is_active, 1) <> 0
         AND COALESCE(is_banned, 0) <> 1
         AND NULLIF(TRIM(revoked_at), '') IS NULL
       ORDER BY id`
    )
    .all() as Array<Record<string, unknown> & { id: string; expires_at: string | null }>;

  return rows.flatMap((row) => {
    if (Date.parse(row.expires_at ?? "") <= nowMs) return [];
    const limits = parseApiKeyUsageLimitFields(row);
    if (
      !limits.dailyUsageLimitUsd &&
      !limits.weeklyUsageLimitUsd &&
      !limits.fiveHourUsageLimitUsd
    ) {
      return [];
    }
    return [{ id: row.id, ...limits }];
  });
}

/**
 * Search and rerank use the ledger for key limits. Successful requests with no
 * measured billing unit or cost can still be counted in usage analytics.
 * Groups without a stored cost also split on the per-request token vector: long-context
 * tiers and cache clipping are request-local, so the caller prices one request and
 * multiplies (#20153). Rows with a stored cost only add to storedCost, so they keep one
 * group per provider/model/tier.
 */
export function getApiKeySpendRows(apiKeyId: string, sinceIso: string): UsageCostRow[] {
  const db = getDbInstance();
  // Cloud bootstrap can omit the endpoint column added by filesystem migrations.
  const endpoint = hasColumn(db, "usage_history", "endpoint") ? "endpoint" : "NULL";
  return db
    .prepare(
      `
      SELECT
        LOWER(provider) as provider,
        LOWER(model) as model,
        COALESCE(NULLIF(service_tier, ''), 'standard') as serviceTier,
        COALESCE(SUM(COALESCE(provider_cost_usd, calculated_cost_usd)), 0) as storedCost,
        SUM(CASE WHEN billing_unit IS NOT NULL AND COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN 1 ELSE 0 END) as unpricedUnitRequests,
        COALESCE(SUM(CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN 1 ELSE 0 END), 0) as unmeteredRequests,
        COALESCE(SUM(CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_input ELSE 0 END), 0) as promptTokens,
        COALESCE(SUM(CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_output ELSE 0 END), 0) as completionTokens,
        COALESCE(SUM(CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_cache_read ELSE 0 END), 0) as cacheReadTokens,
        COALESCE(SUM(CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_cache_creation ELSE 0 END), 0) as cacheCreationTokens,
        COALESCE(SUM(CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_reasoning ELSE 0 END), 0) as reasoningTokens,
        MIN(timestamp) as oldestTimestamp
      FROM usage_history
      WHERE api_key_id = @apiKeyId
        AND timestamp >= @sinceIso
        AND COALESCE(${endpoint}, '') NOT IN ('/v1/search', '/v1/alpha/search', '/v1/rerank')
        AND (
          billing_unit IS NULL OR billing_unit != 'request'
          OR COALESCE(provider_cost_usd, calculated_cost_usd) IS NOT NULL
        )
        AND (success = 1 OR COALESCE(provider_cost_usd, calculated_cost_usd) IS NOT NULL)
      GROUP BY
        LOWER(provider),
        LOWER(model),
        serviceTier,
        CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN COALESCE(tokens_input, 0) END,
        CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN COALESCE(tokens_output, 0) END,
        CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN COALESCE(tokens_cache_read, 0) END,
        CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN COALESCE(tokens_cache_creation, 0) END,
        CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN COALESCE(tokens_reasoning, 0) END
    `
    )
    .all({ apiKeyId, sinceIso }) as UsageCostRow[];
}
