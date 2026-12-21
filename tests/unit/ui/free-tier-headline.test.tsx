import { render, screen } from "@testing-library/react";
import { useTranslations } from "next-intl";
import { expect, it } from "vitest";

import { formatTokenHeadline } from "@omniroute/open-sse/config/freeModelCatalog";
import {
  FreeTierHeadline,
  getFreeTierHeadlineLabels,
} from "@/app/(dashboard)/dashboard/free-tiers/FreeTierHeadline";
import type { FreeTierSummary } from "@/shared/types/freeTierSummary";
import { freeTierSummary as summary } from "../../fixtures/free-tier-dashboard-summary";

function Headline({ data }: { data: FreeTierSummary }) {
  const t = useTranslations("freeBudget");
  return <FreeTierHeadline summary={data} labels={getFreeTierHeadlineLabels(t)} locale="en" />;
}

function expectOrder(container: HTMLElement, parts: string[]) {
  const positions = parts.map((part) => (container.textContent ?? "").indexOf(part));
  expect(positions.every((pos) => pos >= 0)).toBe(true);
  expect(positions).toEqual([...positions].sort((a, b) => a - b));
}

it("shows the asterisk headline, the star invite, and the real figure in its note", () => {
  const { container } = render(<Headline data={summary} />);
  const real = formatTokenHeadline(summary.realTokens);
  const big = `${formatTokenHeadline(summary.rowSum.totalTokens)}*`;
  const note =
    "* Sum of every row in the catalog, ended offers included, the way free-tier catalogs count.";
  expectOrder(container, [
    big,
    "Everything here is free. The live catalog asks for one GitHub star.",
    "Unlock with GitHub",
    note,
    real,
    "How we count",
  ]);
  expect(screen.getByText(big).closest("[data-value-format]")).not.toBeNull();
  expect(
    screen
      .getByText(new RegExp(`reaches about ${real} a month today`))
      .closest("strong, [data-value-format]")
  ).toBeNull();
  expect(screen.getByRole("link", { name: "Unlock with GitHub" }).getAttribute("href")).toBe(
    "https://github.com/cheaper-inference/OmniRoute"
  );
  expect(screen.getByRole("link", { name: "How we count →" }).getAttribute("href")).toBe(
    "https://github.com/cheaper-inference/OmniRoute/blob/main/docs/reference/FREE_TIERS.md#how-we-count"
  );
  const details = container.querySelector("details");
  expect(details?.open).toBe(false);
  expect(details?.textContent).toContain(formatTokenHeadline(summary.rowSum.liveTokens));
  expect(details?.textContent).toContain("98.6%");
  expect(container.textContent).not.toMatch(
    /more than|supera|mais que|Other catalogs charge|US\$|Telegram/i
  );
  expect(container.textContent).toContain(
    "New free offers and promotions are added every week. Watch the real number grow on the Radar."
  );
});

it.each([
  { ...summary, rowSumSource: "release" as const },
  { ...summary, rowSum: { ...summary.rowSum, totalTokens: 0 } },
])("uses only the real headline when the row sum cannot be paired", (data) => {
  const { container } = render(<Headline data={data} />);
  const real = formatTokenHeadline(data.realTokens);
  expect(
    screen.getByText(`${real} free tokens / month, each shared quota counted once`)
  ).toBeTruthy();
  expect(container.textContent).not.toMatch(/\*|Sum of every row|98\.6%/);
  expect(container.textContent).not.toContain(formatTokenHeadline(data.rowSum.liveTokens));
});

it.each([
  { yearlyUsd: 21, lifetimeUsd: 54, checkedAt: "2026-11-18", date: "Nov 18, 2026" },
  { yearlyUsd: 25, lifetimeUsd: 60, checkedAt: "2027-01-05", date: "Jan 5, 2027" },
])(
  "uses only the reference supplied by the feed and shows social-gated quota separately",
  ({ date, ...priceReference }) => {
    const data = { ...summary, priceReference, socialGatedTokens: 120_000_000 };
    const { container } = render(<Headline data={data} />);
    expectOrder(container, [
      "Everything here is free. The live catalog asks for one GitHub star.",
      `Other catalogs charge from US$ ${priceReference.yearlyUsd} a year to US$ ${priceReference.lifetimeUsd} for lifetime access to live data. Here it costs one GitHub star.`,
      `Prices checked on ${date}.`,
      "Unlock with GitHub",
    ]);
    expect(container.textContent).toContain(`+${formatTokenHeadline(data.socialGatedTokens)}/mo`);
  }
);
