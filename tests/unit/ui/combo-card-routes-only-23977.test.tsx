// @vitest-environment jsdom
// #23977: a combo that serves only capability routes (search / web-fetch) holds no chat models.
// Its card must show the routes it targets instead of "No models".
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import CombosPage from "@/app/(dashboard)/dashboard/combos/page";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn(), prefetch: vi.fn(), refresh: vi.fn(), push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/dashboard/combos",
}));

vi.mock("@/app/(dashboard)/dashboard/combos/AutoComboCatalog", () => ({
  default: () => null,
}));

const searchOnlyCombo = {
  id: "hermes-search",
  name: "hermes-search",
  strategy: "priority",
  models: [],
  routes: {
    search: {
      strategy: "priority",
      models: [
        { id: "s1", kind: "model", model: "keenable-search/web", providerId: "keenable-search" },
        { id: "s2", kind: "model", model: "parallel-search/web", providerId: "parallel-search" },
        { id: "s3", kind: "model", model: "exa-search/web", providerId: "exa-search" },
        { id: "s4", kind: "model", model: "firecrawl/web", providerId: "firecrawl" },
      ],
    },
    "web-fetch": {
      strategy: "priority",
      models: [{ id: "f1", kind: "model", model: "firecrawl/web", providerId: "firecrawl" }],
    },
  },
};

const emptyCombo = {
  id: "empty-combo",
  name: "empty-combo",
  strategy: "priority",
  models: [],
};

function mockFetch() {
  const fetchMock = vi.fn(async (url: string) => {
    if (url === "/api/combos") return Response.json({ combos: [searchOnlyCombo, emptyCombo] });
    if (url === "/api/combos/metrics") return Response.json({ metrics: {} });
    if (url === "/api/combos/reorder") return Response.json({ revision: "rev-1" });
    if (url === "/api/providers") return Response.json({ connections: [] });
    if (url === "/api/provider-nodes") return Response.json({ nodes: [] });
    return Response.json({});
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

beforeEach(() => {
  localStorage.setItem("omniroute:combos:hide-usage-guide", "1");
  mockFetch();
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});

it("shows search and fetch route targets instead of 'No models'", async () => {
  render(<CombosPage />);

  const card = await screen.findByTestId("combo-card-hermes-search");
  const searchSummary = within(card).getByTestId("combo-route-summary-search");
  expect(searchSummary).toHaveTextContent("Search");
  expect(searchSummary).toHaveTextContent("4 targets");
  const fetchSummary = within(card).getByTestId("combo-route-summary-web-fetch");
  expect(fetchSummary).toHaveTextContent("Fetch");
  expect(fetchSummary).toHaveTextContent("1 target");
  expect(within(card).queryByText("No models")).toBeNull();
});

it("keeps 'No models' for a combo with no targets at all", async () => {
  render(<CombosPage />);

  const card = await screen.findByTestId("combo-card-empty-combo");
  expect(within(card).getByText("No models")).toBeInTheDocument();
  expect(within(card).queryByTestId(/combo-route-summary-/)).toBeNull();
});
