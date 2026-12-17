// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import {
  acceptQuotaObservation,
  selectQuotaReadings,
  type AppServerCacheFloors,
} from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaObservations";
import { useCachedQuotaPolling } from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/useCachedQuotaPolling";

const first = "2026-12-14T00:01:00.000Z";
const manual = "2026-12-14T00:02:00.000Z";
const newer = "2026-12-14T00:03:00.000Z";
const reading = (remainingPercentage: number, fetchedAt: string) => ({
  fetchedAt,
  quotas: { weekly: { remainingPercentage } },
});
const connections = [
  { id: "acp", provider: "agy-acp" },
  { id: "hermes", provider: "google-ai-ultra-hermes" },
];
type Caches = Record<string, ReturnType<typeof reading>>;

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

async function startPoll() {
  vi.useFakeTimers();
  vi.spyOn(document, "visibilityState", "get").mockReturnValue("visible");
  const floors: AppServerCacheFloors = new Map();
  selectQuotaReadings(floors, connections, { acp: reading(10, first), hermes: reading(20, first) });
  const pending = Promise.withResolvers<Caches>();
  const readLimits = vi.fn(() => pending.promise);
  const apply =
    vi.fn<(list: typeof connections, caches: Caches, atDispatch?: AppServerCacheFloors) => void>();
  const readConnections = async () => connections;
  const ref = { current: floors };
  renderHook(() => useCachedQuotaPolling(readConnections, readLimits, apply, ref));
  await act(async () => {
    await vi.advanceTimersByTimeAsync(5000);
  });
  expect(readLimits).toHaveBeenCalledOnce();
  return {
    floors,
    finish: async (caches: Caches) => {
      await act(async () => pending.resolve(caches));
      expect(apply).toHaveBeenCalledOnce();
      const [list, values, atDispatch] = apply.mock.calls[0];
      return selectQuotaReadings(floors, list, values, atDispatch);
    },
  };
}

it.each(["missing", "tied"])(
  "keeps a manual balance across a %s result while accepting a newer sibling",
  async (kind) => {
    const { floors, finish } = await startPoll();
    acceptQuotaObservation(floors, "acp", "agy-acp", reading(40, manual));
    acceptQuotaObservation(floors, "hermes", "google-ai-ultra-hermes", reading(50, manual));
    const hermes = reading(90, newer);
    const result = await finish(
      kind === "missing" ? { hermes } : { acp: reading(5, manual), hermes }
    );
    expect(result.retained).toEqual(["acp"]);
    expect(result.accepted).toEqual([{ ...connections[1], cached: hermes }]);
    expect(selectQuotaReadings(floors, connections, {}, new Map(floors)).retained).toEqual([]);
  }
);

it("does not restore a profile cleared by a refresh while a GET was pending", async () => {
  const { floors, finish } = await startPoll();
  selectQuotaReadings(floors, connections, {}, new Map(floors));
  const result = await finish({ acp: reading(10, first) });
  expect(result.accepted).toEqual([]);
  expect(floors.has("acp")).toBe(false);
});
