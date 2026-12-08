import { useLocale, useTranslations } from "next-intl";

import type { CallLogTotals } from "@/lib/usage/callLogQuery";
import { formatDuration } from "@/shared/utils/formatting";

function formatTotalDuration(ms: number, locale: string) {
  const minutes = Math.floor(ms / 60_000);
  if (minutes === 0) return formatDuration(Math.round(ms));
  const unit = (value: number, unit: "hour" | "minute") =>
    new Intl.NumberFormat(locale, { style: "unit", unit, unitDisplay: "narrow" }).format(value);
  const hours = Math.floor(minutes / 60);
  return hours ? `${unit(hours, "hour")} ${unit(minutes % 60, "minute")}` : unit(minutes, "minute");
}

export default function RequestLogTotals({ totals }: { totals: CallLogTotals }) {
  const t = useTranslations("requestLogger.filteredTotals");
  const locale = useLocale();
  const count = new Intl.NumberFormat(locale);
  const cost = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 6,
  });
  const metrics = [
    [t("input"), count.format(totals.inputTokens)],
    [t("output"), count.format(totals.outputTokens)],
    [t("cacheRead"), count.format(totals.cacheReadTokens)],
    [t("cacheWrite"), count.format(totals.cacheWriteTokens)],
    [t("duration"), formatTotalDuration(totals.durationMs, locale)],
    [t("averageDuration"), formatDuration(Math.round(totals.averageDurationMs ?? 0))],
    [t("averageTtft"), formatDuration(Math.round(totals.averageTtftMs ?? 0))],
    [
      t("providerCost"),
      totals.buyerCostCount
        ? t("costCoverage", {
            cost: cost.format(totals.buyerCostMicro / 1_000_000),
            priced: totals.buyerCostCount,
            count: totals.count,
          })
        : "—",
    ],
  ];

  return (
    <section aria-label={t("title")} className="border-t border-border bg-bg-subtle px-3 py-2.5">
      <p className="text-xs font-semibold">{t("entries", { count: totals.count })}</p>
      <dl className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs">
        {metrics.map(([label, value]) => (
          <div key={label} className="flex items-baseline gap-1">
            <dt className="text-text-muted">{label}</dt>
            <dd className="font-mono">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
