"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useDisplayTimeZone } from "@/shared/hooks/useDisplayTimeZone";
import { dateKeyInTimeZone } from "@/shared/utils/displayTimeZone";
import { useProviderNodeMap, resolveProviderName } from "@/lib/display/useProviderNodeMap";
import { SortableTableHead } from "@omniroute/ui-kit/data-table-shell";
import { MetricCard } from "@omniroute/ui-kit/metric-card";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import { Progress } from "@omniroute/ui-kit/progress";
import type { StatProps } from "@omniroute/ui-kit/stat";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omniroute/ui-kit/table";
import { EmptyState, SegmentedControl, CardSkeleton } from "@/shared/components";
import Card from "@/shared/components/Card";
import Badge from "@/shared/components/Badge";
import Button from "@/shared/components/Button";
import Input from "@/shared/components/Input";
import Icon from "@/shared/components/Icon";
import { ActivityCalendar } from "@/shared/components/analytics/ActivityCalendar";
import {
  getServiceTierDisplayLabel,
  type TranslationFn as CostTranslationFn,
} from "@/shared/utils/serviceTierLabels";
import dynamic from "next/dynamic";

const CostTrendCard = dynamic(
  () => import("./components/CostCharts").then((m) => ({ default: m.CostTrendCard })),
  { ssr: false }
);
const ProviderSpendCard = dynamic(
  () => import("./components/CostCharts").then((m) => ({ default: m.ProviderSpendCard })),
  { ssr: false }
);
const WeeklyPatternCard = dynamic(
  () => import("./components/CostCharts").then((m) => ({ default: m.WeeklyPatternCard })),
  { ssr: false }
);

import {
  buildCostExplorerRows,
  type CostExplorerGroupBy,
  type CostExplorerRow,
  type CostExplorerSortDirection,
  type CostExplorerSortKey,
} from "./costExplorerUtils";

import {
  parseApiKeyIds,
  parseCostRange,
  parseExplorerGroupBy,
  type CostRange,
} from "./costExplorerParams";
import { ApiKeyUsageLimitCard } from "./components/ApiKeyUsageLimitCard";
import { TopListCard } from "./components/TopListCard";
import { useApiKeyUsageLimits } from "./useApiKeyUsageLimits";

interface UsageAnalyticsSummary {
  totalCost: number;
  totalRequests: number;
  uniqueModels: number;
  uniqueAccounts: number;
  uniqueApiKeys: number;
  totalTokens: number;
  promptTokens: number;
  completionTokens: number;
  fallbackCount: number;
  fallbackRatePct: number;
  requestedModelCoveragePct: number;
  streak: number;
  flexRequests?: number;
  flexCost?: number;
  flexSavings?: number;
  flexUsageSavingsTokens?: number;
}

interface UsageAnalyticsProviderRow {
  provider: string;
  requests: number;
  totalTokens: number;
  cost: number;
}

interface UsageAnalyticsModelRow {
  model: string;
  requests: number;
  totalTokens: number;
  cost: number;
}

interface UsageAnalyticsTrendRow {
  date: string;
  cost: number;
}

interface UsageAnalyticsApiKeyRow {
  apiKey: string;
  apiKeyId: string | null;
  apiKeyName: string;
  requests: number;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  cost: number;
}

interface UsageAnalyticsAccountRow {
  account: string;
  totalTokens: number;
  requests: number;
  cost: number;
}

interface UsageAnalyticsServiceTierRow {
  serviceTier: "standard" | "priority" | "flex";
  label: string;
  requests: number;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  cost: number;
  savings?: number;
  usageSavingsTokens?: number;
}

interface UsageAnalyticsPayload {
  summary: UsageAnalyticsSummary;
  hasUtcRollups?: boolean;
  byProvider: UsageAnalyticsProviderRow[];
  byModel: UsageAnalyticsModelRow[];
  byApiKey: UsageAnalyticsApiKeyRow[];
  byAccount: UsageAnalyticsAccountRow[];
  byServiceTier?: UsageAnalyticsServiceTierRow[];
  dailyTrend: UsageAnalyticsTrendRow[];
  weeklyPattern: Array<{ day: string; avgTokens: number; totalTokens: number }>;
  activityMap: Record<string, number>;
  presetSummaries?: Record<string, { totalCost: number }>;
  // The API reports whether the returned cost figures include token-price
  // equivalents for flat-rate subscriptions (route.ts). Billed-cost mode omits
  // it, so treat anything but an explicit `true` as billed money.
  includesFlatRateEstimates?: boolean;
}

const RANGE_OPTIONS: Array<{ value: CostRange; labelKey: string }> = [
  { value: "7d", labelKey: "range7d" },
  { value: "30d", labelKey: "range30d" },
  { value: "90d", labelKey: "range90d" },
  { value: "180d", labelKey: "range180d" },
  { value: "365d", labelKey: "range365d" },
  { value: "all", labelKey: "rangeAll" },
];

const EXPLORER_GROUP_OPTIONS: Array<{
  value: CostExplorerGroupBy;
  labelKey: string;
}> = [
  { value: "provider", labelKey: "groupProvider" },
  { value: "model", labelKey: "groupModel" },
  { value: "apiKey", labelKey: "groupApiKey" },
  { value: "account", labelKey: "groupAccount" },
  { value: "serviceTier", labelKey: "groupServiceTier" },
];

const SHORT_WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function formatWeekdayLabel(day: string, locale: string): string {
  const index = SHORT_WEEKDAY_INDEX[day.slice(0, 3)];
  if (index === undefined) return day;
  return new Intl.DateTimeFormat(locale, { weekday: "short" }).format(
    new Date(Date.UTC(2024, 0, 7 + index))
  );
}

export function createCurrencyFormatter(locale: string) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** USD with 6 / 4 / 2 fraction digits below $0.01 / $1 / above; 0 and non-finite are $0.00. */
function currencyCostFormatOptions(value: number): Intl.NumberFormatOptions {
  const numericValue = Number(value || 0);
  const absValue = Number.isFinite(numericValue) ? Math.abs(numericValue) : 0;
  const fractionDigits = absValue === 0 ? 2 : absValue < 0.01 ? 6 : absValue < 1 ? 4 : 2;
  return {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  };
}

function formatCurrencyCost(locale: string, value: number): string {
  const numericValue = Number(value || 0);
  return new Intl.NumberFormat(locale, currencyCostFormatOptions(numericValue)).format(
    Number.isFinite(numericValue) ? numericValue : 0
  );
}

/**
 * Kit `Stat` for a spend headline: the kit formats the number with the same precision rules as
 * `formatCurrencyCost`, and the value keeps its chart colour through the token's text-safe ink.
 */
function spendStat(
  locale: string,
  label: string,
  value: number,
  inkClass: string,
  hint?: string
): StatProps {
  const numericValue = Number(value || 0);
  const safeValue = Number.isFinite(numericValue) ? numericValue : 0;
  return {
    label,
    labelVariant: "eyebrow",
    value: safeValue,
    format: "currency",
    currency: "USD",
    locale,
    numberFormatOptions: currencyCostFormatOptions(safeValue),
    hint,
    className: inkClass,
  };
}

// A text cell that starts with = + - @ (after any spaces) or with a tab or carriage return runs as a
// formula in a spreadsheet. Model and key names come from clients, so a leading quote makes them text.
// Values passed as numbers are never changed.
const CSV_FORMULA_START = /^(?:[\t\r]|\s*[=+\-@])/;

function csvCell(value: string | number): string {
  let text = String(value);
  if (typeof value === "string" && CSV_FORMULA_START.test(text)) text = `'${text}`;
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

// The exports are consumed outside the app, where no i18n runtime is available
// and the header/summary keys are already English literals, so the estimate
// disclosure ships as an English marker alongside them.
const FLAT_RATE_ESTIMATE_CSV_NOTE =
  "Includes token-price estimates for flat-rate subscriptions; not billed cost.";

function generateCSV(analytics: UsageAnalyticsPayload, locale: string): string {
  const currencyFormatter = createCurrencyFormatter(locale);
  const lines: string[] = [];
  // Only an explicit `true` means estimate mode; omitted/false/malformed stays
  // billed-cost, which is what the API itself does with the query parameter.
  const includesEstimates = analytics.includesFlatRateEstimates === true;

  lines.push("# OmniRoute Cost Report");
  lines.push(`# Generated: ${new Date().toISOString()}`);
  if (includesEstimates) {
    lines.push(`# ${FLAT_RATE_ESTIMATE_CSV_NOTE}`);
  }
  lines.push("");
  lines.push("## Summary");
  lines.push("Metric,Value");
  lines.push(
    `${csvCell(includesEstimates ? "Total Cost (includes flat-rate estimates)" : "Total Cost")},${csvCell(currencyFormatter.format(analytics.summary.totalCost))}`
  );
  lines.push(`Total Requests,${analytics.summary.totalRequests}`);
  lines.push(`Unique Models,${analytics.summary.uniqueModels}`);
  lines.push(`Unique Accounts,${analytics.summary.uniqueAccounts}`);
  lines.push(`Total Tokens,${analytics.summary.totalTokens}`);
  lines.push("");

  lines.push("## Daily Cost Trend");
  lines.push("Date,Cost (USD)");
  for (const row of analytics.dailyTrend) {
    lines.push(`${csvCell(row.date)},${row.cost.toFixed(6)}`);
  }
  lines.push("");

  lines.push("## Cost by Provider");
  lines.push("Provider,Requests,Total Tokens,Cost (USD)");
  for (const row of analytics.byProvider) {
    lines.push(
      [row.provider, row.requests, row.totalTokens, row.cost.toFixed(6)].map(csvCell).join(",")
    );
  }
  lines.push("");

  lines.push("## Cost by Model");
  lines.push("Model,Requests,Total Tokens,Cost (USD)");
  for (const row of analytics.byModel) {
    lines.push(
      [row.model, row.requests, row.totalTokens, row.cost.toFixed(6)].map(csvCell).join(",")
    );
  }
  lines.push("");

  lines.push("## Cost by API Key");
  lines.push("API Key,Requests,Total Tokens,Cost (USD)");
  for (const row of analytics.byApiKey || []) {
    lines.push(
      [row.apiKeyName || row.apiKey, row.requests, row.totalTokens, row.cost.toFixed(6)]
        .map(csvCell)
        .join(",")
    );
  }
  lines.push("");

  lines.push("## Cost by Account");
  lines.push("Account,Requests,Total Tokens,Cost (USD)");
  for (const row of analytics.byAccount || []) {
    lines.push(
      [row.account, row.requests, row.totalTokens, row.cost.toFixed(6)].map(csvCell).join(",")
    );
  }

  return lines.join("\n");
}

function generateJSON(analytics: UsageAnalyticsPayload): string {
  return JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      includesFlatRateEstimates: analytics.includesFlatRateEstimates === true,
      summary: analytics.summary,
      dailyTrend: analytics.dailyTrend,
      weeklyPattern: analytics.weeklyPattern,
      activityMap: analytics.activityMap,
      byProvider: analytics.byProvider,
      byModel: analytics.byModel,
      byApiKey: analytics.byApiKey || [],
      byAccount: analytics.byAccount || [],
    },
    null,
    2
  );
}

function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function CostOverviewTab() {
  const t = useTranslations("costs");
  const tc = useTranslations("common");
  const locale = useLocale();
  const timeZone = useDisplayTimeZone();
  const nodeMap = useProviderNodeMap();
  const searchParams = useSearchParams();
  const apiKeyIdsParam = searchParams.get("apiKeyIds");
  const selectedApiKeyIds = useMemo(() => parseApiKeyIds(apiKeyIdsParam), [apiKeyIdsParam]);
  const selectedApiKeyId = selectedApiKeyIds.length === 1 ? selectedApiKeyIds[0] : null;
  const apiKeyFilter = useMemo(() => selectedApiKeyIds.join(","), [selectedApiKeyIds]);
  const currencyFormatter = useMemo(() => createCurrencyFormatter(locale), [locale]);
  const [range, setRange] = useState<CostRange>(() => parseCostRange(searchParams.get("range")));
  const [analytics, setAnalytics] = useState<UsageAnalyticsPayload | null>(null);
  const [presetCosts, setPresetCosts] = useState<Record<"1d" | "7d" | "30d", number>>({
    "1d": 0,
    "7d": 0,
    "30d": 0,
  });
  const [loading, setLoading] = useState(true);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [explorerGroupBy, setExplorerGroupBy] = useState<CostExplorerGroupBy>(() =>
    parseExplorerGroupBy(searchParams.get("groupBy"))
  );
  const [explorerSearch, setExplorerSearch] = useState("");
  const [explorerSortKey, setExplorerSortKey] = useState<CostExplorerSortKey>("cost");
  const [explorerSortDirection, setExplorerSortDirection] =
    useState<CostExplorerSortDirection>("desc");
  const {
    payload: apiKeyUsageLimits,
    loading: apiKeyUsageLimitsLoading,
    save: saveApiKeyUsageLimits,
  } = useApiKeyUsageLimits(selectedApiKeyId);

  useEffect(() => {
    let active = true;

    async function loadRange() {
      try {
        setLoading(true);
        setSummaryLoading(true);
        const params = new URLSearchParams({
          range,
          timeZone,
          presets: "1d,7d,30d",
          includeFlatRateEstimates: "true",
        });
        if (apiKeyFilter) params.set("apiKeyIds", apiKeyFilter);
        const response = await fetch(`/api/usage/analytics?${params.toString()}`);
        if (!response.ok) {
          throw new Error(t("overviewLoadFailed"));
        }
        const payload = (await response.json()) as UsageAnalyticsPayload;
        if (!active) return;
        setAnalytics(payload);
        if (payload.presetSummaries) {
          setPresetCosts({
            "1d": payload.presetSummaries["1d"]?.totalCost || 0,
            "7d": payload.presetSummaries["7d"]?.totalCost || 0,
            "30d": payload.presetSummaries["30d"]?.totalCost || 0,
          });
        }
        setError(null);
      } catch (loadError) {
        if (!active) return;
        setError(loadError instanceof Error ? loadError.message : t("overviewLoadFailed"));
      } finally {
        if (active) {
          setLoading(false);
          setSummaryLoading(false);
        }
      }
    }

    void loadRange();

    return () => {
      active = false;
    };
  }, [apiKeyFilter, range, t, timeZone]);

  const selectedRangeLabel = t(
    RANGE_OPTIONS.find((option) => option.value === range)?.labelKey || "range30d"
  );
  const summary = analytics?.summary || {
    totalCost: 0,
    totalRequests: 0,
    uniqueModels: 0,
    uniqueAccounts: 0,
    uniqueApiKeys: 0,
    totalTokens: 0,
    promptTokens: 0,
    completionTokens: 0,
    fallbackCount: 0,
    fallbackRatePct: 0,
    requestedModelCoveragePct: 0,
    streak: 0,
  };
  const hasCostData = summary.totalCost > 0;
  // The API opts this page into token-price equivalents for flat-rate
  // subscriptions (includeFlatRateEstimates=true above) and reports back whether
  // the figures actually carry them. Only an explicit `true` switches the page
  // to estimate wording — omitted, false, malformed or unknown values keep the
  // billed-cost presentation, matching the API's own default.
  const includesFlatRateEstimates = analytics?.includesFlatRateEstimates === true;

  const providersByCost = [...(analytics?.byProvider || [])]
    .filter((provider) => (hasCostData ? provider.cost > 0 : provider.requests > 0))
    .sort((left, right) => (hasCostData ? right.cost - left.cost : right.requests - left.requests))
    .map((row) => ({ ...row, provider: resolveProviderName(row.provider, nodeMap) }));
  const modelsByCost = [...(analytics?.byModel || [])]
    .filter((model) => (hasCostData ? model.cost > 0 : model.requests > 0))
    .sort((left, right) => (hasCostData ? right.cost - left.cost : right.requests - left.requests));
  const apiKeysByCost = [...(analytics?.byApiKey || [])]
    .filter((apiKey) => (hasCostData ? apiKey.cost > 0 : apiKey.requests > 0))
    .sort((left, right) => (hasCostData ? right.cost - left.cost : right.requests - left.requests));
  const accountsByCost = [...(analytics?.byAccount || [])]
    .filter((account) => (hasCostData ? account.cost > 0 : account.requests > 0))
    .sort((left, right) => (hasCostData ? right.cost - left.cost : right.requests - left.requests));
  const localizedAnalytics = useMemo<UsageAnalyticsPayload | null>(() => {
    if (!analytics?.byServiceTier) return analytics;
    return {
      ...analytics,
      byServiceTier: analytics.byServiceTier.map((row) => ({
        ...row,
        label: getServiceTierDisplayLabel(t as CostTranslationFn, row.serviceTier, row.label),
      })),
    };
  }, [analytics, t]);
  const avgCostPerRequest =
    summary.totalRequests > 0 ? summary.totalCost / summary.totalRequests : 0;
  const dailyTrend = analytics?.dailyTrend || [];
  const recentDays = dailyTrend.slice(-7);
  const avgDailyCost =
    recentDays.length > 0
      ? recentDays.reduce((sum, day) => sum + (day.cost || 0), 0) / recentDays.length
      : 0;
  const today = new Date(`${dateKeyInTimeZone(new Date(), timeZone)}T00:00:00Z`);
  const daysRemainingInMonth =
    new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 1, 0)).getUTCDate() -
    today.getUTCDate();
  const projectedMonthEnd =
    (presetCosts["30d"] || summary.totalCost) + avgDailyCost * daysRemainingInMonth;
  const trendLength = dailyTrend.length;
  const halfLength = Math.floor(trendLength / 2);
  const firstHalf = dailyTrend.slice(0, halfLength);
  const secondHalf = dailyTrend.slice(halfLength);
  const firstHalfCost = firstHalf.reduce((sum, day) => sum + (day.cost || 0), 0);
  const secondHalfCost = secondHalf.reduce((sum, day) => sum + (day.cost || 0), 0);
  const costChangePct =
    firstHalfCost > 0
      ? ((secondHalfCost - firstHalfCost) / firstHalfCost) * 100
      : secondHalfCost > 0
        ? 100
        : 0;
  const explorerRows = useMemo(
    () =>
      buildCostExplorerRows({
        analytics: localizedAnalytics,
        groupBy: explorerGroupBy,
        searchQuery: explorerSearch,
        sortKey: explorerSortKey,
        sortDirection: explorerSortDirection,
      }),
    [localizedAnalytics, explorerGroupBy, explorerSearch, explorerSortDirection, explorerSortKey]
  );
  const explorerVisibleRows = explorerRows.slice(0, 50);

  function handleExplorerSort(sortKey: CostExplorerSortKey) {
    if (explorerSortKey === sortKey) {
      setExplorerSortDirection((direction) => (direction === "asc" ? "desc" : "asc"));
      return;
    }

    setExplorerSortKey(sortKey);
    setExplorerSortDirection(sortKey === "name" ? "asc" : "desc");
  }

  if (loading && !analytics) {
    return <CardSkeleton />;
  }

  if (error && !analytics) {
    return (
      <Card className="p-6">
        <EmptyState icon="payments" title={t("overviewTitle")} description={error} />
      </Card>
    );
  }

  // Nothing was spent and nothing was requested in the window: one empty state replaces four
  // zeroed metric cards, a zeroed request summary, a Cost Explorer with no rows and a zeroed
  // token card.
  const isEmpty = !summaryLoading && summary.totalCost <= 0 && summary.totalRequests <= 0;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        compact
        title={t("overviewTitle")}
        description={t("overviewDescription")}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            {summary.streak > 0 && (
              <Badge variant="warning" icon={<Icon name="local_fire_department" size={14} />}>
                <span className="font-semibold">{summary.streak}</span>
                <span className="opacity-80">{t("dayStreak")}</span>
              </Badge>
            )}
            {analytics && summary.totalCost > 0 && (
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  icon="download"
                  onClick={() => {
                    const csv = generateCSV(analytics, locale);
                    const dateStr = new Date().toISOString().slice(0, 10);
                    downloadFile(csv, `omniroute-costs-${range}-${dateStr}.csv`, "text/csv");
                  }}
                  title={t("exportCSV")}
                  aria-label={t("exportCSV")}
                >
                  CSV
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  icon="download"
                  onClick={() => {
                    const json = generateJSON(analytics);
                    const dateStr = new Date().toISOString().slice(0, 10);
                    downloadFile(
                      json,
                      `omniroute-costs-${range}-${dateStr}.json`,
                      "application/json"
                    );
                  }}
                  title={t("exportJSON")}
                  aria-label={t("exportJSON")}
                >
                  JSON
                </Button>
              </div>
            )}
            <SegmentedControl
              semantics="radio"
              aria-label={tc("timeRange")}
              options={RANGE_OPTIONS.map((option) => ({
                value: option.value,
                label: t(option.labelKey),
              }))}
              value={range}
              onChange={(value) => setRange(value as CostRange)}
            />
          </div>
        }
      />

      {isEmpty ? (
        <Card className="p-6">
          <EmptyState
            icon="payments"
            title={t("noCostDataTitle")}
            description={t("noCostDataDescription")}
          />
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricCard
              stat={spendStat(
                locale,
                t("spendToday"),
                presetCosts["1d"],
                "[&_.ci-stat__value]:text-chart-4-ink"
              )}
              state={summaryLoading ? "loading" : "ready"}
              loadingLabel={tc("loading")}
            />
            <MetricCard
              stat={spendStat(
                locale,
                t("spend7d"),
                presetCosts["7d"],
                "[&_.ci-stat__value]:text-chart-2-ink"
              )}
              state={summaryLoading ? "loading" : "ready"}
              loadingLabel={tc("loading")}
            />
            <MetricCard
              stat={spendStat(
                locale,
                t("spend30d"),
                presetCosts["30d"],
                "[&_.ci-stat__value]:text-chart-3-ink"
              )}
              state={summaryLoading ? "loading" : "ready"}
              loadingLabel={tc("loading")}
            />
            <MetricCard
              stat={spendStat(
                locale,
                t("selectedWindow"),
                summary.totalCost,
                "[&_.ci-stat__value]:text-chart-5-ink",
                selectedRangeLabel
              )}
            />
          </div>

          {includesFlatRateEstimates && (
            <div className="flex items-start gap-2 rounded-lg border border-warning/20 bg-warning-bg px-4 py-3">
              <Icon name="info" size={16} className="mt-0.5 text-warning" />
              <p className="text-xs text-warning">{t("flatRateEstimateNotice")}</p>
            </div>
          )}

          {selectedApiKeyId && (
            <ApiKeyUsageLimitCard
              payload={apiKeyUsageLimits}
              loading={apiKeyUsageLimitsLoading}
              locale={locale}
              onSave={saveApiKeyUsageLimits}
            />
          )}

          <Card className="p-5">
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
              <CompactMetric
                label={t("requestsInWindow")}
                value={new Intl.NumberFormat(locale).format(summary.totalRequests || 0)}
              />
              <CompactMetric
                label={t("activeProviders")}
                value={new Intl.NumberFormat(locale).format(providersByCost.length)}
              />
              <CompactMetric
                label={t("activeModels")}
                value={new Intl.NumberFormat(locale).format(summary.uniqueModels || 0)}
              />
              <CompactMetric
                label={t("avgCostPerRequest")}
                value={formatCurrencyCost(locale, avgCostPerRequest)}
              />
            </div>
          </Card>

          <CostExplorerCard
            rows={explorerVisibleRows}
            totalRows={explorerRows.length}
            groupBy={explorerGroupBy}
            groupOptions={EXPLORER_GROUP_OPTIONS.map((option) => ({
              value: option.value,
              label: t(option.labelKey),
            }))}
            searchQuery={explorerSearch}
            sortKey={explorerSortKey}
            sortDirection={explorerSortDirection}
            locale={locale}
            hasCostData={hasCostData}
            onGroupByChange={setExplorerGroupBy}
            onSearchChange={setExplorerSearch}
            onSort={handleExplorerSort}
          />

          <Card className="p-5">
            <h3 className="ci-eyebrow mb-4" data-weight="medium">
              {t("tokenUsage")}
            </h3>
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
              <CompactMetric
                label={t("totalTokens")}
                value={new Intl.NumberFormat(locale, { notation: "compact" }).format(
                  summary.totalTokens || 0
                )}
              />
              <CompactMetric
                label={t("inputTokens")}
                value={new Intl.NumberFormat(locale, { notation: "compact" }).format(
                  summary.promptTokens || 0
                )}
              />
              <CompactMetric
                label={t("outputTokens")}
                value={new Intl.NumberFormat(locale, { notation: "compact" }).format(
                  summary.completionTokens || 0
                )}
              />
              <CompactMetric
                label={t("inputOutputRatio")}
                value={
                  summary.completionTokens > 0
                    ? `${(summary.promptTokens / summary.completionTokens).toFixed(1)}:1`
                    : "-"
                }
              />
            </div>
          </Card>

          {summary.totalRequests > 0 && (
            <Card className="p-5">
              <h3 className="ci-eyebrow mb-4" data-weight="medium">
                {t("routingEfficiency")}
              </h3>
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
                <Card.Section>
                  <p className="ci-eyebrow" data-weight="medium">
                    {t("fallbackCount")}
                  </p>
                  <p className="text-lg font-semibold text-text-main mt-1">
                    {new Intl.NumberFormat(locale).format(summary.fallbackCount || 0)}
                  </p>
                  <p className="text-xs text-text-muted mt-1">
                    {t("outOfRequests", {
                      total: new Intl.NumberFormat(locale).format(summary.totalRequests),
                    })}
                  </p>
                </Card.Section>
                <Card.Section>
                  <p className="ci-eyebrow" data-weight="medium">
                    {t("fallbackRate")}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <p
                      className={`text-lg font-semibold ${
                        (summary.fallbackRatePct || 0) > 10
                          ? "text-error"
                          : (summary.fallbackRatePct || 0) > 5
                            ? "text-warning"
                            : "text-success"
                      }`}
                    >
                      {(summary.fallbackRatePct || 0).toFixed(1)}%
                    </p>
                    <Icon
                      name={(summary.fallbackRatePct || 0) > 5 ? "warning" : "check_circle"}
                      size={16}
                      className={
                        (summary.fallbackRatePct || 0) > 10
                          ? "text-error"
                          : (summary.fallbackRatePct || 0) > 5
                            ? "text-warning"
                            : "text-success"
                      }
                    />
                  </div>
                </Card.Section>
                <Card.Section>
                  <p className="ci-eyebrow" data-weight="medium">
                    {t("modelCoverage")}
                  </p>
                  <p className="text-lg font-semibold text-text-main mt-1">
                    {(summary.requestedModelCoveragePct || 0).toFixed(1)}%
                  </p>
                  <p className="text-xs text-text-muted mt-1">{t("modelCoverageDesc")}</p>
                </Card.Section>
              </div>
            </Card>
          )}

          {summary.totalCost > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Icon name="trending_up" size={18} className="text-info" />
                  <h3 className="ci-eyebrow" data-weight="medium">
                    {t("monthlyForecast")}
                  </h3>
                </div>
                <div className="flex items-end gap-3">
                  <p className="text-3xl font-semibold text-info">
                    {currencyFormatter.format(projectedMonthEnd)}
                  </p>
                  <p className="text-xs text-text-muted pb-1">
                    {t("forecastBasis", { days: recentDays.length })}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-text-muted">
                  <span>{t("avgDailyCost")}:</span>
                  <span className="font-mono">{currencyFormatter.format(avgDailyCost)}</span>
                  <span>/</span>
                  <span>{t("daysRemaining", { days: daysRemainingInMonth })}</span>
                </div>
                {includesFlatRateEstimates && (
                  <p className="mt-2 text-xs text-warning">{t("flatRateEstimateForecast")}</p>
                )}
              </Card>

              <Card className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Icon name="compare_arrows" size={18} className="text-chart-3" />
                  <h3 className="ci-eyebrow" data-weight="medium">
                    {t("periodComparison")}
                  </h3>
                </div>
                <div className="flex items-end gap-3">
                  <p
                    className={`text-3xl font-semibold ${
                      costChangePct > 0
                        ? "text-error"
                        : costChangePct < 0
                          ? "text-success"
                          : "text-text-main"
                    }`}
                  >
                    {costChangePct > 0 ? "+" : ""}
                    {costChangePct.toFixed(1)}%
                  </p>
                  <Icon
                    name={
                      costChangePct > 0
                        ? "arrow_upward"
                        : costChangePct < 0
                          ? "arrow_downward"
                          : "remove"
                    }
                    size={18}
                    className={`mb-1 ${
                      costChangePct > 0
                        ? "text-error"
                        : costChangePct < 0
                          ? "text-success"
                          : "text-text-muted"
                    }`}
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <div className="text-text-muted">
                    <p>{t("previousPeriod")}</p>
                    <p className="font-mono text-text-main">
                      {currencyFormatter.format(firstHalfCost)}
                    </p>
                  </div>
                  <div className="text-text-muted">
                    <p>{t("currentPeriod")}</p>
                    <p className="font-mono text-text-main">
                      {currencyFormatter.format(secondHalfCost)}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {analytics?.hasUtcRollups && (
            <p className="text-xs text-text-muted">{tc("usageEvidence.utcRollupDates")}</p>
          )}
          {hasCostData && (
            <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_1fr] gap-4">
              <CostTrendCard
                title={t("costTrend")}
                rows={analytics?.dailyTrend || []}
                locale={locale}
              />
              <ProviderSpendCard
                title={t("providerShare")}
                rows={providersByCost}
                locale={locale}
              />
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <TopListCard
              title={t("topProviders")}
              nameKey="provider"
              valueKey="cost"
              secondaryKey="totalTokens"
              secondaryLabel={t("tokens")}
              rows={providersByCost}
              locale={locale}
              hasCostData={hasCostData}
              legacyFreeLabel={t("legacyFreeLabel")}
            />
            <TopListCard
              title={t("topModels")}
              nameKey="model"
              qualifierKey="provider"
              valueKey="cost"
              secondaryKey="totalTokens"
              secondaryLabel={t("tokens")}
              rows={modelsByCost}
              locale={locale}
              hasCostData={hasCostData}
              legacyFreeLabel={t("legacyFreeLabel")}
            />
          </div>

          {(apiKeysByCost.length > 0 || accountsByCost.length > 0) && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {apiKeysByCost.length > 0 && (
                <CostBreakdownTable
                  title={t("costByApiKey")}
                  rows={apiKeysByCost.slice(0, 8)}
                  columns={[
                    { key: "apiKeyName", label: t("apiKeyName"), align: "left" },
                    { key: "requests", label: t("requests"), align: "right", format: "number" },
                    {
                      key: "totalTokens",
                      label: t("tokens"),
                      align: "right",
                      format: "compact",
                    },
                    { key: "cost", label: t("cost"), align: "right", format: "currency" },
                  ]}
                  locale={locale}
                  legacyFreeLabel={t("legacyFreeLabel")}
                />
              )}
              {accountsByCost.length > 0 && (
                <CostBreakdownTable
                  title={t("costByAccount")}
                  rows={accountsByCost.slice(0, 8)}
                  columns={[
                    { key: "account", label: t("account"), align: "left" },
                    { key: "requests", label: t("requests"), align: "right", format: "number" },
                    {
                      key: "totalTokens",
                      label: t("tokens"),
                      align: "right",
                      format: "compact",
                    },
                    { key: "cost", label: t("cost"), align: "right", format: "currency" },
                  ]}
                  locale={locale}
                  legacyFreeLabel={t("legacyFreeLabel")}
                />
              )}
            </div>
          )}

          {summary.totalRequests > 0 && (
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.5fr] gap-4">
              <WeeklyPatternCard
                title={t("weeklyUsagePattern")}
                rows={(analytics?.weeklyPattern || []).map((row) => ({
                  ...row,
                  day: formatWeekdayLabel(row.day, locale),
                }))}
                locale={locale}
                tokensLabel={t("tokens")}
              />
              <ActivityHeatmap
                title={t("activityHeatmap")}
                activityMap={analytics?.activityMap || {}}
                lessLabel={t("less")}
                moreLabel={t("more")}
                tokensLabel={t("tokens")}
                locale={locale}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

function CostExplorerCard({
  rows,
  totalRows,
  groupBy,
  groupOptions,
  searchQuery,
  sortKey,
  sortDirection,
  locale,
  hasCostData,
  onGroupByChange,
  onSearchChange,
  onSort,
}: {
  rows: CostExplorerRow[];
  totalRows: number;
  groupBy: CostExplorerGroupBy;
  groupOptions: Array<{ value: CostExplorerGroupBy; label: string }>;
  searchQuery: string;
  sortKey: CostExplorerSortKey;
  sortDirection: CostExplorerSortDirection;
  locale: string;
  hasCostData: boolean;
  onGroupByChange: (groupBy: CostExplorerGroupBy) => void;
  onSearchChange: (query: string) => void;
  onSort: (sortKey: CostExplorerSortKey) => void;
}) {
  const t = useTranslations("costs");
  const currencyFormatter = useMemo(() => createCurrencyFormatter(locale), [locale]);
  const numberFormatter = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const compactFormatter = useMemo(
    () => new Intl.NumberFormat(locale, { notation: "compact" }),
    [locale]
  );

  const columns = useMemo<
    Array<{
      key: CostExplorerSortKey;
      label: string;
      align: "left" | "right";
    }>
  >(
    () => [
      { key: "name", label: t("dimension"), align: "left" },
      { key: "cost", label: t("cost"), align: "right" },
      { key: "requests", label: t("requests"), align: "right" },
      { key: "totalTokens", label: t("tokens"), align: "right" },
      { key: "avgCostPerRequest", label: t("avgCostPerRequest"), align: "right" },
      { key: "sharePct", label: t("share"), align: "right" },
    ],
    [t]
  );

  function formatCost(value: number): string {
    if (!hasCostData && value <= 0) return t("legacyOrFree");
    return formatCurrencyCost(locale, value);
  }

  function formatRowCount(): string {
    const shown = numberFormatter.format(rows.length);
    const total = numberFormatter.format(totalRows);
    if (totalRows > rows.length) {
      return t("showingTopCostRows", { shown, total });
    }

    return t("showingCostRows", { shown, total });
  }

  return (
    <Card className="p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between mb-5">
        <div>
          <div className="flex items-center gap-2">
            <Icon name="travel_explore" size={20} className="text-success" />
            <h3 className="ci-heading" data-size="lg">
              {t("costExplorerTitle")}
            </h3>
          </div>
          <p className="text-sm text-text-muted mt-1">{t("costExplorerDescription")}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SegmentedControl
            semantics="radio"
            aria-label={t("costExplorerTitle")}
            options={groupOptions}
            value={groupBy}
            onChange={(value) => onGroupByChange(value as CostExplorerGroupBy)}
          />
          <div>
            <Input
              icon="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={t("filterRows")}
              aria-label={t("filterCostExplorerRows")}
              className="min-w-55"
            />
          </div>
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon="manage_search"
          title={t("noMatchingCostRows")}
          description={t("noMatchingCostRowsDescription")}
        />
      ) : (
        <>
          <Table
            scrollbarLabel={t("costExplorerTitle")}
            scrollLabel={t("costExplorerTitle")}
            className="min-w-205"
            variant="plain"
          >
            <TableHeader>
              <TableRow>
                {columns.map((column) => (
                  <SortableTableHead
                    key={column.key}
                    align={column.align}
                    direction={sortKey === column.key ? sortDirection : undefined}
                    defaultDirection={column.key === "name" ? "asc" : "desc"}
                    // handleExplorerSort owns the flip rule; the kit renders the control.
                    onDirectionChange={() => onSort(column.key)}
                  >
                    {column.label}
                  </SortableTableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium text-text-main">{row.name}</span>
                      {row.detail ? (
                        <span className="max-w-[320px] truncate text-xs text-text-muted">
                          {row.detail}
                        </span>
                      ) : null}
                    </div>
                  </TableCell>
                  <TableCell numeric className="text-text-muted">
                    {formatCost(row.cost)}
                  </TableCell>
                  <TableCell numeric className="text-text-muted">
                    {numberFormatter.format(row.requests)}
                  </TableCell>
                  <TableCell numeric className="text-text-muted">
                    {compactFormatter.format(row.totalTokens)}
                  </TableCell>
                  <TableCell numeric className="text-text-muted">
                    {row.avgCostPerRequest > 0
                      ? currencyFormatter.format(row.avgCostPerRequest)
                      : "—"}
                  </TableCell>
                  <TableCell numeric>
                    <div className="flex items-center justify-end gap-2">
                      <Progress
                        value={row.sharePct}
                        size="sm"
                        tone="success"
                        animate={false}
                        aria-label={row.name}
                        aria-valuetext={`${row.sharePct.toFixed(1)}%`}
                        className="w-16"
                      />
                      <span className="w-12 font-mono text-text-muted">
                        {row.sharePct.toFixed(1)}%
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <p className="mt-3 text-xs text-text-muted">{formatRowCount()}</p>
        </>
      )}
    </Card>
  );
}

function CompactMetric({ label, value }: { label: string; value: string }) {
  return (
    <Card.Section>
      <p className="ci-eyebrow" data-weight="medium">
        {label}
      </p>
      <p className="text-lg font-semibold text-text-main mt-1">{value}</p>
    </Card.Section>
  );
}

function ActivityHeatmap({
  title,
  activityMap,
  lessLabel,
  moreLabel,
  tokensLabel,
  locale,
}: {
  title: string;
  activityMap: Record<string, number>;
  lessLabel: string;
  moreLabel: string;
  tokensLabel: string;
  locale: string;
}) {
  return (
    <Card className="p-5">
      <h3 className="ci-eyebrow mb-4" data-weight="medium">
        {title}
      </h3>
      <ActivityCalendar
        ariaLabel={title}
        activityMap={activityMap}
        lessLabel={lessLabel}
        moreLabel={moreLabel}
        locale={locale}
        valueFormatter={(value) => `${new Intl.NumberFormat(locale).format(value)} ${tokensLabel}`}
      />
    </Card>
  );
}

interface ColumnDef {
  key: string;
  label: string;
  align: "left" | "right";
  format?: "number" | "compact" | "currency";
}

function CostBreakdownTable({
  title,
  rows,
  columns,
  locale,
  legacyFreeLabel,
}: {
  title: string;
  rows: Array<Record<string, any>>;
  columns: ColumnDef[];
  locale: string;
  legacyFreeLabel: string;
}) {
  const currencyFormatter = createCurrencyFormatter(locale);

  function formatValue(value: unknown, format?: ColumnDef["format"]): string {
    const num = Number(value || 0);
    switch (format) {
      case "currency":
        return num > 0 ? currencyFormatter.format(num) : legacyFreeLabel;
      case "compact":
        return new Intl.NumberFormat(locale, { notation: "compact" }).format(num);
      case "number":
        return new Intl.NumberFormat(locale).format(num);
      default:
        return String(value ?? "-");
    }
  }

  return (
    <Card className="p-5">
      <h3 className="ci-eyebrow mb-4" data-weight="medium">
        {title}
      </h3>
      <Table scrollbarLabel={title} scrollLabel={title} variant="plain">
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.key} numeric={column.align === "right"}>
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={String(row[columns[0].key])}>
              {columns.map((column) => (
                <TableCell
                  key={column.key}
                  numeric={column.align === "right"}
                  className={
                    column.align === "right"
                      ? "text-text-muted"
                      : "max-w-50 truncate text-text-main"
                  }
                >
                  {formatValue(row[column.key], column.format)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
