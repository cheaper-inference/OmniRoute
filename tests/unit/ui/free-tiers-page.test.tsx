import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import { formatTokenHeadline } from "@omniroute/open-sse/config/freeModelCatalog";
import FreeTiersPage from "@/app/(dashboard)/dashboard/free-tiers/page";
import { freeTierSummary } from "../../fixtures/free-tier-dashboard-summary";

const optedIn = {
  settings: { optIn: true },
  feeds: { catalog: { available: true } },
};

it("replaces the headline invitation with the cutover notice and keeps the catalog visible", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      if (url === "/api/radar/status") {
        return Response.json({
          ...optedIn,
          star: { state: "announced", enforceAfter: "2099-12-01T00:00:00Z" },
        });
      }
      return Response.json(freeTierSummary);
    })
  );

  await act(async () => {
    render(<FreeTiersPage />);
  });
  expect(screen.getByRole("button", { name: "Unlock with GitHub" })).toBeTruthy();
  expect(screen.getByText(/live Radar updates will ask for a GitHub star/)).toBeTruthy();
  expect(screen.queryByRole("link", { name: "Like it? Star us on GitHub" })).toBeNull();
  expect(screen.getByText("Free-token budget")).toBeTruthy();
});

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

it.each(["HTTP", "network"] as const)(
  "replaces loading with a warning after a summary failure (%s) and retries both requests",
  async (failure) => {
    const request = Promise.withResolvers<Response>();
    let summaryRequests = 0;
    const fetcher = vi.fn((url: string) => {
      if (url === "/api/radar/status") return Promise.resolve(new Response(null, { status: 404 }));
      if (summaryRequests++ === 0) return request.promise;
      return Promise.resolve(Response.json(freeTierSummary));
    });
    vi.stubGlobal("fetch", fetcher);

    render(<FreeTiersPage />);
    expect(screen.getByRole("status").textContent).toBe("Loading free tiers…");
    await act(async () => {
      if (failure === "HTTP") request.resolve(new Response(null, { status: 503 }));
      else request.reject(new Error("Request failed"));
    });
    const warning = screen
      .getByText("Couldn't load the free-tier catalog.")
      .closest('[data-variant="warning"]');
    expect(warning).not.toBeNull();
    const retry = screen.getByRole("button", { name: "Retry" });
    expect(warning?.contains(retry)).toBe(true);
    await userEvent.click(retry);
    expect(await screen.findByText("Free-token budget")).toBeTruthy();
    expect(fetcher.mock.calls.map(([url]) => url)).toEqual([
      "/api/free-tier/summary",
      "/api/radar/status",
      "/api/free-tier/summary",
      "/api/radar/status",
    ]);
    expect(screen.queryByRole("button", { name: "Keep it updated" })).toBeNull();
  }
);

it("keeps the signed copy after a failed refresh and places promotions next to their figures", async () => {
  const summary = {
    ...freeTierSummary,
    source: { ...freeTierSummary.source, servedAt: "2026-11-28T12:00:00Z" },
    activePromotions: {
      tokens: 50_000_000,
      count: 2,
      nextExpiry: null,
      asOf: "2026-11-28T12:00:00Z",
    },
  };
  const fetcher = vi.fn(async (url: string) => {
    if (url === "/api/radar/status") return Response.json(optedIn);
    if (url === "/api/radar/sync-all") return new Response(null, { status: 503 });
    return Response.json(summary);
  });
  vi.stubGlobal("fetch", fetcher);

  const { container } = render(<FreeTiersPage />);
  const refresh = await screen.findByRole("button", { name: "Update now" });
  await userEvent.click(refresh);
  expect(fetcher.mock.calls.map(([url]) => url)).toEqual([
    "/api/free-tier/summary",
    "/api/radar/status",
    "/api/radar/sync-all",
    "/api/free-tier/summary",
    "/api/radar/status",
  ]);

  const text = container.textContent ?? "";
  const big = summary.rowSum.totalTokens;
  const real = summary.realTokens;
  const extra = summary.activePromotions.tokens;
  const pieces = [
    "Showing the last signed copy.",
    `${formatTokenHeadline(big)}*`,
    `${formatTokenHeadline(big + extra)} with active promotions`,
    "Everything here is free. The live catalog asks for one GitHub star.",
    "Unlock with GitHub",
    `reaches about ${formatTokenHeadline(real)} a month today`,
    `${formatTokenHeadline(real + extra)} with active promotions`,
    "Routing, /v1/models and auto",
    "Free-token budget",
  ];
  const positions = pieces.map((piece) => text.indexOf(piece));
  expect(positions.every((position) => position >= 0)).toBe(true);
  expect(positions).toEqual([...positions].sort((a, b) => a - b));
  expect(screen.getAllByRole("link", { name: "Unlock with GitHub" })).toHaveLength(1);
});

it("reloads both inputs after opt-in and replaces the release with the synced catalog", async () => {
  let optedInLocally = false;
  let synced = false;
  const release = {
    ...freeTierSummary,
    source: {
      ...freeTierSummary.source,
      kind: "release",
      version: null,
      generatedAt: "2026-11-09",
    },
    catalogUpdatedAt: "2026-11-09",
    catalogSource: "baseline",
    rowSumSource: "release",
  };
  const fetcher = vi.fn(async (url: string) => {
    if (url === "/api/radar/status") {
      return Response.json({
        settings: { optIn: optedInLocally },
        feeds: { catalog: { available: synced } },
      });
    }
    if (url === "/api/radar/settings") {
      optedInLocally = true;
      return Response.json({});
    }
    if (url === "/api/radar/sync-all") {
      synced = true;
      return Response.json({});
    }
    return Response.json(synced ? freeTierSummary : release);
  });
  vi.stubGlobal("fetch", fetcher);

  render(<FreeTiersPage />);
  const optIn = await screen.findByRole("button", { name: "Keep it updated" });
  expect(screen.getByText("Catalog shipped with this version · curated Nov 9, 2026")).toBeTruthy();
  await userEvent.click(optIn);
  expect(await screen.findByText(/Live from Radar · feed/)).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Keep it updated" })).toBeNull();
  expect(fetcher.mock.calls.map(([url]) => url)).toEqual([
    "/api/free-tier/summary",
    "/api/radar/status",
    "/api/radar/settings",
    "/api/radar/sync-all",
    "/api/free-tier/summary",
    "/api/radar/status",
  ]);
});
