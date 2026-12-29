// @vitest-environment jsdom
import React from "react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import DimensionBar from "@/app/(dashboard)/dashboard/costs/quota-share/components/DimensionBar";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function show(resetAt: string | null, consumedTotal = 0, limit = 100) {
  vi.spyOn(Date, "now").mockReturnValue(Date.parse("2026-03-01T12:00:00Z"));
  return render(
    <DimensionBar
      dimension={{ unit: "requests", window: "weekly", limit }}
      consumedTotal={consumedTotal}
      resetAt={resetAt}
    />
  );
}

it.each([
  ["2026-03-02T11:59:59Z", "23h 59m"],
  ["2026-03-02T12:00:00Z", "1d 0h"],
  ["2026-03-03T17:42:00Z", "2d 5h"],
])("shows the remaining whole units until %s", (resetAt, expected) => {
  expect(show(resetAt).getByText(`dimensionResetIn ${expected}`)).toBeTruthy();
});

it.each(["2026-03-01T12:00:00Z", "2026-03-01T11:59:59Z", "invalid"])(
  "omits the countdown for an elapsed or invalid reset at %s",
  (resetAt) => {
    const view = show(resetAt);
    expect(view.queryByText(/dimensionResetIn/)).toBeNull();
    expect(view.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("0");
  }
);

it.each([
  [70, 100, 70, "text-warning"],
  [90, 100, 90, "text-error"],
  [135, 100, 100, "text-error"],
  [20, 0, 0, null],
] as const)(
  "keeps displayed and accessible usage aligned for %i of %i",
  (used, limit, percent, tone) => {
    const view = show(null, used, limit);
    const label = view.getByText(`${percent}%`);
    if (tone) expect(label.classList.contains(tone)).toBe(true);
    expect(
      view.getByRole("progressbar", { name: "requests / weekly" }).getAttribute("aria-valuenow")
    ).toBe(String(percent));
  }
);
