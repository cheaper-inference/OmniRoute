import React from "react";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ReasoningCacheTab from "@/app/(dashboard)/dashboard/cache/components/ReasoningCacheTab";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function showStats(
  totalEntries: number,
  totalChars: number,
  groups: Record<string, { entries: number; chars: number }>
) {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  );
  const stats = {
    totalEntries,
    totalChars,
    memoryEntries: totalEntries,
    dbEntries: 0,
    hits: 0,
    misses: 0,
    replays: 0,
    replayRate: "0%",
    oldestEntry: null,
    newestEntry: null,
    byProvider: groups,
    byModel: Object.fromEntries(
      Object.entries(groups).map(([name, counts]) => [name + "-model", counts])
    ),
  };
  vi.stubGlobal("fetch", async () => Response.json({ stats, entries: [] }));
  render(<ReasoningCacheTab />);
}

async function rowsFor(name: string) {
  const table = (await screen.findByText(name)).closest("table");
  if (!table) throw new Error("Missing statistics table");
  return within(table)
    .getAllByRole("row")
    .slice(1)
    .map((row) =>
      within(row)
        .getAllByRole("cell")
        .map((cell) => cell.textContent?.trim())
    );
}

it("orders by entries, calculates provider shares and rounds per-model averages before display", async () => {
  showStats(5, 1001001, {
    large: { entries: 2, chars: 1000000 },
    frequent: { entries: 3, chars: 1001 },
  });
  expect(await rowsFor("large")).toEqual([
    ["frequent", "3", "1.0K", "60.0%"],
    ["large", "2", "1.0M", "40.0%"],
  ]);
  expect(await rowsFor("large-model")).toEqual([
    ["frequent-model", "3", "334", "1.0K"],
    ["large-model", "2", (500000).toLocaleString(), "1.0M"],
  ]);
});

it("shows zero shares and averages for empty groups without dividing by zero", async () => {
  showStats(0, 0, { unused: { entries: 0, chars: 0 } });
  expect(await rowsFor("unused")).toEqual([["unused", "0", "0", "0.0%"]]);
  expect(await rowsFor("unused-model")).toEqual([["unused-model", "0", "0", "0"]]);
});
