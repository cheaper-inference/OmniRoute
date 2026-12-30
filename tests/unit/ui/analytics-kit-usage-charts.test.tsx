// @vitest-environment jsdom
// Kit #303 (charts-domain-stacked-area): the two usage charts of the analytics screen are the kit
// StackedBarChart (tokens per day, with the cost as a line on a second axis) and the kit
// StackedAreaChart (usage per model). They used to be hand-composed recharts plots with their own
// tooltip and legend. This file pins the data handed to the kit and the translated labels.
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

let locale: string;

vi.mock("next-intl", () => ({
  useLocale: () => locale,
  useTranslations: () => (key: string, values?: Record<string, unknown>) =>
    values ? `${key}:${JSON.stringify(values)}` : key,
}));

// Render the lazily imported kit module as soon as it resolves.
vi.mock("next/dynamic", () => ({
  default: (loader: () => Promise<React.ComponentType<Record<string, unknown>>>) => {
    const Loaded = React.lazy(async () => ({ default: await loader() }));
    return function DynamicWrapper(props: Record<string, unknown>) {
      return (
        <React.Suspense fallback={<div data-testid="chart-loading" />}>
          <Loaded {...props} />
        </React.Suspense>
      );
    };
  },
}));

const barProps: Array<Record<string, any>> = [];
const areaProps: Array<Record<string, any>> = [];
vi.mock("@omniroute/ui-kit/reporting-charts", () => ({
  StackedBarChart: (props: Record<string, any>) => {
    barProps.push(props);
    return <figure data-testid="kit-stacked-bar" aria-label={props.ariaLabel} />;
  },
  StackedAreaChart: (props: Record<string, any>) => {
    areaProps.push(props);
    return <figure data-testid="kit-stacked-area" aria-label={props.ariaLabel} />;
  },
}));

const { DailyTrendChart, ModelOverTimeChart } =
  await import("@/shared/components/analytics/rechartsUsageCharts");

let container: HTMLElement;
let root: Root;

beforeEach(() => {
  locale = "en";
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  barProps.length = 0;
  areaProps.length = 0;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

async function render(node: React.ReactNode) {
  await act(async () => {
    root.render(node);
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

describe("DailyTrendChart", () => {
  const trend = [
    { date: "2026-11-01", promptTokens: 1200, completionTokens: 300, cost: 0.5 },
    { date: "2026-11-02", promptTokens: 800, completionTokens: 100, cost: 0 },
  ];

  it("draws the tokens as the kit stacked bars, with the cost as a line on its own axis", async () => {
    await render(<DailyTrendChart dailyTrend={trend} />);
    expect(container.querySelector('[data-testid="kit-stacked-bar"]')).not.toBeNull();
    const props = barProps.at(-1)!;
    expect(props.ariaLabel).toBe("chartModelUsageOverTime");
    expect(props.data).toEqual([
      {
        id: "2026-11-01",
        label: "11-01",
        tooltipLabel: "2026-11-01",
        values: { input: 1200, output: 300, cost: 0.5 },
      },
      {
        id: "2026-11-02",
        label: "11-02",
        tooltipLabel: "2026-11-02",
        values: { input: 800, output: 100, cost: 0 },
      },
    ]);
    expect(props.series.map((item: any) => [item.key, item.label, item.color])).toEqual([
      ["input", "chartInput", "var(--color-chart-1)"],
      ["output", "chartOutput", "var(--color-chart-4)"],
    ]);
    expect(props.lineSeries.key).toBe("cost");
    expect(props.lineSeries.label).toBe("chartCost");
    expect(props.lineSeries.color).toBe("var(--color-chart-5)");
    expect(props.lineSeries.valueFormatter(0.5)).toBe("$0.5000");
    expect(props.valueFormatter(1200)).toBe("1.2K");
  });

  it("skips undated rows from older responses without losing valid days", async () => {
    const undated = { ...trend[0], date: null };
    await render(<DailyTrendChart dailyTrend={[undated, trend[1]]} />);
    expect(barProps.at(-1)!.data).toEqual([expect.objectContaining({ label: "11-02" })]);
    expect(barProps.at(-1)!.lineSeries).toBeUndefined();

    await render(<DailyTrendChart dailyTrend={[undated]} />);
    expect(container.textContent).toContain("chartNoData");
  });

  it("passes the translated texts the kit would otherwise write in English", async () => {
    await render(<DailyTrendChart dailyTrend={trend} />);
    const props = barProps.at(-1)!;
    expect(props.totalLabel).toBe("chartTotal");
    expect(props.unavailableLabel).toBe("notAvailable");
    expect(props.emptyLabel).toBe("chartNoData");
    expect(props.dataPointsLabel("Usage")).toBe('chartDataPoints:{"name":"Usage"}');
  });

  it("formats cost labels in CNY while keeping chart values in USD", async () => {
    locale = "zh-CN";
    await render(<DailyTrendChart dailyTrend={trend} />);
    const props = barProps.at(-1)!;
    expect(props.data[0].values.cost).toBe(0.5);
    expect(props.lineSeries.valueFormatter(0.0001)).toBe("¥0.000720");
    expect(props.lineSeries.yTickFormatter(0.5)).toBe("¥3.60");
  });

  it("leaves the cost line out when no day has a cost", async () => {
    await render(
      <DailyTrendChart
        dailyTrend={[{ date: "2026-11-01", promptTokens: 10, completionTokens: 5 }]}
      />
    );
    expect(barProps.at(-1)!.lineSeries).toBeUndefined();
  });

  it("keeps the hand-written empty card when there is no trend", async () => {
    await render(<DailyTrendChart dailyTrend={[]} />);
    expect(barProps.length).toBe(0);
    expect(container.textContent).toContain("chartNoData");
  });

  it("no longer writes its own legend or tooltip", async () => {
    await render(<DailyTrendChart dailyTrend={trend} />);
    expect(container.querySelector(".rounded-full")).toBeNull();
    expect(container.querySelector('[class*="text-[10px]"]')).toBeNull();
  });

  it("hides the Cost by API Key toggle when no positive per-key cost breakdown exists", async () => {
    await render(
      <DailyTrendChart
        dailyTrend={trend}
        dailyCostByApiKey={[{ date: "2026-11-01", "id:k1": 0 }]}
        apiKeySeries={[{ key: "id:k1", apiKeyId: "k1", apiKeyName: "Zero Key", totalCost: 0 }]}
      />
    );
    expect(container.querySelector('[role="radiogroup"]')).toBeNull();
  });

  it("switches to a stacked cost-by-API-key bar chart with masked labels and currency formatting", async () => {
    await render(
      <DailyTrendChart
        dailyTrend={trend}
        dailyCostByApiKey={[
          { date: "2026-11-01", "id:key-alpha-1234": 1.25, "id:key-beta-5678": 0.5 },
          { date: "2026-11-02", "id:key-alpha-1234": 0, "id:key-beta-5678": 0.75 },
        ]}
        apiKeySeries={[
          {
            key: "id:key-alpha-1234",
            apiKeyId: "key-alpha-1234",
            apiKeyName: "Hermes Agent",
            totalCost: 1.25,
          },
          {
            key: "id:key-beta-5678",
            apiKeyId: "key-beta-5678",
            apiKeyName: "OpenCode CLI",
            totalCost: 1.25,
          },
        ]}
      />
    );

    const radios = Array.from(container.querySelectorAll<HTMLButtonElement>('[role="radio"]'));
    expect(radios.map((radio) => radio.textContent)).toEqual(["chartTokens", "chartCostByApiKey"]);
    expect(radios[0].getAttribute("aria-checked")).toBe("true");
    expect(radios[1].getAttribute("aria-checked")).toBe("false");

    await act(async () => {
      radios[1].click();
    });

    const props = barProps.at(-1)!;
    expect(props.ariaLabel).toBe("chartCostByApiKey");
    expect(props.lineSeries).toBeUndefined();
    expect(props.series.map((item: any) => [item.key, item.label])).toEqual([
      ["id:key-alpha-1234", "Hermes Agent (key-***1234)"],
      ["id:key-beta-5678", "OpenCode CLI (key-***5678)"],
    ]);
    expect(props.data).toEqual([
      {
        id: "2026-11-01",
        label: "11-01",
        tooltipLabel: "2026-11-01",
        values: { "id:key-alpha-1234": 1.25, "id:key-beta-5678": 0.5 },
      },
      {
        id: "2026-11-02",
        label: "11-02",
        tooltipLabel: "2026-11-02",
        values: { "id:key-alpha-1234": 0, "id:key-beta-5678": 0.75 },
      },
    ]);
    expect(props.valueFormatter(1.25)).toBe("$1.25");
  });

  it("folds keys beyond the top 7 into an Other keys overflow series", async () => {
    const apiKeySeries = Array.from({ length: 9 }, (_, i) => ({
      key: `id:key-${i + 1}`,
      apiKeyId: `key-0000000${i + 1}`,
      apiKeyName: `Key ${i + 1}`,
      totalCost: 10 - i,
    }));
    const row: Record<string, unknown> = { date: "2026-11-01" };
    for (const entry of apiKeySeries) row[entry.key] = entry.totalCost;

    await render(
      <DailyTrendChart
        dailyTrend={trend}
        dailyCostByApiKey={[row as { date: string } & Record<string, unknown>]}
        apiKeySeries={apiKeySeries}
      />
    );

    const costRadio = container.querySelectorAll<HTMLButtonElement>('[role="radio"]')[1];
    await act(async () => {
      costRadio.click();
    });

    const props = barProps.at(-1)!;
    expect(props.series).toHaveLength(8);
    expect(props.series[7].key).toBe("__other_api_keys__");
    expect(props.series[7].label).toBe('chartOtherApiKeys:{"count":2}');
    // Key 8 (totalCost 3) + Key 9 (totalCost 2) = 5
    expect(props.data[0].values["__other_api_keys__"]).toBe(5);
  });
});

describe("ModelOverTimeChart", () => {
  it("draws the usage per model as the kit stacked areas, one pinned colour per model", async () => {
    await render(
      <ModelOverTimeChart
        dailyByModel={[
          { date: "2026-11-01", "gpt-a": 100, "claude-b": 50 },
          { date: "2026-11-02", "gpt-a": 20 },
        ]}
        modelNames={["gpt-a", "claude-b"]}
      />
    );
    expect(container.querySelector('[data-testid="kit-stacked-area"]')).not.toBeNull();
    const props = areaProps.at(-1)!;
    expect(props.data).toEqual([
      {
        id: "2026-11-01",
        label: "11/01",
        tooltipLabel: "2026-11-01",
        values: { "gpt-a": 100, "claude-b": 50 },
      },
      {
        id: "2026-11-02",
        label: "11/02",
        tooltipLabel: "2026-11-02",
        values: { "gpt-a": 20, "claude-b": 0 },
      },
    ]);
    expect(props.series.map((item: any) => item.key)).toEqual(["gpt-a", "claude-b"]);
    expect(new Set(props.series.map((item: any) => item.color)).size).toBe(2);
    expect(props.totalLabel).toBe("chartTotal");
    expect(props.unavailableLabel).toBe("notAvailable");
    expect(container.querySelector(".rounded-full")).toBeNull();
  });
});
