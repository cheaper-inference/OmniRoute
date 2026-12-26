// @vitest-environment jsdom
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useEngineStatus } from "@/app/(dashboard)/dashboard/memory/hooks/useEngineStatus";
import { useMemorySettings } from "@/app/(dashboard)/dashboard/memory/hooks/useMemorySettings";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("polls only the engine, recovers from errors and stops on unmount", async () => {
  vi.useFakeTimers();
  const request = vi
    .fn(async () => Response.json({ ok: true }))
    .mockResolvedValueOnce(new Response(null, { status: 503 }));
  vi.stubGlobal("fetch", request);
  const engine = renderHook(() => useEngineStatus(100));
  const settings = renderHook(() => useMemorySettings());
  await act(async () => {
    await vi.advanceTimersByTimeAsync(0);
  });
  expect(engine.result.current.isLoading).toBe(false);
  expect(engine.result.current.isError).toBe(true);
  expect(settings.result.current.settings).toEqual({ ok: true });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(100);
  });
  expect(engine.result.current.isError).toBe(false);
  expect(engine.result.current.status).toEqual({ ok: true });
  engine.unmount();
  await act(async () => {
    await vi.advanceTimersByTimeAsync(5000);
  });
  expect(request.mock.calls).toEqual([
    ["/api/memory/engine-status"],
    ["/api/settings/memory"],
    ["/api/memory/engine-status"],
  ]);
});

it("refreshes settings only after successful writes", async () => {
  const request = vi
    .fn(async () => Response.json({ enabled: true }))
    .mockResolvedValueOnce(Response.json({ enabled: false }))
    .mockResolvedValueOnce(new Response(null, { status: 500 }));
  vi.stubGlobal("fetch", request);
  const { result } = renderHook(() => useMemorySettings());
  await waitFor(() => expect(result.current.isLoading).toBe(false));
  await act(async () => {
    expect(await result.current.save({})).toBe(false);
  });
  expect(result.current.settings).toEqual({ enabled: false });
  expect(request).toHaveBeenCalledTimes(2);
  await act(async () => {
    expect(await result.current.save({})).toBe(true);
  });
  expect(request).toHaveBeenNthCalledWith(
    3,
    "/api/settings/memory",
    expect.objectContaining({ method: "PUT", body: "{}" })
  );
  expect(request).toHaveBeenNthCalledWith(4, "/api/settings/memory");
  expect(result.current.settings).toEqual({ enabled: true });
});
