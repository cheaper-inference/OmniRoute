import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useToolBatchStatuses } from "@/shared/hooks/cli/useToolBatchStatuses";
import type { ToolBatchStatusMap } from "@/shared/types/cliBatchStatus";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([new Error("offline"), "offline"])(
  "clears stale CLI statuses after a failed refresh and recovers for %s",
  async (reason) => {
    const statuses: ToolBatchStatusMap = {
      example: { detection: { installed: true, runnable: true }, config: { status: "configured" } },
    };
    const request = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json(statuses))
      .mockRejectedValueOnce(reason)
      .mockResolvedValueOnce(Response.json({}));
    vi.stubGlobal("fetch", request);
    const { result } = renderHook(() => useToolBatchStatuses());
    await waitFor(() => expect(result.current.statuses).toEqual(statuses));

    await act(async () => {
      result.current.refetch();
    });
    expect(request).toHaveBeenLastCalledWith("/api/cli-tools/all-statuses?refresh=true");
    expect(result.current).toMatchObject({ loading: false, error: "offline", statuses: null });

    await act(async () => {
      result.current.refetch();
    });
    await waitFor(() =>
      expect(result.current).toEqual({
        loading: false,
        error: null,
        statuses: {},
        refetch: expect.any(Function),
      })
    );
  }
);
