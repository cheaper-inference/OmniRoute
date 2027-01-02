// @vitest-environment jsdom
/**
 * #25700: Cache page pauses its 10-second polling while the tab is hidden,
 * refreshes immediately when returning to visible, and cleans up both timer
 * and visibilitychange listener on unmount.
 */
import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render } from "@testing-library/react";

import CachePage from "@/app/(dashboard)/dashboard/cache/page";

const CACHE_PAYLOAD = {
  semanticCache: {
    memoryEntries: 0,
    dbEntries: 0,
    hits: 0,
    misses: 0,
    hitRate: "0",
    tokensSaved: 0,
  },
  promptCache: {
    estimated: false,
    totalRequests: 1,
    requestsWithCacheControl: 1,
    totalInputTokens: 100,
    totalCachedTokens: 50,
    totalCacheCreationTokens: 0,
    totalCachedTokensComplete: true,
    totalCacheCreationTokensComplete: true,
    tokensSaved: 50,
    estimatedCostSaved: 0,
    savingsComplete: true,
    byProvider: {},
    byStrategy: {},
    lastUpdated: "2026-01-01T00:00:00Z",
  },
  trend: [],
  idempotency: { activeKeys: 0, windowMs: 5000 },
  config: { semanticCacheEnabled: true },
};

function setVisibility(state: "visible" | "hidden") {
  Object.defineProperty(document, "visibilityState", {
    configurable: true,
    get: () => state,
  });
}

describe("CachePage visibility-aware polling", () => {
  let cacheFetchCount = 0;

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval"] });
    cacheFetchCount = 0;
    setVisibility("visible");
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string) => {
        const url = String(input);
        if (url === "/api/cache") cacheFetchCount += 1;
        return {
          ok: true,
          json: async () => (url === "/api/cache" ? CACHE_PAYLOAD : {}),
        };
      })
    );
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    setVisibility("visible");
  });

  async function flushMicrotasks() {
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });
  }

  it("fetches on mount and polls every 10s while visible", async () => {
    render(<CachePage />);
    await flushMicrotasks();
    expect(cacheFetchCount).toBe(1);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(10_000);
    });
    expect(cacheFetchCount).toBe(2);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(20_000);
    });
    expect(cacheFetchCount).toBe(4);
  });

  it("skips interval ticks while hidden, refreshes on return to visible, and resumes polling", async () => {
    setVisibility("hidden");
    render(<CachePage />);
    await flushMicrotasks();
    expect(cacheFetchCount).toBe(1);

    // Three 10-second intervals while hidden: no background polling.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(30_000);
    });
    expect(cacheFetchCount).toBe(1);

    // visibilitychange while still hidden does not trigger a fetch.
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(cacheFetchCount).toBe(1);

    // Returning to visible triggers an immediate refresh.
    setVisibility("visible");
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(cacheFetchCount).toBe(2);

    // Polling resumes every 10s while visible.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10_000);
    });
    expect(cacheFetchCount).toBe(3);

    // Hiding again pauses polling again.
    setVisibility("hidden");
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
      await vi.advanceTimersByTimeAsync(20_000);
    });
    expect(cacheFetchCount).toBe(3);
  });

  it("clears the interval and removes the visibilitychange listener on unmount", async () => {
    const addSpy = vi.spyOn(document, "addEventListener");
    const removeSpy = vi.spyOn(document, "removeEventListener");

    const { unmount } = render(<CachePage />);
    await flushMicrotasks();
    expect(cacheFetchCount).toBe(1);

    const addedVisibilityListeners = addSpy.mock.calls.filter(
      ([type]) => type === "visibilitychange"
    );
    expect(addedVisibilityListeners.length).toBeGreaterThanOrEqual(1);
    const registeredHandler = addedVisibilityListeners[addedVisibilityListeners.length - 1][1];

    unmount();

    const removedSameHandler = removeSpy.mock.calls.some(
      ([type, handler]) => type === "visibilitychange" && handler === registeredHandler
    );
    expect(removedSameHandler).toBe(true);

    setVisibility("visible");
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
      await vi.advanceTimersByTimeAsync(30_000);
    });
    expect(cacheFetchCount).toBe(1);

    addSpy.mockRestore();
    removeSpy.mockRestore();
  });
});
