// @vitest-environment jsdom
import React from "react";
import { render, screen } from "@testing-library/react";
import { freeTierSummary } from "../../fixtures/free-tier-dashboard-summary";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

const { default: FreeBudgetCard } =
  await import("../../../src/app/(dashboard)/dashboard/usage/components/FreeBudgetCard");

const summary = {
  ...freeTierSummary,
  gatedRecurringTokens: 6_000_000,
  gatedProviders: ["modelscope"],
};
const NOW = Date.parse(summary.source.servedAt);

describe("FreeBudgetCard", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("renders the gated callout with its providers when gatedRecurringTokens > 0", () => {
    const fetcher = vi.fn().mockResolvedValue(Response.json(summary));
    vi.stubGlobal("fetch", fetcher);
    const { container: el } = render(<FreeBudgetCard data={summary} nowMs={NOW} />);
    expect(el.textContent).toContain("gated");
    expect(el.textContent).toContain("modelscope");
    expect(screen.getByText("gated").parentElement?.textContent).toContain("modelscope");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("hides the callout when the gated total is zero", () => {
    const data = { ...summary, gatedRecurringTokens: 0, gatedProviders: [] };
    const { container: el } = render(<FreeBudgetCard data={data} nowMs={NOW} />);
    expect(el.textContent).not.toContain("gated");
    expect(screen.queryByText("modelscope")).toBeNull();
  });
});
