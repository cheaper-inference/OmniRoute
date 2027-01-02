// @vitest-environment jsdom
/**
 * The Traffic Inspector stream used a WebSocket only. When the server cannot upgrade (the ws route
 * answers 500, or a proxy drops the upgrade) the hook only retried the socket, so the page stayed
 * empty and "offline" for good. It must fall back to polling the REST list endpoint.
 */
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  useTrafficStream,
  type TrafficStreamActions,
  type TrafficStreamState,
} from "../../../src/app/(dashboard)/dashboard/tools/traffic-inspector/hooks/useTrafficStream";

const roots: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];
const sockets: FakeWebSocket[] = [];
let latestActions: TrafficStreamActions | null = null;

// A WebSocket whose upgrade is refused: it closes without ever opening.
class FakeWebSocket {
  static CONNECTING = 0;
  static OPEN = 1;
  static CLOSING = 2;
  static CLOSED = 3;
  readyState = FakeWebSocket.CONNECTING;
  onopen: (() => void) | null = null;
  onmessage: ((ev: { data: string }) => void) | null = null;
  onclose: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(public url: string) {
    sockets.push(this);
    queueMicrotask(() => this.refuse());
  }
  refuse() {
    // A refused upgrade: the browser fires `error`, then `close` once.
    this.onerror?.();
    this.close();
  }
  open() {
    this.readyState = FakeWebSocket.OPEN;
    this.onopen?.();
  }
  close() {
    if (this.readyState === FakeWebSocket.CLOSED) return; // a real socket closes once
    this.readyState = FakeWebSocket.CLOSED;
    this.onclose?.();
  }
}

// A socket whose close() reports `close` later, like a browser that aborts a CONNECTING socket.
class LateCloseWebSocket extends FakeWebSocket {
  refuse() {}
  close() {
    if (this.readyState === FakeWebSocket.CLOSED) return;
    this.readyState = FakeWebSocket.CLOSED;
    queueMicrotask(() => this.onclose?.());
  }
}

// Tests below replace `refuse` with a no-op; afterEach puts the original back.
const originalRefuse = FakeWebSocket.prototype.refuse;

const REQ = (id: string) => ({
  id,
  source: "http-proxy",
  timestamp: "2026-11-09T10:00:00.000Z",
  method: "POST",
  host: "api.example.test",
  path: "/v1/chat/completions",
  requestHeaders: {},
  requestBody: null,
  requestSize: 0,
  responseHeaders: {},
  responseBody: null,
  responseSize: 0,
  status: 200,
  detectedKind: "llm",
});

function mountHook() {
  let latest: TrafficStreamState | null = null;
  function Wrapper() {
    const [state, actions] = useTrafficStream({ profile: "all" });
    React.useEffect(() => {
      latest = state;
      latestActions = actions;
    });
    return null;
  }
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  act(() => root.render(<Wrapper />));
  roots.push({ root, el });
  return () => latest as TrafficStreamState;
}

async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  sockets.length = 0;
  vi.useFakeTimers();
  vi.stubGlobal("WebSocket", FakeWebSocket);
});

afterEach(() => {
  for (const { root, el } of roots.splice(0)) {
    act(() => root.unmount());
    el.remove();
  }
  vi.useRealTimers();
  vi.unstubAllGlobals();
  FakeWebSocket.prototype.refuse = originalRefuse;
});

describe("useTrafficStream polling fallback", () => {
  it("polls the REST list when the WebSocket never opens, and shows the rows as connected", async () => {
    const fetchMock = vi.fn(async () =>
      Response.json({ requests: [REQ("a"), REQ("b")], total: 2 })
    );
    vi.stubGlobal("fetch", fetchMock);

    const state = mountHook();
    await advance(5000);

    expect(fetchMock).toHaveBeenCalled();
    expect(String(fetchMock.mock.calls[0][0])).toContain("/api/tools/traffic-inspector/requests");
    expect(state().requests.map((r) => r.id)).toEqual(["b", "a"]); // newest first
    expect(state().connected).toBe(true);
  });

  it("stops polling once a WebSocket opens", async () => {
    const fetchMock = vi.fn(async () => Response.json({ requests: [REQ("a")], total: 1 }));
    vi.stubGlobal("fetch", fetchMock);

    mountHook();
    await advance(5000);
    const callsWhilePolling = fetchMock.mock.calls.length;
    expect(callsWhilePolling).toBeGreaterThan(0);

    // The next reconnect attempt succeeds.
    FakeWebSocket.prototype.refuse = function () {};
    await advance(35_000);
    const live = sockets[sockets.length - 1];
    await act(async () => live.open());
    const callsAtOpen = fetchMock.mock.calls.length;
    await advance(10_000);

    expect(fetchMock.mock.calls.length).toBe(callsAtOpen);
  });

  it("does not poll while the WebSocket works", async () => {
    FakeWebSocket.prototype.refuse = function () {};
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    mountHook();
    await act(async () => sockets[0].open());
    await advance(10_000);

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("drops a poll reply that is still being read when the WebSocket snapshot arrives", async () => {
    // The poll's response headers have arrived, but its JSON body is still being read when the
    // socket opens and sends its snapshot. The old guard ran before this second await.
    let releaseBody: (() => void) | null = null;
    const fetchMock = vi.fn(async () => {
      const response = Response.json({ requests: [REQ("old-1"), REQ("old-2")], total: 2 });
      const original = response.json.bind(response);
      response.json = () =>
        new Promise((resolve) => {
          releaseBody = () => resolve(original());
        });
      return response;
    });
    vi.stubGlobal("fetch", fetchMock);

    const state = mountHook();
    await advance(100); // the socket was refused: the poller started and its first body read is pending
    expect(releaseBody).not.toBeNull();

    // The next reconnect attempt succeeds and the socket sends its snapshot.
    FakeWebSocket.prototype.refuse = function () {};
    await advance(35_000);
    const live = sockets[sockets.length - 1];
    await act(async () => live.open());
    await act(async () =>
      live.onmessage?.({ data: JSON.stringify({ type: "snapshot", data: [REQ("live")] }) })
    );
    expect(state().requests.map((r) => r.id)).toEqual(["live"]);

    // The late REST reply must not overwrite the snapshot that just arrived.
    await act(async () => {
      releaseBody?.();
      await vi.advanceTimersByTimeAsync(10);
    });
    expect(state().requests.map((r) => r.id)).toEqual(["live"]);
  });

  it("drops the result of an older poll when a newer poll has already been applied", async () => {
    let call = 0;
    const releases: Array<() => void> = [];
    const fetchMock = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          const n = ++call;
          releases.push(() =>
            resolve(
              Response.json({ requests: [REQ(n === 1 ? "first-poll" : "second-poll")], total: 1 })
            )
          );
        })
    );
    vi.stubGlobal("fetch", fetchMock);

    const state = mountHook();
    await advance(5000); // two polls are in flight: the immediate one and the one after the interval
    expect(releases.length).toBeGreaterThanOrEqual(2);

    // The newer poll answers first, then the older one arrives late.
    await act(async () => {
      releases[1]();
      await vi.advanceTimersByTimeAsync(10);
    });
    expect(state().requests.map((r) => r.id)).toEqual(["second-poll"]);
    await act(async () => {
      releases[0]();
      await vi.advanceTimersByTimeAsync(10);
    });
    expect(state().requests.map((r) => r.id)).toEqual(["second-poll"]);
  });

  it("does not update state when the hook unmounts while a poll reply is parsing", async () => {
    let releaseJson: (() => void) | null = null;
    const fetchMock = vi.fn(async () => {
      const response = Response.json({ requests: [REQ("a")], total: 1 });
      const original = response.json.bind(response);
      response.json = () =>
        new Promise((resolve) => {
          releaseJson = () => resolve(original());
        });
      return response;
    });
    vi.stubGlobal("fetch", fetchMock);
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});

    const state = mountHook();
    await advance(100);
    expect(releaseJson).not.toBeNull();
    const { root, el } = roots.pop()!;
    act(() => root.unmount());
    el.remove();
    await act(async () => {
      releaseJson?.();
      await vi.advanceTimersByTimeAsync(10);
    });
    expect(state().requests).toEqual([]);
    errors.mockRestore();
  });
  it("keeps a cleared list cleared while polling: rows at or before the newest cleared row stay out", async () => {
    // The server list is oldest first: a, b. The user clears; the next poll returns the same two
    // rows plus a newer one (c). Only c may come back.
    let rows = [REQ("a"), REQ("b")];
    const fetchMock = vi.fn(async () => Response.json({ requests: rows, total: rows.length }));
    vi.stubGlobal("fetch", fetchMock);

    const state = mountHook();
    await advance(100);
    expect(state().requests.map((r) => r.id)).toEqual(["b", "a"]);

    await act(async () => latestActions?.clear());
    expect(state().requests).toEqual([]);

    await advance(5000); // two more polls, both still list a and b
    expect(state().requests).toEqual([]);

    rows = [REQ("a"), REQ("b"), REQ("c")];
    await advance(2100);
    expect(state().requests.map((r) => r.id)).toEqual(["c"]);
  });

  it("clear on an empty list does not hide the rows that arrive later", async () => {
    let rows: ReturnType<typeof REQ>[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({ requests: rows, total: rows.length }))
    );

    const state = mountHook();
    await advance(100);
    await act(async () => latestActions?.clear());

    rows = [REQ("x"), REQ("y")];
    await advance(2100);
    expect(state().requests.map((r) => r.id)).toEqual(["y", "x"]);
  });

  it("a poll that was already in flight at Clear does not bring the cleared rows back", async () => {
    // The reply is read after Clear was pressed: it still holds a and b.
    const releases: Array<() => void> = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(
        () =>
          new Promise<Response>((resolve) => {
            releases.push(() =>
              resolve(Response.json({ requests: [REQ("a"), REQ("b")], total: 2 }))
            );
          })
      )
    );

    const state = mountHook();
    await advance(100);
    expect(releases.length).toBe(1);
    // Rows from an earlier poll are on screen, then Clear is pressed with a poll in flight.
    await act(async () => {
      releases[0]();
      await vi.advanceTimersByTimeAsync(10);
    });
    expect(state().requests.map((r) => r.id)).toEqual(["b", "a"]);
    await advance(2000); // the next poll starts and waits
    await act(async () => latestActions?.clear());
    await act(async () => {
      releases[releases.length - 1]();
      await vi.advanceTimersByTimeAsync(10);
    });
    expect(state().requests).toEqual([]);
  });

  // The order that matters: a poll is in flight, the socket opens (stop) and sends its snapshot,
  // then the socket closes (start: a new run, whose own poll is still pending). The old run's reply
  // arrives now: it must not replace the snapshot.
  async function openSnapshotThenClose(state: () => TrafficStreamState) {
    FakeWebSocket.prototype.refuse = function () {};
    await advance(35_000);
    const live = sockets[sockets.length - 1];
    await act(async () => live.open());
    await act(async () =>
      live.onmessage?.({ data: JSON.stringify({ type: "snapshot", data: [REQ("snapshot")] }) })
    );
    expect(state().requests.map((r) => r.id)).toEqual(["snapshot"]);
    await act(async () => live.close());
    await advance(100); // the new run starts and its first poll is pending
  }

  it("drops the reply of a stopped run when the socket opened and closed again (headers pending)", async () => {
    const releases: Array<() => void> = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(
        () =>
          new Promise<Response>((resolve) => {
            const n = releases.length + 1;
            releases.push(() => resolve(Response.json({ requests: [REQ(`poll-${n}`)], total: 1 })));
          })
      )
    );

    const state = mountHook();
    await advance(100); // run 1: its first poll is pending
    expect(releases.length).toBe(1);
    await openSnapshotThenClose(state);
    expect(releases.length).toBeGreaterThanOrEqual(2); // run 2 polls and waits

    await act(async () => {
      releases[0](); // the reply of the stopped run
      await vi.advanceTimersByTimeAsync(10);
    });
    expect(state().requests.map((r) => r.id)).toEqual(["snapshot"]);
  });

  it("drops the reply of a stopped run also when its body is read after the second await", async () => {
    let releaseBody: (() => void) | null = null;
    let call = 0;
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        const n = ++call;
        const response = Response.json({ requests: [REQ(`poll-${n}`)], total: 1 });
        if (n !== 1) return new Promise<Response>(() => {}); // later polls never answer
        const original = response.json.bind(response);
        response.json = () =>
          new Promise((resolve) => {
            releaseBody = () => resolve(original());
          });
        return response;
      })
    );

    const state = mountHook();
    await advance(100);
    expect(releaseBody).not.toBeNull();
    await openSnapshotThenClose(state);

    await act(async () => {
      releaseBody?.();
      await vi.advanceTimersByTimeAsync(10);
    });
    expect(state().requests.map((r) => r.id)).toEqual(["snapshot"]);
  });

  it("does not keep polling after unmount when React remounts the hook (Strict Mode)", async () => {
    // Strict Mode runs the effect, its cleanup and the effect again. The first socket is closed by
    // the cleanup while the hook is mounted again, and its `close` arrives afterwards: it must not
    // start the polling of the discarded first run.
    vi.stubGlobal("WebSocket", LateCloseWebSocket);
    const fetchMock = vi.fn(async () => Response.json({ requests: [REQ("a")], total: 1 }));
    vi.stubGlobal("fetch", fetchMock);

    function Wrapper() {
      useTrafficStream({ profile: "all" });
      return null;
    }
    const el = document.createElement("div");
    document.body.appendChild(el);
    const root = createRoot(el);
    act(() =>
      root.render(
        <React.StrictMode>
          <Wrapper />
        </React.StrictMode>
      )
    );
    roots.push({ root, el });
    await advance(100);

    act(() => root.unmount());
    roots.pop();
    el.remove();
    const callsAtUnmount = fetchMock.mock.calls.length;
    await advance(10_000);

    expect(fetchMock.mock.calls.length).toBe(callsAtUnmount);
  });
});

it("updates buffered rows while paused and shows each of them once after resuming", () => {
  FakeWebSocket.prototype.refuse = () => {};
  const state = mountHook();
  const socket = sockets[0];
  const send = (event: unknown) => socket.onmessage?.({ data: JSON.stringify(event) });
  act(() => {
    socket.open();
    send({ type: "snapshot", data: [REQ("visible")] });
    latestActions!.pause();
    send({ type: "new", data: REQ("first") });
    send({ type: "new", data: REQ("second") });
    send({ type: "update", data: { ...REQ("first"), status: 201 } });
    send({ type: "update", data: { ...REQ("visible"), status: 404 } });
    send({ type: "clear" });
    send({ type: "snapshot", data: [] });
  });
  expect(state().pendingCount).toBe(2);
  expect(state().requests).toEqual([REQ("visible")]);
  act(() => latestActions!.resume());
  expect(state().pendingCount).toBe(0);
  const resumed = state().requests;
  expect(resumed.map(({ id }) => id).sort()).toEqual(["first", "second", "visible"]);
  expect(resumed).toContainEqual({ ...REQ("first"), status: 201 });
  expect(resumed).toContainEqual(REQ("second"));
});
