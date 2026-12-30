// @vitest-environment jsdom
import React from "react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ExpirationBadge from "@/app/(dashboard)/dashboard/batch/components/ExpirationBadge";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function show(seconds: number) {
  const now = 1_800_000_000;
  vi.useFakeTimers();
  vi.setSystemTime(now * 1000);
  return render(<ExpirationBadge variant="compact" expiresAt={now + seconds} />);
}

it.each([
  [59, "59s", "Critical"],
  [60, "1m", "Critical"],
  [3599, "59m", "Critical"],
  [3600, "1h 0m", "Warning"],
  [21599, "5h 59m", "Warning"],
  [21600, "6h 0m", "Normal"],
  [86399, "23h 59m", "Normal"],
  [86400, "1d", "Normal"],
  [172800, "2d", "Normal"],
] as const)("shows %i remaining seconds as %s with %s urgency", (seconds, display, tier) => {
  const label = `expirationBadge${tier}`;
  const badge = show(seconds).getByTitle(label);
  expect(badge.textContent).toBe(`${label}: ${display}`);
  expect(badge.querySelector(".sr-only")?.textContent?.trim()).toBe(`${label}:`);
});

it("shows expired at the exact deadline without a zero-second countdown", () => {
  expect(show(0).container.textContent).toBe("expirationBadgeExpired");
});
