import type { ApiKeyTotalsRow, ApiKeyUsageRow } from "../db/usageAnalytics";
import { roundCost, toStringValue } from "./analyticsPricing";

type UsageRow = ApiKeyUsageRow;
type KeyMetadata = { latestName: string; aliases: Set<string> };
type ApiKeyTotal = {
  apiKeyId: string;
  apiKeyName: string;
  requests: number;
  totalTokens: number;
  cost: number;
  lastUsed: string | null;
};

export function makeApiKeyUsageGroup(apiKeyId: string, fallbackName: string): string {
  return apiKeyId ? `id:${apiKeyId}` : `name:${fallbackName}`;
}

export function addApiKeyAlias(target: Set<string>, value: unknown): void {
  if (typeof value !== "string") return;
  const trimmed = value.trim();
  if (trimmed) target.add(trimmed);
}

/** Name-only legacy rows contribute last use, never another key's requests, tokens, or cost. */
export function buildApiKeyTotals(
  rows: ApiKeyTotalsRow[],
  apiKeys: Array<{ id?: unknown; name?: unknown }>,
  rowCost: (row: ApiKeyTotalsRow) => number
): ApiKeyTotal[] {
  const totalsById = new Map<string, ApiKeyTotal>();
  const totalsByName = new Map<string, ApiKeyTotal[]>();
  for (const apiKey of apiKeys) {
    if (typeof apiKey.id !== "string" || typeof apiKey.name !== "string") continue;
    const totals: ApiKeyTotal = {
      apiKeyId: apiKey.id,
      apiKeyName: apiKey.name,
      requests: 0,
      totalTokens: 0,
      cost: 0,
      lastUsed: null,
    };
    totalsById.set(apiKey.id, totals);
    totalsByName.set(apiKey.name, [...(totalsByName.get(apiKey.name) || []), totals]);
  }
  const noteLastUsed = (totals: ApiKeyTotal, lastUsed: string | null) => {
    if (lastUsed && (!totals.lastUsed || lastUsed > totals.lastUsed)) totals.lastUsed = lastUsed;
  };
  for (const row of rows) {
    if (!row.apiKeyId) {
      for (const totals of totalsByName.get(row.apiKeyName || "") || []) {
        noteLastUsed(totals, row.lastUsed);
      }
      continue;
    }
    const totals = totalsById.get(row.apiKeyId);
    if (!totals) continue;
    totals.requests += Number(row.requests) || 0;
    totals.totalTokens += (Number(row.promptTokens) || 0) + (Number(row.completionTokens) || 0);
    totals.cost += rowCost(row);
    noteLastUsed(totals, row.lastUsed);
  }
  return Array.from(totalsById.values(), (totals) => ({
    ...totals,
    cost: roundCost(totals.cost),
  }));
}

function resolveApiKeyDisplayName(
  apiKeyId: string,
  apiKeyGroupKey: string,
  info: KeyMetadata | undefined,
  currentNames: Map<string, string>
): string {
  return (
    (apiKeyId ? currentNames.get(apiKeyId) : undefined) ||
    info?.latestName ||
    apiKeyId ||
    apiKeyGroupKey ||
    "Unknown API key"
  );
}

export function buildApiKeyUsage(
  rows: UsageRow[],
  metadata: Map<string, KeyMetadata>,
  currentNames: Map<string, string>,
  rowCost: (row: UsageRow) => number
) {
  const grouped = new Map<
    string,
    {
      apiKey: string;
      apiKeyId: string | null;
      apiKeyName: string;
      historicalApiKeyNames: string[];
      requests: number;
      promptTokens: number;
      completionTokens: number;
      totalTokens: number;
      cost: number;
    }
  >();
  for (const row of rows) {
    const apiKeyId = toStringValue(row.apiKeyId);
    const apiKeyGroupKey = toStringValue(row.apiKeyGroupKey, "unknown");
    const key = makeApiKeyUsageGroup(apiKeyId, apiKeyGroupKey);
    const info = metadata.get(key);
    const apiKeyName = resolveApiKeyDisplayName(apiKeyId, apiKeyGroupKey, info, currentNames);
    const existing = grouped.get(key) || {
      apiKey: apiKeyId && apiKeyName !== apiKeyId ? `${apiKeyName} (${apiKeyId})` : apiKeyName,
      apiKeyId: apiKeyId || null,
      apiKeyName,
      historicalApiKeyNames: Array.from(info?.aliases || []),
      requests: 0,
      promptTokens: 0,
      completionTokens: 0,
      totalTokens: 0,
      cost: 0,
    };
    existing.requests += Number(row.requests);
    existing.promptTokens += Number(row.promptTokens);
    existing.completionTokens += Number(row.completionTokens);
    existing.totalTokens += Number(row.totalTokens);
    existing.cost += rowCost(row);
    grouped.set(key, existing);
  }
  return Array.from(grouped.values())
    .map((row) => ({ ...row, cost: roundCost(row.cost) }))
    .sort((left, right) => right.cost - left.cost);
}

export interface DailyApiKeySeriesEntry {
  key: string;
  apiKeyId: string | null;
  apiKeyName: string;
  totalCost: number;
}

export type DailyCostByApiKeyRow = { date: string } & Record<string, number | string>;

export interface DailyCostByApiKeyResult {
  apiKeySeries: DailyApiKeySeriesEntry[];
  dailyCostByApiKey: DailyCostByApiKeyRow[];
}

function getOrCreateDayMap(
  byDate: Map<string, Map<string, number>>,
  date: string
): Map<string, number> {
  const existing = byDate.get(date);
  if (existing) return existing;
  const created = new Map<string, number>();
  byDate.set(date, created);
  return created;
}

/**
 * Group per-day, per-API-key rows into zero-filled daily cost series ordered by descending
 * total cost so stacked charts render every series consistently across all active days.
 */
export function buildDailyCostByApiKey(
  rows: UsageRow[],
  metadata: Map<string, KeyMetadata>,
  currentNames: Map<string, string>,
  rowCost: (row: UsageRow) => number,
  dates?: string[]
): DailyCostByApiKeyResult {
  const seriesMeta = new Map<string, DailyApiKeySeriesEntry>();
  const byDate = new Map<string, Map<string, number>>();
  for (const date of dates || []) {
    if (date) byDate.set(date, new Map());
  }

  for (const row of rows) {
    const date = toStringValue(row.date);
    if (!date) continue;
    const apiKeyId = toStringValue(row.apiKeyId);
    const apiKeyGroupKey = toStringValue(row.apiKeyGroupKey, "unknown");
    const groupKey = makeApiKeyUsageGroup(apiKeyId, apiKeyGroupKey);
    const cost = rowCost(row);

    const series = seriesMeta.get(groupKey) || {
      key: groupKey,
      apiKeyId: apiKeyId || null,
      apiKeyName: resolveApiKeyDisplayName(
        apiKeyId,
        apiKeyGroupKey,
        metadata.get(groupKey),
        currentNames
      ),
      totalCost: 0,
    };
    series.totalCost += cost;
    seriesMeta.set(groupKey, series);

    const dayCosts = getOrCreateDayMap(byDate, date);
    dayCosts.set(groupKey, (dayCosts.get(groupKey) || 0) + cost);
  }

  const apiKeySeries = Array.from(seriesMeta.values())
    .map((entry) => ({ ...entry, totalCost: roundCost(entry.totalCost) }))
    .sort((left, right) => right.totalCost - left.totalCost || left.key.localeCompare(right.key));

  const dailyCostByApiKey: DailyCostByApiKeyRow[] = Array.from(byDate.keys())
    .sort()
    .map((date) => {
      const dayCosts = byDate.get(date)!;
      const entry: DailyCostByApiKeyRow = { date };
      for (const series of apiKeySeries) {
        entry[series.key] = roundCost(dayCosts.get(series.key) || 0);
      }
      return entry;
    });

  return { apiKeySeries, dailyCostByApiKey };
}
