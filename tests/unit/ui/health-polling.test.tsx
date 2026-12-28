// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";

import ProviderHealthAutopilotCard from "@/app/(dashboard)/dashboard/health/ProviderHealthAutopilotCard";
import TelemetryCard from "@/app/(dashboard)/dashboard/health/TelemetryCard";

vi.mock("next-intl", () => {
  const translate = (key: string) => key;
  return { useTranslations: () => translate };
});

it("loads both cards immediately, polls independently and stops after unmount", async () => {
  vi.useFakeTimers();
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const request = vi.fn(async (url: string) => ({
    ok: true,
    json: async () =>
      url.includes("health-autopilot")
        ? {
            summary: { issueCount: 0, actionableCount: 0, connectionCount: 0 },
            providers: [],
            status: "healthy",
          }
        : {},
  }));
  vi.stubGlobal("fetch", request);
  const root = createRoot(document.createElement("div"));
  const counts = () =>
    [
      "/api/providers/health-autopilot?includeHealthy=false",
      "/api/telemetry/summary",
      "/api/monitoring/health",
    ].map((path) => request.mock.calls.filter(([url]) => url === path).length);
  try {
    try {
      await act(async () => {
        root.render(
          <>
            <ProviderHealthAutopilotCard />
            <TelemetryCard />
          </>
        );
      });
      expect(counts()).toEqual([1, 1, 1]);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(15000);
      });
      expect(counts()).toEqual([2, 1, 1]);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(15000);
      });
      expect(counts()).toEqual([3, 2, 2]);
    } finally {
      act(() => root.unmount());
    }
    await vi.advanceTimersByTimeAsync(30000);
    expect(counts()).toEqual([3, 2, 2]);
  } finally {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  }
});
