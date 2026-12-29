// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useProviderBreakerHealth } from "../../../src/hooks/useProviderBreakerHealth";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("retains the last good health snapshot through failed polls and recovers each overlay independently", async () => {
  vi.useFakeTimers();
  const providerHealth = { alpha: { state: "OPEN" } };
  const connectionHealth = { alpha: { total: 3 } };
  const initial = { providerHealth, connectionHealth };
  const fetchHealth = vi
    .fn()
    .mockResolvedValueOnce(Response.json(initial))
    .mockResolvedValueOnce(Response.json({}, { status: 503 }))
    .mockResolvedValueOnce(new Response("incomplete"))
    .mockResolvedValueOnce(Response.json(null))
    .mockResolvedValueOnce(Response.json("unavailable"))
    .mockResolvedValueOnce(Response.json({ providerHealth: null, connectionHealth }))
    .mockResolvedValueOnce(Response.json({ providerHealth, connectionHealth: false }));
  vi.stubGlobal("fetch", fetchHealth);
  const { result } = renderHook(() => useProviderBreakerHealth());
  const advance = (ms: number) =>
    act(async () => {
      await vi.advanceTimersByTimeAsync(ms);
    });

  await advance(0);
  expect(result.current).toEqual(initial);
  for (let poll = 2; poll <= 5; poll++) {
    await advance(5000);
    expect(fetchHealth).toHaveBeenCalledTimes(poll);
    expect(result.current).toEqual(initial);
  }
  await advance(5000);
  expect(result.current).toEqual({ providerHealth: {}, connectionHealth });
  await advance(5000);
  expect(result.current).toEqual({ providerHealth, connectionHealth: {} });
});
