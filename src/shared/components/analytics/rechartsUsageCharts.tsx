"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useLocale, useTranslations } from "next-intl";
import type { ChartSeries, StackedBarDatum } from "@omniroute/ui-kit/reporting-charts";
import Card from "../Card";
import SegmentedControl from "../SegmentedControl";
import { CHART_SERIES, getSeriesColor } from "./chartColors";
import { fmtCompact as fmt, fmtCost, formatApiKeyLabel } from "@/shared/utils/formatting";

// The kit charts draw with recharts, which stays out of the analytics bundle: the two plots load
// on demand (client only), and the card keeps its place meanwhile.
const StackedBarChart = dynamic(
  () => import("@omniroute/ui-kit/reporting-charts").then((m) => m.StackedBarChart),
  { ssr: false, loading: () => <ChartPlaceholder height={215} /> }
);
const StackedAreaChart = dynamic(
  () => import("@omniroute/ui-kit/reporting-charts").then((m) => m.StackedAreaChart),
  { ssr: false, loading: () => <ChartPlaceholder height={240} /> }
);

function ChartPlaceholder({ height }: { height: number }) {
  return <div aria-hidden="true" style={{ height }} />;
}

/** The texts every kit chart on this screen takes from the catalog. */
function useChartLabels() {
  const t = useTranslations("analytics");
  return {
    totalLabel: t("chartTotal"),
    unavailableLabel: t("notAvailable"),
    emptyLabel: t("chartNoData"),
  };
}

// ── DailyTrendChart (kit StackedBarChart with the cost as a line) ──────────

interface DailyTrendRow {
  date: string | null;
  promptTokens?: number | null;
  completionTokens?: number | null;
  cost?: number | null;
}

export interface DailyApiKeySeries {
  key: string;
  apiKeyId?: string | null;
  apiKeyName?: string | null;
  totalCost?: number;
}

export type DailyCostByApiKeyRow = { date: string } & Record<string, unknown>;

type DailyTrendViewMode = "tokens" | "costByApiKey";

const MAX_API_KEY_BAR_SERIES = 8;
const OTHER_API_KEYS_SERIES_KEY = "__other_api_keys__";

function positiveNumber(value: unknown): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function buildApiKeyCostChartModel(
  dailyCostByApiKey: DailyCostByApiKeyRow[] | null | undefined,
  apiKeySeries: DailyApiKeySeries[] | null | undefined,
  formatOtherLabel: (count: number) => string
): { keyChartSeries: ChartSeries[]; keyChartData: StackedBarDatum[] } {
  const rows = dailyCostByApiKey || [];
  const positiveSeries = (apiKeySeries || []).filter(
    (entry) => positiveNumber(entry.totalCost) > 0
  );
  if (!rows.length || !positiveSeries.length) {
    return { keyChartSeries: [], keyChartData: [] };
  }

  const hasOverflow = positiveSeries.length > MAX_API_KEY_BAR_SERIES;
  const splitAt = hasOverflow ? MAX_API_KEY_BAR_SERIES - 1 : positiveSeries.length;
  const primaryEntries = positiveSeries.slice(0, splitAt);
  const overflowEntries = positiveSeries.slice(splitAt);

  const keyChartSeries: ChartSeries[] = primaryEntries.map((entry, index) => ({
    key: entry.key,
    label: formatApiKeyLabel(entry.apiKeyName, entry.apiKeyId),
    color: getSeriesColor(index),
  }));
  if (overflowEntries.length > 0) {
    keyChartSeries.push({
      key: OTHER_API_KEYS_SERIES_KEY,
      label: formatOtherLabel(overflowEntries.length),
      color: getSeriesColor(primaryEntries.length),
    });
  }

  const keyChartData: StackedBarDatum[] = rows.map((row) => {
    const values: Record<string, number> = {};
    for (const entry of primaryEntries) values[entry.key] = positiveNumber(row[entry.key]);
    if (overflowEntries.length > 0) {
      const otherTotal = overflowEntries.reduce(
        (sum, entry) => sum + positiveNumber(row[entry.key]),
        0
      );
      values[OTHER_API_KEYS_SERIES_KEY] = Math.round(otherTotal * 1_000_000) / 1_000_000;
    }
    return { id: row.date, label: row.date.slice(5), tooltipLabel: row.date, values };
  });

  return { keyChartSeries, keyChartData };
}

function buildCostLineSeries(hasCost: boolean, label: string, locale: string) {
  if (!hasCost) return undefined;
  return {
    key: "cost",
    label,
    color: CHART_SERIES.cost,
    valueFormatter: (value: number) => fmtCost(value, locale),
    yTickFormatter: (value: number) =>
      fmtCost(value, locale, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        useGrouping: false,
      }),
  };
}

function tokenTrendData(dailyTrend: DailyTrendRow[] | null | undefined): StackedBarDatum[] {
  return (dailyTrend || [])
    .filter((d) => typeof d.date === "string" && d.date.length > 0)
    .map((d) => ({
      id: d.date,
      label: d.date.slice(5),
      tooltipLabel: d.date,
      values: { input: d.promptTokens, output: d.completionTokens, cost: d.cost || 0 },
    }));
}

function TrendViewSwitch({
  value,
  onChange,
}: {
  value: DailyTrendViewMode;
  onChange: (next: DailyTrendViewMode) => void;
}) {
  const t = useTranslations("analytics");
  return (
    <SegmentedControl
      semantics="radio"
      size="sm"
      aria-label={t("chartTrendViewMode")}
      value={value}
      onChange={(next) => onChange(next as DailyTrendViewMode)}
      options={[
        { value: "tokens", label: t("chartTokens") },
        { value: "costByApiKey", label: t("chartCostByApiKey") },
      ]}
    />
  );
}

export function DailyTrendChart({
  dailyTrend,
  dailyCostByApiKey,
  apiKeySeries,
}: {
  dailyTrend?: DailyTrendRow[] | null;
  dailyCostByApiKey?: DailyCostByApiKeyRow[] | null;
  apiKeySeries?: DailyApiKeySeries[] | null;
}) {
  const t = useTranslations("analytics");
  const locale = useLocale();
  const labels = useChartLabels();
  const [viewMode, setViewMode] = useState<DailyTrendViewMode>("tokens");

  const tokenData = useMemo(() => tokenTrendData(dailyTrend), [dailyTrend]);
  const hasCost = useMemo(() => tokenData.some((d) => Number(d.values.cost) > 0), [tokenData]);
  const { keyChartSeries, keyChartData } = useMemo(
    () =>
      buildApiKeyCostChartModel(dailyCostByApiKey, apiKeySeries, (count) =>
        t("chartOtherApiKeys", { count })
      ),
    [dailyCostByApiKey, apiKeySeries, t]
  );

  const hasApiKeyCostBreakdown = keyChartSeries.length > 0 && keyChartData.length > 0;
  const activeMode: DailyTrendViewMode =
    viewMode === "costByApiKey" && hasApiKeyCostBreakdown ? "costByApiKey" : "tokens";
  const title =
    activeMode === "costByApiKey" ? t("chartCostByApiKey") : t("chartModelUsageOverTime");

  if (!tokenData.length) {
    return (
      <Card className="p-4">
        <h3 className="text-sm text-text-muted uppercase mb-3">{t("chartModelUsageOverTime")}</h3>
        <div className="text-center text-text-muted text-sm py-8">{t("chartNoData")}</div>
      </Card>
    );
  }

  const isCostByKey = activeMode === "costByApiKey";
  const tokenSeries: ChartSeries[] = [
    { key: "input", label: t("chartInput"), color: CHART_SERIES.input },
    { key: "output", label: t("chartOutput"), color: CHART_SERIES.output },
  ];

  return (
    <Card className="p-4 flex-1">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 className="text-sm text-text-muted uppercase">{title}</h3>
        {hasApiKeyCostBreakdown && <TrendViewSwitch value={activeMode} onChange={setViewMode} />}
      </div>
      <StackedBarChart
        ariaLabel={title}
        data={isCostByKey ? keyChartData : tokenData}
        series={isCostByKey ? keyChartSeries : tokenSeries}
        lineSeries={isCostByKey ? undefined : buildCostLineSeries(hasCost, t("chartCost"), locale)}
        valueFormatter={isCostByKey ? (value) => fmtCost(value, locale) : fmt}
        dataPointsLabel={(name) => t("chartDataPoints", { name })}
        {...labels}
      />
    </Card>
  );
}

// ── ModelOverTimeChart (kit StackedAreaChart) ──────────────────────────────

type DailyByModelRow = { date?: string } & Record<string, unknown>;

export function ModelOverTimeChart({
  dailyByModel,
  modelNames,
}: {
  dailyByModel?: DailyByModelRow[] | null;
  modelNames?: string[] | null;
}) {
  const t = useTranslations("analytics");
  const labels = useChartLabels();
  const models = useMemo(() => modelNames || [], [modelNames]);
  const data = useMemo<StackedBarDatum[]>(
    () =>
      (dailyByModel || []).map((d, index) => {
        const [, month, day] = (d.date || "").split("-");
        return {
          id: d.date || String(index),
          label: month && day ? `${month}/${day}` : d.date || "",
          tooltipLabel: d.date,
          // A day without a row for a model had no usage of it: a measured zero, not a gap.
          values: Object.fromEntries(models.map((m) => [m, Number(d[m]) || 0])),
        };
      }),
    [dailyByModel, models]
  );
  const title = t("chartModelUsageOverTime");

  if (!data.length || !models.length) {
    return (
      <Card className="p-4">
        <h3 className="text-sm text-text-muted uppercase mb-3">{title}</h3>
        <div className="text-center text-text-muted text-sm py-8">{t("chartNoData")}</div>
      </Card>
    );
  }

  return (
    <Card className="p-4">
      <h3 className="text-sm text-text-muted uppercase mb-3">{title}</h3>
      <StackedAreaChart
        ariaLabel={title}
        data={data}
        // Colours are pinned by position, so a model keeps its colour when the range changes.
        series={models.map((m, i) => ({ key: m, label: m, color: getSeriesColor(i) }))}
        valueFormatter={fmt}
        {...labels}
      />
    </Card>
  );
}
