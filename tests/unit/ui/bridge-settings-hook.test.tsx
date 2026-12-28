// @vitest-environment jsdom
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useBridgeSettings } from "@/app/(dashboard)/dashboard/settings/components/modalityBridge/useBridgeSettings";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function fromApi(data: Record<string, unknown>) {
  return { enabled: data.enabled === true, limit: 3 };
}

it("keeps local edits while merging only successful bridge updates", async () => {
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json({ enabled: true }))
    .mockResolvedValueOnce(new Response(null, { status: 500 }))
    .mockResolvedValueOnce(new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", fetchMock);
  const { result } = renderHook(() => useBridgeSettings(fromApi, "update failed"));
  await waitFor(() => expect(result.current.settings?.enabled).toBe(true));
  act(() => result.current.setLocal({ limit: 5 }));
  await act(() => result.current.update({ enabled: false }));
  expect(result.current.settings).toEqual({ enabled: true, limit: 5 });
  await act(() => result.current.update({ enabled: false }));
  expect(result.current.settings).toEqual({ enabled: false, limit: 5 });
});

it("uses the supplied defaults when settings cannot load", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  const { result } = renderHook(() => useBridgeSettings(fromApi, "update failed"));
  await waitFor(() => expect(result.current.settings).toEqual(fromApi({})));
});
