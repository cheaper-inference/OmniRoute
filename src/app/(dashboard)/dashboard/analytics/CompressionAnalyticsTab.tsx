/**
 * Compression Analytics Tab
 *
 * Shows compression request stats from call_logs (request_type = 'compression'),
 * mode breakdown, provider breakdown, and cost/token savings summary.
 */

"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Progress } from "@omniroute/ui-kit/progress";
import { InlineCode } from "@omniroute/ui-kit/inline-code";
import { Stat, StatRow } from "@omniroute/ui-kit/stat";

import { useProviderNodeMap, resolveProviderName } from "@/lib/display/useProviderNodeMap";
import SegmentedControl from "@/shared/components/SegmentedControl";
import Card from "@/shared/components/Card";
import Icon from "@/shared/components/Icon";
import RolloverReport from "./RolloverReport";
import ContextTokenChart from "./ContextTokenChart";

interface CompressionAnalyticsSummary {
  totalRequests: number;
  totalTokensSaved: number;
  avgSavingsPct: number;
  avgDurationMs: number;
  byMode: Record<
    string,
    { count: number; tokensSaved: number; avgSavingsPct: number; skipped?: number }
  >;
  byProvider: Record<string, { count: number; tokensSaved: number }>;
  last24h: Array<{ hour: string; count: number; tokensSaved: number }>;
  totalSkipped?: number;
  bySkipReason?: Record<string, number>;
  validationFallbacks: number;
  realUsage: {
    requestsWithReceipts: number;
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
    cacheReadTokens: number;
    cacheWriteTokens: number;
    estimatedUsdSaved: number;
    bySource: Record<string, number>;
  };
}

/**
 * KPI tile — the kit compact `Stat`: it gets the raw number and formats it (grouping, `percent`),
 * with the unit as `suffix`.
 */
function StatCard({
  icon,
  label,
  value,
  format = "number",
  suffix,
  sub,
}: {
  icon: string;
  label: string;
  value: number;
  format?: "number" | "percent";
  suffix?: string;
  sub?: string;
}) {
  return (
    <Stat
      format={format}
      icon={<Icon name={icon} size={16} />}
      label={label}
      value={value}
      suffix={suffix}
      hint={sub}
    />
  );
}

function CompressionBar({
  label,
  capitalize = false,
  count,
  total,
  tokensSaved,
  skipped = 0,
}: {
  label: string;
  capitalize?: boolean;
  count: number;
  total: number;
  tokensSaved: number;
  skipped?: number;
}) {
  const t = useTranslations("analytics");
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-sm">
        <span
          className={
            capitalize ? "font-medium text-text-main capitalize" : "font-medium text-text-main"
          }
        >
          {label}
        </span>
        <span className="text-text-muted">
          {t("compressionAnalyticsModeStats", {
            count,
            tokens: tokensSaved.toLocaleString(),
          })}
          {skipped > 0 && (
            // #4268: attempted-but-no-op runs (e.g. Stacked saved nothing) are
            // recorded now, so this mode is visible even when count is 0.
            <span className="text-text-muted">
              {t("compressionAnalyticsSkipped", { count: skipped.toLocaleString() })}
            </span>
          )}
        </span>
      </div>
      <Progress aria-label={label} aria-valuetext={`${pct}%`} value={pct} animate={false} />
      <div className="text-xs text-text-muted text-right">{pct}%</div>
    </div>
  );
}

export default function CompressionAnalyticsTab() {
  const t = useTranslations("analytics");
  const [stats, setStats] = useState<CompressionAnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [since, setSince] = useState<"24h" | "7d" | "30d" | "all">("24h");
  const nodeMap = useProviderNodeMap();

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/analytics/compression?since=${since}`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error("Compression analytics unavailable");
        return r.json();
      })
      .then((d) => {
        if (controller.signal.aborted) return;
        setError(null);
        setStats(d);
        setLoading(false);
      })
      .catch((e) => {
        if (controller.signal.aborted) return;
        setError(e.message);
        setLoading(false);
      });
    return () => controller.abort();
  }, [since]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-text-muted">
        <Icon name="progress_activity" className="animate-spin mr-2" />
        {t("compressionAnalyticsLoading")}
      </div>
    );
  }

  if (error || !stats) {
    return (
      <>
        <RolloverReport since={since} />
        <Card className="p-6 text-center text-text-muted">
          <Icon name="compress" size={32} className="mb-2 block" />
          {error || t("compressionAnalyticsNoDataYet")}
          <p className="text-xs mt-2">{t("compressionAnalyticsNoDataDescription")}</p>
        </Card>
      </>
    );
  }

  const modes = Object.entries(stats.byMode).sort(([, a], [, b]) => b.count - a.count);
  const providers = Object.entries(stats.byProvider).sort(([, a], [, b]) => b.count - a.count);
  const totalAttempts = stats.totalRequests + (stats.totalSkipped ?? 0);

  // Calculate max tokens for hourly chart scaling
  const maxTokensPerHour = Math.max(...stats.last24h.map((h) => h.tokensSaved), 1);
  const maxCountPerHour = Math.max(...stats.last24h.map((h) => h.count), 1);

  return (
    <div className="flex flex-col gap-6">
      {/* Time Range Selector */}
      <SegmentedControl
        semantics="radio"
        size="sm"
        aria-label={t("compressionAnalyticsTitle")}
        value={since}
        onChange={(next) => setSince(next as typeof since)}
        options={[
          { value: "24h", label: t("rangeLast24h") },
          { value: "7d", label: t("rangeLast7d") },
          { value: "30d", label: t("rangeLast30d") },
          { value: "all", label: t("rangeAllTime") },
        ]}
        className="w-fit"
      />

      <RolloverReport since={since} />
      <details>
        <summary className="cursor-pointer font-medium text-sm text-text-muted">
          All compression engines · {totalAttempts.toLocaleString()} attempts
        </summary>
        <div className="mt-5 flex flex-col gap-6">
          {/* KPI tiles: kit StatRow, compact — 3 columns, 2 up to 64rem and 1 up to 42rem (kit responsive rule) */}
          <StatRow size="sm" columns={3}>
            <StatCard
              icon="compress"
              label={t("compressionAnalyticsTotalRequests")}
              value={totalAttempts}
            />
            <StatCard
              icon="token"
              label={t("compressionAnalyticsTokensSaved")}
              value={stats.totalTokensSaved}
            />
            <StatCard
              icon="percent"
              label={t("compressionAnalyticsAvgSavings")}
              format="percent"
              value={stats.avgSavingsPct / 100}
            />
            <StatCard
              icon="timer"
              label={t("compressionAnalyticsAvgDuration")}
              value={stats.avgDurationMs}
              suffix="ms"
            />
            <StatCard
              icon="receipt_long"
              label={t("compressionAnalyticsReceipts")}
              value={stats.realUsage.requestsWithReceipts}
              sub={t("compressionAnalyticsRealTokens", {
                count: stats.realUsage.totalTokens.toLocaleString(),
              })}
            />
            <StatCard
              icon="verified"
              label={t("compressionAnalyticsFallbacks")}
              value={stats.validationFallbacks}
              sub={t("compressionAnalyticsValidationRestores")}
            />
          </StatRow>

          <ContextTokenChart />

          {stats.realUsage.requestsWithReceipts > 0 && (
            <Card className="p-5">
              <h3 className="text-text-main mb-4 flex items-center gap-2">
                <Icon name="receipt_long" size={20} className="text-primary" />
                {t("compressionAnalyticsRealUsageReceipts")}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-sm">
                <div>
                  <div className="text-text-muted">{t("compressionAnalyticsPromptTokens")}</div>
                  <div className="text-lg font-semibold text-text-main">
                    {stats.realUsage.promptTokens.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-text-muted">{t("compressionAnalyticsCompletionTokens")}</div>
                  <div className="text-lg font-semibold text-text-main">
                    {stats.realUsage.completionTokens.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-text-muted">{t("compressionAnalyticsTotalTokens")}</div>
                  <div className="text-lg font-semibold text-text-main">
                    {stats.realUsage.totalTokens.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-text-muted">{t("compressionAnalyticsCacheTokens")}</div>
                  <div className="text-lg font-semibold text-text-main">
                    {(
                      (stats.realUsage.cacheReadTokens ?? 0) +
                      (stats.realUsage.cacheWriteTokens ?? 0)
                    ).toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-text-muted">{t("compressionAnalyticsSources")}</div>
                  <div className="text-lg font-semibold text-text-main">
                    {Object.entries(stats.realUsage.bySource)
                      .map(([source, count]) => `${source}: ${count}`)
                      .join(", ")}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Mode Breakdown */}
          {modes.length > 0 && (
            <Card className="p-5">
              <h3 className="text-text-main mb-4 flex items-center gap-2">
                <Icon name="tune" size={20} className="text-primary" />
                {t("compressionAnalyticsModeBreakdown")}
              </h3>
              <div className="flex flex-col gap-4">
                {modes.map(([mode, data]) => (
                  <CompressionBar
                    key={mode}
                    label={mode}
                    capitalize
                    count={data.count}
                    total={stats.totalRequests}
                    tokensSaved={data.tokensSaved}
                    skipped={data.skipped ?? 0}
                  />
                ))}
              </div>
            </Card>
          )}

          {/* Provider Breakdown */}
          {providers.length > 0 && (
            <Card className="p-5">
              <h3 className="text-text-main mb-4 flex items-center gap-2">
                <Icon name="hub" size={20} className="text-primary" />
                {t("compressionAnalyticsProviderBreakdown")}
              </h3>
              <div className="flex flex-col gap-4">
                {providers.map(([prov, data]) => (
                  <CompressionBar
                    key={prov}
                    label={resolveProviderName(prov, nodeMap)}
                    count={data.count}
                    total={stats.totalRequests}
                    tokensSaved={data.tokensSaved}
                  />
                ))}
              </div>
            </Card>
          )}

          {/* Last 24h Hourly Chart (CSS-only height-based bars) */}
          {stats.last24h.length > 0 && (
            <Card className="p-5">
              <h3 className="text-text-main mb-4 flex items-center gap-2">
                <Icon name="show_chart" size={20} className="text-primary" />
                {t("compressionAnalyticsLast24HoursActivity")}
              </h3>
              {/* 24 columns + gaps do not fit a 390 px card: the track keeps a floor width and the
              region scrolls sideways. The region is focusable and named so keyboard users can
              scroll it (axe scrollable-region-focusable); pt/pb keep the hover count and the
              rotated hour labels inside the scroll box. */}
              <div
                data-testid="compression-hourly-chart"
                role="region"
                aria-label={t("compressionAnalyticsLast24HoursActivity")}
                tabIndex={0}
                className="min-w-0 overflow-x-auto pt-6 pb-6 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <div className="flex items-end gap-2 h-48 min-w-[36rem]">
                  {stats.last24h.map((entry, idx) => {
                    const countPct = (entry.count / maxCountPerHour) * 100;
                    return (
                      <div key={idx} className="flex-1 h-full flex flex-col items-center gap-2">
                        {/* items-end on the row leaves the column height indefinite, so the bar's %
                        height would resolve to 0: h-full gives the column a definite height and
                        this flex-1 wrapper a definite bar area for the % to resolve against. */}
                        <div className="flex min-h-0 w-full flex-1 items-end">
                          <div
                            className="w-full rounded-t-sm bg-gradient-to-b from-primary to-primary/70 transition-all hover:opacity-80 cursor-pointer group relative"
                            style={{ height: `${Math.max(countPct, 5)}%` }}
                            title={t("compressionAnalyticsChartPoint", {
                              hour: entry.hour,
                              count: entry.count,
                              tokens: entry.tokensSaved.toLocaleString(),
                            })}
                          >
                            <div className="absolute -top-6 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-text-muted whitespace-nowrap text-center">
                              {entry.count}
                            </div>
                          </div>
                        </div>
                        <div className="text-xs text-text-muted rotate-45 origin-left">
                          {entry.hour.substring(11, 13)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-text-muted">
                <div>{t("compressionAnalyticsMaxRequests", { count: maxCountPerHour })}</div>
                <div>
                  {t("compressionAnalyticsMaxTokens", {
                    count: maxTokensPerHour.toLocaleString(),
                  })}
                </div>
              </div>
            </Card>
          )}

          {/* Empty state */}
          {totalAttempts === 0 && (
            <Card className="p-8 text-center text-text-muted">
              <Icon name="compress" size={48} className="mb-3 block text-primary opacity-50" />
              <p className="font-medium text-text-main">{t("compressionAnalyticsNoDataYet")}</p>
              <p className="text-sm mt-1">
                {t.rich("compressionAnalyticsStartTracking", {
                  code: (chunks) => <InlineCode>{chunks}</InlineCode>,
                })}
              </p>
            </Card>
          )}

          {/* Info note */}
          <div className="text-xs text-text-muted border border-border rounded-lg p-3 flex items-start gap-2">
            <Icon name="info" size={16} className="text-info mt-0.5" />
            <span>
              {t.rich("compressionAnalyticsInfo", {
                strong: (chunks) => <strong>{chunks}</strong>,
              })}
            </span>
          </div>
        </div>
      </details>
    </div>
  );
}
