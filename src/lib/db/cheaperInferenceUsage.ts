import type { SqliteAdapter } from "./adapters/types";
import type { calculateCostDetailed } from "../usage/costCalculator";

export interface UsageRow {
  provider: string;
  model: string;
  requests: number;
  /** Includes cache reads and writes, as in usage_history. */
  inputTokens: number;
  outputTokens: number;
  cachedTokens: number;
  cacheWriteTokens: number;
  maxInputTokens: number;
  maxOutputTokens?: number;
  maxTotalTokens?: number;
  currentCost: number;
  reason?: string;
  comparisonOnly?: string;
}

interface UsageSource {
  db: Pick<SqliteAdapter, "prepare">;
  since: string;
  until: string;
  rawCutoff: string;
  isFlatRateProvider: (provider: string) => boolean;
  calculateCostDetailed: typeof calculateCostDetailed;
}

type Counters = Omit<UsageRow, "currentCost" | "reason" | "comparisonOnly">;

type Group = Counters & {
  storedCost: number | null;
  reasoning: number;
  rawOutput: number;
  exclusion: string | null;
  comparison: string | null;
};

// As in costCalculator, reasoning is normally included in output. A larger
// reasoning count is a separate bucket, so add it before computing maxima.
const OUTPUT = `(COALESCE(u.tokens_output, 0) + CASE WHEN u.tokens_reasoning > u.tokens_output
      THEN u.tokens_reasoning ELSE 0 END)`;

// Classify individual attempts before aggregation. Keep rows with no stored
// cost separate so missing local pricing cannot erase the rest of a model.
// usage_history records the resolved provider, not the original routing intent.
const GROUPS = `
  SELECT COALESCE(u.provider, '') AS provider, COALESCE(u.model, '') AS model,
    COUNT(*) AS requests, COALESCE(SUM(u.tokens_input), 0) AS inputTokens,
    COALESCE(MAX(u.tokens_input), 0) AS maxInputTokens,
    SUM(${OUTPUT}) AS outputTokens,
    MAX(${OUTPUT}) AS maxOutputTokens,
    MAX(COALESCE(u.tokens_input, 0) + ${OUTPUT}) AS maxTotalTokens,
    MAX(COALESCE(u.tokens_reasoning, 0)) AS reasoning,
    MAX(COALESCE(u.tokens_output, 0)) AS rawOutput,
    SUM(COALESCE(u.tokens_cache_read, 0)) AS cachedTokens,
    SUM(COALESCE(u.tokens_cache_creation, 0)) AS cacheWriteTokens,
    SUM(COALESCE(u.provider_cost_usd, u.calculated_cost_usd)) AS storedCost,
    CASE
      WHEN u.success IS NOT 1 THEN 'Failed request'
      WHEN COALESCE(u.provider, '') IN ('','unknown') OR COALESCE(u.model, '') IN ('','unknown')
        THEN 'Missing model identity'
      WHEN COALESCE(u.provider_cost_usd, u.calculated_cost_usd, 0) < 0
        OR TYPEOF(COALESCE(u.provider_cost_usd, u.calculated_cost_usd, 0)) NOT IN ('integer','real')
        THEN 'Invalid recorded cost'
      WHEN COALESCE(u.service_tier, '') NOT IN ('','standard','default','auto') THEN 'Nonstandard service tier'
      WHEN NULLIF(u.billing_unit, '') IS NOT NULL OR RTRIM(COALESCE(u.endpoint, ''), '/') NOT IN
        ('/v1/chat/completions','/api/v1/chat/completions','/v1/messages','/api/v1/messages',
         '/v1/responses','/api/v1/responses','chat/completions','/chat/completions',
         'messages','/messages','responses','/responses') THEN 'Unsupported or unknown endpoint'
      WHEN u.provider_cost_usd IS NULL AND (c.auth_type IN ('oauth','cookie')
        OR (u.provider IN ('codex','cx','copilot','antigravity','ag') AND c.auth_type IS NOT 'apikey')
        OR u.provider IN ('kiro','kr')) THEN 'Subscription or unverified metering'
      WHEN u.usage_provenance IN ('estimated','absent') OR TYPEOF(u.tokens_input) <> 'integer'
        OR TYPEOF(u.tokens_output) <> 'integer' OR u.tokens_input < 0 OR u.tokens_output < 0
        OR TYPEOF(COALESCE(u.tokens_cache_read, 0)) <> 'integer'
        OR TYPEOF(COALESCE(u.tokens_cache_creation, 0)) <> 'integer'
        OR TYPEOF(COALESCE(u.tokens_reasoning, 0)) <> 'integer'
        OR u.tokens_input + u.tokens_output = 0 OR u.tokens_cache_read < 0
        OR u.tokens_cache_creation < 0 OR u.tokens_reasoning < 0
        OR COALESCE(u.tokens_cache_read, 0) + COALESCE(u.tokens_cache_creation, 0) > u.tokens_input
        THEN 'Incomplete or estimated token counts'
    END AS exclusion,
    CASE
      WHEN COALESCE(u.combo_strategy, 'direct') <> 'direct' THEN 'Combo routing is preserved'
      WHEN RTRIM(u.endpoint, '/') NOT IN ('/v1/chat/completions','/api/v1/chat/completions')
        THEN 'Only /v1/chat/completions can switch automatically'
      WHEN INSTR(u.model, '/') > 0 THEN 'Qualified model routing is preserved'
    END AS comparison
  FROM usage_history u LEFT JOIN provider_connections c ON c.id = u.connection_id
  WHERE u.timestamp >= ? AND u.timestamp <= ?
    -- Retention is a policy, not evidence that cleanup has run. Match the
    -- normalized rollup keys as well as legacy case-preserving keys.
    AND (u.timestamp >= ? OR NOT EXISTS (
      SELECT 1 FROM daily_usage_summary d
      WHERE d.date = DATE(u.timestamp)
        AND d.provider IN (u.provider, COALESCE(NULLIF(LOWER(u.provider), ''), 'unknown'))
        AND d.model IN (u.model, COALESCE(NULLIF(LOWER(u.model), ''), 'unknown'))
    ))
  GROUP BY u.provider, u.model, exclusion, comparison,
    CASE WHEN COALESCE(u.provider_cost_usd, u.calculated_cost_usd) IS NULL THEN
      json_array(u.tokens_input, u.tokens_output, COALESCE(u.tokens_cache_read, 0),
        COALESCE(u.tokens_cache_creation, 0), COALESCE(u.tokens_reasoning, 0))
    END`;

// Bad receipts stay visible as exclusions without invalidating a whole
// report for clients that validate counts as nonnegative safe integers.
function normalizeCounters(row: Counters): boolean {
  row.provider ||= "unknown";
  row.model ||= "unknown";
  let valid = true;
  for (const field of [
    "requests",
    "inputTokens",
    "outputTokens",
    "cachedTokens",
    "cacheWriteTokens",
    "maxInputTokens",
    "maxOutputTokens",
    "maxTotalTokens",
  ] as const) {
    if (!Number.isSafeInteger(row[field]) || row[field] < 0) {
      row[field] = 0;
      valid = false;
    }
  }
  return valid;
}

async function priceGroup(group: Group, source: UsageSource): Promise<UsageRow> {
  const { storedCost, exclusion, comparison, reasoning, rawOutput, ...row } = group;
  const valid = normalizeCounters(row);
  if (source.isFlatRateProvider(row.provider)) {
    return { ...row, currentCost: 0, reason: "Flat-rate plan" };
  }
  if (exclusion || !valid) {
    const currentCost = Number.isFinite(storedCost) && storedCost > 0 ? storedCost : 0;
    return { ...row, currentCost, reason: exclusion ?? "Invalid usage counts" };
  }

  let currentCost = storedCost;
  if (currentCost === null) {
    // Each unpriced group contains identical raw counters. Price a single
    // request so the provider's long-context and reasoning rules still apply.
    const price = await source.calculateCostDetailed(
      row.provider,
      row.model,
      {
        input: row.maxInputTokens,
        output: rawOutput,
        cacheRead: row.cachedTokens / row.requests,
        cacheCreation: row.cacheWriteTokens / row.requests,
        reasoning,
      },
      { flatRateAsZero: true }
    );
    if (!price.priced) return { ...row, currentCost: 0, reason: "Missing current price" };
    currentCost = price.costUsd * row.requests;
  }
  if (!Number.isFinite(currentCost) || currentCost < 0) {
    return { ...row, currentCost: 0, reason: "Invalid current price" };
  }
  return { ...row, currentCost, ...(comparison ? { comparisonOnly: comparison } : {}) };
}

/** Keep every attempt in coverage, even if it cannot produce a credible comparison. */
export async function readCheaperInferenceUsage(source: UsageSource): Promise<UsageRow[]> {
  const { db, since, until, rawCutoff } = source;
  const groups = db.prepare<Group>(GROUPS).all(since, until, rawCutoff);
  // Older rows already rolled up were omitted by the matching query above.
  if (since.slice(0, 10) < rawCutoff) {
    const archived = db
      .prepare<Group>(
        `
      SELECT COALESCE(provider, '') AS provider, COALESCE(model, '') AS model,
        SUM(total_requests) AS requests, SUM(total_cost) AS storedCost,
        SUM(total_input_tokens) AS inputTokens, SUM(total_output_tokens) AS outputTokens,
        SUM(COALESCE(total_cache_read_tokens, 0)) AS cachedTokens,
        0 AS cacheWriteTokens, 0 AS maxInputTokens, 0 AS maxOutputTokens,
        0 AS maxTotalTokens, 0 AS reasoning, 0 AS rawOutput, NULL AS comparison,
        'Archived usage lacks per-request detail' AS exclusion
      FROM daily_usage_summary WHERE date >= ? AND date < ? AND date <= ?
      GROUP BY provider, model`
      )
      .all(since.slice(0, 10), rawCutoff, until.slice(0, 10));
    for (const group of archived) groups.push(group);
  }
  const rows = new Map<string, UsageRow>();
  for (const group of groups) {
    const row = await priceGroup(group, source);
    const key = JSON.stringify([row.provider, row.model, row.reason, row.comparisonOnly]);
    const prev = rows.get(key);
    if (!prev) {
      rows.set(key, row);
      continue;
    }
    prev.requests += row.requests;
    prev.inputTokens += row.inputTokens;
    prev.outputTokens += row.outputTokens;
    prev.cachedTokens += row.cachedTokens;
    prev.cacheWriteTokens += row.cacheWriteTokens;
    prev.maxInputTokens = Math.max(prev.maxInputTokens, row.maxInputTokens);
    prev.maxOutputTokens = Math.max(prev.maxOutputTokens ?? 0, row.maxOutputTokens ?? 0);
    prev.maxTotalTokens = Math.max(prev.maxTotalTokens ?? 0, row.maxTotalTokens ?? 0);
    prev.currentCost += row.currentCost;
  }
  return [...rows.values()];
}

export async function getCheaperInferenceUsage(range: string): Promise<UsageRow[]> {
  const { getRangeStartIso } = await import("../usage/analyticsDateRange");
  const since = getRangeStartIso(range, "UTC");
  if (!since) throw new RangeError("Unsupported usage range");
  const { getDbInstance } = await import("./core");
  const { getRawDataCutoffDate } = await import("../usage/aggregateHistory");
  const { calculateCostDetailed } = await import("../usage/costCalculator");
  const { isFlatRateProvider } = await import("../usage/flatRateProviders");
  return readCheaperInferenceUsage({
    db: getDbInstance(),
    since,
    until: new Date().toISOString(),
    rawCutoff: await getRawDataCutoffDate(),
    calculateCostDetailed,
    isFlatRateProvider,
  });
}
