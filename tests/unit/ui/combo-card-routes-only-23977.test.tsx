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
      // active-test guard can drop the superseded one.
      const asked = JSON.parse(String(init?.body ?? "{}"));
      return Response.json({
        comboName: asked.comboName,
        results: [
          {
            model: "openai/gpt-4o",
            provider: "openai",
            stepId: "chat-step-1",
            status: "error",
            statusCode: 400,
            error: "bad key",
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
  await within(searchCard).findByRole("button", { name: "Test combo" }).then((b) => b.click());
  await vi.waitFor(() => expect(releases.length).toBe(1));
  // A second card starts its own test before the first answers.
  await within(emptyCard).findByRole("button", { name: "Test combo" }).then((b) => b.click());
  await vi.waitFor(() => expect(releases.length).toBe(2));
  // The superseded first test answers last: its results must not land.
  releases[0]();
  await new Promise((r) => setTimeout(r, 50));
  expect(screen.queryByText("openai/gpt-4o")).toBeNull();
});

it("drops a late test response for another combo instead of showing its results", async () => {
  let release: (() => void) | null = null;
  const fetchMock = vi.fn(async (url: string) => {
    if (url === "/api/combos") return Response.json({ combos: [searchOnlyCombo, emptyCombo] });
    if (url === "/api/combos/metrics") return Response.json({ metrics: {} });
    if (url === "/api/providers") return Response.json({ connections: [] });
    if (url === "/api/provider-nodes") return Response.json({ nodes: [] });
    if (url === "/api/combos/test") {
      await new Promise<void>((resolve) => {
        release = resolve;
      });
      // The server answers about a different combo than the one this card asked about.
      return Response.json({
        comboName: "empty-combo",
        results: [
          {
            model: "openai/gpt-4o",
            provider: "openai",
            stepId: "chat-step-1",
            status: "error",
            statusCode: 400,
            error: "bad key",
          },
        ],
      });
    }
    return Response.json({});
  });
  vi.stubGlobal("fetch", fetchMock);

  render(<CombosPage />);
  const card = await screen.findByTestId("combo-card-hermes-search");
  await within(card).findByRole("button", { name: "Test combo" }).then((b) => b.click());
  await vi.waitFor(() => expect(release).not.toBeNull());
  release!();

  // The mismatched response must not open the results modal for this card: its foreign
  // target never reaches the results view.
  await new Promise((r) => setTimeout(r, 50));
  expect(screen.queryByText("openai/gpt-4o")).toBeNull();
  expect(screen.queryByText(/Test Results/)).toBeNull();
});
