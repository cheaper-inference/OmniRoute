// @vitest-environment jsdom
/**
 * /dashboard/logs when the persistent visibility filters hide rows: the status row counts them,
 * and an empty list blames the filters instead of claiming that nothing was ever logged.
 */
import React from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import RequestLoggerV2 from "@/shared/components/RequestLoggerV2";
import {
  LOG_FILTER_PREFERENCES_STORAGE_KEY,
  type LogFilterPreferences,
} from "@/shared/components/requestLoggerPreferences";
import messages from "../../../src/i18n/messages/en.json";

const { router } = vi.hoisted(() => ({ router: { replace: vi.fn() } }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

const t = messages.requestLogger;
const savedRow = {
  id: "user-row",
  timestamp: "2026-12-01T00:00:00.000Z",
  status: 200,
  model: "test-model",
  provider: "openai",
  tokens: { in: 1, out: 2 },
};
let page: { rows: unknown[]; totals: null; hiddenCount?: number };

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    }
  );
  Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
  localStorage.clear();
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.startsWith("/api/usage/call-logs?")) return Response.json(page);
      if (url === "/api/provider-nodes") return Response.json({ nodes: [] });
      return Response.json({});
    })
  );
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

async function mount(prefs?: LogFilterPreferences) {
  if (prefs) localStorage.setItem(LOG_FILTER_PREFERENCES_STORAGE_KEY, JSON.stringify(prefs));
  await act(async () => {
    render(
      <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
        <RequestLoggerV2 />
      </NextIntlClientProvider>
    );
  });
}

const counter = () => screen.queryByTestId("log-hidden-count");

describe("empty list", () => {
  it.each<[string, LogFilterPreferences | undefined]>([
    ["the default filters", undefined],
    ["only a hidden category", { hideInternal: false, excludedCategories: ["embeddings"] }],
  ])("blames the filters with %s", async (_name, prefs) => {
    page = { rows: [], totals: null, hiddenCount: 1 };
    await mount(prefs);
    expect(screen.queryByText(t.noMatchingLogs)).not.toBeNull();
    expect(screen.queryByText(t.noLogs)).toBeNull();
  });

  it("says there are no logs yet when no visibility filter is active", async () => {
    page = { rows: [], totals: null };
    await mount({ hideInternal: false, excludedCategories: [] });
    expect(screen.queryByText(t.noLogs)).not.toBeNull();
    expect(screen.queryByText(t.noMatchingLogs)).toBeNull();
  });

  it("keeps the first-run message when filters are active but nothing was hidden", async () => {
    page = { rows: [], totals: null, hiddenCount: 0 };
    await mount();
    expect(screen.queryByText(t.noLogs)).not.toBeNull();
    expect(screen.queryByText(t.noMatchingLogs)).toBeNull();
  });
});

describe("hidden rows counter", () => {
  it("follows each poll, even when the visible rows do not change", async () => {
    page = { rows: [savedRow], totals: null, hiddenCount: 0 };
    await mount();
    expect(counter()).toBeNull();

    page = { ...page, hiddenCount: 12 };
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10_000);
    });
    expect(counter()?.textContent).toContain("12 hidden");
  });

  it("goes away as soon as the filters are turned off", async () => {
    page = { rows: [savedRow], totals: null, hiddenCount: 3 };
    await mount();
    expect(counter()?.textContent).toContain("3 hidden");

    page = { rows: [savedRow], totals: null };
    await act(async () => {
      screen.getByRole("button", { name: t.hideInternal }).click();
    });
    expect(counter()).toBeNull();
  });
});
