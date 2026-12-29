import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useConcurrencySnapshot } from "@/app/(dashboard)/dashboard/health/useConcurrencySnapshot";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it.each(["resolves", "rejects"])(
  "keeps the newer concurrency snapshot when the expired JSON read %s",
  async (outcome) => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T12:00:00Z"));
    const old = { timestamp: new Date().toISOString(), comboQueues: {}, semaphores: {} };
    const fresh = { ...old, timestamp: "2026-01-01T12:00:06.000Z" };
    const body = Promise.withResolvers<unknown>();
    const slow = new Response();
    const read = vi.spyOn(slow, "json").mockReturnValue(body.promise);
    const request = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(slow)
      .mockResolvedValueOnce(Response.json(fresh));
    vi.stubGlobal("fetch", request);
    const { result } = renderHook(useConcurrencySnapshot);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
    expect(read).toHaveBeenCalledOnce();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(5000);
    });
    expect(request).toHaveBeenCalledTimes(1);
    expect(result.current.error).toBe("unavailable");

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    expect(result.current.data).toEqual(fresh);
    await act(async () => {
      if (outcome === "resolves") body.resolve(old);
      else body.reject(new SyntaxError("Incomplete JSON"));
    });

    expect(result.current.data).toEqual(fresh);
    expect(result.current.error).toBeNull();
    expect(result.current.stale).toBe(false);
    expect(result.current.refreshing).toBe(false);
  }
);
