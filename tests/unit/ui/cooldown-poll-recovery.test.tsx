import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useCooldownData } from "@/app/(dashboard)/dashboard/resilience/cooldowns/components/useCooldownData";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

it("pauses polling while hidden, resumes on the next visible interval and stops on unmount", async () => {
  vi.useFakeTimers();
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  const request = vi.fn<typeof fetch>(async () => Response.json({}));
  vi.stubGlobal("fetch", request);
  const { result, unmount } = renderHook(useCooldownData);
  await advance(0);
  expect(request).toHaveBeenCalledTimes(2);
  expect(result.current.connections).toEqual([]);
  const initial = result.current.receivedAt;
  hidden.mockReturnValue(true);
  await advance(30000);
  expect(request).toHaveBeenCalledTimes(2);
  expect(result.current.receivedAt).toBe(initial);
  hidden.mockReturnValue(false);
  await advance(15000);
  expect(request).toHaveBeenCalledTimes(4);
  expect(result.current.receivedAt).toBe(initial + 45000);
  unmount();
  await advance(15000);
  expect(request).toHaveBeenCalledTimes(4);
});

it("retains the last complete snapshot when rules fail and replaces both halves on recovery", async () => {
  vi.useFakeTimers();
  const request = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json({ connections: [{ id: "initial" }] }))
    .mockResolvedValueOnce(Response.json({ streamStallCooldown: { enabled: true } }))
    .mockResolvedValueOnce(Response.json({ connections: [{ id: "partial" }] }))
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json({ connections: [{ id: "updated" }] }))
    .mockResolvedValueOnce(
      Response.json({ connectionCooldown: { oauth: { baseCooldownMs: "5000" } } })
    );
  vi.stubGlobal("fetch", request);
  const { result } = renderHook(useCooldownData);
  await advance(0);
  const initial = result.current.receivedAt;
  expect(result.current.rules?.streamStallCooldown).toBe(true);
  await advance(1000);
  await act(async () => result.current.refresh());
  expect(result.current.loadError).toBe(true);
  expect(result.current.connections).toEqual([{ id: "initial" }]);
  expect(result.current.rules?.streamStallCooldown).toBe(true);
  expect(result.current.receivedAt).toBe(initial);

  await act(async () => result.current.refresh());
  expect(result.current.loadError).toBe(false);
  expect(result.current.receivedAt).toBe(initial + 1000);
  expect(result.current.connections).toEqual([{ id: "updated" }]);
  expect(result.current.rules).toEqual({
    streamStallCooldown: false,
    oauth: { baseCooldownMs: 5000, maxBackoffSteps: 0 },
    apikey: { baseCooldownMs: 0, maxBackoffSteps: 0 },
  });
});
