// @vitest-environment jsdom
/**
 * After the period changed on the costs dashboard, the metrics, the tables and the CSV/JSON export
 * kept the figures of the period before under the new label until the new answer arrived. When that
 * answer was an error, the old figures stayed and nothing said the read had failed.
 */
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import en from "../../../src/i18n/messages/en.json";

let pageSearch = "";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(pageSearch),
}));

// An uncontrolled field stands in for the card's form: its node is what must survive.
vi.mock("@/app/(dashboard)/dashboard/costs/components/ApiKeyUsageLimitCard", () => ({
  ApiKeyUsageLimitCard: () => <input data-testid="usage-limit" />,
}));

// The recharts cards are lazy, unrelated to this contract and expensive to mount in jsdom.
vi.mock("@/app/(dashboard)/dashboard/costs/components/CostCharts", () => ({
  CostTrendCard: () => <div data-testid="cost-trend-card" />,
  ProviderSpendCard: () => <div data-testid="provider-spend-card" />,
  WeeklyPatternCard: () => <div data-testid="weekly-pattern-card" />,
}));

interface EmptyStateStubProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface SegmentedControlStubProps {
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
}

vi.mock("@/shared/components", () => ({
  EmptyState: ({ title, description, actionLabel, onAction }: EmptyStateStubProps) => (
    <div data-testid="empty-state">
      <p>{title}</p>
      <p>{description}</p>
      {onAction && <button onClick={onAction}>{actionLabel}</button>}
    </div>
  ),
  SegmentedControl: ({ options, value, onChange }: SegmentedControlStubProps) => (
    <div data-testid="period">
      {options.map((option) => (
        <button
          key={option.value}
          data-period={option.value}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  ),
  CardSkeleton: () => <div data-testid="card-skeleton" />,
}));

const { default: CostOverviewTab } =
  await import("../../../src/app/(dashboard)/dashboard/costs/CostOverviewTab.tsx");

/** A report whose request count is a number no other part of the page prints. */
function report(totalRequests: number, model: string) {
  const cost = totalRequests / 100;
  return {
    summary: {
      totalCost: cost,
      totalRequests,
      uniqueModels: 1,
      uniqueAccounts: 1,
      uniqueApiKeys: 1,
      totalTokens: 2_000,
      promptTokens: 1_000,
      completionTokens: 1_000,
      fallbackCount: 0,
      fallbackRatePct: 0,
      requestedModelCoveragePct: 100,
      streak: 0,
    },
    byProvider: [{ provider: "claude", requests: totalRequests, totalTokens: 2_000, cost }],
    byModel: [{ model, provider: "claude", requests: totalRequests, totalTokens: 2_000, cost }],
    byApiKey: [],
    byAccount: [],
    dailyTrend: [{ date: "2026-12-20", cost, requests: totalRequests }],
    weeklyPattern: [],
    activityMap: {},
    presetSummaries: { "1d": { totalCost: 0 }, "7d": { totalCost: 0 }, "30d": { totalCost: cost } },
  };
}

const MONTH = report(7431, "month-model");
const WEEK = report(5962, "week-model");

let container: HTMLDivElement;
let root: Root;
/** The analytics reads that wait for an answer, oldest first. */
let pending: Array<{ range: string | null; answer: (response: Response) => void }>;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

beforeAll(() => {
  // The kit table measures itself with ResizeObserver, which jsdom does not have.
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

beforeEach(() => {
  pageSearch = "";
  pending = [];
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL) => {
      const url = new URL(String(input), "http://localhost");
      if (url.pathname !== "/api/usage/analytics") return Promise.resolve(json([]));
      return new Promise<Response>((answer) =>
        pending.push({ range: url.searchParams.get("range"), answer })
      );
    })
  );
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

const text = () => container.textContent ?? "";
const period = (range: string) =>
  container.querySelector<HTMLButtonElement>(`[data-period="${range}"]`);
const exportButtons = () =>
  [en.costs.exportCSV, en.costs.exportJSON].filter((label) =>
    container.querySelector(`button[aria-label="${label}"]`)
  );
const loadingCards = () => container.querySelectorAll('[data-state="loading"]').length;

async function answer(range: string, response: Response) {
  await vi.waitFor(() => expect(pending.map((read) => read.range)).toContain(range));
  const [read] = pending.splice(
    pending.findIndex((entry) => entry.range === range),
    1
  );
  await act(async () => read.answer(response));
}

/** The page with the last 30 days loaded, then switched to 7 days, which has no answer yet. */
async function switchToWeek() {
  await act(async () => root.render(<CostOverviewTab />));
  await answer("30d", json(MONTH));
  await vi.waitFor(() => expect(text()).toContain("7,431"));
  await act(async () => period("7d")!.click());
  await vi.waitFor(() => expect(pending.map((read) => read.range)).toEqual(["7d"]));
}

describe("costs dashboard after the period changes", () => {
  it("shows loading, not the figures of the period before, until the new answer arrives", async () => {
    await switchToWeek();

    expect(period("7d")!.getAttribute("aria-pressed")).toBe("true");
    expect(text()).not.toContain("7,431");
    expect(text()).not.toContain("month-model");
    expect(text()).not.toContain("$74.31");
    expect(text(), "an unanswered period is not an empty one").not.toContain(
      en.costs.noCostDataTitle
    );
    expect(exportButtons(), "nothing to export yet under the new period").toEqual([]);
    expect(loadingCards(), "the selected window loads like the three fixed ones").toBe(4);

    await answer("7d", json(WEEK));
    await vi.waitFor(() => expect(text()).toContain("5,962"));
    expect(text()).toContain("week-model");
    expect(text()).not.toContain("7,431");
    expect(exportButtons()).toHaveLength(2);
    expect(loadingCards()).toBe(0);
  });

  it("shows the error and a new try, not the figures of the period before, when the read fails", async () => {
    await switchToWeek();
    await answer("7d", json({ error: { message: "down" } }, 500));

    await vi.waitFor(() => expect(text()).toContain(en.costs.overviewLoadFailed));
    expect(text()).not.toContain("7,431");
    expect(text()).not.toContain("month-model");
    expect(exportButtons()).toEqual([]);
    expect(period("30d"), "another period can still be chosen").not.toBeNull();

    const retry = [...container.querySelectorAll("button")].find(
      (button) => button.textContent === en.common.retry
    );
    expect(retry, "the error offers a new try").toBeDefined();
    await act(async () => retry!.click());
    expect(text(), "the new try clears the error").not.toContain(en.costs.overviewLoadFailed);
    await answer("7d", json(WEEK));
    await vi.waitFor(() => expect(text()).toContain("5,962"));
  });

  it("keeps what is typed in the key limit card while a new period loads", async () => {
    pageSearch = "apiKeyIds=key-1";
    const field = () => container.querySelector<HTMLInputElement>('[data-testid="usage-limit"]');
    await act(async () => root.render(<CostOverviewTab />));
    await answer("30d", json(MONTH));
    await vi.waitFor(() => expect(text()).toContain("7,431"));
    const typed = field()!;
    typed.value = "25";

    await act(async () => period("7d")!.click());
    expect(text()).not.toContain("7,431");
    expect(field()).toBe(typed);
    await answer("7d", json(WEEK));
    await vi.waitFor(() => expect(text()).toContain("5,962"));
    expect(field()).toBe(typed);
    expect(typed.value).toBe("25");
  });

  it("goes back to the period before without waiting when the new one was never answered", async () => {
    await switchToWeek();
    await act(async () => period("30d")!.click());

    expect(text()).toContain("7,431");
    await answer("7d", json(WEEK));
    expect(text(), "a late answer stays out of the period on screen").not.toContain("5,962");
  });
});

/** The amount in the monthly forecast card. */
const forecast = () => {
  const title = [...container.querySelectorAll("h3")].find(
    (heading) => heading.textContent === en.costs.monthlyForecast
  );
  return title?.parentElement?.parentElement?.querySelector("p")?.textContent;
};

/** A report that covers all time, with the cost of each day that had use. */
function allTime(thisMonth: number, days: Array<[date: string, cost: number]>) {
  const base = report(7431, "old-model");
  return {
    ...base,
    presetSummaries: { ...base.presetSummaries, mtd: { totalCost: thisMonth } },
    dailyTrend: days.map(([date, cost]) => ({ date, cost, requests: 1 })),
  };
}

async function openAllTime(body: unknown) {
  pageSearch = "range=all";
  await act(async () => root.render(<CostOverviewTab />));
  await answer("all", json(body));
  await vi.waitFor(() => expect(text()).toContain("7,431"));
}

describe("costs dashboard monthly forecast", () => {
  beforeEach(() => {
    // Seven days are left in the month.
    vi.useFakeTimers({ toFake: ["Date"], now: new Date("2026-12-24T12:00:00Z") });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("is zero when nothing was spent in the last 30 days", async () => {
    await openAllTime(allTime(0, [["2026-09-10", 74.31]]));
    expect(forecast()).toBe("$0.00");
  });

  it("leaves days older than 30 days out of the daily average", async () => {
    await openAllTime(
      allTime(3, [
        ["2026-09-10", 100],
        ["2026-11-24", 100],
        ["2026-12-23", 3],
      ])
    );
    expect(forecast()).toBe("$24.00");
  });

  it("adds the recent daily average for the days left to the spend of this month", async () => {
    await openAllTime(
      allTime(9, [
        ["2026-12-21", 3],
        ["2026-12-22", 3],
        ["2026-12-23", 3],
      ])
    );
    expect(forecast()).toBe("$30.00");
  });

  it("uses last month only for the daily average", async () => {
    await openAllTime(allTime(0, [["2026-11-28", 10]]));
    expect(forecast()).toBe("$70.00");
  });

  it.each([1, 15, 28])("is 300 dollars on day %i of a 30-day month at 10 a day", async (day) => {
    const today = Date.UTC(2026, 10, day, 12);
    vi.setSystemTime(today);
    const days = Array.from({ length: 30 }, (_, i): [string, number] => [
      new Date(today - (29 - i) * 86_400_000).toISOString().slice(0, 10),
      10,
    ]);
    const body = allTime(day * 10, days);
    body.presetSummaries["30d"] = { totalCost: 300 };
    await openAllTime(body);
    expect(forecast()).toBe("$300.00");
  });
});
