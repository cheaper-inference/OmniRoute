// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, it, expect, vi } from "vitest";
import SearchHistory from "@/app/(dashboard)/dashboard/search-tools/components/SearchHistory";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => "en",
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("replays the selected provider and its filters when two queries match", async () => {
  const entry = {
    query: "sunrise",
    provider: "second",
    timestamp: "2026-01-01T10:00:00Z",
    filters: { search_type: "images", max_results: 7, extra: { enabled: false } },
  };
  const first = { ...entry, provider: "first", filters: {} };
  vi.stubGlobal("fetch", async () => Response.json({ recent_searches: [first, entry] }));
  const onReplay = vi.fn();
  render(<SearchHistory onReplay={onReplay} />);
  fireEvent.click(await screen.findByText("second"));
  fireEvent.click(screen.getByText("first"));
  expect(onReplay.mock.calls).toEqual([[entry], [first]]);
});
