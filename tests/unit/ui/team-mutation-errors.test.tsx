// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useTeamMutations } from "@/app/(dashboard)/dashboard/costs/teams/useTeamMutations";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const payload = { name: "Design", description: "", maxBudgetUsd: null, budgetDuration: null };

const team = {
  ...payload,
  id: "design",
  status: "active" as const,
  budgetResetAt: null,
  createdAt: "",
  updatedAt: "",
  archivedAt: null,
};

function setup() {
  const reloadReads = vi.fn(async () => {});
  const select = vi.fn();
  const { result } = renderHook(() => useTeamMutations({ detail: undefined, reloadReads, select }));
  return { result, reloadReads, select };
}

it("keeps the form open after a non-Error rejection and clears the error on success", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn<typeof fetch>()
      .mockRejectedValueOnce("offline")
      .mockResolvedValueOnce(Response.json({ team: { id: "design" } }))
  );
  const { result, reloadReads, select } = setup();
  act(() => result.current.openForm(null));
  await act(() => result.current.save(payload));
  expect(result.current.mutationError).toBe("failed");
  expect(result.current.pending).toBe(false);
  expect(result.current.form).toEqual({ team: null });
  expect(reloadReads).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();

  await act(() => result.current.save(payload));
  expect(result.current.mutationError).toBe("");
  expect(result.current.form).toBeNull();
  expect(reloadReads).toHaveBeenCalledTimes(1);
  expect(select).toHaveBeenCalledWith("design");
});

it("retains the archive confirmation and selection on conflict", async () => {
  const request = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 409 }));
  vi.stubGlobal("fetch", request);
  const { result, reloadReads, select } = setup();
  act(() => result.current.ask({ kind: "archive", team: team }));
  await act(() => result.current.confirm());
  expect(request).toHaveBeenCalledWith(
    "/api/teams/design",
    expect.objectContaining({ method: "DELETE" })
  );
  expect(result.current.confirmation?.kind).toBe("archive");
  expect(result.current.pending).toBe(false);
  expect(result.current.mutationError).toBe("conflict");
  expect(reloadReads).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
});

it("sends the previous team on transfer and dismisses a successful confirmation", async () => {
  const request = vi.fn<typeof fetch>().mockResolvedValue(Response.json({}));
  vi.stubGlobal("fetch", request);
  const { result, reloadReads } = setup();
  act(() =>
    result.current.ask({
      kind: "transfer",
      team,
      key: { id: "key-1", name: null, teamId: "old", teamName: null },
    })
  );
  await act(() => result.current.confirm());
  expect(request).toHaveBeenCalledWith(
    "/api/teams/design/members",
    expect.objectContaining({
      method: "PUT",
      body: JSON.stringify({ apiKeyId: "key-1", expectedTeamId: "old" }),
    })
  );
  expect(result.current.confirmation).toBeNull();
  expect(reloadReads).toHaveBeenCalledTimes(1);
});
