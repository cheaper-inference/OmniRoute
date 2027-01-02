import {
  ARCHIVED_CACHE_READ_SQL,
  RAW_CACHE_READ_SQL,
  archivedCacheUnknownSql,
  cacheReadSubtotalSql,
  cacheReadUnknownCountSql,
} from "../db/cacheReadSql";
import { ESTIMATED_USAGE_SQL, UNKNOWN_USAGE_SQL } from "../db/usageEvidenceAggregates";
/**
 * Usage Stats — extracted from usageDb.js (T-15)
 *
 * Aggregates usage data into stats for the dashboard:
 * totals, by provider/model/account/apiKey, 10-minute buckets.
 *
 * @module lib/usage/usageStats
 */

import { getDbInstance } from "../db/core";
import { getApiKeys } from "../db/apiKeys";
import { getRecentUsageRows } from "../db/usageRecentStats";
import { getPendingRequests } from "./usageHistory";
import { getAccountDisplayName } from "@/lib/display/names";
import { calculateCost } from "./costCalculator";
import { isFlatRateProvider } from "./flatRateProviders";
import { getRawDataCutoffDate, isAggregationEnabled } from "./aggregateHistory";
import { SUMMARY_COUNTS_REQUESTS } from "../db/usageAnalytics/sources";
import { getUsagePurgeMark } from "./usagePurgedBefore";
import { toNumber } from "@/shared/utils/numeric";

type JsonRecord = Record<string, unknown>;
type UsageBucket = {
  estimated?: boolean;
  unknownEvidence?: boolean;
  requests: number;
  promptTokens: number;
  completionTokens: number;
  cachedInputTokens: number | null;
  cachedInputTokensComplete: boolean;
  cost: number;
};

type UsageBreakdown = UsageBucket & {
  rawModel?: string;
  provider?: string;
  lastUsed?: string;
  connectionId?: string;
  accountName?: string;
  apiKeyId?: string | null;
  apiKeyName?: string;
  historicalApiKeyNames?: string[];
};

type ActiveRequest = {
  model: string;
  provider: string;
  account: string;
  count: number;
};

type PendingSnapshot = {
  byModel: Record<string, number>;
  byAccount: Record<string, Record<string, number>>;
};

export function buildActiveRequests(
  pendingByAccount: PendingSnapshot["byAccount"],
  connectionMap: Record<string, string>,
  resolveDisplayName: (connectionId: string) => string
): ActiveRequest[] {
  const activeRequests: ActiveRequest[] = [];
  for (const [connectionId, models] of Object.entries(pendingByAccount)) {
    for (const [modelKey, count] of Object.entries(models)) {
      if (count > 0) {
        const accountName = connectionMap[connectionId] || resolveDisplayName(connectionId);
        const match = modelKey.match(/^(.*) \((.*)\)$/);
        activeRequests.push({
          model: match ? match[1] : modelKey,
          provider: match ? match[2] : "unknown",
          account: accountName,
          count,
        });
      }
    }
  }
  return activeRequests;
}

function buildConnectionDisplayMap(
  connections: Array<Record<string, unknown>>
): Record<string, string> {
  const connectionMap: Record<string, string> = {};
  for (const connRaw of connections) {
    const conn = asRecord(connRaw);
    const connectionId = toStringOrEmpty(conn.id);
    if (!connectionId) continue;
    connectionMap[connectionId] =
      toStringOrEmpty(conn.name) || toStringOrEmpty(conn.email) || connectionId;
  }
  return connectionMap;
}

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function toStringOrEmpty(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/**
 * Priceable tokens and stored cost of a raw usage_history row. A row carrying a
 * provider-reported cost or catalogue snapshot uses that amount; its tokens
 * stay for display only and are never re-priced.
 */
const RAW_COST_COLUMNS = `
        CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN COALESCE(tokens_input, 0) ELSE 0 END as cost_tokens_input,
        CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN COALESCE(tokens_output, 0) ELSE 0 END as cost_tokens_output,
        CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN COALESCE((${RAW_CACHE_READ_SQL}), 0) ELSE 0 END as cost_tokens_cache_read,
        CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN COALESCE(tokens_cache_creation, 0) ELSE 0 END as cost_tokens_cache_creation,
        CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN COALESCE(tokens_reasoning, 0) ELSE 0 END as cost_tokens_reasoning,
        COALESCE(provider_cost_usd, calculated_cost_usd, 0.0) as stored_cost`;

/**
 * Indexed lower bound of the raw leg: the day before the cutoff. `timestamp >= ?` lets SQLite
 * range-search an index led by timestamp, but it compares text, and a timestamp stored with an
 * offset (the JSON import and a caller-supplied timestamp keep it as given, e.g.
 * `2026-04-30T23:30:00-02:00`) sorts under its local date, up to a day before its UTC date.
 * DATE(timestamp) then keeps the UTC-day cutoff exact on the rows the index returns.
 */
function rawUsageIndexFloor(cutoffDate: string): string {
  const day = new Date(`${cutoffDate}T00:00:00.000Z`);
  day.setUTCDate(day.getUTCDate() - 1);
  return day.toISOString().slice(0, 10);
}

function buildUsageSourceSql(aggregationEnabled: boolean) {
  if (!aggregationEnabled) {
    return `
      SELECT
        provider,
        model,
        timestamp,
        connection_id,
        api_key_id,
        api_key_name,
        COALESCE(tokens_input, 0) as tokens_input,
        COALESCE(tokens_output, 0) as tokens_output,
        ${RAW_CACHE_READ_SQL} as tokens_cache_read,
        COALESCE(tokens_cache_creation, 0) as tokens_cache_creation,
        COALESCE(tokens_reasoning, 0) as tokens_reasoning,
        ${RAW_COST_COLUMNS},
        COALESCE(service_tier, 'standard') as service_tier,
        CASE WHEN (${RAW_CACHE_READ_SQL}) IS NULL THEN 1 ELSE 0 END as cached_input_unknown_requests,
        ${ESTIMATED_USAGE_SQL} as estimated_requests,
        ${UNKNOWN_USAGE_SQL} as unknown_evidence_requests,
        1 as request_count
      FROM usage_history
    `;
  }

  return `
    SELECT
      provider,
      model,
      timestamp,
      connection_id,
      api_key_id,
      api_key_name,
      COALESCE(tokens_input, 0) as tokens_input,
      COALESCE(tokens_output, 0) as tokens_output,
      ${RAW_CACHE_READ_SQL} as tokens_cache_read,
      COALESCE(tokens_cache_creation, 0) as tokens_cache_creation,
      COALESCE(tokens_reasoning, 0) as tokens_reasoning,
      ${RAW_COST_COLUMNS},
      COALESCE(service_tier, 'standard') as service_tier,
      CASE WHEN (${RAW_CACHE_READ_SQL}) IS NULL THEN 1 ELSE 0 END as cached_input_unknown_requests,
        ${ESTIMATED_USAGE_SQL} as estimated_requests,
        ${UNKNOWN_USAGE_SQL} as unknown_evidence_requests,
        1 as request_count
    FROM usage_history
    WHERE (timestamp >= ? AND DATE(timestamp) >= ?) OR (id > ? AND DATE(timestamp) < ?)

    UNION ALL

    SELECT
      provider,
      model,
      date || 'T12:00:00.000Z' as timestamp,
      NULL as connection_id,
      NULL as api_key_id,
      NULL as api_key_name,
      COALESCE(total_input_tokens, 0) as tokens_input,
      COALESCE(total_output_tokens, 0) as tokens_output,
      ${ARCHIVED_CACHE_READ_SQL} as tokens_cache_read,
      0 as tokens_cache_creation,
      0 as tokens_reasoning,
      0 as cost_tokens_input,
      0 as cost_tokens_output,
      0 as cost_tokens_cache_read,
      0 as cost_tokens_cache_creation,
      0 as cost_tokens_reasoning,
      COALESCE(total_cost, 0.0) as stored_cost,
      'standard' as service_tier,
      ${archivedCacheUnknownSql()} as cached_input_unknown_requests,
      COALESCE(estimated_requests, 0) as estimated_requests,
      COALESCE(unknown_evidence_requests, total_requests, 0) as unknown_evidence_requests,
      COALESCE(total_requests, 0) as request_count
    FROM daily_usage_summary
    WHERE date < ? AND ${SUMMARY_COUNTS_REQUESTS}
  `;
}

const AGGREGATE_FIELDS = `
  SUM(estimated_requests) as estimated_requests,
  SUM(unknown_evidence_requests) as unknown_evidence_requests,
  SUM(request_count) as request_count,
  ${cacheReadUnknownCountSql(
    "tokens_cache_read",
    "SUM(cached_input_unknown_requests)",
    "SUM(request_count)"
  )} as cached_input_unknown_requests,
  COALESCE(SUM(tokens_input), 0) as tokens_input,
  COALESCE(SUM(tokens_output), 0) as tokens_output,
  ${cacheReadSubtotalSql("tokens_cache_read")} as tokens_cache_read,
  COALESCE(SUM(tokens_cache_creation), 0) as tokens_cache_creation,
  COALESCE(SUM(tokens_reasoning), 0) as tokens_reasoning,
  COALESCE(SUM(cost_tokens_input), 0) as cost_tokens_input,
  COALESCE(SUM(cost_tokens_output), 0) as cost_tokens_output,
  TOTAL(cost_tokens_cache_read) as cost_tokens_cache_read,
  COALESCE(SUM(cost_tokens_cache_creation), 0) as cost_tokens_cache_creation,
  COALESCE(SUM(cost_tokens_reasoning), 0) as cost_tokens_reasoning,
  COALESCE(SUM(stored_cost), 0.0) as stored_cost,
  MAX(timestamp) as last_used
`;

/** Keys of the three getUsageStats breakdowns; each groups by a subset of them. */
const STATS_ROLLUP_KEYS = "provider, model, service_tier, connection_id, api_key_id, api_key_name";

let nextStatsRollupId = 0;

/**
 * Groups the usage source once by every key the getUsageStats breakdowns group on, into
 * a temporary table with the source's columns. Every AGGREGATE_FIELDS aggregate is a SUM
 * or MAX, so each breakdown gives the same result on these rows as on the source.
 */
function materializeUsageStatsRollup(sourceSql: string, sourceParams: unknown[]) {
  const db = getDbInstance();
  // sql.js: a save runs Database.export(), which drops temp tables, and building one is
  // a write that schedules a save (#23647). Read the source directly instead.
  if (db.driver === "sql.js") {
    return { table: `(${sourceSql})`, params: sourceParams, dispose: () => {} };
  }
  const table = `temp.usage_stats_rollup_${++nextStatsRollupId}`;
  db.prepare(
    `CREATE TABLE ${table} AS
      SELECT ${STATS_ROLLUP_KEYS},
        SUM(estimated_requests) as estimated_requests,
        SUM(unknown_evidence_requests) as unknown_evidence_requests,
        SUM(request_count) as request_count,
        SUM(cached_input_unknown_requests) as cached_input_unknown_requests,
        SUM(tokens_input) as tokens_input,
        SUM(tokens_output) as tokens_output,
        SUM(tokens_cache_read) as tokens_cache_read,
        SUM(tokens_cache_creation) as tokens_cache_creation,
        SUM(tokens_reasoning) as tokens_reasoning,
        SUM(cost_tokens_input) as cost_tokens_input,
        SUM(cost_tokens_output) as cost_tokens_output,
        SUM(cost_tokens_cache_read) as cost_tokens_cache_read,
        SUM(cost_tokens_cache_creation) as cost_tokens_cache_creation,
        SUM(cost_tokens_reasoning) as cost_tokens_reasoning,
        SUM(stored_cost) as stored_cost,
        MAX(timestamp) as timestamp
      FROM (${sourceSql})
      GROUP BY ${STATS_ROLLUP_KEYS}`
  ).run(...sourceParams);
  return {
    table,
    params: [] as unknown[],
    dispose: () => db.exec(`DROP TABLE IF EXISTS ${table}`),
  };
}

async function calculateAggregateCost(row: JsonRecord): Promise<number> {
  const provider = toStringOrEmpty(row.provider) || "unknown";
  const model = toStringOrEmpty(row.model) || "unknown";
  const serviceTier = toStringOrEmpty(row.service_tier) || "standard";
  const storedCost = toNumber(row.stored_cost);
  const calculatedCost = await calculateCost(
    provider,
    model,
    {
      input: toNumber(row.cost_tokens_input ?? row.tokens_input),
      output: toNumber(row.cost_tokens_output ?? row.tokens_output),
      cacheRead: toNumber(row.cost_tokens_cache_read ?? row.tokens_cache_read),
      cacheCreation: toNumber(row.cost_tokens_cache_creation ?? row.tokens_cache_creation),
      reasoning: toNumber(row.cost_tokens_reasoning ?? row.tokens_reasoning),
    },
    { provider, serviceTier, flatRateAsZero: true, aggregatedTokens: true }
  );
  // daily_usage_summary stores API-equivalent value so the dedicated costs
  // view can preserve history. This legacy stats surface keeps billed-cost
  // semantics for flat-rate subscriptions.
  return (isFlatRateProvider(provider) ? 0 : storedCost) + calculatedCost;
}

function addUsage(
  bucket: UsageBucket,
  requests: number,
  promptTokens: number,
  completionTokens: number,
  cost: number,
  cachedInputTokens: number | null,
  cachedInputTokensComplete = true
) {
  bucket.requests += requests;
  bucket.promptTokens += promptTokens;
  bucket.completionTokens += completionTokens;
  bucket.cost += cost;
  if (cachedInputTokens !== null)
    bucket.cachedInputTokens = (bucket.cachedInputTokens ?? 0) + cachedInputTokens;
  bucket.cachedInputTokensComplete &&= cachedInputTokensComplete;
}

function getApiKeyStatsKey(apiKeyId: string | null, apiKeyName: string | null): string {
  return apiKeyId ? `id:${apiKeyId}` : `name:${apiKeyName || "unknown"}`;
}

/**
 * Input plus output tokens recorded for one provider connection in the current
 * UTC calendar month. `tokens_input` already includes the cache columns, and
 * `tokens_output` the reasoning. More reasoning than output means the provider
 * reports the two apart, so it is added, as in `calculateCost`. Powers SELF-TRACKED provider quotas (e.g. Xiaomi MiMo
 * Token Plan), where the upstream exposes no API-key usage endpoint — OmniRoute
 * counts the tokens it routed and compares against the known monthly limit.
 * Only reflects traffic that went THROUGH OmniRoute (not the provider's panel).
 */
export function getMonthlyProviderTokensForConnection(
  provider: string,
  connectionId: string
): number {
  if (!provider || !connectionId) return 0;
  const db = getDbInstance();
  const now = new Date();
  const monthStartIso = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)
  ).toISOString();
  const row = db
    .prepare(
      `SELECT COALESCE(SUM(tokens_input), 0)
            + COALESCE(SUM(tokens_output), 0)
            + COALESCE(SUM(CASE WHEN tokens_reasoning > COALESCE(tokens_output, 0)
                                THEN tokens_reasoning ELSE 0 END), 0) AS total
       FROM usage_history
       WHERE provider = ? AND connection_id = ? AND timestamp >= ?`
    )
    .get(provider, connectionId, monthStartIso) as { total?: number } | undefined;
  return Math.max(0, Number(row?.total ?? 0));
}

/**
 * Total USD spend OmniRoute has recorded for a single provider connection, across all time
 * (i.e. "since the account was added" — usage_history rows only exist from first use onward).
 *
 * Sums per-model token usage from `usage_history` for the connection and prices each model via the
 * backend pricing table (`calculateCost`). Scoped to the given `provider` and to **successful**
 * requests (`success = 1`) so failed/errored calls and any cross-provider rows can't inflate the
 * total. Only reflects traffic that went THROUGH OmniRoute, not the provider's own dashboard. Used
 * to surface a "$X used since added" figure for providers that expose no native usage/quota API
 * (e.g. Vertex AI).
 */
export async function getConnectionSpendUsdSinceAdded(
  provider: string,
  connectionId: string
): Promise<{ costUsd: number; requests: number }> {
  if (!provider || !connectionId) return { costUsd: 0, requests: 0 };

  const db = getDbInstance();
  const rows = db
    .prepare(
      `SELECT model,
          COALESCE(SUM(CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_input ELSE 0 END), 0) AS input,
          COALESCE(SUM(CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_output ELSE 0 END), 0) AS output,
          COALESCE(SUM(CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_cache_read ELSE 0 END), 0) AS cacheRead,
          COALESCE(SUM(CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_cache_creation ELSE 0 END), 0) AS cacheCreation,
          COALESCE(SUM(CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_reasoning ELSE 0 END), 0) AS reasoning,
          COALESCE(SUM(COALESCE(provider_cost_usd, calculated_cost_usd)), 0) AS storedCost,
          COUNT(*) AS requests
       FROM usage_history
       WHERE connection_id = ? AND provider = ? AND success = 1
       GROUP BY model`
    )
    .all(connectionId, provider) as Array<{
    storedCost?: number;
    model?: string;
    input?: number;
    output?: number;
    cacheRead?: number;
    cacheCreation?: number;
    reasoning?: number;
    requests?: number;
  }>;

  let costUsd = 0;
  let requests = 0;
  for (const row of rows) {
    requests += Math.max(0, Number(row.requests ?? 0));
    const model = typeof row.model === "string" ? row.model : "";
    const tokens = {
      input: Number(row.input ?? 0),
      output: Number(row.output ?? 0),
      cacheRead: Number(row.cacheRead ?? 0),
      cacheCreation: Number(row.cacheCreation ?? 0),
      reasoning: Number(row.reasoning ?? 0),
    };
    costUsd += Number(row.storedCost ?? 0);
    costUsd += await calculateCost(provider, model, tokens, {
      provider,
      model,
      flatRateAsZero: true,
      aggregatedTokens: true,
    });
  }

  return { costUsd: Math.max(0, costUsd), requests };
}

/**
 * Get aggregated usage stats.
 * Uses UNION of recent raw data and older aggregated data when aggregation is enabled.
 */
export async function getUsageStats() {
  const db = getDbInstance();
  const aggregationEnabled = await isAggregationEnabled();
  const cutoffDate = aggregationEnabled ? await getRawDataCutoffDate() : null;
  // A row of a purged day that arrived after the purge is in no summary yet.
  const purgeMark = getUsagePurgeMark();
  const sourceSql = buildUsageSourceSql(aggregationEnabled);
  const sourceParams =
    aggregationEnabled && cutoffDate
      ? [rawUsageIndexFloor(cutoffDate), cutoffDate, purgeMark.id, purgeMark.day, cutoffDate]
      : [];
  // Daily archives do not retain account/key identity; their absence limits those breakdowns.
  const archivedIdentityMissing =
    aggregationEnabled && cutoffDate
      ? !!db
          .prepare(
            "SELECT 1 FROM daily_usage_summary WHERE date < ? AND total_requests > 0 LIMIT 1"
          )
          .get(cutoffDate)
      : false;

  const { getProviderConnections } = await import("@/lib/db/providers");
  let allConnections: unknown[] = [];
  try {
    const loadedConnections = await getProviderConnections();
    allConnections = Array.isArray(loadedConnections) ? loadedConnections : [];
  } catch {}

  const connectionMap = buildConnectionDisplayMap(allConnections as Array<Record<string, unknown>>);

  const currentApiKeyNames = new Map<string, string>();
  try {
    const apiKeys = await getApiKeys();
    for (const apiKey of apiKeys) {
      if (typeof apiKey.id === "string" && typeof apiKey.name === "string") {
        currentApiKeyNames.set(apiKey.id, apiKey.name);
      }
    }
  } catch {
    // Stats can still be computed from usage_history when api_keys is unavailable.
  }

  const pendingRequests = getPendingRequests();
  const publicPendingRequests = {
    byModel: pendingRequests.byModel,
    byAccount: pendingRequests.byAccount,
  };

  const stats: {
    estimated: boolean;
    unknownEvidence: boolean;
    totalRequests: number;
    totalPromptTokens: number;
    totalCompletionTokens: number;
    totalCachedInputTokens: number | null;
    totalCachedInputTokensComplete: boolean;
    totalCost: number;
    byProvider: Record<string, UsageBreakdown>;
    byModel: Record<string, UsageBreakdown>;
    byAccount: Record<string, UsageBreakdown>;
    byApiKey: Record<string, UsageBreakdown>;
    last10Minutes: UsageBucket[];
    pending: Pick<ReturnType<typeof getPendingRequests>, "byModel" | "byAccount">;
    activeRequests: ActiveRequest[];
  } = {
    estimated: false,
    unknownEvidence: false,
    totalRequests: 0,
    totalPromptTokens: 0,
    totalCompletionTokens: 0,
    totalCachedInputTokens: null,
    totalCachedInputTokensComplete: true,
    totalCost: 0,
    byProvider: {},
    byModel: {},
    byAccount: {},
    byApiKey: {},
    last10Minutes: [],
    pending: publicPendingRequests,
    activeRequests: [],
  };

  // Build active requests
  stats.activeRequests = buildActiveRequests(pendingRequests.byAccount, connectionMap, (id) =>
    getAccountDisplayName({ id })
  );

  // 10-minute buckets
  const now = new Date();
  const currentMinuteStart = new Date(Math.floor(now.getTime() / 60000) * 60000);

  const bucketMap: Record<number, UsageBucket> = {};
  for (let i = 0; i < 10; i++) {
    const bucketTime = new Date(currentMinuteStart.getTime() - (9 - i) * 60 * 1000);
    const bucketKey = bucketTime.getTime();
    bucketMap[bucketKey] = {
      requests: 0,
      promptTokens: 0,
      completionTokens: 0,
      cachedInputTokens: null,
      cachedInputTokensComplete: true,
      cost: 0,
    };
    stats.last10Minutes.push(bucketMap[bucketKey]);
  }

  const tenMinutesAgo = new Date(currentMinuteStart.getTime() - 9 * 60 * 1000);

  // The three breakdowns below each grouped every usage row; group once and let
  // them read the few grouped rows instead (#22825).
  const rollup = materializeUsageStatsRollup(sourceSql, sourceParams);
  let modelRows: unknown[];
  let accountRows: unknown[];
  let apiKeyRows: unknown[];
  try {
    modelRows = db
      .prepare(
        `
          WITH usage_source AS (SELECT * FROM ${rollup.table})
          SELECT provider, model, service_tier, ${AGGREGATE_FIELDS}
          FROM usage_source
          GROUP BY provider, model, service_tier
        `
      )
      .all(...rollup.params) as unknown[];

    accountRows = db
      .prepare(
        `
          WITH usage_source AS (SELECT * FROM ${rollup.table})
          SELECT provider, model, connection_id, service_tier, ${AGGREGATE_FIELDS}
          FROM usage_source
          WHERE connection_id IS NOT NULL AND connection_id != ''
          GROUP BY provider, model, connection_id, service_tier
        `
      )
      .all(...rollup.params) as unknown[];

    apiKeyRows = db
      .prepare(
        `
          WITH usage_source AS (SELECT * FROM ${rollup.table})
          SELECT provider, model, api_key_id, api_key_name, service_tier, ${AGGREGATE_FIELDS}
          FROM usage_source
          WHERE (api_key_id IS NOT NULL AND api_key_id != '')
             OR (api_key_name IS NOT NULL AND api_key_name != '')
          GROUP BY provider, model, api_key_id, api_key_name, service_tier
        `
      )
      .all(...rollup.params) as unknown[];
  } finally {
    rollup.dispose();
  }

  for (const rowRaw of modelRows) {
    const row = asRecord(rowRaw);
    const provider = toStringOrEmpty(row.provider) || "unknown";
    const model = toStringOrEmpty(row.model) || "unknown";
    const timestamp = toStringOrEmpty(row.last_used) || new Date(0).toISOString();
    const requestCount = toNumber(row.request_count);
    const promptTokens = toNumber(row.tokens_input);
    const completionTokens = toNumber(row.tokens_output);
    const cachedInputTokens =
      row.tokens_cache_read == null ? null : toNumber(row.tokens_cache_read);
    const cachedInputTokensComplete = toNumber(row.cached_input_unknown_requests) === 0;
    const entryCost = await calculateAggregateCost(row);

    stats.estimated ||= toNumber(row.estimated_requests) > 0;
    stats.unknownEvidence ||= toNumber(row.unknown_evidence_requests) > 0;
    stats.totalRequests += requestCount;
    stats.totalPromptTokens += promptTokens;
    stats.totalCompletionTokens += completionTokens;
    stats.totalCost += entryCost;
    if (cachedInputTokens !== null)
      stats.totalCachedInputTokens = (stats.totalCachedInputTokens ?? 0) + cachedInputTokens;
    stats.totalCachedInputTokensComplete &&= cachedInputTokensComplete;

    // By Provider
    if (!stats.byProvider[provider]) {
      stats.byProvider[provider] = {
        requests: 0,
        promptTokens: 0,
        completionTokens: 0,
        cachedInputTokens: null,
        cachedInputTokensComplete: true,
        cost: 0,
      };
    }
    addUsage(
      stats.byProvider[provider],
      requestCount,
      promptTokens,
      completionTokens,
      entryCost,
      cachedInputTokens,
      cachedInputTokensComplete
    );

    // By Model
    const modelKey = provider ? `${model} (${provider})` : model;
    if (!stats.byModel[modelKey]) {
      stats.byModel[modelKey] = {
        requests: 0,
        promptTokens: 0,
        completionTokens: 0,
        cachedInputTokens: null,
        cachedInputTokensComplete: true,
        cost: 0,
        rawModel: model,
        provider,
        lastUsed: timestamp,
      };
    }
    addUsage(
      stats.byModel[modelKey],
      requestCount,
      promptTokens,
      completionTokens,
      entryCost,
      cachedInputTokens,
      cachedInputTokensComplete
    );
    if (new Date(timestamp) > new Date(stats.byModel[modelKey].lastUsed || timestamp)) {
      stats.byModel[modelKey].lastUsed = timestamp;
    }
  }

  for (const rowRaw of accountRows) {
    const row = asRecord(rowRaw);
    const provider = toStringOrEmpty(row.provider) || "unknown";
    const model = toStringOrEmpty(row.model) || "unknown";
    const timestamp = toStringOrEmpty(row.last_used) || new Date(0).toISOString();
    const connectionId = toStringOrEmpty(row.connection_id);
    const requestCount = toNumber(row.request_count);
    const promptTokens = toNumber(row.tokens_input);
    const completionTokens = toNumber(row.tokens_output);
    const cachedInputTokens =
      row.tokens_cache_read == null ? null : toNumber(row.tokens_cache_read);
    const cachedInputTokensComplete =
      !archivedIdentityMissing && toNumber(row.cached_input_unknown_requests) === 0;
    const entryCost = await calculateAggregateCost(row);

    if (connectionId) {
      const accountName =
        connectionMap[connectionId] || getAccountDisplayName({ id: connectionId });
      const accountKey = `${model} (${provider} - ${accountName})`;
      if (!stats.byAccount[accountKey]) {
        stats.byAccount[accountKey] = {
          requests: 0,
          promptTokens: 0,
          completionTokens: 0,
          cachedInputTokens: null,
          cachedInputTokensComplete: true,
          cost: 0,
          rawModel: model,
          provider,
          connectionId,
          accountName,
          lastUsed: timestamp,
        };
      }
      addUsage(
        stats.byAccount[accountKey],
        requestCount,
        promptTokens,
        completionTokens,
        entryCost,
        cachedInputTokens,
        cachedInputTokensComplete
      );
      if (new Date(timestamp) > new Date(stats.byAccount[accountKey].lastUsed || timestamp)) {
        stats.byAccount[accountKey].lastUsed = timestamp;
      }
    }
  }

  for (const rowRaw of apiKeyRows) {
    const row = asRecord(rowRaw);
    const timestamp = toStringOrEmpty(row.last_used) || new Date(0).toISOString();
    const apiKeyId = toStringOrEmpty(row.api_key_id) || null;
    const apiKeyName = toStringOrEmpty(row.api_key_name) || null;
    const requestCount = toNumber(row.request_count);
    const promptTokens = toNumber(row.tokens_input);
    const completionTokens = toNumber(row.tokens_output);
    const cachedInputTokens =
      row.tokens_cache_read == null ? null : toNumber(row.tokens_cache_read);
    const cachedInputTokensComplete =
      !archivedIdentityMissing && toNumber(row.cached_input_unknown_requests) === 0;
    const entryCost = await calculateAggregateCost(row);

    if (apiKeyId || apiKeyName) {
      const key = getApiKeyStatsKey(apiKeyId, apiKeyName);
      const displayName =
        (apiKeyId ? currentApiKeyNames.get(apiKeyId) : undefined) ||
        apiKeyName ||
        apiKeyId ||
        "unknown";
      if (!stats.byApiKey[key]) {
        stats.byApiKey[key] = {
          requests: 0,
          promptTokens: 0,
          completionTokens: 0,
          cachedInputTokens: null,
          cachedInputTokensComplete: true,
          cost: 0,
          apiKeyId,
          apiKeyName: displayName,
          historicalApiKeyNames: [],
          lastUsed: timestamp,
        };
      }
      const apiKeyStats = stats.byApiKey[key];
      if (apiKeyName && !apiKeyStats.historicalApiKeyNames?.includes(apiKeyName)) {
        apiKeyStats.historicalApiKeyNames?.push(apiKeyName);
      }
      apiKeyStats.apiKeyName = displayName;
      addUsage(
        apiKeyStats,
        requestCount,
        promptTokens,
        completionTokens,
        entryCost,
        cachedInputTokens,
        cachedInputTokensComplete
      );
      if (new Date(timestamp) > new Date(apiKeyStats.lastUsed || timestamp)) {
        apiKeyStats.lastUsed = timestamp;
      }
    }
  }

  const recentRows = getRecentUsageRows(tenMinutesAgo.toISOString(), now.toISOString());

  for (const rowRaw of recentRows) {
    const row = asRecord(rowRaw);
    const minute = toStringOrEmpty(row.minute);
    const bucketKey = new Date(minute).getTime();
    if (!bucketMap[bucketKey]) continue;

    const requestCount = toNumber(row.request_count);
    const promptTokens = toNumber(row.tokens_input);
    const completionTokens = toNumber(row.tokens_output);
    const cachedInputTokens =
      row.tokens_cache_read == null ? null : toNumber(row.tokens_cache_read);
    const cachedInputTokensComplete = toNumber(row.cached_input_unknown_requests) === 0;
    const entryCost = await calculateAggregateCost(row);
    addUsage(
      bucketMap[bucketKey],
      requestCount,
      promptTokens,
      completionTokens,
      entryCost,
      cachedInputTokens,
      cachedInputTokensComplete
    );
  }

  for (const bucket of [
    ...Object.values(stats.byProvider),
    ...Object.values(stats.byModel),
    ...Object.values(stats.byAccount),
    ...Object.values(stats.byApiKey),
    ...stats.last10Minutes,
  ]) {
    if (bucket.cachedInputTokens !== null && !Number.isSafeInteger(bucket.cachedInputTokens)) {
      bucket.cachedInputTokens = null;
      bucket.cachedInputTokensComplete = false;
    }
  }
  if (
    stats.totalCachedInputTokens !== null &&
    !Number.isSafeInteger(stats.totalCachedInputTokens)
  ) {
    stats.totalCachedInputTokens = null;
    stats.totalCachedInputTokensComplete = false;
  }
  return stats;
}
