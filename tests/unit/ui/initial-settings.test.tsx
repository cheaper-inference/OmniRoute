// @vitest-environment jsdom
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useInitialSettings } from "@/app/(dashboard)/dashboard/settings/components/useInitialSettings";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("loads once even when the caller rerenders", async () => {
  const apply = vi.fn();
  const request = vi.fn(async () => Response.json({ mode: "default" }));
  vi.stubGlobal("fetch", request);
  const { result, rerender } = renderHook(() => useInitialSettings((data) => apply(data)));
  expect(result.current).toBe(true);
  rerender();
  await waitFor(() => expect(result.current).toBe(false));
  expect(request.mock.calls).toEqual([["/api/settings"]]);
  expect(apply.mock.calls).toEqual([[{ mode: "default" }]]);
});

it("leaves defaults intact after a failed request", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  const apply = vi.fn();
  const { result } = renderHook(() => useInitialSettings(apply));
  await waitFor(() => expect(result.current).toBe(false));
  expect(apply).not.toHaveBeenCalled();
});

it("ignores settings received after unmount", async () => {
  const apply = vi.fn();
  const pending = Promise.withResolvers<Response>();
  vi.stubGlobal("fetch", () => pending.promise);
  const { unmount } = renderHook(() => useInitialSettings(apply));
  unmount();
  await act(async () => {
    pending.resolve(Response.json({}));
    await pending.promise;
  });
  expect(apply).not.toHaveBeenCalled();
});
