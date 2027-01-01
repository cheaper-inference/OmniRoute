// @vitest-environment jsdom
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import KiloPassMeter, {
  buildKiloPassMeterModel,
} from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/parts/KiloPassMeter";

vi.mock("next-intl", () => ({
  useLocale: () => "en-US",
  useTranslations: () => (key: string, values?: { count?: number }) =>
    key === "kiloPassRenews" ? `Renewal days: ${values?.count}` : key,
}));

afterEach(() => {
  vi.restoreAllMocks();
});

function renderRenewal(nextBillingAt: string) {
  vi.spyOn(Date, "now").mockReturnValue(Date.parse("2026-03-01T12:00:00Z"));
  return renderToStaticMarkup(
    <KiloPassMeter
      base={10}
      bonus={5}
      used={4}
      total={15}
      remaining={11}
      nextBillingAt={nextBillingAt}
    />
  );
}

it.each(["invalid", "2026-02-28T12:00:00Z", "2026-03-01T12:00:00Z"])(
  "omits the countdown for an invalid or elapsed renewal at %s",
  (date) => {
    expect(renderRenewal(date)).not.toContain("Renewal days:");
  }
);

it.each([
  ["2026-03-01T12:00:00.001Z", 1],
  ["2026-03-02T12:00:00Z", 1],
  ["2026-03-02T12:00:00.001Z", 2],
] as const)("rounds partial days up for renewal at %s", (date, days) => {
  expect(renderRenewal(date)).toContain(`Renewal days: ${days}`);
});

it("keeps a valid bonus usable when the paid amount and remaining balance are invalid", () => {
  expect(
    buildKiloPassMeterModel({
      base: Number.NaN,
      bonus: 12,
      total: 12,
      used: 3,
      remaining: Infinity,
    })
  ).toMatchObject({
    paid: 0,
    paidUsed: 0,
    hasPaidSegment: false,
    remaining: 0,
    bonusUsed: 3,
    bonusUsedPercent: 25,
    progressValue: 3,
  });
});
