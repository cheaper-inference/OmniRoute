import { cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { usePools } from "@/app/(dashboard)/dashboard/costs/quota-share/hooks/usePools";
import { usePoolUsage } from "@/app/(dashboard)/dashboard/costs/quota-share/hooks/usePoolUsage";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  [new Error("offline"), "offline"],
  ["offline", "Failed to load pools"],
] as const)("pool list reports %s", async (failure, expected) => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(failure));
  const { result } = renderHook(() => usePools());
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.error).toBe(expected);
  expect(result.current.pools).toEqual([]);
});

it.each([
  [new Error("offline"), "offline"],
  ["offline", "Failed to load usage"],
] as const)("pool usage reports %s", async (failure, expected) => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(failure));
  const { result } = renderHook(() => usePoolUsage("example"));
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.error).toBe(expected);
  expect(result.current.usage).toBeNull();
});
