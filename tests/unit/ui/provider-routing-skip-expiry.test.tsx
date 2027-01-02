import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import {
  filterRoutingSkips,
  type ProviderRoutingSkip,
  useProviderRoutingSkips,
} from "@/app/(dashboard)/dashboard/providers/hooks/useProviderRoutingSkips";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

it("keeps local connection order and drops missing or explicitly disabled accounts", () => {
  const skips = new Map<string, ProviderRoutingSkip>(
    ["a", "b", "c"].map(
      (connectionId) =>
        [
          connectionId,
          { connectionId, name: null, models: [] as string[], lastFailureAt: null },
        ] as const
    )
  );
  const connections = [
    { id: "c" },
    { id: "b", isActive: false },
    { id: "missing" },
    { id: "a", isActive: null },
  ];
  expect(filterRoutingSkips(connections, skips)).toEqual([skips.get("c"), skips.get("a")]);
});

it("reveals outstanding model lockouts after cooldown and expires them even if refresh fails", async () => {
  vi.useFakeTimers({
    toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "performance"],
  });
  vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  const generatedAt = "2026-01-01T10:00:00Z";
  const now = Date.parse(generatedAt);
  const earlier = "2026-01-01T09:00:00Z";
  const later = "2026-01-01T09:30:00Z";
  const connection = {
    id: "active",
    name: "primary",
    isActive: true,
    cooldownRemainingMs: 1000,
    lastErrorAt: earlier,
    lockouts: [
      { model: "one", lockedAt: earlier, until: now + 2000 },
      { model: "one", lockedAt: later, until: now + 2000 },
      { model: "two", lockedAt: earlier, until: now + 3000 },
    ],
  };
  const fetchSnapshot = vi
    .fn()
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        generatedAt,
        connections: [
          connection,
          { ...connection, id: "inactive", isActive: false },
          { ...connection, id: "terminal", status: "terminal" },
        ],
      }),
    })
    .mockRejectedValue(new Error("offline"));
  vi.stubGlobal("fetch", fetchSnapshot);
  const { result } = renderHook(() => useProviderRoutingSkips(true));
  const advance = async (ms: number) => {
    await act(async () => {
      await vi.advanceTimersByTimeAsync(ms);
    });
  };
  await advance(0);
  expect([...result.current.keys()]).toEqual(["active"]);
  expect(result.current.get("active")).toMatchObject({ models: [], lastFailureAt: earlier });
  await advance(1000);
  expect(result.current.get("active")).toMatchObject({
    models: ["one", "two"],
    lastFailureAt: later,
  });
  await act(async () => {
    document.dispatchEvent(new Event("visibilitychange"));
  });
  expect(fetchSnapshot).toHaveBeenCalledTimes(2);
  await advance(1000);
  expect(result.current.get("active")).toMatchObject({ models: ["two"], lastFailureAt: earlier });
  await advance(1000);
  expect(result.current.size).toBe(0);
  expect(fetchSnapshot).toHaveBeenCalledTimes(2);
});

it("waits for visibility and avoids overlapping refreshes until unmount", async () => {
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true);
  const pending = Promise.withResolvers<Response>();
  const fetchSnapshot = vi.fn((_url: string, _init: RequestInit) => pending.promise);
  vi.stubGlobal("fetch", fetchSnapshot);
  const view = renderHook((enabled: boolean) => useProviderRoutingSkips(enabled), {
    initialProps: false,
  });
  expect(fetchSnapshot).not.toHaveBeenCalled();
  view.rerender(true);
  expect(fetchSnapshot).not.toHaveBeenCalled();
  hidden.mockReturnValue(false);
  document.dispatchEvent(new Event("visibilitychange"));
  document.dispatchEvent(new Event("visibilitychange"));
  expect(fetchSnapshot).toHaveBeenCalledTimes(1);
  const signal = fetchSnapshot.mock.calls[0][1].signal;
  expect(signal?.aborted).toBe(false);
  view.unmount();
  expect(signal?.aborted).toBe(true);
  pending.resolve(new Response(null, { status: 503 }));
  await pending.promise;
  document.dispatchEvent(new Event("visibilitychange"));
  expect(fetchSnapshot).toHaveBeenCalledTimes(1);
});
