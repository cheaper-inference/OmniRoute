// @vitest-environment jsdom
import React from "react";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import CachePage from "@/app/(dashboard)/dashboard/cache/page";
import messages from "@/i18n/messages/en.json";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

interface Counts {
  requests: number;
  cached: number;
  input: number;
  read: number | null;
  write: number | null;
  readKnown: number;
  readKnownInput: number;
  activityKnown: number;
  activityKnownCached: number;
}

/** One provider and one hour that carry the same counts as the totals. */
function response(counts: Counts) {
  const readComplete = counts.readKnown === counts.requests;
  const writeComplete = counts.activityKnown === counts.requests;
  const known = {
    cacheReadKnownRequests: counts.readKnown,
    cacheReadKnownInputTokens: counts.readKnownInput,
    cacheActivityKnownRequests: counts.activityKnown,
    cacheActivityKnownCachedRequests: counts.activityKnownCached,
  };
  const group = {
    ...known,
    estimated: false,
    cachedRequests: counts.cached,
    inputTokens: counts.input,
    cachedTokens: counts.read,
    cacheCreationTokens: counts.write,
    cachedTokensComplete: readComplete,
    cacheCreationTokensComplete: writeComplete,
  };
  return {
    semanticCache: {
      memoryEntries: 0,
      dbEntries: 0,
      hits: 0,
      misses: 0,
      hitRate: "0",
      tokensSaved: 0,
    },
    promptCache: {
      ...known,
      estimated: false,
      totalRequests: counts.requests,
      requestsWithCacheControl: counts.cached,
      totalInputTokens: counts.input,
      totalCachedTokens: counts.read,
      totalCacheCreationTokens: counts.write,
      totalCachedTokensComplete: readComplete,
      totalCacheCreationTokensComplete: writeComplete,
      savingsComplete: readComplete,
      tokensSaved: counts.read,
      estimatedCostSaved: counts.read === null ? null : 0,
      byProvider: {
        synthetic: { ...group, requests: counts.cached, totalRequests: counts.requests },
      },
      byStrategy: {},
      lastUpdated: "2026-01-01T00:00:00Z",
    },
    trend: [{ ...group, requests: counts.requests, timestamp: "2026-01-01T00:00:00Z" }],
    idempotency: { activeKeys: 0, windowMs: 5000 },
  };
}

async function show(counts: Counts) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string) => ({
      ok: true,
      json: async () => (String(input) === "/api/cache" ? response(counts) : {}),
    }))
  );
  render(<CachePage />);
  const providerCells = within((await screen.findByText("synthetic")).closest("tr")!).getAllByRole(
    "cell"
  );
  const hourCells = within(screen.getAllByRole("row").at(-1)!).getAllByRole("cell");
  /** The text of the card or statistic that carries this label. */
  const box = (label: string) => {
    const found = screen
      .getAllByText(label)
      .map((element) => element.closest("div.rounded-xl, div.rounded-lg"))
      .find((element) => element !== null);
    return found?.textContent ?? "";
  };
  return {
    cacheRate: box(messages.cache.cacheRate),
    reuse: box(messages.cache.cacheReuseRatio),
    peak: box(messages.cache.peakCacheRate),
    cached24h: box(messages.cache.cachedRequests24h),
    hourRate: hourCells[2].textContent,
    providerReuse: providerCells[4].textContent,
    providerRate: providerCells[5].textContent,
  };
}

const ALL_KNOWN: Counts = {
  requests: 4,
  cached: 2,
  input: 4000,
  read: 1600,
  write: 0,
  readKnown: 4,
  readKnownInput: 4000,
  activityKnown: 4,
  activityKnownCached: 2,
};

const notCounted = (count: number) => `${count} request${count === 1 ? "" : "s"} not counted`;
const WHY = "The rates count only requests that came back with full cache data.";

it("shows the rates without a note when every request reported its cache usage", async () => {
  const page = await show(ALL_KNOWN);
  expect(page.cacheRate).toContain("50.0%");
  expect(page.reuse).toContain("40.0%");
  expect(page.peak).toContain("50.0%");
  expect(page.providerRate).toBe("50.0%");
  expect(page.providerReuse).toBe("40.0%");
  expect(screen.queryAllByText(/not counted/)).toHaveLength(0);
  expect(screen.queryByText(WHY)).toBeNull();
});

it("keeps the rates over the known requests and says how many are left out", async () => {
  // Three more requests, 9000 input tokens, no cache counters.
  const page = await show({ ...ALL_KNOWN, requests: 7, input: 13000 });
  for (const [text, percent] of [
    [page.cacheRate, "50.0%"],
    [page.reuse, "40.0%"],
    [page.peak, "50.0%"],
    [page.hourRate, "50.0%"],
    [page.providerRate, "50.0%"],
    [page.providerReuse, "40.0%"],
  ]) {
    expect(text).toContain(percent);
    expect(text).toContain(notCounted(3));
    expect(text).not.toContain("N/A");
  }
  expect(screen.getAllByText(WHY)).toHaveLength(1);
  expect(page.cached24h).toContain("2");
  expect(page.cached24h).toContain(messages.common.usageEvidence.historicalUnknown);
});

it("names one request left out in the singular", async () => {
  const page = await show({ ...ALL_KNOWN, requests: 5 });
  expect(page.cacheRate).toContain(notCounted(1));
});

it("stays N/A, with no note, when no request reported its cache usage", async () => {
  const page = await show({
    ...ALL_KNOWN,
    cached: 0,
    read: null,
    write: null,
    readKnown: 0,
    readKnownInput: 0,
    activityKnown: 0,
    activityKnownCached: 0,
  });
  for (const text of [
    page.cacheRate,
    page.reuse,
    page.peak,
    page.cached24h,
    page.providerRate,
    page.providerReuse,
  ]) {
    expect(text).toContain("N/A");
    expect(text).not.toContain("%");
  }
  expect(screen.queryAllByText(/not counted/)).toHaveLength(0);
});

it("does not turn known reads with unknown writes into a cache rate", async () => {
  const page = await show({ ...ALL_KNOWN, write: null, activityKnown: 0, activityKnownCached: 0 });
  expect(page.reuse).toContain("40.0%");
  expect(page.cacheRate).toContain("N/A");
  expect(page.providerRate).toBe("N/A");
});
