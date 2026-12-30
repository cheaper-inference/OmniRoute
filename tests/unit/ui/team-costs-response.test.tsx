// @vitest-environment jsdom
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useTeamCosts, useTeamList } from "@/app/(dashboard)/dashboard/costs/teams/useTeamCosts";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("reports an unknown rejection and clears it after a successful list refresh", async () => {
  const list = { teams: [], keyOptions: [] };
  const fetchList = vi
    .fn<typeof fetch>()
    .mockRejectedValueOnce("offline")
    .mockResolvedValueOnce(Response.json(list));
  vi.stubGlobal("fetch", fetchList);
  const { result } = renderHook(() => useTeamList());
  await waitFor(() => expect(result.current.listError).toBe("failed"));
  expect(result.current.list).toBeNull();

  await act(async () => {
    await result.current.refresh();
  });
  expect(result.current.listError).toBe("");
  expect(result.current.list).toEqual(list);
});

it("maps a forbidden usage response to the detail error and ends loading", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({}))
      .mockResolvedValueOnce(new Response(null, { status: 403 }))
  );
  const { result } = renderHook(() => useTeamCosts("team-1", "7d"));
  await waitFor(() => expect(result.current.detailError).toBe("forbidden"));
  expect(result.current.loading).toBe(false);
  expect(result.current.data).toBeNull();
});
