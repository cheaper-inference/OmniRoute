import { cacheReadSubtotalSql, cacheReadUnknownCountSql } from "./cacheReadSql";
import { getDbInstance } from "./core";
import {
  buildUnifiedSource,
  type BuildUnifiedSourceOptions,
  type UnifiedSourceResult,
} from "./usageAnalytics/sources";

export type CachedInputMeasurement = {
  cachedInputTokens: number | null;
  knownFreshInputTokens: number;
  cachedInputTokensComplete: boolean;
};

type MeasurementTotal = Omit<CachedInputMeasurement, "knownFreshInputTokens"> & {
  knownFreshInputTokens: number | null;
};

type MeasurementRow = {
  provider?: string;
  model?: string;
  cachedInputTokens: number | null;
  knownFreshInputTokens: number | null;
  cachedInputTokensComplete: number;
  unclassifiedInputTokens: number | null;
};

export function getCachedInputAnalytics(
  options: BuildUnifiedSourceOptions,
  normalizeModel: (model: string) => string = (model) => model,
  /** A source already built from `options`, such as a rollup (#22825). */
  source: UnifiedSourceResult = buildUnifiedSource(options)
): {
  summary: CachedInputMeasurement & { unclassifiedInputTokens?: number };
  byModel: Array<CachedInputMeasurement & { model: string }>;
  byProviderModel: Map<string, CachedInputMeasurement>;
} {
  const measurements = getDbInstance()
    .prepare<MeasurementRow & { kind: number }>(measurementsSql(source.unifiedSource))
    .all(source.unifiedParams);
  const summary = measurements.find((row) => row.kind === 0);
  const rows = measurements.filter((row) => row.kind === 1);
  const filteredHistoryMissing = keyFilteredHistoryMissing(options);
  const modelOf = (row: MeasurementRow) => normalizeModel((row.model ?? "unknown").toLowerCase());
  const models = new Map<string, MeasurementTotal & { model: string }>();
  for (const row of rows) {
    const model = modelOf(row);
    const existing = models.get(model) ?? {
      model,
      ...emptyMeasurement(filteredHistoryMissing),
    };
    models.set(model, addMeasurement(existing, row));
  }
  const providerRows = measurements.filter((row) => row.kind === 2);
  const byProviderModel = new Map<string, MeasurementTotal>();
  for (const row of providerRows) {
    const key = `${(row.provider ?? "unknown").toLowerCase()}:${modelOf(row)}`;
    const existing = byProviderModel.get(key) ?? emptyMeasurement(filteredHistoryMissing);
    byProviderModel.set(key, addMeasurement(existing, row));
  }
  return {
    summary: summaryMeasurement(summary, filteredHistoryMissing),
    byModel: Array.from(models.values(), boundMeasurement),
    byProviderModel: new Map(
      Array.from(byProviderModel, ([key, row]) => [key, boundMeasurement(row)])
    ),
  };
}

/** The column's total, or NULL when any row could not prove its value. */
function provenTotalSql(column: string): string {
  return `CASE WHEN COUNT(${column}) = COUNT(*) THEN TOTAL(${column}) END`;
}

/** The whole window (kind 0), each model (kind 1) and each provider and model (kind 2). */
function measurementsSql(unifiedSource: string): string {
  const unknownCount = cacheReadUnknownCountSql(
    "cached_input_tokens",
    "COALESCE(SUM(cached_input_unknown_requests), 0)",
    "SUM(requests)"
  );
  const columns = `${cacheReadSubtotalSql("cached_input_tokens")} as cachedInputTokens,
    ${cacheReadSubtotalSql("known_fresh_input")} as knownFreshInputTokens,
    ${unknownCount} = 0 as cachedInputTokensComplete,
    ${provenTotalSql("unclassified_input_tokens")} as unclassifiedInputTokens,
    TOTAL(cached_input_tokens) > ${Number.MAX_SAFE_INTEGER} as cacheOverflow,
    TOTAL(known_fresh_input) > ${Number.MAX_SAFE_INTEGER} as freshOverflow`;
  // Group raw/archived usage once at the finest required grain. Derive the
  // coarser rows in SQLite to keep its SUM/NULL and integer arithmetic
  // semantics, rather than summing large JS numbers or rescanning history.
  // In particular GROUP BY model alone can select idx_uh_model and scan the
  // whole history, even for a short timestamp range.
  const rollupColumns = `CASE WHEN COALESCE(MAX(cacheOverflow), 0) = 0
      THEN ${cacheReadSubtotalSql("cachedInputTokens")} END as cachedInputTokens,
    CASE WHEN COALESCE(MAX(freshOverflow), 0) = 0
      THEN ${cacheReadSubtotalSql("knownFreshInputTokens")} END as knownFreshInputTokens,
    COALESCE(MIN(cachedInputTokensComplete), 1) = 1
      AND TOTAL(cachedInputTokens) <= ${Number.MAX_SAFE_INTEGER} as cachedInputTokensComplete,
    ${provenTotalSql("unclassifiedInputTokens")} as unclassifiedInputTokens`;
  return `
    WITH provider_model AS MATERIALIZED (
      SELECT provider, model, ${columns}
      FROM ${unifiedSource} AS _u
      GROUP BY provider, model
    )
    SELECT 0 AS kind, NULL AS provider, NULL AS model, ${rollupColumns}
    FROM provider_model
    UNION ALL
    SELECT 1, NULL, model, ${rollupColumns}
    FROM provider_model GROUP BY model
    UNION ALL
    SELECT 2, provider, model, cachedInputTokens, knownFreshInputTokens, cachedInputTokensComplete,
      unclassifiedInputTokens
    FROM provider_model
    ORDER BY kind, provider, model
    `;
}

function summaryMeasurement(
  row: MeasurementRow | undefined,
  filteredHistoryMissing: boolean
): CachedInputMeasurement & { unclassifiedInputTokens?: number } {
  const unclassified = filteredHistoryMissing ? null : row?.unclassifiedInputTokens;
  return {
    ...(Number.isSafeInteger(unclassified) && unclassified > 0
      ? { unclassifiedInputTokens: unclassified }
      : {}),
    cachedInputTokens: row?.cachedInputTokens ?? null,
    knownFreshInputTokens: row?.knownFreshInputTokens ?? 0,
    cachedInputTokensComplete:
      !filteredHistoryMissing && Boolean(row?.cachedInputTokensComplete ?? true),
  };
}

function emptyMeasurement(filteredHistoryMissing: boolean): MeasurementTotal {
  return {
    cachedInputTokens: null,
    knownFreshInputTokens: 0,
    cachedInputTokensComplete: !filteredHistoryMissing,
  };
}

function addMeasurement<T extends MeasurementTotal>(existing: T, row: MeasurementRow): T {
  if (row.cachedInputTokens !== null)
    existing.cachedInputTokens = (existing.cachedInputTokens ?? 0) + row.cachedInputTokens;
  // A SQL group can already have overflowed before model aliases are combined.
  existing.knownFreshInputTokens =
    existing.knownFreshInputTokens === null || row.knownFreshInputTokens === null
      ? null
      : existing.knownFreshInputTokens + row.knownFreshInputTokens;
  existing.cachedInputTokensComplete &&= Boolean(row.cachedInputTokensComplete);
  return existing;
}

function boundMeasurement<T extends MeasurementTotal>(measurement: T): T & CachedInputMeasurement {
  if (
    measurement.cachedInputTokens !== null &&
    !Number.isSafeInteger(measurement.cachedInputTokens)
  ) {
    measurement.cachedInputTokens = null;
    measurement.cachedInputTokensComplete = false;
  }
  const fresh = measurement.knownFreshInputTokens;
  return { ...measurement, knownFreshInputTokens: Number.isSafeInteger(fresh) ? (fresh ?? 0) : 0 };
}

// Key-filtered history omits archives because they contain no key identity.
function keyFilteredHistoryMissing(options: BuildUnifiedSourceOptions): boolean {
  const archiveConditions = ["date < @cutoff", "total_requests > 0"];
  const archiveParams: Record<string, string> = {
    cutoff: options.rawCutoffDate,
  };
  if (options.sinceIso) {
    archiveConditions.push("date >= @since");
    archiveParams.since = options.sinceIso.slice(0, 10);
  }
  if (options.untilIso) {
    archiveConditions.push("date <= @until");
    archiveParams.until = options.untilIso.slice(0, 10);
  }
  return (
    !!options.apiKeyWhere &&
    !!getDbInstance()
      .prepare(`SELECT 1 FROM daily_usage_summary WHERE ${archiveConditions.join(" AND ")} LIMIT 1`)
      .get(archiveParams)
  );
}
