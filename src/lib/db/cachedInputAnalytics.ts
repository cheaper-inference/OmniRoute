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

type MeasurementRow = {
  provider?: string;
  model?: string;
  cachedInputTokens: number | null;
  knownFreshInputTokens: number;
  cachedInputTokensComplete: number;
};

export function getCachedInputAnalytics(
  options: BuildUnifiedSourceOptions,
  normalizeModel: (model: string) => string = (model) => model,
  /** A source already built from `options`, such as a rollup (#22825). */
  source: UnifiedSourceResult = buildUnifiedSource(options)
): {
  summary: CachedInputMeasurement;
  byModel: Array<CachedInputMeasurement & { model: string }>;
  byProviderModel: Map<string, CachedInputMeasurement>;
} {
  const { unifiedSource, unifiedParams } = source;
  const db = getDbInstance();
  const columns = `SUM(cached_input_tokens) as cachedInputTokens,
    COALESCE(SUM(known_fresh_input), 0) as knownFreshInputTokens,
    COALESCE(SUM(cached_input_unknown_requests), 0) = 0 as cachedInputTokensComplete`;
  // Group raw/archived usage once at the finest required grain. Derive the
  // coarser rows in SQLite to keep its SUM/NULL and integer arithmetic
  // semantics, rather than summing large JS numbers or rescanning history.
  // In particular GROUP BY model alone can select idx_uh_model and scan the
  // whole history, even for a short timestamp range.
  const rollupColumns = `SUM(cachedInputTokens) as cachedInputTokens,
    COALESCE(SUM(knownFreshInputTokens), 0) as knownFreshInputTokens,
    COALESCE(MIN(cachedInputTokensComplete), 1) as cachedInputTokensComplete`;
  const measurements = db
    .prepare<MeasurementRow & { kind: number }>(
      `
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
    SELECT 2, provider, model, cachedInputTokens, knownFreshInputTokens, cachedInputTokensComplete
    FROM provider_model
    ORDER BY kind, provider, model
    `
    )
    .all(unifiedParams);
  const summary = measurements.find((row) => row.kind === 0);
  const rows = measurements.filter((row) => row.kind === 1);
  const filteredHistoryMissing = keyFilteredHistoryMissing(options);
  const modelOf = (row: MeasurementRow) => normalizeModel((row.model ?? "unknown").toLowerCase());
  const models = new Map<string, CachedInputMeasurement & { model: string }>();
  for (const row of rows) {
    const model = modelOf(row);
    const existing = models.get(model) ?? {
      model,
      ...emptyMeasurement(filteredHistoryMissing),
    };
    models.set(model, addMeasurement(existing, row));
  }
  const providerRows = measurements.filter((row) => row.kind === 2);
  const byProviderModel = new Map<string, CachedInputMeasurement>();
  for (const row of providerRows) {
    const key = `${(row.provider ?? "unknown").toLowerCase()}:${modelOf(row)}`;
    const existing = byProviderModel.get(key) ?? emptyMeasurement(filteredHistoryMissing);
    byProviderModel.set(key, addMeasurement(existing, row));
  }
  return {
    summary: {
      cachedInputTokens: summary?.cachedInputTokens ?? null,
      knownFreshInputTokens: summary?.knownFreshInputTokens ?? 0,
      cachedInputTokensComplete:
        !filteredHistoryMissing && Boolean(summary?.cachedInputTokensComplete ?? true),
    },
    byModel: Array.from(models.values()),
    byProviderModel,
  };
}

function emptyMeasurement(filteredHistoryMissing: boolean): CachedInputMeasurement {
  return {
    cachedInputTokens: null,
    knownFreshInputTokens: 0,
    cachedInputTokensComplete: !filteredHistoryMissing,
  };
}

function addMeasurement<T extends CachedInputMeasurement>(existing: T, row: MeasurementRow): T {
  if (row.cachedInputTokens !== null)
    existing.cachedInputTokens = (existing.cachedInputTokens ?? 0) + row.cachedInputTokens;
  existing.knownFreshInputTokens += row.knownFreshInputTokens;
  existing.cachedInputTokensComplete &&= Boolean(row.cachedInputTokensComplete);
  return existing;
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
