"use client";
import UsageEvidenceNotice from "./UsageEvidenceNotice";

import { useState, useEffect, useCallback, useMemo, useRef, useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useDisplayTimeZone } from "@/shared/hooks/useDisplayTimeZone";
import Button from "./Button";
import Card from "./Card";
import SegmentedControl from "./SegmentedControl";
import TokenBreakdownCards from "./analytics/TokenBreakdownCards";
import Icon from "./Icon";
import { CardSkeleton } from "./Loading";
import AnimatedNumber from "./AnimatedNumber";
import { fmtCompact as fmt, fmtFull, fmtCost } from "@/shared/utils/formatting";
import { readFetchErrorMessage } from "@/shared/utils/fetchError";
import { isPollingTimeout, startVisiblePolling } from "@/shared/utils/visiblePolling";
import {
  StatCard,
  CompactStatGrid,
  ActivityHeatmap,
  DailyTrendChart,
  AccountDonut,
  ApiKeyDonut,
  ApiKeyTable,
  MostActiveDay7d,
  WeeklySquares7d,
  ModelTable,
  ProviderCostDonut,
  ModelOverTimeChart,
  ProviderTable,
  ServiceTierBreakdown,
  ApiKeyFilterDropdown,
  CustomRangePicker,
  RequestCountByProviderDateTable,
} from "./analytics";

// ============================================================================
// Main Component
// ============================================================================

const TOKEN_DISPLAY_MODE_KEY = "omniroute:analytics-token-display-mode";
const BILLING_FILTER_KEY = "omniroute:analytics-billing-filter";
const ANALYTICS_REFRESH_INTERVAL_MS = 30_000;
/** Slow reports still finish; only a read that never settles is cut so polling can recover. */
const ANALYTICS_READ_TIMEOUT_MS = 10 * 60_000;
export type TokenDisplayMode = "compact" | "exact";
export type BillingFilterMode = "all" | "api" | "subscription";

const tokenDisplayListeners = new Set<() => void>();
const billingFilterListeners = new Set<() => void>();

function subscribeToTokenDisplayMode(listener: () => void): () => void {
  tokenDisplayListeners.add(listener);
  return () => {
    tokenDisplayListeners.delete(listener);
  };
}

function readTokenDisplayMode(): TokenDisplayMode {
  try {
    if (typeof window === "undefined") return "compact";
    const saved = localStorage.getItem(TOKEN_DISPLAY_MODE_KEY);
    if (saved === "exact" || saved === "compact") return saved;
  } catch {}
  return "compact";
}

function writeTokenDisplayMode(mode: TokenDisplayMode): void {
  try {
    localStorage.setItem(TOKEN_DISPLAY_MODE_KEY, mode);
  } catch {}
  for (const listener of tokenDisplayListeners) listener();
}

function subscribeToBillingFilter(listener: () => void): () => void {
  billingFilterListeners.add(listener);
  return () => {
    billingFilterListeners.delete(listener);
  };
}

function readBillingFilter(): BillingFilterMode {
  try {
    if (typeof window === "undefined") return "all";
    const saved = localStorage.getItem(BILLING_FILTER_KEY);
    if (saved === "all" || saved === "api" || saved === "subscription") return saved;
  } catch {}
  return "all";
}

function writeBillingFilter(mode: BillingFilterMode): void {
  try {
    localStorage.setItem(BILLING_FILTER_KEY, mode);
  } catch {}
  for (const listener of billingFilterListeners) listener();
}

const BILLING_COST_HINT_KEYS = {
  api: "billingCostHintApi",
  subscription: "billingCostHintSubscription",
};

/**
 * Render usage analytics for the selected date range and API keys.
 * Fetch the corresponding usage summary and breakdowns while preserving the user's
 * compact or exact token-display preference across filter changes.
 */
export default function UsageAnalytics() {
  const locale = useLocale();
  const timeZone = useDisplayTimeZone();
  const t = useTranslations("analytics");
  const tCommon = useTranslations("common");
  const [range, setRange] = useState("30d");
  const [report, setReport] = useState<{ query: string; data: any } | null>(null);
  const [reportError, setReportError] = useState<{ query: string; message: string } | null>(null);

  const tokenDisplayMode = useSyncExternalStore(
    subscribeToTokenDisplayMode,
    readTokenDisplayMode,
    () => "compact" as TokenDisplayMode
  );

  const billingFilter = useSyncExternalStore(
    subscribeToBillingFilter,
    readBillingFilter,
    () => "all" as BillingFilterMode
  );

  const handleToggleDisplayMode = useCallback((mode: TokenDisplayMode) => {
    writeTokenDisplayMode(mode);
  }, []);

  // Custom date range state
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [showCustomPicker, setShowCustomPicker] = useState(false);
  const customPickerAnchorRef = useRef<HTMLDivElement>(null);

  // API key filter state
  const [selectedApiKeys, setSelectedApiKeys] = useState<string[]>([]);
  const [availableApiKeys, setAvailableApiKeys] = useState<{ id: string; name: string }[]>([]);

  const analyticsQuery = useMemo(() => {
    const params = new URLSearchParams();
    params.set("range", range);
    params.set("timeZone", timeZone);
    // This page labels the value as an estimate, so opt into token-price
    // equivalents for flat-rate subscriptions without changing API defaults.
    params.set("includeFlatRateEstimates", "true");
    if (range !== "custom" && selectedApiKeys.length === 0) {
      params.set("includeProviderDailyUsage", "true");
    }
    if (billingFilter !== "all") {
      params.set("billingType", billingFilter);
    }
    if (range === "custom" && customStart && customEnd) {
      params.set("startDate", customStart);
      params.set("endDate", customEnd);
    }
    if (selectedApiKeys.length > 0) {
      params.set("apiKeyIds", selectedApiKeys.join(","));
    }
    return params.toString();
  }, [range, customStart, customEnd, selectedApiKeys, timeZone, billingFilter]);

  // Keep the last report during refreshes of the same query, never show old
  // numbers under a newly selected range, key filter or time zone.
  const analytics = report?.query === analyticsQuery ? report.data : null;
  const error = reportError?.query === analyticsQuery ? reportError.message : null;

  const fetchAnalytics = useCallback(
    async (signal: AbortSignal) => {
      const res = await fetch(`/api/usage/analytics?${analyticsQuery}`, { signal });
      if (!res.ok) throw new Error(await readFetchErrorMessage(res, tCommon("error")));
      const data = await res.json();
      if (signal.aborted) return;
      setReport({ query: analyticsQuery, data });
      setReportError(null);

      // Update available keys from unfiltered data (only when no filter is active).
      if (selectedApiKeys.length === 0 && data.byApiKey?.length > 0) {
        const seen = new Set<string>();
        const keys: { id: string; name: string }[] = [];
        for (const k of data.byApiKey) {
          const id = k.apiKeyId || k.apiKeyName || tCommon("unknownProvider");
          const name = k.apiKeyName || k.apiKeyId || tCommon("unknownProvider");
          if (seen.has(id)) continue;
          seen.add(id);
          keys.push({ id, name });
        }
        setAvailableApiKeys(keys);
      }
    },
    [analyticsQuery, selectedApiKeys.length, tCommon]
  );

  useEffect(() => {
    let initial = true;

    // The poller never overlaps ticks and aborts the one in flight on cleanup. The report can take
    // minutes on a large install, so its deadline only catches a read that never settles.
    return startVisiblePolling(
      async (signal) => {
        try {
          await fetchAnalytics(signal);
        } catch (err) {
          // Keep the last report visible if an automatic refresh fails. A first read that runs
          // out of time shows the timeout; the next successful poll replaces it.
          const timedOut = isPollingTimeout(signal);
          if (initial && (timedOut || !signal.aborted)) {
            const message = err instanceof Error ? err.message : tCommon("error");
            setReportError({
              query: analyticsQuery,
              message: timedOut ? t("reportTimedOut") : message,
            });
          }
        } finally {
          initial = false;
        }
      },
      ANALYTICS_REFRESH_INTERVAL_MS,
      { timeoutMs: ANALYTICS_READ_TIMEOUT_MS }
    );
  }, [analyticsQuery, fetchAnalytics, t, tCommon]);

  const handleRangeSelect = useCallback((value: string) => {
    setRange(value);
    setShowCustomPicker(false);
  }, []);

  const handleCustomApply = useCallback((start: string, end: string) => {
    setCustomStart(start);
    setCustomEnd(end);
    setRange("custom");
    setShowCustomPicker(false);
  }, []);

  // Format custom range label for display
  const customRangeLabel = useMemo(() => {
    if (range !== "custom" || !customStart || !customEnd) return null;
    const fmt = (iso: string) => {
      const d = new Date(iso);
      return d.toLocaleDateString(locale, {
        timeZone,
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    };
    return `${fmt(customStart)} — ${fmt(customEnd)}`;
  }, [range, customStart, customEnd, locale, timeZone]);

  const ranges = [
    { value: "1d", label: t("period1D") },
    { value: "7d", label: t("period7D") },
    { value: "30d", label: t("period30D") },
    { value: "90d", label: t("period90D") },
    { value: "ytd", label: t("periodYTD") },
    { value: "all", label: t("periodAll") },
  ];

  const topModel = useMemo(() => {
    const models = analytics?.byModel || [];
    return models.length > 0 ? models[0].model : "—";
  }, [analytics]);

  const topProvider = useMemo(() => {
    const providers = analytics?.byProvider || [];
    return providers.length > 0 ? providers[0].provider : "—";
  }, [analytics]);

  const busiestDay = useMemo(() => {
    const wp = analytics?.weeklyPattern || [];
    if (!wp.length) return "—";
    const max = wp.reduce((a, b) => (a.avgTokens > b.avgTokens ? a : b), wp[0]);
    if (max.avgTokens <= 0) return "—";
    const weekdayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(max.day);
    if (weekdayIndex < 0) return max.day;
    return new Intl.DateTimeFormat(locale, { weekday: "short" }).format(
      new Date(2024, 0, 7 + weekdayIndex)
    );
  }, [analytics, locale]);

  const providerCount = useMemo(() => {
    return (analytics?.byProvider || []).length;
  }, [analytics]);

  const providerDiversity = useMemo(() => {
    const providers = analytics?.byProvider || [];
    if (providers.length <= 1) return 0;

    let totalCalls = 0;
    for (const p of providers) {
      totalCalls += p.totalRequests || p.apiCalls || 0;
    }
    if (totalCalls === 0) return 0;

    let h = 0;
    for (const p of providers) {
      const p_i = (p.totalRequests || p.apiCalls || 0) / totalCalls;
      if (p_i > 0) h -= p_i * Math.log2(p_i);
    }

    const maxH = Math.log2(providers.length);
    return maxH > 0 ? (h / maxH) * 100 : 0;
  }, [analytics]);

  const s = analytics?.summary || {};

  // ── Derived insight values ──
  const avgTokensPerReq = s.totalRequests > 0 ? Math.round(s.totalTokens / s.totalRequests) : 0;
  const costPerReq = s.totalRequests > 0 ? s.totalCost / s.totalRequests : 0;
  const ioRatio = s.completionTokens > 0 ? (s.promptTokens / s.completionTokens).toFixed(1) : "—";

  let costSplit: string | undefined;
  if (Number(s.costUnknown) > 0) {
    costSplit = t("costSplitUnverified", {
      reported: fmtCost(Number(s.costReported) || 0, locale),
      estimated: fmtCost(Number(s.costEstimated) || 0, locale),
      unknown: fmtCost(Number(s.costUnknown) || 0, locale),
    });
  } else if (Number(s.costEstimated) > 0) {
    costSplit = t("costSplit", {
      reported: fmtCost(Number(s.costReported) || 0, locale),
      estimated: fmtCost(Number(s.costEstimated) || 0, locale),
    });
  }

  const header = (
    <div className="flex items-center justify-between flex-wrap gap-3">
      <h2 className="text-xl flex items-center gap-2">
        <Icon name="analytics" size={22} className="text-primary" />
        {t("usageAnalyticsTitle")}
      </h2>
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Token Display Mode Toggle (Compact vs Exact) */}
        <div
          role="radiogroup"
          aria-label={t("tokenDisplayMode")}
          className="flex items-center gap-0.5 bg-surface-2 rounded-lg p-1 border border-border text-xs"
        >
          <Button
            size="sm"
            variant={tokenDisplayMode === "compact" ? "secondary" : "ghost"}
            role="radio"
            aria-checked={tokenDisplayMode === "compact"}
            onClick={() => handleToggleDisplayMode("compact")}
            title={t("tokenDisplayCompact")}
            className="h-7 min-h-7 px-2.5 text-xs"
          >
            {t("tokenDisplayCompact")}
          </Button>
          <Button
            size="sm"
            variant={tokenDisplayMode === "exact" ? "secondary" : "ghost"}
            role="radio"
            aria-checked={tokenDisplayMode === "exact"}
            onClick={() => handleToggleDisplayMode("exact")}
            title={t("tokenDisplayExact")}
            className="h-7 min-h-7 px-2.5 text-xs"
          >
            {t("tokenDisplayExact")}
          </Button>
        </div>

        {/* Billing Type Filter (All vs API Billing vs Subscription) */}
        <SegmentedControl
          semantics="radio"
          size="sm"
          aria-label={t("billingFilterLabel")}
          value={billingFilter}
          onChange={(next) => writeBillingFilter(next as BillingFilterMode)}
          options={[
            { value: "all", label: t("billingFilterAll") },
            { value: "api", label: t("billingFilterApi") },
            { value: "subscription", label: t("billingFilterSubscription") },
          ]}
        />

        {/* API Key Filter */}
        <ApiKeyFilterDropdown
          available={availableApiKeys}
          selected={selectedApiKeys}
          onChange={setSelectedApiKeys}
        />

        {/* Period Selector + Custom */}
        <div
          className="relative flex flex-wrap items-center gap-1 bg-surface-2 rounded-lg p-1 border border-border"
          ref={customPickerAnchorRef}
        >
          {ranges.map((r) => (
            <Button
              key={r.value}
              size="sm"
              variant={range === r.value ? "primary" : "ghost"}
              aria-pressed={range === r.value}
              onClick={() => handleRangeSelect(r.value)}
              className="h-7 min-h-7 px-3 text-xs"
            >
              {r.label}
            </Button>
          ))}
          {/* Custom range: the button is the trigger of the picker's kit Popover. */}
          <CustomRangePicker
            open={showCustomPicker}
            onOpenChange={setShowCustomPicker}
            start={customStart}
            end={customEnd}
            onApply={handleCustomApply}
          >
            <Button
              size="sm"
              variant={range === "custom" ? "primary" : "ghost"}
              aria-pressed={range === "custom"}
              className="h-7 min-h-7 px-3 text-xs gap-1"
            >
              <Icon name="date_range" size={13} />
              {customRangeLabel || t("customRange")}
              {range === "custom" && customRangeLabel && (
                <span
                  role="button"
                  onClick={(e) => {
                    // Inside the popover trigger: the press does not dismiss the panel and the
                    // stopped click does not toggle it, so close it here with the range.
                    e.stopPropagation();
                    setShowCustomPicker(false);
                    setRange("30d");
                    setCustomStart("");
                    setCustomEnd("");
                  }}
                  className="ml-0.5 opacity-70 hover:opacity-100"
                >
                  <Icon name="close" size={11} />
                </span>
              )}
            </Button>
          </CustomRangePicker>
        </div>
      </div>
    </div>
  );

  const reportReady = Boolean(analytics && !error);
  const providerDailyRows = Array.isArray(analytics?.providerDailyUsage)
    ? analytics.providerDailyUsage
    : undefined;
  const waitingForSharedRows = !analytics && range !== "custom" && selectedApiKeys.length === 0;

  return (
    <div className="flex flex-col gap-5 min-w-0">
      {header}
      {reportReady ? (
        <>
          <UsageEvidenceNotice
            estimated={s.estimated}
            unknownEvidence={s.unknownEvidence}
            hasUtcRollups={analytics?.hasUtcRollups}
          />
          {/* Primary KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-3">
            <TokenBreakdownCards summary={s} displayMode={tokenDisplayMode} />
            <StatCard
              icon="payments"
              label={t("estCost")}
              value={
                <AnimatedNumber
                  value={s.totalCost}
                  format={(value) => fmtCost(value, locale)}
                  integer={false}
                />
              }
              subValue={[
                billingFilter !== "all" && t(BILLING_COST_HINT_KEYS[billingFilter]),
                costSplit,
              ]
                .filter(Boolean)
                .join(" · ")}
              tooltip={
                s.totalCost !== undefined && s.totalCost !== null
                  ? `cost : ${fmtCost(s.totalCost, locale, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}`
                  : undefined
              }
              color="text-warning"
            />
          </div>

          {/* Secondary Metrics — compact grid with sections */}
          <CompactStatGrid
            sections={[
              {
                // KEA-9391: these four are distinct accounts, providers, API keys and models that
                // served a request in the selected period (and key filter), not what the workspace
                // has configured; the heading and its sentence say so.
                title: t("usedInPeriodTitle"),
                description: t("usedInPeriodHint"),
                testId: "analytics-used-in-period",
                items: [
                  { icon: "group", label: t("infraAccounts"), value: s.uniqueAccounts || 0 },
                  {
                    icon: "dns",
                    label: t("infraProviders"),
                    value: providerCount,
                    color: "text-chart-2-ink",
                  },
                  { icon: "vpn_key", label: t("infraApiKeys"), value: s.uniqueApiKeys || 0 },
                  { icon: "model_training", label: t("infraModels"), value: s.uniqueModels || 0 },
                ],
              },
              {
                title: t("perfTitle"),
                items: [
                  {
                    icon: "speed",
                    label: t("perfAvgTokens"),
                    value:
                      tokenDisplayMode === "exact"
                        ? fmtFull(avgTokensPerReq)
                        : fmt(avgTokensPerReq),
                    tooltip:
                      tokenDisplayMode === "exact"
                        ? `tokens : ~${fmt(avgTokensPerReq)} tokens`
                        : `tokens : ${fmtFull(avgTokensPerReq)} tokens`,
                    color: "text-info",
                  },
                  {
                    icon: "request_quote",
                    label: t("perfCostReq"),
                    value: fmtCost(costPerReq, locale),
                    tooltip: costPerReq
                      ? `cost : ${fmtCost(costPerReq, locale, { minimumFractionDigits: 4, maximumFractionDigits: 6 })}`
                      : undefined,
                    color: "text-warning",
                  },
                  {
                    icon: "compare_arrows",
                    label: t("perfIoRatio"),
                    value: `${ioRatio}x`,
                    color: "text-chart-3-ink",
                  },
                  {
                    icon: "bolt",
                    label: t("perfFastReq"),
                    value:
                      tokenDisplayMode === "exact"
                        ? fmtFull(s.fastRequests || 0)
                        : fmt(s.fastRequests || 0),
                    tooltip:
                      tokenDisplayMode === "exact"
                        ? `requests : ~${fmt(s.fastRequests || 0)} requests`
                        : `requests : ${fmtFull(s.fastRequests || 0)} requests`,
                    color: "text-info",
                  },
                ],
              },
              {
                title: t("highlightsTitle"),
                wideValues: true,
                items: [
                  {
                    icon: "star",
                    label: t("highlightsTopModel"),
                    value: topModel,
                    color: "text-chart-5-ink",
                  },
                  {
                    icon: "cloud",
                    label: t("highlightsTopProvider"),
                    value: topProvider,
                    color: "text-chart-4-ink",
                  },
                  {
                    icon: "today",
                    label: t("highlightsBusiestDay"),
                    value: busiestDay,
                    color: "text-error",
                  },
                  {
                    icon: "network_node",
                    label: t("highlightsDiversity"),
                    value: `${providerDiversity.toFixed(1)}%`,
                    color: "text-info",
                  },
                  {
                    icon: "swap_horiz",
                    label: t("highlightsFallbackRate"),
                    value: `${Number(s.fallbackRatePct || 0).toFixed(1)}%`,
                    color: "text-warning",
                  },
                ],
              },
            ]}
          />

          {/* Activity Heatmap + Weekly Widgets */}
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4 items-stretch">
            <ActivityHeatmap activityMap={analytics?.activityMap} />
            <div className="flex flex-col gap-4">
              <MostActiveDay7d activityMap={analytics?.activityMap} />
              <WeeklySquares7d activityMap={analytics?.activityMap} />
            </div>
          </div>

          {/* Token & Cost Trend + Provider Cost Donut */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <DailyTrendChart
              dailyTrend={analytics?.dailyTrend}
              dailyCostByApiKey={analytics?.dailyCostByApiKey}
              apiKeySeries={analytics?.apiKeySeries}
            />
            <ProviderCostDonut byProvider={analytics?.byProvider} />
          </div>

          {/* Fast / Standard service tier split */}
          <ServiceTierBreakdown byServiceTier={analytics?.byServiceTier} summary={s} />

          {/* Model Usage Over Time (stacked area) */}
          <ModelOverTimeChart
            dailyByModel={analytics?.dailyByModel}
            modelNames={analytics?.modelNames}
          />

          {/* Account Donut + API Key Donut */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AccountDonut byAccount={analytics?.byAccount} />
            <ApiKeyDonut byApiKey={analytics?.byApiKey} />
          </div>

          {/* Provider Breakdown Table */}
          <ProviderTable byProvider={analytics?.byProvider} displayMode={tokenDisplayMode} />
        </>
      ) : error ? (
        <Card className="p-6 text-center text-error">
          {tCommon("errorShort")}: {error}
        </Card>
      ) : (
        <div aria-busy="true">
          <CardSkeleton />
        </div>
      )}

      {/* Retain the independent date query and sort while a new report loads. */}
      {report && (
        <div hidden={!reportReady}>
          <RequestCountByProviderDateTable
            range={range}
            displayMode={tokenDisplayMode}
            sharedRows={providerDailyRows ?? (waitingForSharedRows ? [] : undefined)}
            billingFilter={billingFilter}
          />
        </div>
      )}

      {reportReady && (
        <>
          {/* API Key Table */}
          <ApiKeyTable byApiKey={analytics?.byApiKey} displayMode={tokenDisplayMode} />

          {/* Model Breakdown Table */}
          <ModelTable byModel={analytics?.byModel} summary={s} displayMode={tokenDisplayMode} />
        </>
      )}
    </div>
  );
}
