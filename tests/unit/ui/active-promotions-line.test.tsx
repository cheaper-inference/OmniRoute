import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { formatTokenHeadline } from "@omniroute/open-sse/config/freeModelCatalog";
import { ActivePromotionsLine } from "@/app/(dashboard)/dashboard/free-tiers/ActivePromotionsLine";
import { freeTierSummary } from "../../fixtures/free-tier-dashboard-summary";

const realTokens = freeTierSummary.realTokens;
const bigTokens = freeTierSummary.rowSum.totalTokens;
const activePromotions = {
  tokens: 50_000_000,
  count: 2,
  nextExpiry: "2026-12-01T00:00:00Z",
  asOf: "2026-11-21T12:00:00Z",
};
const extra = `+${formatTokenHeadline(activePromotions.tokens)} in active promotions`;
const composite = (tokens: number) =>
  `${extra} · ${formatTokenHeadline(tokens + activePromotions.tokens)} with active promotions`;

it("displays the published extra alongside both official figures and reports its expiry", () => {
  render(
    <ActivePromotionsLine
      bigTokens={bigTokens}
      realTokens={realTokens}
      activePromotions={activePromotions}
      locale="en"
    />
  );
  expect(screen.getByText(composite(bigTokens))).toBeTruthy();
  expect(screen.getByText(composite(realTokens))).toBeTruthy();
  expect(screen.getByText(/2 promotions/)).toBeTruthy();
  expect(screen.getByText("Next one ends Dec 1, 2026")).toBeTruthy();
});

it("exposes each promotion bar as a meter named by its own sentence", () => {
  render(
    <ActivePromotionsLine
      bigTokens={null}
      realTokens={realTokens}
      activePromotions={activePromotions}
      locale="en"
    />
  );
  const meter = screen.getByRole("meter", { name: composite(realTokens) });
  const share = Math.round(
    (activePromotions.tokens / (realTokens + activePromotions.tokens)) * 100
  );
  expect(meter.getAttribute("aria-valuenow")).toBe(String(share));
  expect(meter.getAttribute("aria-valuemin")).toBe("0");
  expect(meter.getAttribute("aria-valuemax")).toBe("100");
});

it("composes only the real figure when the larger one is hidden", () => {
  render(
    <ActivePromotionsLine
      bigTokens={null}
      realTokens={realTokens}
      activePromotions={activePromotions}
      locale="en"
    />
  );
  expect(screen.getByText(composite(realTokens))).toBeTruthy();
  expect(screen.queryByText(composite(bigTokens))).toBeNull();
});

it.each([null, { ...activePromotions, tokens: 0 }])(
  "renders nothing without a positive published extra",
  (promotions) => {
    const { container } = render(
      <ActivePromotionsLine
        bigTokens={bigTokens}
        realTokens={realTokens}
        activePromotions={promotions}
        locale="en"
      />
    );
    expect(container.innerHTML).toBe("");
  }
);
