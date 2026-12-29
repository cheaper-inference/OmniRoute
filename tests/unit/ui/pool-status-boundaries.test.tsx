// @vitest-environment jsdom
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import PoolCard from "@/app/(dashboard)/dashboard/costs/quota-share/components/PoolCard";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => "en",
}));
vi.mock("@/shared/components/Icon", () => ({
  default: ({ name }: { name: string }) => <span data-icon={name} />,
}));
vi.mock("@/shared/components/ProviderIcon", () => ({ default: () => null }));
vi.mock("@/app/(dashboard)/dashboard/costs/quota-share/components/BurnRateChart", () => ({
  default: () => null,
}));

const generatedAt = "2026-03-01T00:00:00Z";

it.each([
  [1, 100, "warning"],
  [60, 100, "warning"],
  [61, 100, "error"],
] as const)("averages a full token window with %i of %i requests", (consumedTotal, limit, icon) => {
  const html = renderToStaticMarkup(
    <PoolCard
      pool={{
        id: "pool",
        name: "Demo",
        connectionId: "connection",
        createdAt: generatedAt,
        allocations: [],
        borrowMode: "saturation",
      }}
      provider="demo"
      providers={["demo", "second", "third", "fourth", "fifth"]}
      connectionLabel="Demo"
      keyLabels={{}}
      onEdit={vi.fn()}
      onRemove={vi.fn()}
      usage={{
        poolId: "pool",
        generatedAt,
        dimensions: [
          { unit: "tokens", window: "daily", limit: 10000, consumedTotal: 10000, perKey: [] },
          { unit: "requests", window: "hourly", limit, consumedTotal, perKey: [] },
        ],
      }}
    />
  );
  const view = new DOMParser().parseFromString(html, "text/html");
  const heading = Array.from(view.querySelectorAll("span")).find(
    (node) => node.textContent === "Demo · Demo"
  );
  expect(heading?.previousElementSibling?.getAttribute("data-icon")).toBe(icon);
  expect(view.body.textContent).toContain("+2");
});
