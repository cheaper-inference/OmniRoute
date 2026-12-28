// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { usePoolsUsageAggregate } from "../../../src/app/(dashboard)/dashboard/costs/quota-share/hooks/usePoolsUsageAggregate";

const pools = ["failed", "missing", "partial", "full"].map((id) => ({
  id,
  name: id,
  connectionId: id,
  createdAt: "2026-01-01T00:00:00Z",
  allocations: [],
  borrowMode: "saturation" as const,
}));

function Summary() {
  const state = usePoolsUsageAggregate(pools);
  return <output>{JSON.stringify(state)}</output>;
}

it("averages valid dimensions across partial responses and counts borrowing even without a limit", async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce({ ok: false })
    .mockResolvedValueOnce({ ok: true, json: async () => ({}) })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        usage: {
          dimensions: [
            { limit: 0, perKey: [{ borrowing: true }] },
            { limit: 20, consumedTotal: 5 },
            { limit: 10, consumedTotal: 15, perKey: [{ borrowing: false }] },
          ],
        },
      }),
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        usage: { dimensions: [{ limit: 4, consumedTotal: 2, perKey: [{ borrowing: true }] }] },
      }),
    });
  vi.stubGlobal("fetch", fetchMock);
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  const root = createRoot(container);
  try {
    await act(async () => {
      root.render(<Summary />);
    });
    expect(fetchMock).toHaveBeenCalledTimes(4);
    expect(JSON.parse(container.textContent ?? "")).toEqual({
      avgUtilizationPercent: 75,
      borrowingKeyCount: 2,
      loading: false,
      error: null,
    });
  } finally {
    act(() => root.unmount());
    vi.unstubAllGlobals();
  }
});
