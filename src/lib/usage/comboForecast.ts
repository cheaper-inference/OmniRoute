import { getComboForecastUsageRows, type ComboForecastUsageRow } from "@/lib/db/comboForecast";
import { getCombos, getComboById } from "@/lib/db/combos";
import { getRawProviderConnections } from "@/lib/db/providers";
import { getPricingForModel } from "@/lib/db/settings";
import {
  getQuotaSnapshots,
  isRetiredQuotaSnapshot,
  isUnreportedQuotaSnapshot,
} from "@/lib/db/quotaSnapshots";
import { isCreditMeteredProvider } from "@/lib/usage/creditMeteredProviders";
import { computeCostFromPricing, normalizeModelName } from "@/lib/usage/costCalculator";
import { getCodexQuotaWindowFilterForModel } from "@omniroute/open-sse/config/codexQuotaScopes.ts";
import {
  isAntigravityQuotaProvider,
  selectAntigravityQuotaWindowNames,
} from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import { resolveNestedComboTargets } from "@omniroute/open-sse/services/combo.ts";
import { isParkedTestStatus } from "@omniroute/open-sse/utils/parkedStatus.ts";
import type {
  ComboRecord,
  ComboForecastHorizon,
  ComboForecastMetrics,
  ComboForecastQuotaRisk,
  ComboForecastResponse,
  ComboForecastRiskLevel,
  ComboForecastTarget,
  QuotaSnapshotRow,
  UtilizationTimeRange,
} from "@/shared/types/utilization";

type JsonRecord = Record<string, unknown>;

type ResolvedComboTargetView = {
  stepId: string;
  executionKey: string;
  modelStr: string;
  provider: string;
  connectionId: string | null;
  allowedConnectionIds?: string[] | null;
  label: string | null;
};

type CostedUsageRow = ComboForecastUsageRow & {
  costUsd: number;
  pricingCovered: boolean;
};

type QuotaSnapshotView = {
  connectionId?: string;
  windowKey?: string;
  nextResetAt?: string | null;
  remainingPercentage?: number | null;
  isExhausted?: number;
  createdAt?: string;
};

const RANGE_MS: Record<UtilizationTimeRange, number> = {
  "1h": 60 * 60 * 1000,
  "24h": 24 * 60 * 60 * 1000,
  "7d": 7 * 24 * 60 * 60 * 1000,
  "30d": 30 * 24 * 60 * 60 * 1000,
};

const HORIZON_MS: Record<ComboForecastHorizon, number> = {
  "24h": 24 * 60 * 60 * 1000,
  "7d": 7 * 24 * 60 * 60 * 1000,
  "30d": 30 * 24 * 60 * 60 * 1000,
};

function toRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function roundNumber(value: number, digits = 2): number {
  if (!Number.isFinite(value)) return 0;
  return Number(value.toFixed(digits));
}

function getRangeStartIso(range: UtilizationTimeRange, now = Date.now()): string {
  return new Date(now - RANGE_MS[range]).toISOString();
}

function daysFromMs(ms: number): number {
  return ms / (24 * 60 * 60 * 1000);
}

function modelWithoutProvider(model: string): string {
  return normalizeModelName(model || "");
}

async function resolvePricing(provider: string, model: string): Promise<JsonRecord | null> {
  const exact = await getPricingForModel(provider, model);
  if (exact) return toRecord(exact);
  const normalized = modelWithoutProvider(model);
  if (normalized && normalized !== model) {
    const fallback = await getPricingForModel(provider, normalized);
    if (fallback) return toRecord(fallback);
  }
  return null;
}

async function attachCosts(rows: ComboForecastUsageRow[]): Promise<CostedUsageRow[]> {
  const pricingCache = new Map<string, JsonRecord | null>();

  const getPricing = async (provider: string, model: string) => {
    const cacheKey = `${provider}\n${model}`;
    if (!pricingCache.has(cacheKey)) {
      pricingCache.set(cacheKey, await resolvePricing(provider, model));
    }
    return pricingCache.get(cacheKey) ?? null;
  };

  const costed: CostedUsageRow[] = [];
  for (const row of rows) {
    const pricing = await getPricing(row.provider, row.model);
    const costUsd = computeCostFromPricing(
      pricing,
      {
        input: row.inputTokens,
        output: row.outputTokens,
        cacheRead: row.cacheReadTokens,
        cacheCreation: row.cacheCreationTokens,
        reasoning: row.reasoningTokens,
      },
      { provider: row.provider, model: row.model, serviceTier: "standard", aggregatedTokens: true }
    );
    // A credit-metered provider is billed by the credits the upstream reports, and
    // `call_logs` does not carry them: there is no token tariff to forecast from. The
    // row counts as unpriced, so coverage reports the gap instead of a misleading $0.
    costed.push({
      ...row,
      costUsd,
      pricingCovered: Boolean(pricing) && !isCreditMeteredProvider(row.provider),
    });
  }
  return costed;
}

/** What is left in percent. A provider can report more used than the limit: that is 0% left. */
function latestRemaining(snapshot: QuotaSnapshotRow): number | null {
  const view = snapshot as unknown as QuotaSnapshotView;
  return typeof view.remainingPercentage === "number"
    ? Math.max(0, view.remainingPercentage)
    : null;
}

function snapshotTime(snapshot: QuotaSnapshotRow): string {
  return String((snapshot as unknown as QuotaSnapshotView).createdAt ?? "");
}

function rankRisk(level: ComboForecastRiskLevel): number {
  return { critical: 4, high: 3, medium: 2, low: 1, unknown: 0 }[level];
}

/** Higher risk first, then the one that runs out sooner, then the one with less left. */
function isMoreUrgent(
  left: ComboForecastTarget["quota"],
  right: ComboForecastTarget["quota"]
): boolean {
  const rankDiff = rankRisk(left.risk) - rankRisk(right.risk);
  if (rankDiff !== 0) return rankDiff > 0;
  const daysLeft = (quota: ComboForecastTarget["quota"]) =>
    quota.remainingPct === 0 ? 0 : (quota.timeToExhaustDays ?? Infinity);
  if (daysLeft(left) !== daysLeft(right)) return daysLeft(left) < daysLeft(right);
  return (left.projectedRemainingPct ?? 101) < (right.projectedRemainingPct ?? 101);
}

function rateQuotaRisk(projectedRemainingPct: number, fastUse: boolean): ComboForecastRiskLevel {
  if (projectedRemainingPct <= 0) return "critical";
  if (projectedRemainingPct < 10) return "high";
  if (projectedRemainingPct < 25 || fastUse) return "medium";
  return "low";
}

/** Readings of one limit of one account, oldest first. */
function groupByQuotaWindow(snapshots: QuotaSnapshotRow[]): QuotaSnapshotRow[][] {
  const ordered = [...snapshots].sort((left, right) =>
    snapshotTime(left).localeCompare(snapshotTime(right))
  );
  const windows = new Map<string, QuotaSnapshotRow[]>();
  for (const snapshot of ordered) {
    const view = snapshot as unknown as QuotaSnapshotView;
    const key = `${view.connectionId ?? ""}\n${view.windowKey ?? ""}`;
    const rows = windows.get(key) ?? [];
    rows.push(snapshot);
    windows.set(key, rows);
  }
  return [...windows.values()];
}

function groupByAccount(snapshots: QuotaSnapshotRow[]): Map<string, QuotaSnapshotRow[]> {
  const accounts = new Map<string, QuotaSnapshotRow[]>();
  for (const snapshot of snapshots) {
    const id = (snapshot as unknown as QuotaSnapshotView).connectionId ?? "";
    const rows = accounts.get(id) ?? [];
    rows.push(snapshot);
    accounts.set(id, rows);
  }
  return accounts;
}

/** Codex and Antigravity keep separate limits for some models: leave out the ones of other models. */
function selectWindowsForModel(
  windows: QuotaSnapshotRow[][],
  target: ResolvedComboTargetView
): QuotaSnapshotRow[][] {
  const nameOf = (rows: QuotaSnapshotRow[]) =>
    (rows[0] as unknown as QuotaSnapshotView).windowKey ?? "";
  if (target.provider === "codex") {
    const applies = getCodexQuotaWindowFilterForModel(target.modelStr);
    return applies ? windows.filter((rows) => applies(nameOf(rows))) : windows;
  }
  if (!isAntigravityQuotaProvider(target.provider)) return windows;
  const names = new Set(selectAntigravityQuotaWindowNames(windows.map(nameOf), target.modelStr));
  return windows.filter((rows) => names.has(nameOf(rows)));
}

/** Accounts that cannot answer now: switched off, or refused by the provider. */
async function getUnusableAccounts(): Promise<Set<string>> {
  const connections = await getRawProviderConnections({}, undefined, undefined, [
    "id",
    "is_active",
    "test_status",
  ]);
  const isUnusable = ({ isActive, testStatus }: JsonRecord) =>
    (isActive !== undefined && !isActive) || isParkedTestStatus(testStatus);
  return new Set(connections.filter(isUnusable).map((entry) => String(entry.id)));
}

/** The forecast with more left. One without a current reading comes last. */
function pickMoreLeft(
  best: ComboForecastTarget["quota"],
  quota: ComboForecastTarget["quota"]
): ComboForecastTarget["quota"] {
  const rank = ({ risk }: ComboForecastTarget["quota"]) =>
    risk === "unknown" ? 5 : rankRisk(risk);
  if (rank(quota) !== rank(best)) return rank(quota) < rank(best) ? quota : best;
  return (quota.projectedRemainingPct ?? -1) > (best.projectedRemainingPct ?? -1) ? quota : best;
}

/**
 * Any account of the target can answer (a pinned one is its whole `allowedConnectionIds`). The
 * target only runs out when the account with the most left does, so that is the one shown.
 */
function buildTargetQuotaForecast(
  snapshots: QuotaSnapshotRow[],
  target: ResolvedComboTargetView,
  unusableAccounts: Set<string>,
  rangeDays: number,
  horizonDays: number,
  now: number
): ComboForecastTarget["quota"] {
  const allowed = target.allowedConnectionIds ?? [];
  const canAnswer = (id: string) =>
    !unusableAccounts.has(id) && (allowed.length === 0 || allowed.includes(id));
  const accounts = [...groupByAccount(snapshots)].filter(([id]) => canAnswer(id));
  if (accounts.length === 0) {
    return buildQuotaForecast(snapshots, target, rangeDays, horizonDays, now);
  }
  return accounts
    .map(([, rows]) => buildQuotaForecast(rows, target, rangeDays, horizonDays, now))
    .reduce(pickMoreLeft);
}

/**
 * Forecast every limit by itself and return the tightest one.
 *
 * An account can have several limits at once (a 5h session plus a weekly one), and readings
 * of different limits, or of different accounts, cannot be subtracted from each other.
 */
function buildQuotaForecast(
  allSnapshots: QuotaSnapshotRow[],
  target: ResolvedComboTargetView,
  rangeDays: number,
  horizonDays: number,
  now: number
): ComboForecastTarget["quota"] {
  // The provider stopped reporting a retired window: its older readings are not current.
  const windows = groupByQuotaWindow(allSnapshots).filter(
    (rows) => !isRetiredQuotaSnapshot(rows[rows.length - 1])
  );
  const forecasts = selectWindowsForModel(windows, target)
    // #10095: a window the upstream did not report is a 0% placeholder, not a reading.
    .map((rows) => rows.filter((snapshot) => !isUnreportedQuotaSnapshot(snapshot)))
    .filter((rows) => rows.length > 0)
    .map((rows) => buildQuotaWindowForecast(rows, rangeDays, horizonDays, now));

  if (forecasts.length === 0) {
    return {
      scope: "none",
      remainingPct: null,
      depletionPctPerDay: null,
      projectedRemainingPct: null,
      timeToExhaustDays: null,
      risk: "unknown",
    };
  }

  return forecasts.reduce((tightest, forecast) =>
    isMoreUrgent(forecast, tightest) ? forecast : tightest
  );
}

function buildQuotaWindowForecast(
  rows: QuotaSnapshotRow[],
  rangeDays: number,
  horizonDays: number,
  now: number
): ComboForecastTarget["quota"] {
  const readings = rows.map(latestRemaining).filter((value): value is number => value !== null);
  const latest = rows[rows.length - 1] as unknown as QuotaSnapshotView;
  const resetInDays = daysFromMs(Date.parse(latest.nextResetAt ?? "") - now);
  // Used up, but the reset has passed since: the limit is renewed and not read again yet.
  const usedUp = latest.isExhausted === 1 || latestRemaining(rows[rows.length - 1]) === 0;
  const renewed = usedUp && resetInDays < 0;
  const exhausted = latest.isExhausted === 1 && !renewed;

  if (readings.length === 0 || renewed) {
    return {
      scope: "provider",
      remainingPct: null,
      depletionPctPerDay: null,
      projectedRemainingPct: null,
      timeToExhaustDays: null,
      risk: exhausted ? "critical" : "unknown",
    };
  }

  // Add up the drops: a rise is the limit starting over, and what was used before it counts too.
  const used = readings
    .slice(1)
    .reduce((sum, reading, index) => sum + Math.max(0, readings[index] - reading), 0);
  const lastRemaining = readings[readings.length - 1];
  // Full with no reset ahead: a session limit that is not running, so there is no use to project.
  const idle = lastRemaining >= 100 && !(resetInDays > 0);
  const depletionPctPerDay = idle ? 0 : used / rangeDays;

  // The limit is full again after its reset, so today's rest only has to last until then.
  const resetsWithinHorizon = resetInDays > 0 && resetInDays < horizonDays;
  const projectionDays = resetsWithinHorizon ? resetInDays : horizonDays;
  const projectedRemainingPct = Math.max(0, lastRemaining - depletionPctPerDay * projectionDays);
  const daysLeft = depletionPctPerDay > 0 ? lastRemaining / depletionPctPerDay : null;
  const timeToExhaustDays =
    daysLeft !== null && resetInDays > 0 && daysLeft > resetInDays ? null : daysLeft;

  const fastUse = depletionPctPerDay >= 5 && !resetsWithinHorizon;

  return {
    scope: "provider",
    remainingPct: roundNumber(lastRemaining, 1),
    depletionPctPerDay: roundNumber(depletionPctPerDay, 2),
    projectedRemainingPct: roundNumber(projectedRemainingPct, 1),
    timeToExhaustDays: timeToExhaustDays === null ? null : roundNumber(timeToExhaustDays, 1),
    risk: exhausted ? "critical" : rateQuotaRisk(projectedRemainingPct, fastUse),
  };
}

function getConfidence(
  requests: number,
  pricingCoveragePct: number
): ComboForecastMetrics["confidence"] {
  if (requests <= 0) return "no_data";
  if (requests >= 100 && pricingCoveragePct >= 80) return "high";
  if (requests >= 20 && pricingCoveragePct >= 50) return "medium";
  return "low";
}

function summarizeQuotaRisk(targets: ComboForecastTarget[]): ComboForecastQuotaRisk {
  const knownTargets = targets.filter((target) => target.quota.risk !== "unknown");
  if (knownTargets.length === 0) {
    return {
      level: "unknown",
      projectedWorstRemainingPct: null,
      timeToExhaustDays: null,
      worstTargetExecutionKey: null,
    };
  }

  const worst = knownTargets.reduce((currentWorst, target) =>
    isMoreUrgent(target.quota, currentWorst.quota) ? target : currentWorst
  );

  return {
    level: worst.quota.risk,
    projectedWorstRemainingPct: worst.quota.projectedRemainingPct,
    timeToExhaustDays: worst.quota.timeToExhaustDays,
    worstTargetExecutionKey: worst.executionKey,
  };
}

function quotaCoverage(
  targets: ComboForecastTarget[]
): ComboForecastMetrics["dataQuality"]["quotaCoverage"] {
  if (targets.length === 0) return "none";
  const withConnection = targets.filter((target) => target.quota.scope === "connection").length;
  const withProvider = targets.filter((target) => target.quota.scope === "provider").length;
  const covered = withConnection + withProvider;
  if (covered === 0) return "none";
  if (withConnection === targets.length) return "connection";
  if (withProvider === targets.length) return "provider";
  return "partial";
}

function groupRowsByExecutionKey(rows: CostedUsageRow[]): Map<string, CostedUsageRow[]> {
  const grouped = new Map<string, CostedUsageRow[]>();
  for (const row of rows) {
    const key = row.executionKey || row.stepId || `${row.provider}/${row.model}`;
    const bucket = grouped.get(key) ?? [];
    bucket.push(row);
    grouped.set(key, bucket);
  }
  return grouped;
}

async function buildComboForecast(
  combo: ComboRecord,
  allCombos: ComboRecord[],
  rows: CostedUsageRow[],
  unusableAccounts: Set<string>,
  rangeDays: number,
  horizonDays: number,
  projectionFactor: number,
  since: string,
  now: number
): Promise<ComboForecastMetrics | null> {
  const comboId = typeof combo.id === "string" ? combo.id : "";
  const comboName = typeof combo.name === "string" ? combo.name : "";
  if (!comboId || !comboName) return null;

  const targets = resolveNestedComboTargets(
    {
      ...combo,
      name: comboName,
      models: combo.models ?? [],
      config: toRecord(combo.config),
      autoConfig: toRecord(combo.autoConfig),
    },
    allCombos.map((item) => ({
      ...item,
      name: typeof item.name === "string" ? item.name : "",
      models: item.models ?? [],
    }))
  ) as ResolvedComboTargetView[];
  const rowsByTarget = groupRowsByExecutionKey(rows);
  const totalRequests = rows.reduce((sum, row) => sum + row.requests, 0);
  const totalCostUsd = rows.reduce((sum, row) => sum + row.costUsd, 0);
  const totalTokens = rows.reduce((sum, row) => sum + row.totalTokens, 0);
  const pricedRequests = rows.reduce(
    (sum, row) => sum + (row.pricingCovered ? row.requests : 0),
    0
  );
  const pricingCoveragePct = totalRequests > 0 ? (pricedRequests / totalRequests) * 100 : 0;

  const targetForecasts: ComboForecastTarget[] = [];
  for (const target of targets) {
    const targetRows =
      rowsByTarget.get(target.executionKey) || rowsByTarget.get(target.stepId) || [];
    const targetRequests = targetRows.reduce((sum, row) => sum + row.requests, 0);
    const targetCost = targetRows.reduce((sum, row) => sum + row.costUsd, 0);
    const targetTokens = targetRows.reduce((sum, row) => sum + row.totalTokens, 0);

    let quotaSnapshots: QuotaSnapshotRow[] = [];
    let scope: ComboForecastTarget["quota"]["scope"] = "none";
    if (target.connectionId) {
      quotaSnapshots = getQuotaSnapshots({
        provider: target.provider,
        connectionId: target.connectionId,
        since,
      });
      if (quotaSnapshots.length > 0) scope = "connection";
    }
    if (quotaSnapshots.length === 0) {
      quotaSnapshots = getQuotaSnapshots({ provider: target.provider, since });
      if (quotaSnapshots.length > 0) scope = "provider";
    }
    const quota = buildTargetQuotaForecast(
      quotaSnapshots,
      target,
      unusableAccounts,
      rangeDays,
      horizonDays,
      now
    );
    quota.scope = scope;

    targetForecasts.push({
      executionKey: target.executionKey,
      stepId: target.stepId,
      provider: target.provider,
      model: target.modelStr,
      connectionId: target.connectionId,
      label: target.label,
      trafficShare: totalRequests > 0 ? roundNumber(targetRequests / totalRequests, 4) : 0,
      history: {
        requests: targetRequests,
        costUsd: roundNumber(targetCost, 6),
        totalTokens: targetTokens,
      },
      forecast: {
        projectedRequests: Math.round(targetRequests * projectionFactor),
        projectedCostUsd: roundNumber(targetCost * projectionFactor, 6),
        projectedTokens: Math.round(targetTokens * projectionFactor),
      },
      quota,
    });
  }

  const notes: string[] = [];
  if (totalRequests === 0) {
    notes.push("No historical combo traffic in the selected range; forecast is unavailable.");
  }
  if (pricingCoveragePct < 100 && totalRequests > 0) {
    notes.push("Some target models have no pricing data; cost forecast may be underreported.");
  }
  notes.push("Call logs do not include service tier; standard pricing is assumed.");

  return {
    comboId,
    comboName,
    strategy:
      typeof combo.strategy === "string" && combo.strategy.trim().length > 0
        ? combo.strategy
        : "priority",
    confidence: getConfidence(totalRequests, pricingCoveragePct),
    history: {
      requests: totalRequests,
      inputTokens: rows.reduce((sum, row) => sum + row.inputTokens, 0),
      outputTokens: rows.reduce((sum, row) => sum + row.outputTokens, 0),
      cacheReadTokens: rows.reduce((sum, row) => sum + row.cacheReadTokens, 0),
      cacheCreationTokens: rows.reduce((sum, row) => sum + row.cacheCreationTokens, 0),
      reasoningTokens: rows.reduce((sum, row) => sum + row.reasoningTokens, 0),
      totalTokens,
      costUsd: roundNumber(totalCostUsd, 6),
      avgDailyCostUsd: roundNumber(totalCostUsd / rangeDays, 6),
    },
    forecast: {
      projectedRequests: Math.round(totalRequests * projectionFactor),
      projectedTokens: Math.round(totalTokens * projectionFactor),
      projectedCostUsd: roundNumber(totalCostUsd * projectionFactor, 6),
    },
    quotaRisk: summarizeQuotaRisk(targetForecasts),
    targets: targetForecasts,
    dataQuality: {
      pricingCoveragePct: roundNumber(pricingCoveragePct, 1),
      quotaCoverage: quotaCoverage(targetForecasts),
      notes,
    },
  };
}

export async function buildComboForecastResponse(opts: {
  range: UtilizationTimeRange;
  horizon: ComboForecastHorizon;
  comboId?: string;
  now?: number;
  combos?: ComboRecord[];
}): Promise<ComboForecastResponse> {
  const now = opts.now ?? Date.now();
  const since = getRangeStartIso(opts.range, now);
  const allCombos = opts.combos ?? ((await getCombos()) as ComboRecord[]);
  const rangeDays = daysFromMs(RANGE_MS[opts.range]);
  const horizonDays = daysFromMs(HORIZON_MS[opts.horizon]);
  const projectionFactor = HORIZON_MS[opts.horizon] / RANGE_MS[opts.range];

  let combos: ComboRecord[] = [];
  if (opts.comboId) {
    const combo =
      allCombos.find((entry) => entry.id === opts.comboId) ||
      ((await getComboById(opts.comboId)) as ComboRecord | null);
    combos = combo ? [combo] : [];
  } else {
    combos = allCombos;
  }

  if (combos.length === 0) {
    return {
      timeRange: opts.range,
      horizon: opts.horizon,
      asOf: new Date(now).toISOString(),
      method: "linear_history",
      combos: [],
    };
  }

  const comboNames = new Set(
    combos
      .map((combo) => (typeof combo.name === "string" ? combo.name : null))
      .filter((name): name is string => Boolean(name))
  );
  const onlyComboName = comboNames.size === 1 ? Array.from(comboNames)[0] : undefined;
  const usageRows = await attachCosts(
    getComboForecastUsageRows({ since, comboName: onlyComboName })
  );
  const rowsByCombo = new Map<string, CostedUsageRow[]>();
  for (const row of usageRows) {
    if (!comboNames.has(row.comboName)) continue;
    const bucket = rowsByCombo.get(row.comboName) ?? [];
    bucket.push(row);
    rowsByCombo.set(row.comboName, bucket);
  }

  const unusableAccounts = await getUnusableAccounts();
  const forecasts = await Promise.all(
    combos.map((combo) =>
      buildComboForecast(
        combo,
        allCombos,
        rowsByCombo.get(String(combo.name)) ?? [],
        unusableAccounts,
        rangeDays,
        horizonDays,
        projectionFactor,
        since,
        now
      )
    )
  );

  return {
    timeRange: opts.range,
    horizon: opts.horizon,
    asOf: new Date(now).toISOString(),
    method: "linear_history",
    combos: forecasts.filter((entry): entry is ComboForecastMetrics => entry !== null),
  };
}
