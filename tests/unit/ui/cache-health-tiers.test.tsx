// @vitest-environment jsdom
import React from "react";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import CacheHealthTab from "@/app/(dashboard)/dashboard/analytics/CacheHealthTab";

vi.mock("next-intl", () => ({
  useTranslations: () => Object.assign((key: string) => key, { has: () => false }),
}));
const summary = {
  totalCalls: 3,
  cacheReadTotal: 500,
  cacheWriteTotal: 150,
  cacheReadUnreportedCalls: 0,
  unclassifiedCalls: 0,
  writeReadRatio: 0.3,
  warmCalls: 2,
  coldCalls: 1,
  rewriteCalls: 0,
  uncachedCalls: 0,
  writeP50: 20,
  writeP90: 100,
  writeP99: 100,
  writeMax: 100,
  heavyWriteCalls: 0,
  heavyWriteCallShare: 0,
  heavyWriteTokenShare: 0,
  heavyWriteThreshold: 1024,
  verdict: "healthy",
  byModel: [],
  timeRange: "24h",
  since: "2026-01-01T00:00:00Z",
  truncated: false,
  cacheWrite5mTotal: 30,
  cacheWrite1hTotal: 70,
  cacheWriteUnknownTotal: 50,
  cacheWriteUnreportedCalls: 0,
  cacheWriteInvalidCalls: 0,
  cacheWriteUnpricedTotal: 50,
  cacheWriteKnownTierCostUsd: 0.0001775,
};
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("shows reported tiers, unknown legacy usage and a labeled known-tier estimate", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json(summary))
  );
  render(<CacheHealthTab />);
  expect(await screen.findByText("5m cache-write tokens")).toBeTruthy();
  expect(screen.getByText("1h cache-write tokens")).toBeTruthy();
  expect(screen.getByText("Unknown-tier tokens")).toBeTruthy();
  expect(screen.getByText("$0.000178")).toBeTruthy();
  expect(screen.getByText(/not cash spend or subscription quota/i)).toBeTruthy();
});

it("does not display missing price as zero dollars", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ ...summary, cacheWriteKnownTierCostUsd: null }))
  );
  render(<CacheHealthTab />);
  expect(await screen.findByText("Not available")).toBeTruthy();
  expect(screen.queryByText("$0.000000")).toBeNull();
});

it("shows the real reported zero estimate", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ ...summary, cacheWriteKnownTierCostUsd: 0 }))
  );
  render(<CacheHealthTab />);
  expect(await screen.findByText("$0.000000")).toBeTruthy();
});

it("keeps partial cache measurements visible without showing a missing read as zero", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      Response.json({
        ...summary,
        totalCalls: 1,
        cacheReadTotal: 0,
        cacheWriteTotal: 25,
        cacheReadUnreportedCalls: 1,
        unclassifiedCalls: 1,
        writeReadRatio: null,
        warmCalls: 0,
        coldCalls: 0,
        verdict: "no-data",
        byModel: [
          {
            model: "partial-model",
            calls: 1,
            cacheReadTotal: 0,
            cacheWriteTotal: 25,
            cacheReadUnreportedCalls: 1,
            cacheWriteUnreportedCalls: 0,
            unclassifiedCalls: 1,
            writeReadRatio: null,
            heavyWriteCalls: 0,
          },
        ],
      })
    )
  );
  render(<CacheHealthTab />);

  const readLabel = await screen.findByText("Tokens read");
  expect(within(readLabel.parentElement!).getByText("—")).toBeTruthy();
  expect(within(screen.getByText("Tokens written").parentElement!).getByText("25")).toBeTruthy();
  expect(within(screen.getByText("Write / read").parentElement!).getByText("—")).toBeTruthy();
  expect(screen.queryByText("No calls with cache accounting in this window.")).toBeNull();
  expect(screen.getByText(/Totals include reported counters only/)).toBeTruthy();

  const modelCells = within(screen.getByRole("row", { name: /partial-model/ })).getAllByRole(
    "cell"
  );
  expect(modelCells[2].textContent).toBe("—");
  expect(modelCells[3].textContent).toBe("25");
  expect(modelCells[4].textContent).toBe("—");
});

it("shows unknown writes and their distribution without fabricated zero statistics", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      Response.json({
        ...summary,
        totalCalls: 1,
        cacheReadTotal: 100,
        cacheWriteTotal: 0,
        cacheWriteUnreportedCalls: 1,
        unclassifiedCalls: 1,
        writeReadRatio: null,
        warmCalls: 0,
        coldCalls: 0,
        verdict: "no-data",
      })
    )
  );
  render(<CacheHealthTab />);

  const writeLabel = await screen.findByText("Tokens written");
  expect(within(writeLabel.parentElement!).getByText("—")).toBeTruthy();
  expect(within(screen.getByText("Tokens read").parentElement!).getByText("100")).toBeTruthy();
  expect(screen.getByText("No reported write measurements.")).toBeTruthy();
  expect(screen.queryByRole("progressbar")).toBeNull();
});

it("keeps reported zero cache totals and ratio visible", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      Response.json({
        ...summary,
        totalCalls: 1,
        cacheReadTotal: 0,
        cacheWriteTotal: 0,
        writeReadRatio: 0,
        warmCalls: 0,
        coldCalls: 0,
        uncachedCalls: 1,
      })
    )
  );
  render(<CacheHealthTab />);

  const readLabel = await screen.findByText("Tokens read");
  expect(within(readLabel.parentElement!).getByText("0")).toBeTruthy();
  expect(within(screen.getByText("Tokens written").parentElement!).getByText("0")).toBeTruthy();
  expect(within(screen.getByText("Write / read").parentElement!).getByText("0.00")).toBeTruthy();
});

it("keeps the ratio of the complete calls and says how many calls it leaves out", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      Response.json({ ...summary, cacheReadUnreportedCalls: 1, unclassifiedCalls: 1 })
    )
  );
  render(<CacheHealthTab />);

  const readLabel = await screen.findByText("Tokens read");
  expect(within(readLabel.parentElement!).getByText("500")).toBeTruthy();
  expect(within(screen.getByText("Write / read").parentElement!).getByText("0.30")).toBeTruthy();
  expect(screen.getByText(/Calls with incomplete measurements/).textContent).toBe(
    "Calls with incomplete measurements: 1. Totals include reported counters only. The ratio and the verdict leave these calls out."
  );
});

it("shows measured ratios before null ratios and preserves the partial totals", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      Response.json({
        ...summary,
        totalCalls: 2,
        cacheReadTotal: 10,
        cacheWriteTotal: 120,
        cacheReadUnreportedCalls: 1,
        unclassifiedCalls: 1,
        writeReadRatio: 2,
        byModel: [
          {
            model: "measured",
            calls: 1,
            cacheReadTotal: 10,
            cacheWriteTotal: 20,
            writeReadRatio: 2,
            heavyWriteCalls: 0,
          },
          {
            model: "partial-read",
            calls: 1,
            cacheReadTotal: 0,
            cacheWriteTotal: 100,
            cacheReadUnreportedCalls: 1,
            writeReadRatio: null,
            heavyWriteCalls: 0,
          },
        ],
      })
    )
  );
  render(<CacheHealthTab />);

  const table = await screen.findByRole("table");
  const [, measured, partial] = within(table).getAllByRole("row");
  const measuredCells = within(measured).getAllByRole("cell");
  const partialCells = within(partial).getAllByRole("cell");
  expect(measuredCells[0].textContent).toBe("measured");
  expect(measuredCells[4].textContent).toBe("2.00");
  expect(partialCells[0].textContent).toBe("partial-read");
  expect(partialCells[2].textContent).toBe("—");
  expect(partialCells[3].textContent).toBe("100");
  expect(partialCells[4].textContent).toBe("—");
  expect(within(screen.getByText("Write / read").parentElement!).getByText("2.00")).toBeTruthy();
});

it("shows loading, empty and error states without invented tier values", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ ...summary, verdict: "no-data", totalCalls: 0 }))
  );
  const view = render(<CacheHealthTab />);
  expect(screen.queryByText("5m cache-write tokens")).toBeNull();
  expect(await screen.findByText("No calls with cache accounting in this window.")).toBeTruthy();
  view.unmount();
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(null, { status: 500 }))
  );
  render(<CacheHealthTab />);
  expect(await screen.findByText("Could not load the prompt-cache summary.")).toBeTruthy();
});
