import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useSyncedModelsByProvider } from "@/app/(dashboard)/dashboard/providers/hooks/useSyncedModelsByProvider";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const catalog = { demo: [{ id: "group/current", name: "Current" }] };

it("keeps the refreshed model catalog when the initial response arrives late", async () => {
  const initial = Promise.withResolvers<Response>();
  const request = vi
    .fn<typeof fetch>()
    .mockReturnValueOnce(initial.promise)
    .mockResolvedValueOnce(Response.json(catalog));
  vi.stubGlobal("fetch", request);
  const { result } = renderHook(useSyncedModelsByProvider);
  expect(result.current.models).toEqual({});
  await act(async () => result.current.refresh());
  expect(request).toHaveBeenCalledTimes(2);
  expect(request).toHaveBeenLastCalledWith("/api/synced-available-models");
  expect(result.current.models).toEqual(catalog);

  await act(async () => {
    initial.resolve(Response.json({ demo: [{ id: "obsolete" }] }));
  });
  expect(result.current.models).toEqual(catalog);
});

it.each([
  ["HTTP failure", () => Response.json({ error: "unavailable" }, { status: 503 })],
  ["malformed JSON", () => new Response("{")],
  ["unexpected scalar", () => Response.json("offline")],
] as const)(
  "retains model search results after %s and accepts the next valid refresh",
  async (_, failure) => {
    const request = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json(catalog))
      .mockResolvedValueOnce(failure())
      .mockResolvedValueOnce(Response.json({}));
    vi.stubGlobal("fetch", request);
    const { result } = renderHook(useSyncedModelsByProvider);
    await waitFor(() => expect(result.current.models).toEqual(catalog));
    await act(async () => result.current.refresh());
    expect(request).toHaveBeenCalledTimes(2);
    expect(result.current.models).toEqual(catalog);
    await act(async () => result.current.refresh());
    expect(result.current.models).toEqual({});
  }
);
