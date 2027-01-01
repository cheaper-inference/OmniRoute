// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useReorderByAvailability } from "@/app/(dashboard)/dashboard/providers/[id]/hooks/useReorderByAvailability";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function setup() {
  const failed = { id: "failed", testStatus: "error", priority: 1 };
  const active = { id: "active", testStatus: "active", priority: 2 };
  const last = { id: "last", testStatus: "error", priority: 3 };
  const connections = [failed, active, last];
  const setConnections = vi.fn();
  const fetchConnections = vi.fn(async () => {});
  const error = vi.fn();
  const request = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", request);
  const { result } = renderHook(() =>
    useReorderByAvailability({
      connections,
      setConnections,
      fetchConnections,
      notify: { error },
      t: (key) => key,
    })
  );
  return { request, fetchConnections, error, setConnections, result, active, failed, last };
}
it("keeps unavailable rows stable and persists only changed one-based priorities", async () => {
  const { request, fetchConnections, setConnections, result, active, failed, last } = setup();
  await act(() => result.current.handleReorderByAvailability());
  expect(setConnections).toHaveBeenCalledWith([active, failed, last]);
  expect(request.mock.calls).toEqual([
    ["/api/providers/active", expect.objectContaining({ method: "PUT", body: '{"priority":1}' })],
    ["/api/providers/failed", expect.objectContaining({ method: "PUT", body: '{"priority":2}' })],
  ]);
  expect(fetchConnections).toHaveBeenCalledOnce();
});
it("refreshes persisted state after a partial failure and clears the busy flag", async () => {
  const { request, fetchConnections, error, result } = setup();
  vi.spyOn(console, "log").mockImplementation(() => {});
  request.mockResolvedValueOnce({ ok: true }).mockResolvedValueOnce({ ok: false, status: 409 });
  await act(() => result.current.handleReorderByAvailability());
  expect(error).toHaveBeenCalledWith("reorderByAvailabilityError");
  expect(fetchConnections).toHaveBeenCalledOnce();
  expect(result.current.reorderingByAvailability).toBe(false);
});
