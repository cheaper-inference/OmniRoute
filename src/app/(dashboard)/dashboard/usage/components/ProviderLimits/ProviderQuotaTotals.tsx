"use client";

import { useTranslations } from "next-intl";
import { translateUsageOrFallback, type UsageTranslator } from "./i18nFallback";
import QuotaMiniBar from "./QuotaMiniBar";
import type { ProviderQuotaTotal } from "./providerQuotaTotal";
import { formatQuotaLabel, getBarColor } from "./utils";

function formatAmount(value: number, currency?: string): string {
  const text = value.toLocaleString(undefined, {
    maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
  });
  if (currency === "USD") return `$${text}`;
  if (currency) return `${text} ${currency}`;
  return text;
}

function totalLabel(row: ProviderQuotaTotal): string {
  const name = row.displayName || formatQuotaLabel(row.name);
  const suffix = [row.scope, row.unit]
    .filter(
      (part): part is string => Boolean(part) && part.toLowerCase() !== row.name.toLowerCase()
    )
    .map((part) => formatQuotaLabel(part))
    .join(", ");
  return suffix ? `${name} (${suffix})` : name;
}

function totalValueText(row: ProviderQuotaTotal, t: UsageTranslator): string {
  if (row.kind === "sum" && row.remaining !== null && row.total !== null) {
    const left = translateUsageOrFallback(
      t,
      "providerQuotaTotalLeft",
      "{remaining} of {total} left",
      {
        remaining: formatAmount(row.remaining, row.currency),
        total: formatAmount(row.total, row.currency),
      }
    );
    if (row.remainingPercentage === null) return left;
    const percent = translateUsageOrFallback(t, "providerQuotaTotalPercent", "{percent}% left", {
      percent: Math.round(row.remainingPercentage),
    });
    return `${left} · ${percent}`;
  }
  if (row.kind === "percentage" && row.remainingPercentage !== null) {
    return translateUsageOrFallback(t, "providerQuotaTotalAverage", "{percent}% left on average", {
      percent: Math.round(row.remainingPercentage),
    });
  }
  if (row.kind === "unlimited") {
    return translateUsageOrFallback(t, "providerQuotaTotalUnlimited", "Unlimited");
  }
  if (row.kind === "shared") {
    return translateUsageOrFallback(t, "providerQuotaTotalShared", "Balances stay on each account");
  }
  return translateUsageOrFallback(t, "providerQuotaTotalUnknown", "Not enough data to combine");
}

function totalKey(row: ProviderQuotaTotal): string {
  return [row.name, row.kind, row.unit || "", row.currency || "", row.scope || ""].join(":");
}

function TotalRow({ row, t }: { row: ProviderQuotaTotal; t: UsageTranslator }) {
  const label = totalLabel(row);
  const percent = row.remainingPercentage;
  const showBar = (row.kind === "sum" || row.kind === "percentage") && percent !== null;
  const rounded = percent === null ? 0 : Math.round(percent);
  const color = getBarColor(rounded).text;
  return (
    <div
      className="flex flex-col gap-1 py-1"
      data-quota-total={row.name}
      data-quota-total-kind={row.kind}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[12px] font-medium text-text-main">{label}</span>
        <span className="shrink-0 text-[12px] font-semibold tabular-nums" style={{ color }}>
          {totalValueText(row, t)}
        </span>
      </div>
      {showBar && (
        <QuotaMiniBar percent={Math.min(100, Math.max(0, percent))} label={label} size="sm" />
      )}
      <p className="text-3xs text-text-muted tabular-nums">
        {t("accountsCount", { count: row.accountCount })}
      </p>
    </div>
  );
}

/** Combined quota for one provider. Hidden until at least two accounts share a window. */
export default function ProviderQuotaTotals({ totals }: { totals: readonly ProviderQuotaTotal[] }) {
  const t = useTranslations("usage");
  const visible = totals.filter((row) => row.accountCount >= 2);
  if (visible.length === 0) return null;
  return (
    <div className="mb-3 border border-border/60 bg-surface-2 px-3 py-2" data-provider-quota-total>
      <p className="text-2xs font-medium text-text-muted">
        {translateUsageOrFallback(t, "providerQuotaTotalHeading", "Combined quota")}
      </p>
      {visible.map((row) => (
        <TotalRow key={totalKey(row)} row={row} t={t} />
      ))}
    </div>
  );
}
