// @vitest-environment jsdom
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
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

type Window = { limit: number; consumedTotal: number };

/** The icon beside the pool name, for a pool with these windows and this many accounts. */
function statusIcon(windows: Window[], accounts = 1): string | null | undefined {
  const createdAt = "2026-03-01T00:00:00Z";
  const connectionIds = Array.from({ length: accounts }, (_, i) => `connection-${i}`);
  const html = renderToStaticMarkup(
    <PoolCard
      pool={{
        id: "pool",
        name: "Demo",
        connectionId: connectionIds[0],
        connectionIds,
        createdAt,
        allocations: [],
        borrowMode: "saturation",
      }}
      provider="demo"
      connectionLabel="Demo"
      keyLabels={{}}
      onEdit={vi.fn()}
      onRemove={vi.fn()}
      usage={{
        poolId: "pool",
        generatedAt: createdAt,
        dimensions: windows.map((window, i) => ({
          unit: "requests" as const,
          window: i === 0 ? ("hourly" as const) : ("daily" as const),
          perKey: [],
          ...window,
        })),
      }}
    />
  );
  const view = new DOMParser().parseFromString(html, "text/html");
  const title = Array.from(view.querySelectorAll("span")).find(
    (node) => node.textContent === "Demo · Demo"
  );
  return title?.previousElementSibling?.getAttribute("data-icon");
}

describe("quota pool card status", () => {
  it("is red when one window is full and the other is empty", () => {
    expect(
      statusIcon([
        { limit: 100, consumedTotal: 100 },
        { limit: 1000, consumedTotal: 0 },
      ])
    ).toBe("error");
  });

  it.each([
    [50, "check_circle"],
    [51, "warning"],
    [80, "warning"],
    [81, "error"],
  ])("with the fullest window at %i percent shows %s", (consumedTotal, icon) => {
    expect(
      statusIcon([
        { limit: 1000, consumedTotal: 0 },
        { limit: 100, consumedTotal },
      ])
    ).toBe(icon);
  });

  it.each([1, 3])("ignores a window without a configured limit (%i accounts)", (accounts) => {
    // The usage API sends the placeholder multiplied by the number of accounts.
    const unconfigured = { limit: Number.EPSILON * accounts, consumedTotal: 5000 };
    expect(statusIcon([unconfigured], accounts)).toBe("check_circle");
    expect(statusIcon([unconfigured, { limit: 100, consumedTotal: 60 }], accounts)).toBe("warning");
  });
});
