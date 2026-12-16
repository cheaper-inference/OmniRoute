import { WebSocket, WebSocketServer } from "ws";
import { stampPeerIp } from "./peer-stamp.mjs";
import { writeHttpError } from "./responses-ws-proxy.mjs";

const REALTIME_PATHS = new Set(["/v1/realtime", "/api/v1/realtime"]);
const WS_KEY = /^[+/0-9A-Za-z]{22}==$/;
const MAX_MESSAGE_BYTES = 2 * 1024 * 1024;
const MAX_QUEUE_BYTES = 4 * 1024 * 1024;
const MAX_QUEUE_MESSAGES = 128;
const MAX_SESSIONS = 64;
const HANDSHAKE_TIMEOUT_MS = 15_000;
const SESSION_TIMEOUT_MS = 60 * 60_000;
const PING_INTERVAL_MS = 30_000;
const CLOSE_TIMEOUT_MS = 1_000;

const GATEWAY_HEADERS = [
  "authorization",
  "origin",
  "host",
  "x-forwarded-host",
  "x-forwarded-proto",
  "forwarded",
  "x-omniroute-peer-ip",
  "x-omniroute-via-proxy",
  "x-omniroute-client-ip",
];

function toFetchRequest(req, url, signal) {
  const copy = { headers: { ...req.headers }, socket: req.socket };
  stampPeerIp(copy);
  const headers = new Headers();
  for (const name of GATEWAY_HEADERS) {
    const value = copy.headers[name];
    if (typeof value === "string") headers.set(name, value);
  }
  return new Request(url, { headers, signal });
}

function rejectUpgrade(socket, status, code, message, headers) {
  // Gateway failures use fixed messages. Policy errors already passed the API error builder.
  writeHttpError(socket, status, JSON.stringify({ error: { code, message } }), headers);
}

function closeWebSocket(ws, code, reason) {
  if (!ws || ws.readyState === WebSocket.CLOSED) return;
  if (ws.readyState === WebSocket.CONNECTING) {
    ws.terminate();
    return;
  }
  if (ws.readyState === WebSocket.OPEN) ws.close(code, reason);
  const timer = setTimeout(() => ws.terminate(), CLOSE_TIMEOUT_MS);
  timer.unref();
  ws.once("close", () => clearTimeout(timer));
}

function relayCloseCode(code) {
  if (
    (code >= 1000 && code <= 1014 && ![1004, 1005, 1006].includes(code)) ||
    (code >= 3000 && code <= 4999)
  ) {
    return code;
  }
  return code === 1005 ? 1000 : 1011;
}

function watchLiveness(ws, stop) {
  let alive = true;
  ws.on("pong", () => {
    alive = true;
  });
  const timer = setInterval(() => {
    if (ws.readyState !== WebSocket.OPEN) return;
    if (!alive) {
      stop(1011, "Realtime peer timed out");
      return;
    }
    alive = false;
    ws.ping(undefined, undefined, (error) => {
      if (error) stop(1011, "Realtime peer disconnected");
    });
  }, PING_INTERVAL_MS);
  timer.unref();
  return timer;
}

// Keep ordered message delivery during asynchronous policy checks and bound both the
// policy queue and the ws sender queue. Count entries as well as payload bytes.
function relayMessages(source, destination, stop, inspect, observe) {
  let pendingMessages = 0;
  let pendingBytes = 0;
  let tail = Promise.resolve();

  source.on("message", (data, isBinary) => {
    try {
      observe?.(data, isBinary);
    } catch {
      stop(1011, "Realtime relay failed");
      return;
    }
    if (destination.readyState !== WebSocket.OPEN) return;
    if (++pendingMessages > MAX_QUEUE_MESSAGES || data.length + pendingBytes > MAX_QUEUE_BYTES) {
      stop(1013, "Realtime relay overloaded");
      return;
    }
    pendingBytes += data.length;
    const send = (onDispatch) => {
      onDispatch?.();
      destination.send(data, { binary: isBinary }, (error) => {
        pendingMessages--;
        pendingBytes -= data.length;
        if (error) stop(1011, "Realtime relay failed");
      });
    };
    if (!inspect) {
      send();
      return;
    }
    tail = tail
      .then(async () => {
        if (destination.readyState !== WebSocket.OPEN) return;
        const allowed = await inspect(data, isBinary);
        if (destination.readyState !== WebSocket.OPEN) return;
        if (allowed === false || typeof allowed === "string") {
          stop(
            1008,
            typeof allowed === "string" ? allowed : "Realtime session policy rejected the message"
          );
          return;
        }
        send(typeof allowed === "function" ? allowed : undefined);
      })
      .catch(() => stop(1011, "Realtime relay failed"));
  });
}

export function createRealtimeWsGateway({
  prepare = (request) => globalThis.__omniroutePrepareRealtimeSession?.(request),
  handshakeTimeoutMs = HANDSHAKE_TIMEOUT_MS,
  maxSessions = MAX_SESSIONS,
} = {}) {
  const wss = new WebSocketServer({
    noServer: true,
    clientTracking: false,
    perMessageDeflate: false,
    maxPayload: MAX_MESSAGE_BYTES,
    maxFragments: 1024,
    maxBufferedChunks: 1024,
  });
  const sessions = new Set();
  let closing = false;

  return {
    handleUpgrade(req, socket, head) {
      const scheme = process.env.OMNIROUTE_INTERNAL_SCHEME === "https" ? "https" : "http";
      const url = new URL(req.url || "/", `${scheme}://omniroute.invalid`);
      const basePath = (process.env.OMNIROUTE_BASE_PATH || "").trim().replace(/\/+$/, "");
      if (basePath && url.pathname.startsWith(basePath + "/")) {
        url.pathname = url.pathname.slice(basePath.length);
      }
      if (!REALTIME_PATHS.has(url.pathname)) return false;
      url.pathname = "/v1/realtime";

      socket.on("error", () => socket.destroy());
      if (req.headers.upgrade?.toLowerCase() !== "websocket") {
        rejectUpgrade(socket, 426, "upgrade_required", "Upgrade Required", {
          Upgrade: "websocket",
        });
        return true;
      }
      const protocol = req.headers["sec-websocket-protocol"];
      if (
        req.method !== "GET" ||
        req.headers["sec-websocket-version"] !== "13" ||
        !WS_KEY.test(req.headers["sec-websocket-key"] || "") ||
        (protocol !== undefined && protocol !== "realtime")
      ) {
        rejectUpgrade(socket, 400, "bad_websocket_handshake", "Invalid WebSocket handshake");
        return true;
      }
      if (closing || sessions.size >= maxSessions) {
        rejectUpgrade(socket, 503, "realtime_busy", "Realtime gateway is busy");
        return true;
      }

      const controller = new AbortController();
      const upstreamHandshake = new AbortController();
      const timers = [];
      let prepared;
      let upstream;
      let client;
      function stop(code, reason) {
        if (!sessions.delete(stop)) return;
        for (const timer of timers) clearTimeout(timer);
        controller.abort();
        if (!client) upstreamHandshake.abort();
        if (client) closeWebSocket(client, code, reason);
        else socket.destroy();
        closeWebSocket(upstream, code, reason);
        prepared?.close?.();
      }
      function fail(status, code, message) {
        if (controller.signal.aborted) return;
        if (client) stop(1011, "Realtime relay failed");
        else {
          rejectUpgrade(socket, status, code, message);
          stopPending();
        }
      }

      sessions.add(stop);
      // Drain the pending socket so an early FIN reaches "close". A compliant
      // client sends application messages only after the downstream 101.
      const endOnEarlyData = () => {
        if (!controller.signal.aborted) {
          fail(400, "bad_websocket_handshake", "WebSocket data arrived before the upgrade");
        }
      };
      socket.on("data", endOnEarlyData);
      const onPendingDisconnect = () => {
        if (!client) stop(1001, "Realtime client disconnected");
      };
      socket.once("end", onPendingDisconnect);
      socket.once("close", onPendingDisconnect);
      const handshakeTimer = setTimeout(() => {
        fail(504, "realtime_handshake_timeout", "Realtime handshake timed out");
      }, handshakeTimeoutMs);
      handshakeTimer.unref();
      timers.push(handshakeTimer);

      // Flush the HTTP error before destroying the upgrade socket, but cancel active
      // policy/connection work immediately and bound any half-open rejection socket.
      function stopPending() {
        controller.abort();
        upstreamHandshake.abort();
        closeWebSocket(upstream, 1001, "Realtime handshake ended");
        const timer = setTimeout(() => stop(1001, "Realtime handshake ended"), CLOSE_TIMEOUT_MS);
        timer.unref();
        timers.push(timer);
      }

      const start = async () => {
        const result = await prepare(toFetchRequest(req, url, controller.signal));
        if (controller.signal.aborted) {
          result?.close?.();
          return;
        }
        if (result instanceof Response) {
          const body = await result.text();
          if (controller.signal.aborted) return;
          const headers = {};
          for (const name of ["retry-after", "www-authenticate"]) {
            const value = result.headers.get(name);
            if (value) headers[name] = value;
          }
          writeHttpError(socket, result.status, body, headers);
          stopPending();
          return;
        }
        if (!result) {
          fail(503, "realtime_unavailable", "Realtime gateway is unavailable");
          return;
        }
        prepared = result;
        upstream = prepared.connect({
          signal: upstreamHandshake.signal,
          maxPayload: MAX_MESSAGE_BYTES,
        });
        upstream.on("error", () => {
          fail(502, "realtime_upstream_failed", "Realtime upstream connection failed");
        });
        upstream.once("close", (code) => {
          if (controller.signal.aborted) return;
          if (client) stop(relayCloseCode(code), "Realtime upstream disconnected");
          else {
            fail(502, "realtime_upstream_failed", "Realtime upstream connection failed");
          }
        });
        upstream.once("open", () => {
          if (controller.signal.aborted) return;
          try {
            // ws emits "open" before delivering frames coalesced with the upstream 101.
            // Attach both relays synchronously in this handler to preserve that first event.
            socket.off("data", endOnEarlyData);
            wss.handleUpgrade(req, socket, head, (accepted) => {
              client = accepted;
              clearTimeout(handshakeTimer);
              client.on("error", () => stop(1011, "Realtime client disconnected"));
              client.once("close", (code) =>
                stop(relayCloseCode(code), "Realtime client disconnected")
              );
              relayMessages(client, upstream, stop, prepared.inspectClientMessage);
              relayMessages(
                upstream,
                client,
                stop,
                prepared.inspectUpstreamMessage,
                prepared.observeUpstreamMessage
              );
              timers.push(watchLiveness(client, stop), watchLiveness(upstream, stop));
              const timeout = setTimeout(
                () => stop(1000, "Realtime session ended"),
                SESSION_TIMEOUT_MS
              );
              timeout.unref();
              timers.push(timeout);
            });
          } catch {
            fail(502, "realtime_upstream_failed", "Realtime upstream connection failed");
          }
        });
      };
      void start().catch(() => {
        fail(502, "realtime_upstream_failed", "Realtime upstream connection failed");
      });
      return true;
    },
    close() {
      closing = true;
      for (const stop of sessions) stop(1001, "Realtime gateway shutting down");
      wss.close();
    },
  };
}
