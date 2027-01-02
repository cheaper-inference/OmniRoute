// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import RouteExplainabilityTab from "../../../src/app/(dashboard)/dashboard/analytics/RouteExplainabilityTab";

vi.mock("next-intl", () => {
  const t = (key: string, values?: Record<string, unknown>) =>
    values ? key + JSON.stringify(values) : key;
  return { useTranslations: () => t };
});
vi.mock("@/lib/display/useProviderNodeMap", () => ({
  useProviderNodeMap: () => ({}),
  resolveProviderName: () => "Provider A",
}));
vi.mock("@/shared/components/Badge", () => ({
  default: ({ variant, children }: { variant: string; children: React.ReactNode }) => (
    <span data-tone={variant}>{children}</span>
  ),
}));

afterEach(() => {
  vi.unstubAllGlobals();
});
it.each([
  ["high", "success"],
  ["medium", "warning"],
  ["low", "default"],
])("renders %s confidence alongside the selected target", async (confidence, tone) => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce({ ok: true, json: async () => [{ id: "a/b", status: 200 }] })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        confidence,
        routeType: "direct",
        score: 0.876,
        summary: "Target summary",
        latencyActual: 20,
        targetStats: { successRate: 99, avgLatencyMs: 100 },
        selectedTarget: { status: 200, model: "example-model", tokensIn: 12, tokensOut: 4 },
        evidence: [],
        decision: { factors: [] },
        relatedTargets: [],
        recommendations: [],
        limitations: [],
      }),
    });
  vi.stubGlobal("fetch", fetchMock);
  const container = document.createElement("div");
  const root = createRoot(container);
  try {
    await act(async () => {
      root.render(<RouteExplainabilityTab />);
    });
    expect(fetchMock.mock.calls[1][0]).toBe("/api/usage/route-explain/a%2Fb");
    expect(container.textContent).toContain("Target summary");
    expect(container.textContent).toContain("88%");
    expect(
      Array.from(container.querySelectorAll(`[data-tone="${tone}"]`)).some((el) =>
        el.textContent?.includes("routeConfidence")
      )
    ).toBe(true);
    expect(container.textContent).toContain("example-model");
    expect(container.textContent).toContain('routeTokenCounts{"input":"12","output":"4"}');
    expect(container.textContent).toContain("direct");
  } finally {
    act(() => root.unmount());
  }
});

it("replaces a failed request list with the empty state after retry", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce({ ok: false })
    .mockResolvedValueOnce({ ok: true, json: async () => [] });
  vi.stubGlobal("fetch", fetchMock);
  const container = document.createElement("div");
  const root = createRoot(container);
  try {
    await act(async () => {
      root.render(<RouteExplainabilityTab />);
    });
    expect(container.textContent).toContain("routeFetchLogsFailed");
    expect(container.textContent).not.toContain("routeNoRequestLogs");
    const retry = Array.from(container.querySelectorAll("button")).find((el) =>
      el.textContent?.includes("retry")
    );
    await act(async () => {
      retry!.click();
    });
    expect(container.textContent).toContain("routeNoRequestLogs");
    expect(container.textContent).not.toContain("routeUnableToLoad");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  } finally {
    act(() => root.unmount());
  }
});
