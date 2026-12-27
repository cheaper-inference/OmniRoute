import { useState } from "react";
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import type { ConnectionRowConnection } from "@/app/(dashboard)/dashboard/providers/[id]/components/connectionRowTypes";
import { useConnectionAutoSync } from "@/app/(dashboard)/dashboard/providers/[id]/hooks/useConnectionAutoSync";
import { useConnectionHealthCheck } from "@/app/(dashboard)/dashboard/providers/[id]/hooks/useConnectionHealthCheck";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function setup() {
  const request = vi.fn(async (_url: string, _init: RequestInit) => new Response());
  vi.stubGlobal("fetch", request);
  const notify = { success: vi.fn(), error: vi.fn(), info: vi.fn() };
  const refresh = vi.fn(async () => {});
  const translate = (key: string) => key;
  const { result } = renderHook(() => {
    const [rows, setRows] = useState<ConnectionRowConnection[]>([
      { id: "a", providerSpecificData: { disabledKinds: ["image"], autoSync: false } },
      { id: "b" },
    ]);
    const sync = useConnectionAutoSync(rows, setRows, notify, translate, refresh);
    const health = useConnectionHealthCheck(setRows, notify, translate);
    return { rows, sync, health };
  });
  return { request, notify, refresh, result };
}

it("merges both toggles into the latest row without changing their request bodies", async () => {
  const { request, refresh, result } = setup();
  const { rows, sync, health } = result.current;
  await act(async () => {
    await health("a", true);
    await sync("a", true);
  });
  expect(result.current.rows[0].providerSpecificData).toEqual({
    disabledKinds: ["image"],
    autoHealthCheck: true,
    autoSync: true,
  });
  expect(rows[0].providerSpecificData).toEqual({ disabledKinds: ["image"], autoSync: false });
  expect(result.current.rows[1]).toBe(rows[1]);
  expect(request.mock.calls.map(([url, init]) => [url, init.method, init.body])).toEqual([
    [
      "/api/providers/a",
      "PUT",
      JSON.stringify({ providerSpecificData: { autoHealthCheck: true } }),
    ],
    ["/api/providers/a", "PUT", JSON.stringify({ providerSpecificData: { autoSync: true } })],
    ["/api/providers/a/sync-models", "POST", undefined],
  ]);
  expect(refresh).toHaveBeenCalledTimes(1);
});

it("initializes missing settings without starting a model sync on disable", async () => {
  const { result, request, notify } = setup();
  await act(async () => {
    await result.current.sync("b", false);
  });
  expect(result.current.rows[1].providerSpecificData).toEqual({ autoSync: false });
  expect(request).toHaveBeenCalledTimes(1);
  expect(notify.info).toHaveBeenCalledWith("autoSyncDisabled");
});
