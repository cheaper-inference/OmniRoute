// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useImportProvidersFromFile } from "@/app/(dashboard)/dashboard/providers/components/useImportProvidersFromFile";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

async function setup() {
  const request = vi.fn<typeof fetch>();
  vi.stubGlobal("fetch", request);
  const refresh = vi.fn<() => Promise<void>>();
  const { result } = renderHook(() => useImportProvidersFromFile(refresh));
  const file = new File([], "providers.csv");
  Object.defineProperty(file, "text", { value: async () => "openai,Example,fixture" });
  await act(() => result.current.handleFile(file));
  expect(result.current.selected).toEqual(new Set([0]));
  return { request, refresh, result };
}

it.each([
  { reason: new Error("offline"), message: "offline" },
  { reason: "unexpected", message: "Import request failed" },
])("reports $message and keeps rows available after rejection", async ({ reason, message }) => {
  const { request, refresh, result } = await setup();
  request.mockRejectedValueOnce(reason);
  await act(() => result.current.handleExecute());
  expect(result.current.importing).toBe(false);
  expect(result.current.result).toEqual({ success: 0, failed: 1, total: 1, errors: [{ message }] });
  expect(result.current.selected.has(0)).toBe(true);
  expect(refresh).not.toHaveBeenCalled();
});

it("skips empty selections and preserves successful imports when refresh fails", async () => {
  const { request, refresh, result } = await setup();
  act(() => result.current.toggleAll(false));
  await act(() => result.current.handleExecute());
  expect(request).not.toHaveBeenCalled();
  act(() => result.current.toggleRow(0));
  const outcome = { success: 1, failed: 0, total: 1, errors: [] };
  request.mockResolvedValueOnce(Response.json(outcome));
  refresh.mockRejectedValueOnce(new Error("refresh failed"));
  await act(() => result.current.handleExecute());
  expect(refresh).toHaveBeenCalledTimes(1);
  expect(result.current.result).toEqual(outcome);
  expect(result.current.importing).toBe(false);
});
