// @vitest-environment jsdom
import React from "react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import CatalogTestBadge from "@/app/(dashboard)/dashboard/models/CatalogTestBadge";
import type { CatalogTestResult } from "@/app/(dashboard)/dashboard/models/catalogTestStorage";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: { count?: number; status?: number }) =>
    [key, values?.count ?? values?.status].filter((v) => v !== undefined).join(" "),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const now = Date.parse("2026-03-04T12:00:00Z");
function show(overrides: Partial<CatalogTestResult>) {
  vi.spyOn(Date, "now").mockReturnValue(now);
  return render(
    <CatalogTestBadge
      result={{
        id: "model:demo:test",
        targetType: "model",
        status: "ok",
        testedAt: now,
        ...overrides,
      }}
    />
  );
}

it.each([
  [-1, "justNow"],
  [59999, "justNow"],
  [60000, "minutesAgo 1"],
  [3600000, "hoursAgo 1"],
  [
    86400000,
    new Date(now - 86400000).toLocaleString([], { dateStyle: "short", timeStyle: "short" }),
  ],
] as const)(
  "shows the correct age and preserves the exact timestamp at offset %i",
  (offset, label) => {
    const testedAt = now - offset;
    const { container } = show({ testedAt });
    const time = container.querySelector("time");
    expect(time?.textContent).toBe(label);
    expect(time?.dateTime).toBe(new Date(testedAt).toISOString());
  }
);

it.each([
  [999, "999ms"],
  [1000, "1.0s"],
  [1260, "1.3s"],
] as const)("formats %i ms in the slow result and tooltip", (latencyMs, label) => {
  const { getByTitle, getByText } = show({ status: "slow", latencyMs });
  expect(getByTitle(`statusSlow (${label})`).contains(getByText(label))).toBe(true);
});

it("omits unavailable timing data and falls back to the HTTP error", () => {
  const { container, getByTitle } = show({
    status: "error",
    errorClass: "quota",
    statusCode: 429,
    testedAt: 0,
    latencyMs: NaN,
  });
  expect(container.querySelector("time")).toBeNull();
  expect(container.textContent).not.toContain("NaN");
  expect(getByTitle("httpError 429").textContent).toContain("quotaExceeded");
});

it("uses the generic failure detail for a timeout without an HTTP error", () => {
  const { getByTitle } = show({ status: "error", errorClass: "timeout", statusCode: 200 });
  expect(getByTitle("testFailedNoDetail").textContent).toContain("timeout");
});
