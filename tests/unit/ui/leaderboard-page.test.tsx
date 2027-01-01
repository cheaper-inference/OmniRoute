// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import LeaderboardPage from "@/app/(dashboard)/dashboard/leaderboard/page";

vi.mock("next-intl", () => {
  const translate = (key: string) => key;
  return { useTranslations: () => translate, useLocale: () => "en" };
});

class Stream {
  static current: Stream;
  onmessage?: (event: MessageEvent<string>) => void;
  close = vi.fn();
  constructor() {
    Stream.current = this;
  }
}

beforeEach(() => {
  vi.stubGlobal("EventSource", Stream);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("ignores heartbeats and other scopes, then switches to the selected scope", async () => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ entries: [], myRank: 2 }))
    .mockResolvedValueOnce(Response.json({ entries: [], myRank: 7 }));
  vi.stubGlobal("fetch", request);
  render(<LeaderboardPage />);
  expect(await screen.findByText("#2")).toBeTruthy();
  const stream = Stream.current;
  act(() => {
    for (const data of [
      "heartbeat",
      JSON.stringify({
        type: "leaderboard",
        scope: "weekly",
        entries: [{ apiKeyId: "a", name: "Other", score: 42 }],
      }),
    ]) {
      stream.onmessage?.(new MessageEvent("message", { data }));
    }
  });
  expect(screen.queryByText("Other")).toBeNull();
  fireEvent.click(screen.getByText("leaderboardScopes.weekly"));
  expect(await screen.findByText("#7")).toBeTruthy();
  expect(request).toHaveBeenLastCalledWith("/api/gamification/leaderboard?scope=weekly&limit=50");
  expect(stream.close).toHaveBeenCalledOnce();
});

it("shows the translated load error on HTTP failure", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 503 })));
  render(<LeaderboardPage />);
  expect(await screen.findByText("leaderboardLoadFailed")).toBeTruthy();
});
