import { WebSocket, WebSocketServer } from "ws";
import { stampPeerIp } from "./peer-stamp.mjs";
import { writeHttpError } from "./responses-ws-proxy.mjs";

const CONTROL_PATH = /^\/(?:api\/)?v1\/realtime\/calls\/([A-Za-z0-9_-]{43})\/control$/;
const WS_KEY = /^[+/0-9A-Za-z]{22}==$/;
const MAX_PAYLOAD_BYTES = 64 * 1024;
const MAX_BUFFERED_BYTES = 2 * MAX_PAYLOAD_BYTES;
const MAX_PENDING_FRAMES = 8;
const MAX_CONNECTIONS = 64;
const HANDSHAKE_TIMEOUT_MS = 10_000;
const HEARTBEAT_INTERVAL_MS = 30_000;
const CLOSE_TIMEOUT_MS = 1_000;

function writeRejection(socket, status, body, headers) {
  writeHttpError(socket, status, body, { "Cache-Control": "no-store", ...headers });
  const timer = setTimeout(() => socket.destroy(), CLOSE_TIMEOUT_MS);
  timer.unref();
  socket.once("close", () => clearTimeout(timer));
}

function reject(socket, status, code, message, headers) {
  writeRejection(socket, status, JSON.stringify({ error: { code, message } }), headers);
}

function controlRequest(req, handle, signal) {
  const copy = { headers: { ...req.headers }, socket: req.socket };
  stampPeerIp(copy);
  const headers = new Headers();
  for (const name of [
    "authorization",
    "x-omniroute-peer-ip",
    "x-omniroute-via-proxy",
    "x-omniroute-client-ip",
  ]) {
    const value = copy.headers[name];
    if (typeof value === "string") headers.set(name, value);
  }
  return new Request(`http://omniroute.invalid/v1/realtime/calls/${handle}/control`, {
    headers,
    signal,
  });
}

function bindController(ws, stop, controller, check, heartbeatIntervalMs) {
  let alive = true;
  let pending = 0;
  let pendingBytes = 0;
  let tail = Promise.resolve();
  let checking;
  function currentlyAuthorized() {
    checking ??= Promise.resolve()
      .then(check)
      .finally(() => {
        checking = undefined;
      });
    return checking;
  }
  ws.on("pong", () => {
    alive = true;
  });
  ws.on("message", (data, isBinary) => {
    if (ws.readyState !== WebSocket.OPEN) return;
    if (isBinary) return stop(1003, "JSON text required");
    if (++pending > MAX_PENDING_FRAMES || (pendingBytes += data.length) > MAX_BUFFERED_BYTES) {
      return stop(1013, "Control message queue is full");
    }
    let event;
    try {
      event = JSON.parse(data.toString());
    } catch {
      stop(1007, "Invalid control message");
      return;
    }
    tail = tail
      .then(async () => {
        if (ws.readyState !== WebSocket.OPEN) return;
        if (!(await currentlyAuthorized())) return stop(1008, "Control authorization ended");
        if (ws.readyState === WebSocket.OPEN) await controller.submit(event);
      })
      .catch(() => stop(1011, "Control message failed"))
      .finally(() => {
        pending--;
        pendingBytes -= data.length;
      });
  });
  const heartbeat = setInterval(() => {
    if (ws.readyState !== WebSocket.OPEN) return;
    if (!alive) return stop(1001, "Controller disconnected");
    alive = false;
    ws.ping(undefined, undefined, (error) => {
      if (error) stop(1001, "Controller disconnected");
    });
    void currentlyAuthorized()
      .then((allowed) => {
        if (!allowed) stop(1008, "Control authorization ended");
      })
      .catch(() => stop(1011, "Control authorization failed"));
  }, heartbeatIntervalMs);
  heartbeat.unref();
  ws.once("close", () => clearInterval(heartbeat));
}

export function createCodexAgentControlWs({
  prepare = (request, handle) => globalThis.__omniroutePrepareCodexAgentControl?.(request, handle),
  handshakeTimeoutMs = HANDSHAKE_TIMEOUT_MS,
  heartbeatIntervalMs = HEARTBEAT_INTERVAL_MS,
  maxConnections = MAX_CONNECTIONS,
} = {}) {
  const wss = new WebSocketServer({
    noServer: true,
    clientTracking: false,
    perMessageDeflate: false,
    maxPayload: MAX_PAYLOAD_BYTES,
    maxFragments: 32,
    maxBufferedChunks: 128,
  });
  const connections = new Set();
  let closing = false;

  function handleUpgrade(req, socket, head) {
    const target = req.url || "/";
    const rawPath = target.split(/[?#]/, 1)[0];
    const basePath = (process.env.OMNIROUTE_BASE_PATH || "").trim().replace(/\/+$/, "");
    const pathname =
      basePath && rawPath.startsWith(`${basePath}/`) ? rawPath.slice(basePath.length) : rawPath;
    const match = CONTROL_PATH.exec(pathname);
    if (!match) return false;

    socket.on("error", () => socket.destroy());
    if (req.headers.origin !== undefined) {
      reject(socket, 403, "ws_origin_forbidden", "Control requires a backend WebSocket client");
    } else if (req.headers.upgrade?.toLowerCase() !== "websocket") {
      reject(socket, 426, "upgrade_required", "WebSocket upgrade required", {
        Upgrade: "websocket",
      });
    } else if (
      req.method !== "GET" ||
      target !== rawPath ||
      head.length > 0 ||
      req.headers["sec-websocket-version"] !== "13" ||
      !WS_KEY.test(req.headers["sec-websocket-key"] || "") ||
      req.headers["sec-websocket-protocol"] !== undefined ||
      (req.headersDistinct.authorization?.length ?? 0) > 1
    ) {
      reject(socket, 400, "bad_websocket_handshake", "Invalid control WebSocket handshake");
    } else if (closing || connections.size >= maxConnections) {
      reject(socket, 503, "control_busy", "Control gateway is busy");
    } else {
      admitController(req, socket, head, match[1]);
    }
    return true;
  }

  function admitController(req, socket, head, handle) {
    const lifetime = new AbortController();
    let ws;
    let controller;
    let closedBeforeUpgrade = false;
    const queuedFrames = [];
    let queuedBytes = 0;
    const onEarlyData = () =>
      fail(400, "bad_websocket_handshake", "Data arrived before the upgrade");
    const onEarlyEnd = () => stop(1001, "Controller disconnected");
    const deadline = setTimeout(
      () => fail(504, "control_timeout", "Control handshake timed out"),
      handshakeTimeoutMs
    );
    deadline.unref();

    function clearHandshake() {
      clearTimeout(deadline);
      socket.off("data", onEarlyData);
      socket.off("end", onEarlyEnd);
    }
    function cleanup() {
      if (!connections.delete(stop)) return false;
      clearHandshake();
      lifetime.abort();
      controller?.disconnect();
      return true;
    }
    function stop(code, reason) {
      if (!cleanup()) return;
      if (!ws) return socket.destroy();
      if (ws.readyState === WebSocket.OPEN) ws.close(code, reason);
      const timer = setTimeout(() => ws.terminate(), CLOSE_TIMEOUT_MS);
      timer.unref();
      ws.once("close", () => clearTimeout(timer));
    }
    function fail(status, code, message) {
      if (cleanup()) reject(socket, status, code, message);
    }
    function sendFrame(text) {
      if (
        ws.readyState !== WebSocket.OPEN ||
        ws.bufferedAmount + Buffer.byteLength(text) > MAX_BUFFERED_BYTES
      ) {
        stop(1013, "Controller cannot receive control messages");
        throw new Error("Control socket unavailable");
      }
      ws.send(text, (error) => {
        if (error) stop(1011, "Control message failed");
      });
    }

    connections.add(stop);
    socket.on("data", onEarlyData);
    socket.once("end", onEarlyEnd);
    socket.once("close", cleanup);
    const start = async () => {
      const prepared = await prepare(controlRequest(req, handle, lifetime.signal), handle);
      if (lifetime.signal.aborted) return;
      if (prepared instanceof Response) {
        const body = await prepared.text();
        if (cleanup()) writeRejection(socket, prepared.status, body);
        return;
      }
      if (!prepared) return fail(503, "control_unavailable", "Control gateway is unavailable");

      // The hub publishes registration and readiness synchronously on attach.
      // Reserve the single controller before the 101 and flush those events after it.
      controller = prepared.attachController({
        send(event) {
          const text = JSON.stringify(event);
          if (ws) return sendFrame(text);
          queuedBytes += Buffer.byteLength(text);
          if (queuedBytes > MAX_BUFFERED_BYTES || queuedFrames.length >= MAX_PENDING_FRAMES) {
            throw new Error("Control handshake buffer is full");
          }
          queuedFrames.push(text);
        },
        close(code = 1000) {
          if (ws) stop(code);
          else closedBeforeUpgrade = true;
        },
      });
      if (!controller || closedBeforeUpgrade) {
        return fail(409, "controller_unavailable", "A controller is unavailable for this call");
      }
      clearHandshake();
      wss.handleUpgrade(req, socket, head, (client) => {
        ws = client;
        ws.on("error", () => stop(1011, "Control socket failed"));
        bindController(ws, stop, controller, prepared.check, heartbeatIntervalMs);
        for (const frame of queuedFrames) sendFrame(frame);
        queuedFrames.length = 0;
      });
    };
    void start().catch(() => {
      if (ws) stop(1011, "Control socket failed");
      else fail(503, "control_unavailable", "Control gateway is unavailable");
    });
  }

  return {
    handleUpgrade,
    close() {
      if (closing) return;
      closing = true;
      for (const stop of connections) stop(1001, "Control gateway is shutting down");
      wss.close();
    },
  };
}
