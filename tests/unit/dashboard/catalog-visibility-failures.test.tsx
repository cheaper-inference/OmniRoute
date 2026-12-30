import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import type { CatalogModelRow } from "@/app/(dashboard)/dashboard/models/modelCatalogUtils";
import { useCatalogVisibility } from "@/app/(dashboard)/dashboard/models/useCatalogVisibility";

const notify = vi.hoisted(() => ({ error: vi.fn() }));
vi.mock("@/store/notificationStore", () => ({ useNotificationStore: () => notify }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  notify.error.mockClear();
});

function row(provider: string): CatalogModelRow {
  return {
    id: provider + "/model",
    provider,
    providerId: provider,
    name: "Model",
    type: "chat",
    visibility: { modality: "chat", targets: [{ provider, modelId: "model" }] },
  };
}

it("stops a partially failed batch, requests a reload and allows a later update", async () => {
  const request = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(new Response(null, { status: 204 }))
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", request);
  const reload = vi.fn();
  const { result } = renderHook(() => useCatalogVisibility(reload, "Save failed"));
  await act(async () =>
    result.current.applyVisibility([row("first"), row("second"), row("third")], true)
  );
  expect(request.mock.calls.map(([url]) => url)).toEqual([
    "/api/provider-models?provider=first",
    "/api/provider-models?provider=second",
  ]);
  expect(notify.error).toHaveBeenCalledWith("Save failed");
  expect(reload).toHaveBeenCalledOnce();
  expect(result.current.visibilityBusy).toBe(false);

  await act(async () => result.current.applyVisibility([row("third")], true));
  expect(request.mock.calls[2][0]).toBe("/api/provider-models?provider=third");
  expect(reload).toHaveBeenCalledTimes(2);
  expect(notify.error).toHaveBeenCalledOnce();
});

it("skips unchanged rows and ignores repeat saves while a patch is pending", async () => {
  const pending = Promise.withResolvers<Response>();
  const request = vi.fn<typeof fetch>().mockReturnValue(pending.promise);
  vi.stubGlobal("fetch", request);
  const reload = vi.fn();
  const { result } = renderHook(() => useCatalogVisibility(reload, "Save failed"));
  const rows = [row("demo")];
  await act(async () => result.current.applyVisibility(rows, false));
  expect(request).not.toHaveBeenCalled();
  let save: Promise<void>;
  act(() => {
    save = result.current.applyVisibility(rows, true);
  });
  expect(result.current.visibilityBusy).toBe(true);
  await act(async () => result.current.applyVisibility(rows, true));
  expect(request).toHaveBeenCalledOnce();
  expect(reload).not.toHaveBeenCalled();
  await act(async () => {
    pending.resolve(new Response(null, { status: 204 }));
    await save;
  });
  expect(reload).toHaveBeenCalledOnce();
  expect(result.current.visibilityBusy).toBe(false);
});
