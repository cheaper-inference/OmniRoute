// @vitest-environment jsdom
import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import PricingCompareView from "@/app/(dashboard)/dashboard/settings/components/PricingCompareView";
import type { ModelComparisonGroup } from "@/app/(dashboard)/dashboard/settings/components/pricingCompare";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string, values?: { count: number; remaining: number }) =>
    values ? `${key} ${values.count}/${values.remaining}` : key,
}));
vi.mock("@/shared/components/ProviderIcon", () => ({ default: () => null }));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const group: ModelComparisonGroup = {
  key: "sample",
  name: "Sample model",
  offers: [
    {
      providerId: "first",
      providerAlias: "alpha",
      modelName: "Sample",
      modelId: "a",
      priced: true,
      input: 0,
      output: 0.01964,
      cached: null,
    },
    {
      providerId: "second",
      providerAlias: "beta",
      modelName: "Sample",
      modelId: "b",
      priced: true,
      input: 0.1,
      output: 1.234,
      cached: 0,
    },
    {
      providerId: "third",
      providerAlias: "gamma",
      modelName: "Sample",
      modelId: "c",
      priced: false,
      input: null,
      output: null,
      cached: null,
    },
  ],
};

function show(groups: ModelComparisonGroup[], searchQuery = "") {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  );
  const onShowMore = vi.fn();
  const view = render(
    <PricingCompareView
      groups={groups}
      searchQuery={searchQuery}
      providerCount={3}
      visibleCount={1}
      showMoreIncrement={10}
      onShowMore={onShowMore}
    />
  );
  return { ...view, onShowMore };
}

it("distinguishes zero, missing fields and unpriced offers while retaining sub-dime precision", () => {
  const view = show([group]);
  const prices = (name: RegExp) =>
    within(view.getByRole("row", { name }))
      .getAllByRole("cell")
      .slice(-3)
      .map((cell) => cell.textContent);
  expect(prices(/alpha/)).toEqual(["$0", "$0.0196", "—"]);
  expect(prices(/beta/)).toEqual(["$0.10", "$1.23", "$0"]);
  expect(prices(/gamma/)).toEqual(Array(3).fill("pricingUnpriced"));
  expect(view.queryByRole("button", { name: /pricingShowMoreProviders/ })).toBeNull();
});

it("limits the next page count to the remaining groups", () => {
  const view = show([group, { ...group, key: "other", name: "Other model" }]);
  expect(view.queryByText("Other model")).toBeNull();
  fireEvent.click(view.getByRole("button", { name: "pricingShowMoreProviders 1/1" }));
  expect(view.onShowMore).toHaveBeenCalledOnce();
});

it.each([
  ["   ", "pricingCompareEmpty"],
  ["missing", "noProvidersMatch"],
])("explains an empty comparison for query %s", (query, key) => {
  const view = show([], query);
  view.getByText(key);
  expect(view.queryByRole("table")).toBeNull();
});
