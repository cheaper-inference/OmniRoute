"use client";

import { useMemo } from "react";
import { LineChart } from "@omniroute/ui-kit/reporting-charts";
import Card from "@/shared/components/Card";

interface ProviderChartsProps {
  /** Accessible name of the chart. */
  ariaLabel: string;
  chartData: Array<Record<string, unknown>>;
  providers: string[];
  providerColors: Map<string, string>;
  range: string;
  resolveProviderName: (provider: string, _nodeMap: unknown) => string;
  nodeMap: unknown;
  formatTimestamp: (value: string, _range: string) => string;
  formatPercent: (value: number) => string;
  formatTooltipTimestamp: (value: string, _range: string) => string;
}

// The kit keys its point scale by label, not id. Duplicate dates (or the same
// clock time a day apart) otherwise leave both the X axis and lines blank.
function axisLabels(
  rows: ProviderChartsProps["chartData"],
  range: string,
  format: ProviderChartsProps["formatTimestamp"]
) {
  const timestamps = rows.map((row) => String(row.timestamp ?? ""));
  const labels = timestamps.map((stamp) => format(stamp, range));
  if (new Set(labels).size === labels.length) return labels;

  const detailed = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const seen = new Set<string>();
  return timestamps.map((stamp) => {
    const date = new Date(stamp);
    if (Number.isNaN(date.getTime())) return stamp;
    const label = detailed.format(date);
    // A local time may still repeat when daylight saving ends.
    if (seen.has(label)) return stamp;
    seen.add(label);
    return label;
  });
}

/**
 * Remaining quota per provider over time: the kit LineChart on a fixed 0–100 % axis. A provider
 * with no sample at a point has no measurement there; the line is drawn across the gap and the
 * tooltip still reads it as unavailable.
 */
export default function ProviderCharts({
  ariaLabel,
  chartData,
  providers,
  providerColors,
  range,
  resolveProviderName,
  nodeMap,
  formatTimestamp,
  formatPercent,
  formatTooltipTimestamp,
}: ProviderChartsProps) {
  const data = useMemo(() => {
    const labels = axisLabels(chartData, range, formatTimestamp);
    return chartData.map((row, index) => {
      const timestamp = String(row.timestamp ?? "");
      return {
        id: `${timestamp}#${index}`,
        label: labels[index],
        tooltipLabel: formatTooltipTimestamp(timestamp, range),
        values: Object.fromEntries(
          providers.map((provider) => {
            const value = row[provider];
            return [provider, typeof value === "number" ? value : null];
          })
        ),
      };
    });
  }, [chartData, providers, range, formatTimestamp, formatTooltipTimestamp]);
  const series = useMemo(
    () =>
      providers.map((provider) => ({
        key: provider,
        label: resolveProviderName(provider, nodeMap),
        color: providerColors.get(provider),
      })),
    [providers, providerColors, resolveProviderName, nodeMap]
  );

  return (
    <Card.Section>
      <LineChart
        ariaLabel={ariaLabel}
        data={data}
        series={series}
        yDomain={[0, 100]}
        connectNulls
        valueFormatter={formatPercent}
        height={264}
      />
    </Card.Section>
  );
}
