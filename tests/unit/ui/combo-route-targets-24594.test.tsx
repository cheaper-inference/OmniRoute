// @vitest-environment jsdom
import React from "react";
import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/dashboard/combos",
}));

const { default: CombosPage } = await import("@/app/(dashboard)/dashboard/combos/page");

const searchModels = ["keenable-search", "parallel-search", "exa-search", "firecrawl"];
const fetchModels = ["parallel-fetch", "exa-fetch", "firecrawl-fetch"];
const routesOnly = {
  id: "routes-only",
  name: "hermes-search",
  models: [],
  strategy: "priority",
  isActive: true,
  routes: {
    search: { models: searchModels, strategy: "priority" },
    "web-fetch": { models: fetchModels, strategy: "priority" },
    embeddings: { models: [], strategy: "priority" },
  },
};
const chatCombo = {
  ...routesOnly,
  id: "chat-combo",
  name: "chat-combo",
  models: ["cx/gpt-5"],
};

let combos: Array<Record<string, unknown>>;
let rankings: Promise<Response> | undefined;
let saved: Record<string, unknown>[];

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

beforeEach(() => {
  combos = [routesOnly];
  rankings = undefined;
  saved = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input.toString();
      if (url === "/api/combos/routes-only" && init?.method === "PUT") {
        saved.push(JSON.parse(String(init.body)) as Record<string, unknown>);
        return Response.json({ ...routesOnly, ...saved[0] });
      }
      if (!url.startsWith("/api/") || (init?.method && init.method !== "GET")) {
        throw new Error(`Unexpected non-read-only fixture request: ${url}`);
      }
      let payload: unknown = {};
      if (url === "/api/free-provider-rankings" && rankings) return rankings;
      if (url.startsWith("/api/combos/metrics")) payload = { metrics: {} };
      else if (url.startsWith("/api/combos/builder/options")) {
        payload = { providers: [], comboRefs: [] };
      } else if (url.startsWith("/api/combos")) payload = { combos };
      else if (url.startsWith("/api/settings/combo-defaults")) payload = { comboDefaults: {} };
      else if (url.startsWith("/api/settings")) payload = { comboConfigMode: "guided" };
      else if (url.startsWith("/api/providers")) payload = { connections: [] };
      else if (url.startsWith("/api/provider-nodes")) payload = { nodes: [] };
      else if (url.startsWith("/api/models/alias")) payload = { aliases: {} };
      return Response.json(payload);
    })
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.clear();
});

async function openEdit(name = "hermes-search") {
  render(<CombosPage />);
  await screen.findByText(name, { exact: true });
  const edit = await screen.findByRole("button", { name: /^edit$/i });
  await act(async () => fireEvent.click(edit));
  return screen.findByRole("dialog");
}

describe("routes-only combo target visibility (#24594)", { timeout: 90_000 }, () => {
  it("shows each configured route's target count on the card", async () => {
    render(<CombosPage />);
    expect(await screen.findByTestId("combo-route-summary-search")).toHaveTextContent(/4 targets/i);
    expect(screen.getByTestId("combo-route-summary-web-fetch")).toHaveTextContent(/3 targets/i);
    expect(screen.queryByTestId("combo-route-summary-embeddings")).not.toBeInTheDocument();
  });

  it("opens Edit on the first configured route and shows its Steps", async () => {
    const dialog = await openEdit();
    await waitFor(() =>
      expect(within(dialog).getByRole("tab", { name: /^search/i })).toHaveAttribute(
        "aria-selected",
        "true"
      )
    );
    expect(within(dialog).getByTestId("combo-builder-stage-steps")).toHaveAttribute(
      "aria-current",
      "step"
    );
    expect(within(dialog).getByText(/keenable-search/i)).toBeVisible();
  });

  it("keeps Steps active when switching configured routes", async () => {
    const dialog = await openEdit();
    await act(async () => fireEvent.click(within(dialog).getByRole("tab", { name: /^search/i })));
    const steps = within(dialog).getByTestId("combo-builder-stage-steps");
    await act(async () => fireEvent.click(steps));
    expect(steps).toHaveAttribute("aria-current", "step");
    await act(async () => fireEvent.click(within(dialog).getByRole("tab", { name: /^fetch/i })));
    expect(within(dialog).getByTestId("combo-builder-stage-steps")).toHaveAttribute(
      "aria-current",
      "step"
    );
    expect(within(dialog).getByText(/parallel-fetch/i)).toBeVisible();
  });

  it("keeps the selected route's targets available while a score sort is pending", async () => {
    const result = Promise.withResolvers<Response>();
    rankings = result.promise;
    const scoreSorted = {
      ...routesOnly,
      routes: {
        ...routesOnly.routes,
        search: { ...routesOnly.routes.search, config: { modelSort: { method: "score" } } },
      },
    };
    combos = [scoreSorted];
    const dialog = await openEdit();
    try {
      expect(within(dialog).getByRole("tab", { name: /^search/i })).toHaveAttribute(
        "aria-selected",
        "true"
      );
      expect(within(dialog).getByText(/keenable-search/i)).toBeVisible();
      await act(async () => fireEvent.click(within(dialog).getByRole("tab", { name: /^fetch/i })));
      await act(async () => result.resolve(Response.json({ rankings: [] })));
      expect(within(dialog).getByText(/parallel-fetch/i)).toBeVisible();
      expect(within(dialog).queryByText(/keenable-search/i)).not.toBeInTheDocument();
      await act(async () => fireEvent.click(within(dialog).getByRole("tab", { name: /^search/i })));
      expect(within(dialog).getByText(/keenable-search/i)).toBeVisible();
    } finally {
      await act(async () => result.resolve(Response.json({ rankings: [] })));
    }
  });

  it.each([true, false])(
    "ignores a pending score sort only when Manual is selected (%s)",
    async (manual) => {
      const result = Promise.withResolvers<Response>();
      rankings = result.promise;
      const scoreModels = [
        {
          kind: "model",
          providerId: "keenable-search",
          model: "keenable-search/fixture-a",
          weight: 0,
        },
        { kind: "model", providerId: "exa-search", model: "exa-search/fixture-b", weight: 0 },
      ];
      combos = [
        {
          ...routesOnly,
          routes: {
            ...routesOnly.routes,
            search: {
              models: scoreModels,
              strategy: "priority",
              config: { modelSort: { method: "score" } },
            },
          },
        },
      ];
      const dialog = await openEdit();
      const isFirstBeforeSecond = () =>
        Boolean(
          within(dialog)
            .getByText(/fixture-a/i)
            .compareDocumentPosition(within(dialog).getByText(/fixture-b/i)) &
          Node.DOCUMENT_POSITION_FOLLOWING
        );
      try {
        expect(isFirstBeforeSecond()).toBe(true);
        const sort = within(dialog).getByRole("combobox", { name: /sort by/i });
        expect(sort).toHaveValue("score");
        if (manual) {
          await act(async () => fireEvent.change(sort, { target: { value: "manual" } }));
          expect(sort).toHaveValue("manual");
        }
        await act(async () =>
          result.resolve(
            Response.json({
              rankings: [
                { id: "keenable-search", averageScore: 1 },
                { id: "exa-search", averageScore: 99 },
              ],
            })
          )
        );
        expect(isFirstBeforeSecond()).toBe(manual);
        if (manual) {
          await act(async () =>
            fireEvent.click(within(dialog).getByTestId("combo-builder-stage-review"))
          );
          await act(async () =>
            fireEvent.click(within(dialog).getByRole("button", { name: /^save$/i }))
          );
          await waitFor(() => expect(saved).toHaveLength(1));
          expect(saved[0]).toMatchObject({
            routes: {
              search: { config: { modelSort: { method: "manual" } }, models: scoreModels },
            },
          });
        }
      } finally {
        await act(async () => result.resolve(Response.json({ rankings: [] })));
      }
    }
  );

  it("does not move or discard targets when saving a routes-only combo", async () => {
    const dialog = await openEdit();
    await act(async () => fireEvent.click(within(dialog).getByRole("tab", { name: /^fetch/i })));
    await act(async () =>
      fireEvent.click(within(dialog).getByTestId("combo-builder-stage-review"))
    );
    await act(async () => fireEvent.click(within(dialog).getByRole("button", { name: /^save$/i })));
    await waitFor(() => expect(saved).toHaveLength(1));
    expect(saved[0]).toMatchObject({
      models: [],
      routes: {
        search: { models: searchModels.map((model) => ({ model })) },
        "web-fetch": { models: fetchModels.map((model) => ({ model })) },
      },
    });
    expect(saved[0].routes).not.toHaveProperty("chat");
  });

  it("prefers Chat for a combo with configured Chat targets", async () => {
    combos = [chatCombo];
    const dialog = await openEdit("chat-combo");
    expect(within(dialog).getByRole("tab", { name: /^chat/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(within(dialog).getByTestId("combo-builder-stage-steps")).toHaveAttribute(
      "aria-current",
      "step"
    );
    expect(within(dialog).getByText(/gpt-5/i)).toBeVisible();
  });
});
