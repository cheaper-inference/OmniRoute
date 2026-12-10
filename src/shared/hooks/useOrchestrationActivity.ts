"use client";

import { useEffect, useState } from "react";
import type { OrchestrationActivitySnapshot } from "@omniroute/open-sse/services/orchestrationActivityTypes.ts";

const CHECK_INTERVAL_MS = 2_000;
const MAX_RETRY_MS = 30_000;
const FETCH_TIMEOUT_MS = 7_500;
const UNAVAILABLE_STATUS = new Set([401, 403, 404]);

type ActivityState = {
  snapshot?: OrchestrationActivitySnapshot;
  status: "loading" | "current" | "paused" | "disconnected" | "unavailable";
};

function shouldPoll(snapshot: OrchestrationActivitySnapshot, cursor?: string): boolean {
  return !cursor && (snapshot.scope.state === "active" || (snapshot.scope.activeLeases ?? 0) > 0);
}

export function useOrchestrationActivity(requestId: string, cursor?: string): ActivityState {
  const [state, setState] = useState<ActivityState>({ status: "loading" });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let inFlight: AbortController | undefined;
    let retryMs = CHECK_INTERVAL_MS;
    let expired = false;
    let disposed = false;
    const endpoint = `/api/usage/orchestration-activity/${encodeURIComponent(requestId)}`;
    const url = cursor ? `${endpoint}?${new URLSearchParams({ cursor })}` : endpoint;

    function stop() {
      clearTimeout(timer);
      inFlight?.abort();
      inFlight = undefined;
    }

    function schedule(delay: number) {
      if (!disposed && !document.hidden) timer = setTimeout(() => void refresh(), delay);
    }

    async function refresh() {
      if (document.hidden || inFlight || expired || disposed) return;
      const controller = new AbortController();
      inFlight = controller;
      try {
        const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(FETCH_TIMEOUT_MS)]);
        const response = await fetch(url, { cache: "no-store", signal });
        if (controller.signal.aborted) return;
        if (UNAVAILABLE_STATUS.has(response.status)) {
          expired = true;
          setState({ status: "unavailable" });
          return;
        }
        if (!response.ok) throw new Error("Activity could not be loaded.");
        const snapshot = (await response.json()) as OrchestrationActivitySnapshot;
        if (controller.signal.aborted) return;
        setState({ snapshot, status: "current" });
        retryMs = CHECK_INTERVAL_MS;
        if (shouldPoll(snapshot, cursor)) {
          schedule(CHECK_INTERVAL_MS);
        }
      } catch {
        if (controller.signal.aborted) return;
        setState((current) => ({ ...current, status: "disconnected" }));
        retryMs = Math.min(MAX_RETRY_MS, retryMs * 2);
        schedule(retryMs);
      } finally {
        if (inFlight === controller) inFlight = undefined;
      }
    }

    function onVisibility() {
      stop();
      if (expired) return;
      setState((current) => ({ ...current, status: "paused" }));
      if (!document.hidden) void refresh();
    }

    document.addEventListener("visibilitychange", onVisibility);
    if (!document.hidden) void refresh();
    return () => {
      disposed = true;
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [requestId, cursor]);

  return state;
}
