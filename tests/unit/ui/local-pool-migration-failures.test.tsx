import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import {
  adaptLsPoolToApiSchema,
  useLocalStoragePoolMigration,
} from "@/app/(dashboard)/dashboard/costs/quota-share/hooks/useLocalStoragePoolMigration";

const key = "omniroute:quota-share:pools";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.removeItem(key);
});

it.each(["HTTP failure", "network failure"])(
  "retains the original pool list on partial migration with a %s",
  async (failure) => {
    const raw = JSON.stringify(
      ["first", "second"].map((connectionId) => ({
        connectionId,
        allocations: [{ apiKeyId: "member", percent: 100 }],
      }))
    );
    localStorage.setItem(key, raw);
    const pending = Promise.withResolvers<Response>();
    const request = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(null, { status: 201 }))
      .mockReturnValueOnce(pending.promise);
    vi.stubGlobal("fetch", request);
    const mutate = vi.fn(async () => {});
    renderHook(() => useLocalStoragePoolMigration({ pools: [], mutate }));
    expect(request).toHaveBeenCalledTimes(2);
    expect(
      request.mock.calls.map(([, init]) => JSON.parse(String(init?.body)).connectionId)
    ).toEqual(["first", "second"]);
    expect(localStorage.getItem(key)).toBe(raw);
    await act(async () => {
      if (failure === "HTTP failure") pending.resolve(new Response(null, { status: 503 }));
      else pending.reject(new Error("offline"));
    });
    expect(localStorage.getItem(key)).toBe(raw);
    expect(mutate).not.toHaveBeenCalled();
  }
);

it.each(["[]", "{}"])(
  "discards unusable legacy pool data %s without writing to the server",
  (raw) => {
    localStorage.setItem(key, raw);
    const request = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", request);
    const mutate = vi.fn(async () => {});
    renderHook(() => useLocalStoragePoolMigration({ pools: [], mutate }));
    expect(localStorage.getItem(key)).toBeNull();
    expect(request).not.toHaveBeenCalled();
    expect(mutate).not.toHaveBeenCalled();
  }
);

it("uses a short connection label and zero weight for legacy burst allocations without a percentage", () => {
  expect(
    adaptLsPoolToApiSchema({
      connectionId: "abcdefghijklmnop",
      policy: "burst",
      allocations: [{ apiKeyId: "member" }],
    })
  ).toEqual({
    connectionId: "abcdefghijklmnop",
    name: "abcdefghijkl",
    allocations: [{ apiKeyId: "member", weight: 0, policy: "burst" }],
  });
  expect(adaptLsPoolToApiSchema({})).toEqual({
    connectionId: "",
    name: "Migrated pool",
    allocations: [],
  });
});
