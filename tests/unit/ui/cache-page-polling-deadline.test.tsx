// @vitest-environment jsdom
// The Cache page gives its first request up to two minutes. When that time runs out it must stop
// showing the loading state, which also keeps the Refresh button disabled.
import React from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

const { default: CachePage } = await import("../../../src/app/(dashboard)/dashboard/cache/page");

const DEADLINE_MS = 120_000;
const advance = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));
const loadingState = () => screen.queryByLabelText("loadingCacheAria");
const disabledButtons = () =>
  screen.getAllByRole("button", { name: /refresh/i }).filter((b) => b.hasAttribute("disabled"));

beforeEach(() => {
  vi.useFakeTimers();
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
  vi.stubGlobal(
    "fetch",
    vi.fn((input: string, init?: RequestInit) => {
      if (String(input) !== "/api/cache") return Promise.resolve(Response.json({}));
      return new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
      });
    })
  );
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("leaves the loading state when the first request runs out of time", async () => {
  render(<CachePage />);
  await advance(DEADLINE_MS - 1);
  expect(loadingState()).not.toBeNull();
  expect(disabledButtons()).toHaveLength(1);
  await advance(1);
  expect(loadingState()).toBeNull();
  expect(disabledButtons()).toHaveLength(0);
});
