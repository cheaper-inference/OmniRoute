// @vitest-environment jsdom
/**
 * #23977: a combo may serve only capability routes (search, web-fetch), so its `models`
 * list is empty. Its card named that "No models" and hid the real targets; the card now
 * shows a summary badge per route that holds targets, and keeps the old text only when a
 * combo truly has nothing configured.
 */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/dashboard/combos",
}));

const { default: CombosPage } = await import("@/app/(dashboard)/dashboard/combos/page");

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

const routesOnlyCombo = {
  id: "combo-routes-only",
  name: "research-stack",
  strategy: "priority",
  models: [],
  isActive: true,
  routes: {
    search: { models: ["tavily-search", "brave-search"], strategy: "priority" },
    "web-fetch": { models: ["firecrawl"], strategy: "priority" },
  },
};

const emptyCombo = {
  id: "combo-empty",
  name: "nothing-yet",
  strategy: "priority",
  models: [],
  isActive: true,
};

const builderOptions = {
  providers: [],
  comboRefs: [],
};

function payload(url: string): unknown {
  if (url.startsWith("/api/combos/metrics")) return { metrics: {} };
  if (url.startsWith("/api/combos/builder/options")) return builderOptions;
  if (url.startsWith("/api/combos")) {
    return { combos: [routesOnlyCombo, emptyCombo] };
  }
  if (url.startsWith("/api/settings/proxy")) return { combos: {} };
  if (url.startsWith("/api/settings/compression")) return { enabled: false };
  if (url.startsWith("/api/settings/combo-defaults")) return { comboDefaults: {} };
  if (url.startsWith("/api/settings")) return { comboConfigMode: "expert" };
  if (url.startsWith("/api/providers")) return { connections: [] };
  if (url.startsWith("/api/provider-nodes")) return { nodes: [] };
  if (url.startsWith("/api/models/alias")) return { aliases: {} };
  return {};
}

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      const url = typeof input === "string" ? input : input.toString();
      return new Response(JSON.stringify(payload(url)), { status: 200 });
    })
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("routes-only combo card summary", { timeout: 90_000 }, () => {
  it("shows the route targets of a combo without chat models", async () => {
    render(<CombosPage />);

    const card = (await screen.findByText("research-stack")).closest(".group") as HTMLElement;

    // The routes' badges replace "No models" on this card.
    const searchSummary = within(card).getByTestId("combo-route-summary-search");
    expect(within(searchSummary).getByText("Search")).toBeInTheDocument();
    expect(within(searchSummary).getByText("2 targets")).toBeInTheDocument();

    const fetchSummary = within(card).getByTestId("combo-route-summary-web-fetch");
    expect(within(fetchSummary).getByText("Fetch")).toBeInTheDocument();
    expect(within(fetchSummary).getByText("1 target")).toBeInTheDocument();

    expect(within(card).queryByText("No models")).toBeNull();
  });

  it('keeps "No models" for a combo with neither models nor routes', async () => {
    render(<CombosPage />);

    const card = (await screen.findByText("nothing-yet")).closest(".group") as HTMLElement;
    expect(within(card).queryByTestId("combo-route-summary-search")).toBeNull();
    expect(within(card).getByText("No models")).toBeInTheDocument();
  });
});
