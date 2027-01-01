// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import CachePerformance from "@/app/(dashboard)/dashboard/cache/components/CachePerformance";
import { EncoderComparisonTable } from "@/app/(dashboard)/dashboard/compression/studio/EncoderComparisonTable";
import UsageLogCard from "@/app/(dashboard)/dashboard/costs/quota-share/components/UsageLogCard";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("hides the hit rate only for explicitly absent stats", () => {
  const view = render(<CachePerformance hitRate="80%" stats={null} />);
  expect(screen.queryByRole("progressbar")).toBeNull();
  view.rerender(<CachePerformance hitRate="80%" />);
  expect(screen.getByRole("progressbar")).toBeTruthy();
});

it("sorts by token count and places unavailable TOON last", () => {
  render(
    <EncoderComparisonTable
      comparison={{
        arraysCompared: 1,
        winner: "json",
        toonAvailable: false,
        json: { bytes: 10, tokens: 2 },
        gcf: { bytes: 8, tokens: 3 },
        toon: { bytes: 4, tokens: 1 },
      }}
    />
  );
  expect(
    screen
      .getAllByRole("row")
      .slice(1)
      .map((row) => row.firstElementChild?.textContent)
  ).toEqual(["JSON ✓", "GCF", "TOON"]);
});

it.each(["malformed", "rejected"])("shows the empty log for a %s response", async (kind) => {
  const request = vi.fn();
  if (kind === "rejected") request.mockRejectedValue(new Error("offline"));
  else request.mockResolvedValue(Response.json({ events: {} }));
  vi.stubGlobal("fetch", request);
  render(<UsageLogCard poolId="example" />);
  fireEvent.click(screen.getByRole("button"));
  expect(await screen.findByText("logEmpty")).toBeTruthy();
});
