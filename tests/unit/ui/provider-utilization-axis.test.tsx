import { fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ProviderUtilizationTab from "@/app/(dashboard)/dashboard/analytics/ProviderUtilizationTab";

vi.mock("next/dynamic", async () => {
  const { default: ProviderCharts } =
    await import("@/app/(dashboard)/dashboard/analytics/components/ProviderCharts");
  return { default: () => ProviderCharts };
});
vi.mock("@/lib/display/useProviderNodeMap", () => ({
  useProviderNodeMap: () => ({}),
  resolveProviderName: (id: string) => id,
}));

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it.each([
  ["24h", 24],
  ["7d", 1],
  ["30d", 6],
] as const)("draws the %s axis and line when bucket labels repeat", async (range, hours) => {
  // Give the real Recharts ResponsiveContainer a layout in jsdom.
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 720, 264)
  );
  const data = [0, hours].map((offset) => ({
    timestamp: new Date(2026, 0, 5, 6 + offset).toISOString(),
    provider: "codex",
    remainingPct: 90 - offset,
    windowKey: "weekly",
  }));
  vi.stubGlobal("fetch", async (url: string) =>
    Response.json({
      timeRange: range,
      providers: ["codex"],
      data: url.includes(`range=${range}`) ? data : [],
    })
  );
  const { container, getByText } = render(<ProviderUtilizationTab />);
  if (range !== "24h") fireEvent.click(getByText(range));

  await waitFor(() => {
    expect(container.querySelectorAll(".ci-line-chart__zone")).toHaveLength(2);
    expect(container.querySelector(".recharts-xAxis-tick-labels text")?.textContent).toBeTruthy();
    expect(container.querySelector(".recharts-line-curve")?.getAttribute("d")).toContain("L");
  });
});
