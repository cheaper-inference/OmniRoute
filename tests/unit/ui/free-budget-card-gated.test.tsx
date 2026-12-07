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

  it("renders a generic gated callout and keeps gated models out of the open pool bar", () => {
    const openModel = {
      provider: "test-open-provider",
      modelId: "open-model",
      displayName: "Open model",
      monthlyTokens: 1_503_225_000,
      creditTokens: 0,
      freeType: "recurring-monthly",
      poolKey: null,
      tos: "ok",
      gates: ["new-accounts-only"],
      inRelease: true,
      routable: true,
    };
    const gatedModel = {
      ...openModel,
      provider: "modelscope",
      modelId: "gated-model",
      displayName: "Gated model",
      monthlyTokens: 6_000_000,
      gates: ["other"],
    };
    const fetcher = vi.fn().mockResolvedValue(Response.json(summary));
    vi.stubGlobal("fetch", fetcher);
    const { container: el } = render(
      <FreeBudgetCard data={{ ...summary, perModel: [openModel, gatedModel] }} nowMs={NOW} />
    );
    expect(el.textContent).toContain("gatedQuota");
    const label = Array.from(el.querySelectorAll("span")).find(
      (span) => span.textContent === "gatedQuota"
    );
    expect(label?.parentElement?.textContent).toContain("modelscope");
    const segments = Array.from(el.querySelectorAll('[data-testid="bar-segment"]'));
    expect(segments).toHaveLength(1);
    expect(segments[0].getAttribute("title")).toContain("Open model");
    const table = el.querySelector('[data-testid="budget-table"]')?.textContent;
    expect(table).toContain("Gated model");
    expect(table).toContain("Open model");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("hides the callout when the gated total is zero", () => {
    const data = { ...summary, gatedRecurringTokens: 0, gatedProviders: [] };
    const { container: el } = render(<FreeBudgetCard data={data} nowMs={NOW} />);
    expect(el.textContent).not.toContain("gated");
    expect(screen.queryByText("modelscope")).toBeNull();
  });
});
