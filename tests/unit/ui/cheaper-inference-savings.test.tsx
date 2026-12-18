// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SavingsReport } from "@/shared/types/cheaperInferenceSavings";
import CheaperInferenceSavingsTab from "@/app/(dashboard)/dashboard/analytics/CheaperInferenceSavingsTab";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

const route = { provider: "openai", model: "gpt-example", targetModel: "gpt-example" };
const report: SavingsReport = {
  range: "30d",
  reviewUrl: "/dashboard/analytics?tab=savings&range=30d",
  quoteId: "quote",
  quotedAt: "2026-12-17T00:00:00Z",
  revision: "base",
  connected: true,
  rows: [
    {
      ...route,
      requests: 20,
      inputTokens: 1000,
      outputTokens: 1000,
      cachedTokens: 0,
      cacheWriteTokens: 0,
      currentCost: 10,
      estimatedCost: 8,
      savings: 2,
      eligible: true,
    },
  ],
  active: [],
  totalRequests: 25,
  matchedRequests: 20,
  currentCost: 10,
  estimatedCost: 8,
  savings: 2,
  savingsPercent: 20,
  eligibleSavings: 2,
};

describe("Cheaper Inference savings", () => {
  const request = vi.fn<typeof fetch>();
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.stubGlobal("fetch", request.mockReset());
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
  });

  async function mount(initialRange = "30d") {
    await act(async () => root.render(<CheaperInferenceSavingsTab initialRange={initialRange} />));
  }

  function button(text: string) {
    return Array.from(container.querySelectorAll("button")).find((node) =>
      node.textContent?.includes(text)
    );
  }

  it("offers a separate free trial without submitting the key or switching routes", async () => {
    request.mockResolvedValueOnce(
      Response.json({
        ...report,
        connected: false,
        freeBenchmark: { model: route.model, creditUsd: 1, url: "https://example.org" },
      })
    );
    await mount();
    const link = container.querySelector<HTMLAnchorElement>('a[href*="/agent/benchmark"]');
    expect(link?.href).toBe("https://www.cheaperinference.com/agent/benchmark?model=gpt-example");
    expect(link?.rel).toContain("noreferrer");
    expect(link?.textContent).toContain(route.model);
    expect(container.textContent).toContain("No deposit");
    expect(request).toHaveBeenCalledTimes(1);
    expect(button("Approve benchmark")?.getAttribute("aria-disabled")).toBe("true");
  });

  it("hides an offer for a model that is missing from the eligible routes", async () => {
    request.mockResolvedValueOnce(
      Response.json({
        ...report,
        freeBenchmark: { model: "another-model", creditUsd: 1, url: "https://example.org" },
      })
    );
    await mount();
    expect(container.querySelector('a[href*="/agent/benchmark"]')).toBeNull();
    expect(button("Approve benchmark")).toBeDefined();
    expect(request).toHaveBeenCalledTimes(1);
  });

  it("only reads on mount, then uses the reviewed quote once and supports undo", async () => {
    const active = { active: [route], revision: "new" };
    request
      .mockResolvedValueOnce(Response.json(report))
      .mockResolvedValueOnce(
        Response.json({
          ...active,
          benchmarks: [{ model: route.model, passed: true, latencyMs: 204, cost: 0.0008 }],
        })
      )
      .mockResolvedValueOnce(Response.json({ ...report, ...active, quoteId: null, rows: [] }))
      .mockResolvedValueOnce(Response.json({ active: [], revision: "base", benchmarks: [] }))
      .mockResolvedValueOnce(Response.json(report));
    await mount("invalid");
    expect(container.querySelector('a[href*="/agent/benchmark"]')).toBeNull();
    expect(request).toHaveBeenCalledTimes(1);
    expect(String(request.mock.calls[0][0])).toContain("?range=30d");
    expect(container.textContent).toContain("20 / 25");
    expect(container.textContent).toContain("20.0%");
    await act(async () => button("Approve benchmark")!.click());
    expect(JSON.parse(String(request.mock.calls[1][1]?.body))).toEqual({
      action: "switch",
      approved: true,
      quoteId: "quote",
      range: "30d",
    });
    expect(container.textContent).toContain("204 ms");
    await act(async () => button("Restore all")!.click());
    expect(JSON.parse(String(request.mock.calls[3][1]?.body))).toEqual({
      action: "undo",
      approved: true,
      revision: "new",
    });
    expect(container.textContent).toContain("Original routes restored");
  });

  it("requires a key to connect and never submits a stale quote twice", async () => {
    request
      .mockResolvedValueOnce(Response.json({ ...report, connected: false }))
      .mockResolvedValueOnce(Response.json({ error: "stale" }, { status: 409 }));
    await mount();
    const input = container.querySelector('input[type="password"]') as HTMLInputElement;
    expect(button("Approve benchmark")?.getAttribute("aria-disabled")).toBe("true");
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(
        input,
        "example-secret"
      );
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await act(async () => button("Approve benchmark")!.click());
    expect(request.mock.calls[1][1]?.redirect).toBe("error");
    expect(JSON.parse(String(request.mock.calls[1][1]?.body)).apiKey).toBe("example-secret");
    expect(container.innerHTML).not.toContain("example-secret");
    expect(button("Approve benchmark")).toBeUndefined();
    expect(container.textContent).toContain("Refresh and review");
  });

  it("shows cost increases, model failures and why other traffic stays put", async () => {
    const other = {
      ...report.rows[0],
      eligible: false,
      reason: "No estimated savings",
      estimatedCost: 15,
      savings: -5,
    };
    const mixed = {
      ...report,
      rows: [...report.rows, other],
      currentCost: 20,
      estimatedCost: 23,
      savings: -3,
      savingsPercent: -15,
    };
    request
      .mockResolvedValueOnce(Response.json(mixed))
      .mockResolvedValueOnce(
        Response.json({
          active: [],
          revision: "base",
          benchmarks: [
            {
              model: route.model,
              passed: false,
              latencyMs: 112,
              cost: null,
              error: "Request failed.",
            },
          ],
        })
      )
      .mockResolvedValueOnce(Response.json(mixed));
    await mount();
    expect(container.textContent).toContain("Additional cost");
    expect(container.textContent).toContain("No estimated savings");
    expect(container.textContent).toContain("input tokens");
    await act(async () => button("Approve benchmark")!.click());
    expect(container.textContent).toContain("No models passed");
    expect(container.textContent).toContain("Request failed.");
    expect(button("Restore all")).toBeUndefined();
  });

  it("keeps undo available during a pricing outage and hides the switch action", async () => {
    request.mockResolvedValueOnce(
      Response.json({
        ...report,
        range: "7d",
        active: [route],
        quoteId: null,
        rows: [],
        matchedRequests: 0,
        warning: "Prices unavailable",
      })
    );
    await mount("7d");
    expect(String(request.mock.calls[0][0])).toContain("?range=7d");
    expect(container.textContent).toContain("Prices unavailable");
    expect(button("Restore all")).toBeDefined();
    expect(button("Approve benchmark")).toBeUndefined();
  });
});
