import Card from "@/shared/components/Card";

/** USD currency formatter (2 fraction digits). Lives here — not in
 * CostOverviewTab, which imports this card — to keep the graph acyclic. */
export function createCurrencyFormatter(locale: string) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export interface TopListCardProps {
  title: string;
  rows: Array<Record<string, any>>;
  nameKey: string;
  /** Optional row field that tells apart rows sharing a name (e.g. provider, #20453). */
  qualifierKey?: string;
  valueKey: string;
  secondaryKey?: string;
  secondaryLabel?: string;
  locale: string;
  hasCostData?: boolean;
  legacyFreeLabel: string;
}

// Extracted from CostOverviewTab.tsx to fix #7272: this component previously
// referenced the bare `t` identifier from an outer component's scope (out of
// scope here), throwing "ReferenceError: t is not defined" whenever it needed
// to render the zero-cost / !hasCostData label. The resolved label is now
// threaded in as a prop, mirroring CostBreakdownTable's existing pattern.
export function TopListCard({
  title,
  rows,
  nameKey,
  qualifierKey,
  valueKey,
  secondaryKey,
  secondaryLabel,
  locale,
  hasCostData,
  legacyFreeLabel,
}: TopListCardProps) {
  const currencyFormatter = createCurrencyFormatter(locale);

  return (
    <Card className="p-5">
      <h3 className="ci-eyebrow mb-4" data-weight="medium">
        {title}
      </h3>
      <div className="space-y-2">
        {rows.slice(0, 6).map((row) => {
          const qualifier = qualifierKey && row[qualifierKey] ? String(row[qualifierKey]) : "";
          return (
            <Card.Section
              key={qualifier ? `${qualifier}:${String(row[nameKey])}` : String(row[nameKey])}
              className="flex items-center justify-between gap-3"
            >
              <span className="text-sm text-text-main truncate">
                {String(row[nameKey])}
                {qualifier ? (
                  <span className="ml-2 text-xs text-text-muted">{qualifier}</span>
                ) : null}
              </span>
              <div className="flex items-center gap-3 shrink-0">
                {secondaryKey ? (
                  <span className="text-xs text-text-muted">
                    {new Intl.NumberFormat(locale, { notation: "compact" }).format(
                      Number(row[secondaryKey] || 0)
                    )}{" "}
                    {secondaryLabel}
                  </span>
                ) : null}
                <span className="text-sm font-mono text-text-muted">
                  {hasCostData || Number(row[valueKey] || 0) > 0 ? (
                    currencyFormatter.format(Number(row[valueKey] || 0))
                  ) : (
                    <span className="text-xs italic opacity-70">{legacyFreeLabel}</span>
                  )}
                </span>
              </div>
            </Card.Section>
          );
        })}
      </div>
    </Card>
  );
}
