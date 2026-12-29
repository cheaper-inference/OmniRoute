// @vitest-environment jsdom
/**
 * #23593: health widgets poll through startVisiblePolling, which aborts a read at its deadline.
 * An aborted read must not be shown as a result, and one slow diagnostic must not hide the others.
 */
import React from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import HealthPage from "../../../src/app/(dashboard)/dashboard/health/page";
import ProviderHealthMatrixCard from "../../../src/app/(dashboard)/dashboard/health/ProviderHealthMatrixCard";
import messages from "../../../src/i18n/messages/en.json";

vi.mock("@/lib/display/useProviderNodeMap", () => ({
  useProviderNodeMap: () => ({}),
  resolveProviderName: (provider: string) => provider,
}));
vi.mock("../../../src/app/(dashboard)/dashboard/health/TelemetryCard", () => ({
  default: () => null,
}));
vi.mock("../../../src/app/(dashboard)/dashboard/health/ProviderHealthAutopilotCard", () => ({
  default: () => null,
}));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const HEALTH = {
  status: "healthy",
  system: {
    uptime: 120,
    version: "test",
    nodeVersion: "v24",
    memoryUsage: { rss: 1, heapUsed: 1 },
  },
  providerHealth: {},
  providerSummary: {},
  rateLimitStatus: {},
  learnedLimits: {},
  lockouts: {},
  sessions: {},
  quotaMonitor: {},
};

const EMPTY_MATRIX = {
  checkedAt: new Date(0).toISOString(),
  range: "24h",
  summary: {
    providerCount: 0,
    connectionCount: 0,
    modelCount: 0,
    issueCount: 0,
    healthyCount: 0,
    degradedCount: 0,
    downCount: 0,
  },
  providers: [],
};

/** A fetch that only ends when its signal is aborted, rejecting with the abort reason. */
function stalledFetch(_input: RequestInfo | URL, init?: RequestInit) {
  return new Promise<Response>((_resolve, reject) => {
    init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
  });
}

/**
 * Renders a component inside the English message provider.
 *
 * @param element - The component under test.
 */
function renderWithMessages(element: React.ReactElement) {
  return render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      {element}
    </NextIntlClientProvider>
  );
}

it("does not report an empty matrix when the matrix read is aborted at the deadline", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval"] });
  const fetchMock = vi.fn<typeof fetch>(stalledFetch);
  vi.stubGlobal("fetch", fetchMock);

  renderWithMessages(<ProviderHealthMatrixCard />);
  await act(async () => vi.advanceTimersByTimeAsync(0));
  expect(fetchMock).toHaveBeenCalledTimes(1);

  // Hide the tab so no new poll starts once the read is cut (the matrix polls every 30s, so the
  // deadline is 90s); what is left on screen is what the aborted read produced.
  await act(async () => vi.advanceTimersByTimeAsync(60_000));
  vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
  await act(async () => vi.advanceTimersByTimeAsync(30_000));
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(fetchMock.mock.calls[0][1]?.signal?.aborted).toBe(true);
  expect(screen.queryByText("No providers matched the current filters.")).toBeNull();
});

it("shows the prompt cache stats while the rate-limit read is still pending", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>(async (input, init) => {
      const url = String(input);
      if (url === "/api/monitoring/health") return new Response(JSON.stringify(HEALTH));
      if (url === "/api/cache/stats") {
        return new Response(JSON.stringify({ size: 7, maxSize: 50, hitRate: 25, hits: 1 }));
      }
      if (url === "/api/rate-limits") return stalledFetch(input, init);
      if (url.startsWith("/api/providers/health-matrix")) {
        return new Response(JSON.stringify(EMPTY_MATRIX));
      }
      if (url === "/api/admin/concurrency") {
        return new Response(
          JSON.stringify({ timestamp: new Date().toISOString(), comboQueues: {}, semaphores: {} })
        );
      }
      return new Response("{}");
    })
  );

  renderWithMessages(<HealthPage />);
  expect(await screen.findByText("7/50")).toBeTruthy();
});
