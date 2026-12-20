import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import UsageAnalytics from "@/shared/components/UsageAnalytics";

// The token cards are rendered by UsageAnalytics directly. Stub the other dashboard widgets.
vi.mock("@/shared/components/analytics", async (importOriginal) => {
  const widgets = await importOriginal<typeof import("@/shared/components/analytics")>();
  return {
    ...Object.fromEntries(Object.keys(widgets).map((name) => [name, () => null])),
    RequestCountByProviderDateTable: widgets.RequestCountByProviderDateTable,
  };
});

function analyticsResponse(promptTokens: number) {
  return Response.json({
    summary: { promptTokens, completionTokens: 10, totalRequests: 1 },
    providerDailyUsage: [],
  });
}

function totalTokensCard() {
  return within(screen.getByRole("group", { name: "Total Tokens" }));
}

async function advanceClock(ms: number) {
  await act(async () => vi.advanceTimersByTimeAsync(ms));
}

async function changeVisibility(state: DocumentVisibilityState) {
  vi.spyOn(document, "visibilityState", "get").mockReturnValue(state);
  await act(async () => {
    document.dispatchEvent(new Event("visibilitychange"));
  });
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval"] });
  vi.spyOn(document, "visibilityState", "get").mockReturnValue("visible");
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("updates the total tokens after new traffic and pauses while the tab is hidden", async () => {
  let promptTokens = 100;
  const fetchAnalytics = vi.fn(async () => analyticsResponse(promptTokens));
  vi.stubGlobal("fetch", fetchAnalytics);

  const { unmount } = render(<UsageAnalytics />);
  await advanceClock(0);
  expect(totalTokensCard().getByLabelText("110")).toBeTruthy();
  expect(fetchAnalytics).toHaveBeenCalledTimes(1);

  promptTokens = 150;
  await advanceClock(30_000);
  expect(totalTokensCard().queryByLabelText("160")).toBeTruthy();
  expect(fetchAnalytics).toHaveBeenCalledTimes(2);

  await changeVisibility("hidden");
  promptTokens = 200;
  await advanceClock(60_000);
  expect(totalTokensCard().getByLabelText("160")).toBeTruthy();
  expect(fetchAnalytics).toHaveBeenCalledTimes(2);

  await changeVisibility("visible");
  expect(totalTokensCard().getByLabelText("210")).toBeTruthy();
  expect(fetchAnalytics).toHaveBeenCalledTimes(3);

  unmount();
  await advanceClock(60_000);
  await changeVisibility("visible");
  expect(fetchAnalytics).toHaveBeenCalledTimes(3);
});

it("skips refreshes while a request is pending and cancels it when the range changes", async () => {
  const pending = Promise.withResolvers<Response>();
  const fetchAnalytics = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(analyticsResponse(100))
    .mockReturnValueOnce(pending.promise)
    .mockResolvedValueOnce(analyticsResponse(200));
  vi.stubGlobal("fetch", fetchAnalytics);

  render(<UsageAnalytics />);
  await advanceClock(0);
  await advanceClock(30_000);
  expect(fetchAnalytics).toHaveBeenCalledTimes(2);
  await advanceClock(60_000);
  expect(fetchAnalytics).toHaveBeenCalledTimes(2);

  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "7D" }));
  });
  await advanceClock(0);
  expect(fetchAnalytics.mock.calls[1][1]?.signal?.aborted).toBe(true);
  expect(fetchAnalytics).toHaveBeenNthCalledWith(
    3,
    expect.stringContaining("range=7d"),
    expect.objectContaining({ signal: expect.any(AbortSignal) })
  );
  expect(totalTokensCard().getByLabelText("210")).toBeTruthy();

  await act(async () => {
    pending.resolve(analyticsResponse(150));
  });
  expect(totalTokensCard().getByLabelText("210")).toBeTruthy();
});

it("keeps the last total visible during a failed refresh and updates after recovery", async () => {
  const fetchAnalytics = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(analyticsResponse(100))
    .mockResolvedValueOnce(Response.json({ error: "Unavailable" }, { status: 503 }))
    .mockResolvedValueOnce(analyticsResponse(150));
  vi.stubGlobal("fetch", fetchAnalytics);

  render(<UsageAnalytics />);
  await advanceClock(0);
  await advanceClock(30_000);
  expect(totalTokensCard().getByLabelText("110")).toBeTruthy();
  expect(fetchAnalytics).toHaveBeenCalledTimes(2);

  await advanceClock(30_000);
  expect(totalTokensCard().getByLabelText("160")).toBeTruthy();
});

it("keeps filters usable on cold load and never labels an old report as a new range", async () => {
  const initial = Promise.withResolvers<Response>();
  const next = Promise.withResolvers<Response>();
  const fetchAnalytics = vi
    .fn<typeof fetch>()
    .mockReturnValueOnce(initial.promise)
    .mockReturnValueOnce(next.promise);
  vi.stubGlobal("fetch", fetchAnalytics);

  render(<UsageAnalytics />);
  await advanceClock(0);
  expect(screen.getByRole("button", { name: "7D" })).toBeTruthy();
  expect(screen.queryByRole("group", { name: "Total Tokens" })).toBeNull();

  await act(async () => initial.resolve(analyticsResponse(100)));
  expect(totalTokensCard().getByLabelText("110")).toBeTruthy();
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "7D" }));
  });
  await advanceClock(0);
  expect(screen.queryByRole("group", { name: "Total Tokens" })).toBeNull();
  expect(screen.getByRole("button", { name: "7D" })).toBeTruthy();
  await act(async () => next.resolve(analyticsResponse(200)));
  expect(totalTokensCard().getByLabelText("210")).toBeTruthy();
  expect(fetchAnalytics).toHaveBeenCalledTimes(2);
});

it("preserves the independent provider-date selection while a new report loads", async () => {
  const next = Promise.withResolvers<Response>();
  const fetchMock = vi.fn(async (url: string) => {
    if (url.includes("requests-by-provider-date")) {
      return Response.json({
        rows: [
          {
            date: "2026-10-20",
            provider: "openai",
            requests: 12,
            promptTokens: 10,
            completionTokens: 5,
            totalTokens: 15,
          },
        ],
      });
    }
    return url.includes("range=7d") ? next.promise : analyticsResponse(100);
  });
  vi.stubGlobal("fetch", fetchMock);

  render(<UsageAnalytics />);
  await advanceClock(0);
  fireEvent.change(screen.getByLabelText("Date"), { target: { value: "2026-10-20" } });
  await advanceClock(0);
  expect(screen.getByText("openai")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "7D" }));
  await advanceClock(0);
  expect(screen.queryByRole("group", { name: "Total Tokens" })).toBeNull();
  await act(async () => next.resolve(analyticsResponse(200)));

  expect((screen.getByLabelText("Date") as HTMLInputElement).value).toBe("2026-10-20");
  expect(screen.getByText("openai")).toBeTruthy();
  expect(
    fetchMock.mock.calls.filter(([url]) => url.includes("requests-by-provider-date"))
  ).toHaveLength(1);
});

it("waits for a slow first report instead of cutting it after a few intervals", async () => {
  const slow = Promise.withResolvers<Response>();
  const fetchAnalytics = vi.fn<typeof fetch>().mockReturnValueOnce(slow.promise);
  vi.stubGlobal("fetch", fetchAnalytics);

  render(<UsageAnalytics />);
  await advanceClock(0);
  await advanceClock(5 * 60_000);
  expect(fetchAnalytics).toHaveBeenCalledTimes(1);
  expect(fetchAnalytics.mock.calls[0][1]?.signal?.aborted).toBe(false);

  await act(async () => {
    slow.resolve(analyticsResponse(100));
  });
  expect(totalTokensCard().getByLabelText("110")).toBeTruthy();
});

it("shows a translated timeout for a first read that never settles and recovers on the next poll", async () => {
  const stalled = (_url: RequestInfo | URL, init?: RequestInit) =>
    new Promise<Response>((_resolve, reject) => {
      init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
    });
  const retry = Promise.withResolvers<Response>();
  const fetchAnalytics = vi
    .fn<typeof fetch>()
    .mockImplementationOnce(stalled)
    .mockReturnValueOnce(retry.promise);
  vi.stubGlobal("fetch", fetchAnalytics);

  render(<UsageAnalytics />);
  await advanceClock(0);
  await advanceClock(10 * 60_000 - 1);
  expect(fetchAnalytics).toHaveBeenCalledTimes(1);
  expect(screen.queryByText(/took too long to load/)).toBeNull();

  await advanceClock(1);
  expect(fetchAnalytics.mock.calls[0][1]?.signal?.aborted).toBe(true);
  expect(screen.getByText(/The usage report took too long to load/)).toBeTruthy();
  expect(screen.queryByText(/background read timed out/)).toBeNull();

  await advanceClock(30_000);
  expect(fetchAnalytics).toHaveBeenCalledTimes(2);
  await act(async () => {
    retry.resolve(analyticsResponse(100));
  });
  expect(totalTokensCard().getByLabelText("110")).toBeTruthy();
  expect(screen.queryByText(/took too long to load/)).toBeNull();
});
