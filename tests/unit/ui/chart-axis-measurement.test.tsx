import { render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { LineChart, StackedAreaChart, StackedBarChart } from "@omniroute/ui-kit/reporting-charts";
import { WeeklyPatternCard } from "@/app/(dashboard)/dashboard/costs/components/CostCharts";
import BurnRateChartInner from "@/app/(dashboard)/dashboard/costs/quota-share/components/BurnRateChartInner";
import StatsCharts from "@/app/(dashboard)/dashboard/tools/traffic-inspector/components/tabs/StatsCharts";
import type { InterceptedRequest } from "@/mitm/inspector/types";

// WeeklyPatternCard only needs Card from the dashboard component barrel.
vi.mock("@/shared/components", async () => ({
  Card: (await import("@/shared/components/Card")).default,
}));

const measurementSpanId = "recharts_measurement_span";
const series = [{ key: "tokens", label: "Tokens" }];

function chartPoints(label: string) {
  return Array.from({ length: 7 }, (_, index) => ({
    id: String(index),
    label: `${label} ${index + 1}`,
    values: { tokens: (index + 1) * 100, cost: (index + 1) / 10 },
  }));
}

afterEach(() => {
  vi.restoreAllMocks();
  document.getElementById(measurementSpanId)?.remove();
});

it.each([
  {
    name: "LineChart",
    chart: (
      <LineChart
        ariaLabel="Provider traffic"
        data={chartPoints("Provider")}
        series={series}
        yTickFormatter={(value) => `${value} req`}
      />
    ),
  },
  {
    name: "StackedBarChart with a cost axis",
    chart: (
      <StackedBarChart
        ariaLabel="Daily costs"
        data={chartPoints("Spend")}
        series={series}
        valueFormatter={(value) => `${value} tok`}
        lineSeries={{ key: "cost", label: "Cost", yTickFormatter: (value) => `$${value}` }}
      />
    ),
  },
  {
    name: "StackedAreaChart",
    chart: (
      <StackedAreaChart
        ariaLabel="Model usage"
        data={chartPoints("Usage")}
        series={series}
        yTickFormatter={(value) => `${value} used`}
      />
    ),
  },
  {
    name: "BurnRateChartInner",
    chart: (
      <BurnRateChartInner
        usage={{
          poolId: "pool",
          generatedAt: "2026-12-04T15:10:00.000Z",
          dimensions: [
            { unit: "tokens", window: "daily", limit: 100_000, consumedTotal: 30_000, perKey: [] },
          ],
          burnRate: { tokensPerSecond: 10, timeToExhaustionMs: 7_000_000 },
        }}
      />
    ),
  },
  {
    name: "WeeklyPatternCard",
    chart: (
      <WeeklyPatternCard
        title="Weekly pattern"
        rows={[
          { day: "Mon", avgTokens: 1_900, totalTokens: 3_800 },
          { day: "Tue", avgTokens: 4_200, totalTokens: 8_400 },
        ]}
        locale="en-US"
        tokensLabel="tokens"
      />
    ),
  },
  {
    name: "StatsCharts status distribution",
    chart: (
      <StatsCharts
        requests={[200, 404, 503].map((status): InterceptedRequest => ({
          id: String(status),
          source: "http-proxy",
          timestamp: "2026-12-04T15:10:00.000Z",
          method: "POST",
          host: "example.com",
          path: "/v1/chat/completions",
          requestHeaders: {},
          requestBody: null,
          requestSize: 0,
          responseHeaders: {},
          responseBody: null,
          responseSize: 0,
          status,
        }))}
      />
    ),
  },
])("$name draws axis labels without reading the measurement span", ({ name, chart }) => {
  vi.spyOn(Date, "now").mockReturnValue(Date.UTC(2026, 11, 4, 15, 10));
  let measurements = 0;
  const getBoundingClientRect = HTMLElement.prototype.getBoundingClientRect;
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
    this: HTMLElement
  ) {
    if (this.id === measurementSpanId) {
      measurements++;
      return new DOMRect(0, 0, (this.textContent?.length ?? 0) * 6, 11);
    }
    // jsdom has no layout. Give the real ResponsiveContainer a chart-sized box.
    if (this.classList.contains("recharts-responsive-container")) {
      return new DOMRect(0, 0, 480, 160);
    }
    return getBoundingClientRect.call(this);
  });

  const { container } = render(chart);
  console.info(`${name}: ${measurements} measurement-span reads`);
  expect(measurements).toBe(0);
  expect(container.querySelector(".recharts-xAxis-tick-labels text")?.textContent).toBeTruthy();
});
