import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useServiceStatus } from "@/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it.each([
  [new Error("offline"), "offline"],
  [42, "42"],
  [null, "null"],
] as const)("recovers on the next service status poll after %s", async (failure, message) => {
  vi.useFakeTimers();
  const status = { tool: "9router", state: "running" };
  const fetchStatus = vi
    .fn()
    .mockRejectedValueOnce(failure)
    .mockResolvedValueOnce(Response.json(status));
  vi.stubGlobal("fetch", fetchStatus);
  const { result, unmount } = renderHook(() => useServiceStatus(status.tool));
  await act(async () => {
    await vi.advanceTimersByTimeAsync(0);
  });
  expect(result.current).toMatchObject({ error: message, isLoading: false, data: null });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(5000);
  });
  expect(result.current).toMatchObject({ error: null, isLoading: false, data: status });
  unmount();
  await vi.advanceTimersByTimeAsync(5000);
  expect(fetchStatus).toHaveBeenCalledTimes(2);
});
