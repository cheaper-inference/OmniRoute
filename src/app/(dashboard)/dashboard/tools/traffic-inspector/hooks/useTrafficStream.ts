"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { InterceptedRequest, ListFilters, WsEvent } from "@/mitm/inspector/types";
import { matchesTrafficFilter } from "@/lib/inspector/matchesTrafficFilter";
import type { FiltersState } from "./useTrafficFilters";

const WS_PATH = "/api/tools/traffic-inspector/ws";
// Fallback when the WebSocket upgrade is refused or dropped: poll the REST list the same page
// already uses for requests. The socket keeps retrying in the background; polling stops on open.
const POLL_PATH = "/api/tools/traffic-inspector/requests";
const POLL_INTERVAL_MS = 2000;
const INITIAL_BACKOFF_MS = 500;
const MAX_BACKOFF_MS = 30_000;
const BACKOFF_MULTIPLIER = 2;

export interface TrafficStreamState {
  requests: InterceptedRequest[];
  connected: boolean;
  paused: boolean;
  total: number;
  pendingCount: number;
}

export interface TrafficStreamActions {
  pause: () => void;
  resume: () => void;
  clear: () => void;
}

interface PollerDeps {
  applyFilter: (req: InterceptedRequest) => boolean;
  mountedRef: { current: boolean };
  pausedRef: { current: boolean };
  /** Id of the newest row on screen when Clear was pressed; polled rows up to it stay hidden. */
  clearedUpToRef: { current: string | null };
  setConnected: (connected: boolean) => void;
  setRequests: (requests: InterceptedRequest[]) => void;
}

// The polled list is oldest first. Rows at or before the clear boundary are the ones the user
// cleared. A boundary that is no longer in the list (the server buffer was cleared or rotated it
// out) hides nothing, so rows that arrive later are never lost.
function rowsAfterClearBoundary(
  rows: InterceptedRequest[],
  clearedUpTo: string | null
): InterceptedRequest[] {
  if (clearedUpTo === null) return rows;
  const at = rows.findIndex((row) => row.id === clearedUpTo);
  return at === -1 ? rows : rows.slice(at + 1);
}

// Detach the handlers first: a browser reports `close` of an aborted socket later, and in Strict
// Mode the hook is mounted again by then, so that late `close` would restart the polling of the
// discarded run (and a stale `open` or `message` would touch the new state).
function closeDetached(ws: WebSocket | null) {
  if (!ws) return;
  ws.onopen = null;
  ws.onmessage = null;
  ws.onerror = null;
  ws.onclose = null;
  ws.close();
}

function createPoller({
  applyFilter,
  mountedRef,
  pausedRef,
  clearedUpToRef,
  setConnected,
  setRequests,
}: PollerDeps) {
  let timer: ReturnType<typeof setInterval> | null = null;
  // Each poll takes a number; only the newest started poll may apply its reply, so an older reply
  // that arrives late is dropped.
  let started = 0;
  let applied = 0;
  // A run lasts from start() to stop(). stop() bumps the generation, so a reply that belongs to a
  // stopped run is dropped even when a later start() has set the timer again: a poll that was in
  // flight when the socket opened must not replace the newer snapshot after the socket closed.
  let generation = 0;

  const pollOnce = async () => {
    const mine = ++started;
    const run = generation;
    try {
      const res = await fetch(POLL_PATH, { credentials: "same-origin" });
      if (!res.ok || !mountedRef.current || timer === null || run !== generation) return;
      const body = (await res.json()) as { requests?: InterceptedRequest[] };
      // The reply body is read after an await: check again that this run still runs, the hook is
      // still mounted, and no newer poll has been applied.
      if (!mountedRef.current || timer === null || run !== generation || mine < applied) return;
      if (!Array.isArray(body.requests)) return;
      applied = mine;
      setConnected(true);
      if (pausedRef.current) return;
      // The list is oldest first; the socket path shows newest first.
      const visible = rowsAfterClearBoundary(body.requests, clearedUpToRef.current);
      setRequests(visible.filter(applyFilter).reverse().slice(0, 1000));
    } catch {
      // A failed poll is retried on the next tick.
    }
  };

  return {
    start() {
      if (timer) return;
      timer = setInterval(pollOnce, POLL_INTERVAL_MS);
      void pollOnce();
    },
    stop() {
      generation += 1;
      if (timer) clearInterval(timer);
      timer = null;
    },
  };
}

function bufferPausedEvent(
  event: WsEvent,
  pendingRef: { current: InterceptedRequest[] },
  setPendingCount: (count: number) => void
) {
  if (event.type === "new") {
    pendingRef.current.push(event.data);
    setPendingCount(pendingRef.current.length);
  }
  if (event.type === "update") {
    const idx = pendingRef.current.findIndex((r) => r.id === event.data.id);
    if (idx !== -1) pendingRef.current[idx] = event.data;
  }
}

export function useTrafficStream(
  filters: FiltersState | ListFilters
): [TrafficStreamState, TrafficStreamActions] {
  const [requests, setRequests] = useState<InterceptedRequest[]>([]);
  const [connected, setConnected] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  const wsRef = useRef<WebSocket | null>(null);
  const backoffRef = useRef(INITIAL_BACKOFF_MS);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(true);
  const pausedRef = useRef(false);
  const clearedUpToRef = useRef<string | null>(null);
  const requestsRef = useRef<InterceptedRequest[]>([]);
  const pendingRef = useRef<InterceptedRequest[]>([]);
  const filtersRef = useRef(filters);
  // connectRef breaks the circular dep between connect's closure and onclose
  const connectRef = useRef<() => void>(() => {});

  // Keep filtersRef in sync without triggering re-render (effect runs after render)
  useEffect(() => {
    filtersRef.current = filters;
  });

  // The rows on screen, for clear(): it must read the newest one without a dependency on `requests`.
  useEffect(() => {
    requestsRef.current = requests;
  }, [requests]);

  const applyFilter = useCallback((req: InterceptedRequest): boolean => {
    return matchesTrafficFilter(req, filtersRef.current as FiltersState);
  }, []);

  useEffect(() => {
    mountedRef.current = true;

    const poller = createPoller({
      applyFilter,
      mountedRef,
      pausedRef,
      clearedUpToRef,
      setConnected,
      setRequests,
    });

    const connect = () => {
      if (!mountedRef.current) return;
      if (wsRef.current && wsRef.current.readyState < WebSocket.CLOSING) {
        wsRef.current.close();
      }

      const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
      const url = `${proto}//${window.location.host}${WS_PATH}`;
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        if (!mountedRef.current) return;
        backoffRef.current = INITIAL_BACKOFF_MS;
        poller.stop();
        setConnected(true);
      };

      ws.onmessage = (ev: MessageEvent) => {
        if (!mountedRef.current) return;
        let event: WsEvent;
        try {
          event = JSON.parse(ev.data as string) as WsEvent;
        } catch {
          return;
        }

        if (pausedRef.current) {
          bufferPausedEvent(event, pendingRef, setPendingCount);
          return;
        }

        if (event.type === "snapshot") {
          setRequests(event.data.filter(applyFilter));
        } else if (event.type === "new") {
          if (applyFilter(event.data)) {
            setRequests((prev) => [event.data, ...prev].slice(0, 1000));
          }
        } else if (event.type === "update") {
          setRequests((prev) => prev.map((r) => (r.id === event.data.id ? event.data : r)));
        } else if (event.type === "clear") {
          setRequests([]);
        }
      };

      ws.onclose = () => {
        if (!mountedRef.current) return;
        setConnected(false);
        poller.start();
        const delay = Math.min(backoffRef.current, MAX_BACKOFF_MS);
        backoffRef.current = Math.min(backoffRef.current * BACKOFF_MULTIPLIER, MAX_BACKOFF_MS);
        reconnectTimerRef.current = setTimeout(() => {
          // Use ref so we always call the current connect version
          connectRef.current();
        }, delay);
      };

      ws.onerror = () => {
        ws.close();
      };
    };

    // Store in ref for reconnect callback
    connectRef.current = connect;
    connect();

    return () => {
      mountedRef.current = false;
      if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
      poller.stop();
      closeDetached(wsRef.current);
    };
  }, [applyFilter]);

  const pause = useCallback(() => {
    pausedRef.current = true;
    setPaused(true);
  }, []);

  const resume = useCallback(() => {
    pausedRef.current = false;
    setPaused(false);
    if (pendingRef.current.length > 0) {
      const pending = pendingRef.current.filter(applyFilter);
      pendingRef.current = [];
      setPendingCount(0);
      setRequests((prev) => [...pending, ...prev].slice(0, 1000));
    }
  }, [applyFilter]);

  const clear = useCallback(() => {
    // Polling returns the whole server list again: remember the newest row that was on screen.
    // `requests` is newest first, so that is its first entry.
    const newest = requestsRef.current[0];
    if (newest) clearedUpToRef.current = newest.id;
    setRequests([]);
    pendingRef.current = [];
    setPendingCount(0);
  }, []);

  const state: TrafficStreamState = {
    requests,
    connected,
    paused,
    total: requests.length,
    pendingCount,
  };

  return [state, { pause, resume, clear }];
}
