"use client";

import { useEffect, type RefObject } from "react";
import { startVisibleCachePolling } from "@/shared/utils/visiblePolling";
import type { AppServerCacheFloors } from "./quotaObservations";

/** Re-read only server caches. Never call the live per-account or POST refresh paths. */
export function useCachedQuotaPolling<T, C = unknown>(
  readConnections: (signal?: AbortSignal) => Promise<T[] | null>,
  readLimits: (signal?: AbortSignal) => Promise<Record<string, C> | null>,
  apply: (connections: T[], caches: Record<string, C>, atDispatch?: AppServerCacheFloors) => void,
  floors?: RefObject<AppServerCacheFloors>
) {
  useEffect(() => {
    let connections: T[] | null = null;
    let nextConnectionRead = 0;
    const polling = startVisibleCachePolling(async (signal) => {
      // Quotas change during generation. The expensive account list need not be
      // re-scanned at the same cadence; retain its existing five-minute interval.
      const refreshConnections = !connections || Date.now() >= nextConnectionRead;
      const atDispatch = floors && new Map(floors.current);
      const [next, caches] = await Promise.all([
        refreshConnections ? readConnections(signal) : Promise.resolve(connections),
        readLimits(signal),
      ]);
      if (signal.aborted || !next || !caches) return;
      connections = next;
      if (refreshConnections) nextConnectionRead = Date.now() + 5 * 60_000;
      if (atDispatch) apply(next, caches, atDispatch);
      else apply(next, caches);
    }, false);
    return () => polling.dispose();
  }, [readConnections, readLimits, apply, floors]);
}
