// @vitest-environment jsdom
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, it, expect, vi } from "vitest";
import { useQuotaVisibility } from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/useQuotaVisibility";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
const scope = { provider: "example", connectionId: "first" };
const original = { example: { hidden: ["legacy"] }, second: { hidden: ["other"] } };
async function setup(ok: boolean) {
  const error = vi.fn();
  const patches: unknown[] = [];
  vi.stubGlobal("fetch", async (_path: string, init?: RequestInit) => {
    if (init?.method === "PATCH") {
      patches.push(JSON.parse(String(init.body)));
      return Response.json({}, { status: ok ? 200 : 500 });
    }
    return Response.json({ quotaVisibility: original });
  });
  const { result } = renderHook(() => useQuotaVisibility((key) => key, { error }));
  await waitFor(() => expect(result.current.quotaVisibility).toEqual(original));
  return { result, patches, error };
}
it("seeds the account from legacy settings, prefers model keys and shows rows by name", async () => {
  const { result, patches } = await setup(true);
  act(() => result.current.handleHideQuota(scope, { name: "Label", modelKey: " model " }));
  act(() => result.current.handleShowQuota(scope, { name: "legacy" }));
  expect(patches).toEqual([
    { quotaVisibility: { ...original, first: { hidden: ["legacy", "model"] } } },
    { quotaVisibility: { ...original, first: { hidden: ["model"] } } },
  ]);
});
it("ignores blank identifiers and rolls back a failed update", async () => {
  const { result, patches, error } = await setup(false);
  act(() => result.current.handleHideQuota(scope, { name: " " }));
  expect(patches).toHaveLength(0);
  await act(async () => {
    result.current.handleHideQuota(scope, { name: "daily" });
  });
  expect(error).toHaveBeenCalledWith("quotaVisibilityUpdateFailed");
  expect(result.current.quotaVisibility).toEqual(original);
});
