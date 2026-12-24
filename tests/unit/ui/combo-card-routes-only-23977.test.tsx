// @vitest-environment jsdom
// #23977: a combo that serves only capability routes (search / web-fetch) holds no chat models.
// Its card must show the routes it targets instead of "No models".
import "@testing-library/jest-dom/vitest";
import { act, cleanup, render, screen, within } from "@testing-library/react";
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

it("names the search and fetch routes instead of 'No models'", async () => {
  render(<CombosPage />);

  const card = await screen.findByTestId("combo-card-hermes-search");
  const searchSummary = within(card).getByTestId("combo-route-summary-search");
  expect(searchSummary).toHaveTextContent("Search");
  const fetchSummary = within(card).getByTestId("combo-route-summary-web-fetch");
  expect(fetchSummary).toHaveTextContent("Fetch");
  expect(within(card).queryByText("No models")).toBeNull();
});

it("keeps 'No models' for a combo with no targets at all", async () => {
  render(<CombosPage />);

  const card = await screen.findByTestId("combo-card-empty-combo");
  expect(within(card).getByText("No models")).toBeInTheDocument();
  expect(within(card).queryByTestId(/combo-route-summary-/)).toBeNull();
});

it("drops a response for a superseded test: only the latest card test lands", async () => {
  const releases: Array<() => void> = [];
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    if (url === "/api/combos") return Response.json({ combos: [searchOnlyCombo, emptyCombo] });
    if (url === "/api/combos/metrics") return Response.json({ metrics: {} });
    if (url === "/api/providers") return Response.json({ connections: [] });
    if (url === "/api/provider-nodes") return Response.json({ nodes: [] });
    if (url === "/api/combos/test") {
      await new Promise<void>((resolve) => {
        releases.push(resolve);
      });
      // Each response is honestly about the combo its own request named, so only the
      // active-test guard can drop the superseded one. Distinct markers tell the latest
      // result apart from the stale one.
      const asked = JSON.parse(String(init?.body ?? "{}"));
      const isSearch = asked.comboName === "hermes-search";
      return Response.json({
        comboName: asked.comboName,
        results: [
          {
            model: isSearch ? "keenable-search/superseded-model" : "openai/latest-model",
            provider: isSearch ? "keenable-search" : "openai",
            stepId: isSearch ? "search-step-1" : "empty-step-1",
            status: "error",
            statusCode: 400,
            error: isSearch ? "superseded failure" : "latest failure",
          },
        ],
      });
    }
    return Response.json({});
  });
  vi.stubGlobal("fetch", fetchMock);

  render(<CombosPage />);
  const searchCard = await screen.findByTestId("combo-card-hermes-search");
  const emptyCard = await screen.findByTestId("combo-card-empty-combo");
  await within(searchCard)
    .findByRole("button", { name: "Test combo" })
    .then((b) => b.click());
  await vi.waitFor(() => expect(releases.length).toBe(1));
  // A second card starts its own test before the first answers; it supersedes the first.
  await within(emptyCard)
    .findByRole("button", { name: "Test combo" })
    .then((b) => b.click());
  await vi.waitFor(() => expect(releases.length).toBe(2));

  // The latest (second) request answers first: its result and dialog land. The old test
  // left releases[1] pending, so this positive case was never exercised.
  releases[1]();
  expect(await screen.findByText("openai/latest-model")).toBeInTheDocument();
  const titleBefore = screen.getByText(/Test Results/).textContent;

  // The superseded first request answers afterward. Flush its fetch -> json -> abort
  // guard chain inside act; the active-test guard drops it, so it must not overwrite.
  await act(async () => {
    releases[0]();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });

  expect(screen.queryByText("keenable-search/superseded-model")).toBeNull();
  expect(screen.getByText("openai/latest-model")).toBeInTheDocument();
  expect(screen.getByText(/Test Results/).textContent).toBe(titleBefore);
});
