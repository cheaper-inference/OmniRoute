import { createHash, randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { STATUS_CODES } from "node:http";
import { relayForwardingHeaders, stampPeerIp } from "./peer-stamp.mjs";

import { loadResponsesPii } from "./responses-pii.mjs";
const { ResponseOwner, PiiWsError, bindingSchema, sameBinding, DROP_FRAME } =
  await loadResponsesPii();
const _wreqRequire = createRequire(import.meta.url);

let _websocketFn = null;
let _wreqChecked = false;

function getWebSocketTransport() {
  if (_wreqChecked) return _websocketFn;
  _wreqChecked = true;
  try {
    const mod = _wreqRequire("wreq-js");
    _websocketFn = typeof mod.websocket === "function" ? mod.websocket : null;
  } catch {
    _websocketFn = null;
  }
  return _websocketFn;
}

// Newest plain chrome profile the installed wreq-js ships, mirroring
// newestChromeProfile() in open-sse/utils/tlsClient.ts (kept dependency-free
// here because this dev proxy is plain .mjs).
let _newestChrome = null;
function newestChromeBrowser() {
  if (_newestChrome) return _newestChrome;
  let best = null;
  let bestVersion = -1;
  try {
    const mod = _wreqRequire("wreq-js");
    const profiles = typeof mod.getProfiles === "function" ? mod.getProfiles() : [];
    for (const profile of profiles) {
      if (!profile.startsWith("chrome_")) continue;
      const versionStr = profile.slice("chrome_".length);
      const version = Number(versionStr);
      if (versionStr !== "" && Number.isInteger(version) && version > bestVersion) {
        best = profile;
        bestVersion = version;
      }
    }
  } catch (err) {
    throw new Error(`wreq-js browser profiles unavailable: ${err?.message ?? err}`);
  }
  if (best === null) {
    throw new Error("wreq-js exposes no chrome_* browser profiles");
  }
  _newestChrome = best;
  return _newestChrome;
}

export const RESPONSES_WS_PUBLIC_PATHS = new Set([
  "/responses",
  "/v1/responses",
  "/api/v1/responses",
]);

const INTERNAL_ROUTE = "/api/internal/codex-responses-ws";
const WS_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
const WS_QUERY_TOKEN_KEYS = ["api_key", "token", "access_token"];
const textDecoder = new TextDecoder();
const DEFAULT_MAX_WS_BUFFER_BYTES = 16 * 1024 * 1024;
const DEFAULT_MAX_WS_MESSAGE_BYTES = 16 * 1024 * 1024;

class PrepareFailure extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = "PrepareFailure";
    this.status = status;
    this.code = code;
  }
}

/** The turn did not finish within the per-message deadline (prepare + connect + send). */
class SessionIdleError extends Error {
  constructor() {
    super("Responses WebSocket idle timeout");
    this.name = "SessionIdleError";
  }
}

class WebSocketInputTooLargeError extends Error {
  constructor(message, reason = "message_too_large") {
    super(message);
    this.name = "WebSocketInputTooLargeError";
    this.closeCode = 1009;
    this.reason = reason;
  }
}

/** A client frame the proxy rejects with its own wording. */
class WebSocketProtocolError extends Error {
  constructor(message) {
    super(message);
    this.name = "WebSocketProtocolError";
  }
}

function normalizePositiveInteger(value, fallback) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function isText(value) {
  return typeof value === "string" && value.length > 0;
}

function isRecord(value) {
  return value && typeof value === "object" && !Array.isArray(value);
}

function jsonStringifySafe(value) {
  try {
    return JSON.stringify(value);
  } catch {
    return JSON.stringify({
      type: "response.failed",
      response: {
        status: "failed",
        error: {
          code: "serialization_failed",
          message: "Failed to serialize WebSocket payload",
        },
      },
    });
  }
}

function parseJsonRecord(value) {
  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    return isRecord(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function toFiniteNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function toStringOrNull(value) {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function buildFailurePayload(code, message) {
  return {
    type: "response.failed",
    response: {
      id: null,
      status: "failed",
      error: {
        code,
        message,
      },
    },
  };
}

// A non-Codex turn is served by the HTTP Responses pipeline; its error reply becomes one error
// event. Codex reads `status` on a wrapped error event (codex-api responses_websocket.rs).
function buildHttpErrorEvent(status, text) {
  const parsed = parseJsonRecord(text);
  const error = isRecord(parsed?.error) ? parsed.error : {};
  return {
    type: "error",
    status,
    error: {
      type: error.type ?? "api_error",
      code: error.code ?? null,
      message:
        toStringOrNull(error.message) ||
        toStringOrNull(parsed?.error) ||
        STATUS_CODES[status] ||
        "Request failed",
    },
  };
}

const HTTP_TURN_TERMINAL_TYPES = new Set([
  "response.completed",
  "response.failed",
  "response.incomplete",
  "error",
]);

/** Yields the `data:` payload of every SSE event in a byte stream; skips comments and [DONE]. */
async function* readSseData(body) {
  const decoder = new TextDecoder();
  let pending = "";
  const events = function* (final) {
    const blocks = pending.split(/\r?\n\r?\n/);
    pending = final ? "" : blocks.pop();
    for (const block of blocks) {
      const data = block
        .split(/\r?\n/)
        .filter((line) => line.startsWith("data:"))
        .map((line) => line.slice(5).replace(/^ /, ""))
        .join("\n");
      if (data && data !== "[DONE]") yield data;
    }
  };
  for await (const chunk of body) {
    pending += decoder.decode(chunk, { stream: true });
    yield* events(false);
  }
  pending += decoder.decode();
  yield* events(true);
}

function getResponseErrorStatus(error) {
  if (!isRecord(error)) return null;
  const candidates = [
    error.status,
    error.status_code,
    error.statusCode,
    error.code === "usage_limit_reached" ? 429 : null,
  ];
  for (const candidate of candidates) {
    const status = Number(candidate);
    if (Number.isInteger(status) && status >= 400 && status <= 599) return status;
  }
  return null;
}

const RESPONSES_TOOL_ITEM_TYPES = new Set([
  "function_call",
  "custom_tool_call",
  "local_shell_call",
  "mcp_call",
  "computer_call",
]);

/**
 * True when an upstream Responses event carries output the user sees: a non-empty text,
 * reasoning or tool-argument delta, or a tool call item (first-output timing).
 */
function responsesEventCarriesOutput(data) {
  if (
    typeof data !== "string" ||
    (!data.includes(".delta") && !data.includes("output_item.added"))
  ) {
    return false;
  }
  let event;
  try {
    event = JSON.parse(data);
  } catch {
    return false;
  }
  const type = typeof event?.type === "string" ? event.type : "";
  if (type.startsWith("response.") && type.endsWith(".delta")) {
    return typeof event.delta === "string" ? event.delta.length > 0 : Boolean(event.delta);
  }
  if (type === "response.output_item.added") {
    return RESPONSES_TOOL_ITEM_TYPES.has(event.item?.type);
  }
  return false;
}

function getTerminalResponseEvent(rawData) {
  const message = parseJsonRecord(rawData);
  if (!message) return null;

  const type = toStringOrNull(message.type) || "";
  const response = isRecord(message.response) ? message.response : {};
  const statusText = toStringOrNull(response.status) || "";

  const unsuccessful = ["failed", "error", "cancelled", "canceled"];
  const failure =
    type === "error" ||
    unsuccessful.includes(statusText) ||
    unsuccessful.some((kind) => type === `response.${kind}`);
  // "incomplete" (output limit reached) is a successful terminal, not a failure
  // and not "no terminal": treating it as neither leaves the turn open forever.
  if (
    !failure &&
    (type === "response.completed" ||
      type === "response.done" ||
      type === "response.incomplete" ||
      statusText === "completed" ||
      statusText === "done" ||
      statusText === "incomplete")
  ) {
    return {
      status: 200,
      success: true,
      terminalMessage: message,
      responseBody: response,
    };
  }

  if (failure) {
    const error = isRecord(response.error)
      ? response.error
      : isRecord(message.error)
        ? message.error
        : null;
    return {
      status: getResponseErrorStatus(error) || 500,
      success: false,
      errorCode: toStringOrNull(error?.code) || "upstream_response_failed",
      errorMessage:
        toStringOrNull(error?.message) ||
        toStringOrNull(response.error) ||
        "Codex upstream response failed",
      terminalMessage: message,
      responseBody: response,
    };
  }

  return null;
}

export function isResponsesWsPath(pathname) {
  return RESPONSES_WS_PUBLIC_PATHS.has(pathname);
}

export function encodeWsFrame(opcode, payload = Buffer.alloc(0)) {
  const payloadBuffer = Buffer.isBuffer(payload) ? payload : Buffer.from(payload);
  const length = payloadBuffer.length;

  let header;
  if (length < 126) {
    header = Buffer.allocUnsafe(2);
    header[1] = length;
  } else if (length <= 0xffff) {
    header = Buffer.allocUnsafe(4);
    header[1] = 126;
    header.writeUInt16BE(length, 2);
  } else {
    header = Buffer.allocUnsafe(10);
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(length), 2);
  }

  header[0] = 0x80 | (opcode & 0x0f);
  return Buffer.concat([header, payloadBuffer]);
}

export function decodeClientFrames(
  buffer,
  { maxPayloadBytes = DEFAULT_MAX_WS_MESSAGE_BYTES } = {}
) {
  const frames = [];
  let offset = 0;

  while (buffer.length - offset >= 2) {
    const byte1 = buffer[offset];
    const byte2 = buffer[offset + 1];
    const fin = (byte1 & 0x80) !== 0;
    const opcode = byte1 & 0x0f;
    const masked = (byte2 & 0x80) !== 0;
    let payloadLength = byte2 & 0x7f;
    let headerLength = 2;

    if (!masked) {
      throw new WebSocketProtocolError("Client WebSocket frames must be masked");
    }

    if (payloadLength === 126) {
      if (buffer.length - offset < 4) break;
      payloadLength = buffer.readUInt16BE(offset + 2);
      headerLength = 4;
    } else if (payloadLength === 127) {
      if (buffer.length - offset < 10) break;
      const bigLength = buffer.readBigUInt64BE(offset + 2);
      if (bigLength > BigInt(Number.MAX_SAFE_INTEGER)) {
        throw new WebSocketInputTooLargeError("WebSocket payload too large");
      }
      payloadLength = Number(bigLength);
      headerLength = 10;
    }

    if (payloadLength > maxPayloadBytes) {
      throw new WebSocketInputTooLargeError("WebSocket payload exceeds configured limit");
    }

    const totalLength = headerLength + 4 + payloadLength;
    if (buffer.length - offset < totalLength) break;

    const mask = buffer.subarray(offset + headerLength, offset + headerLength + 4);
    const payload = Buffer.from(buffer.subarray(offset + headerLength + 4, offset + totalLength));
    for (let index = 0; index < payload.length; index += 1) {
      payload[index] ^= mask[index % 4];
    }

    frames.push({ fin, opcode, payload });
    offset += totalLength;
  }

  return {
    frames,
    remaining: buffer.subarray(offset),
  };
}

const WRITE_ERROR_RESERVED_HEADERS = new Set([
  // Framing — must never collide with our Content-Length default.
  "transfer-encoding",
  "content-length",
  "content-type",
  "connection",
  "keep-alive",
  // Next pipeline / security headers are meaningless on a raw JSON error socket
  // and must not leak from a forwarded internal-fetch response.
  "content-security-policy",
  "x-frame-options",
  "x-content-type-options",
  "referrer-policy",
  "permissions-policy",
  "strict-transport-security",
  "x-omniroute-route-class",
  "x-request-id",
  "date",
]);

export function writeHttpError(socket, status, body, headers = {}) {
  if (!socket.writable || socket.destroyed) return;

  const bodyBuffer = Buffer.from(body || "", "utf8");
  const statusText = STATUS_CODES[status] || "Error";
  // Strip any caller-supplied framing / duplicate-prone headers (case-insensitive)
  // so our Content-Length/Connection/Content-Type defaults always win. Forwarding
  // an upstream fetch's chunked Transfer-Encoding here would collide with
  // Content-Length ("Transfer-Encoding can't be present with Content-Length") and
  // break the client's HTTP parser on a raw upgrade socket.
  const safeHeaders = {};
  for (const [name, value] of Object.entries(headers || {})) {
    if (!WRITE_ERROR_RESERVED_HEADERS.has(String(name).toLowerCase())) {
      safeHeaders[name] = value;
    }
  }
  const responseHeaders = {
    Connection: "close",
    "Content-Length": String(bodyBuffer.length),
    "Content-Type": "application/json; charset=utf-8",
    ...safeHeaders,
  };

  const head = [
    `HTTP/1.1 ${status} ${statusText}`,
    ...Object.entries(responseHeaders).map(([name, value]) => `${name}: ${value}`),
    "",
    "",
  ].join("\r\n");

  socket.write(head);
  socket.end(bodyBuffer);
}

/** The bearer rule of extractWsTokenFromRequest (src/lib/ws/handshake.ts), kept identical. */
function hasBearerToken(header) {
  return header.trim().toLowerCase().startsWith("bearer ") && header.slice(7).trim().length > 0;
}

function getAuthHeaders(requestUrl, requestHeaders, forwarding) {
  const headers = {};
  const header = isText(requestHeaders.authorization) ? requestHeaders.authorization : null;
  // Same order as the upgrade handshake (extractWsTokenFromRequest): a bearer header
  // first, then the query key, so prepare authenticates with the key the upgrade accepted.
  if (header && hasBearerToken(header)) {
    headers.authorization = header;
  } else {
    const url = new URL(requestUrl, "http://omniroute.local");
    for (const key of WS_QUERY_TOKEN_KEYS) {
      const value = url.searchParams.get(key);
      // A value of only spaces does not count, as in extractWsTokenFromUrl.
      if (isText(value) && value.trim()) {
        headers.authorization = `Bearer ${value.trim()}`;
        break;
      }
    }
    if (!headers.authorization && header) headers.authorization = header;
  }

  if (isText(requestHeaders.cookie)) headers.cookie = requestHeaders.cookie;
  if (isText(requestHeaders.origin)) headers.origin = requestHeaders.origin;
  Object.assign(headers, forwarding);
  for (const key of [
    "session-id",
    "session_id",
    "x-codex-installation-id",
    "x-codex-window-id",
    "x-codex-turn-metadata",
    "x-omniroute-compression",
    "originator",
    "user-agent",
  ]) {
    if (isText(requestHeaders[key])) headers[key] = requestHeaders[key];
  }
  return headers;
}

// Handshake headers the bridge's Origin check needs (see src/server/origin/wsOrigin.ts).
// Keep in sync with HANDSHAKE_ORIGIN_HEADERS in src/app/api/internal/codex-responses-ws/route.ts.
const HANDSHAKE_ORIGIN_HEADERS = [
  "host",
  "x-forwarded-host",
  "x-forwarded-proto",
  "forwarded",
  "x-omniroute-peer-ip",
];

/** Host, forwarding headers and a token-stamped peer IP, read from a copy of the upgrade request. */
export function getHandshakeOriginHeaders(req) {
  const copy = { headers: { ...req.headers }, socket: req.socket };
  stampPeerIp(copy);
  const headers = {};
  for (const name of HANDSHAKE_ORIGIN_HEADERS) {
    if (isText(copy.headers[name])) headers[name] = copy.headers[name];
  }
  return headers;
}

// The close observer outlives the session, but must not keep any turns or mappings.
function leaseObserver({ fetchImpl, baseUrl, bridgeSecret, forwarding }, binding) {
  let ended = false;
  // One failed reconciliation would strand the account semaphore slot forever
  // (the registry has no owner), so retry before giving up. A release keeps
  // retrying until the lease service answers: giving up would leave an attached
  // slot held for the life of the process.
  const notify = (action, evidence) => {
    let attempt = 0;
    const retry = () => {
      if (action !== "release" && attempt >= 12) {
        console.warn("[responses-ws] lease reconciliation required");
        return;
      }
      if (attempt === 12) console.warn("[responses-ws] lease release still pending");
      const timer = setTimeout(send, 5000);
      timer.unref?.();
    };
    const send = () => {
      attempt += 1;
      void callInternal(
        fetchImpl,
        baseUrl,
        bridgeSecret,
        action,
        { binding, evidence },
        forwarding,
        AbortSignal.timeout(10000)
      )
        .then((result) => {
          if (action === "release") {
            // Any JSON reply below 500 is the lease service's answer: the slot was
            // released, or it is no longer there to release.
            if (result.status >= 500 || typeof result.json?.ok !== "boolean") retry();
            return;
          }
          if (!result.ok) retry();
        })
        .catch(retry);
    };
    send();
  };
  return {
    uncertain() {
      if (!ended) notify("uncertain");
    },
    finish(evidence) {
      if (ended) return;
      ended = true;
      notify("release", evidence);
    },
  };
}

function stopTransport(upstream, observer) {
  upstream.onmessage = null;
  upstream.onerror = null;
  upstream.onclose = () => observer?.finish("closed");
  try {
    upstream.close(1000, "downstream_closed");
  } catch {
    // Only the close observer can authorize release now.
  }
}

function withPreparedResponseCreate(message, preparedBody) {
  const next = { ...message };
  if (
    message.response &&
    typeof message.response === "object" &&
    !Array.isArray(message.response)
  ) {
    next.response = preparedBody;
  } else if (message.body && typeof message.body === "object" && !Array.isArray(message.body)) {
    next.body = preparedBody;
  } else if (
    message.payload &&
    typeof message.payload === "object" &&
    !Array.isArray(message.payload)
  ) {
    next.payload = preparedBody;
  } else {
    return { type: "response.create", ...preparedBody };
  }
  return next;
}

async function callInternal(fetchImpl, baseUrl, bridgeSecret, action, payload, forwarding, signal) {
  const response = await fetchImpl(new URL(INTERNAL_ROUTE, baseUrl), {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-omniroute-ws-bridge-secret": bridgeSecret,
      ...forwarding,
    },
    signal,
    redirect: "error",
    body: JSON.stringify({ action, ...payload }),
  });
  const text = await response.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  return { ok: response.ok, status: response.status, text, json, headers: response.headers };
}

class ResponsesWsSession {
  constructor({
    baseUrl,
    bridgeSecret,
    fetchImpl,
    socket,
    requestHeaders,
    forwarding,
    requestUrl,
    wsFactory,
    pingIntervalMs,
    idleTimeoutMs,
    maxBufferBytes,
    maxMessageBytes,
  }) {
    this.baseUrl = baseUrl;
    this.bridgeSecret = bridgeSecret;
    this.fetchImpl = fetchImpl;
    this.socket = socket;
    this.authHeaders = Object.freeze(getAuthHeaders(requestUrl, requestHeaders, forwarding));
    // Fails closed: a session built without it reports its client as unknown, never as local.
    this.forwarding = forwarding ?? { "x-forwarded-for": "unknown" };
    this.requestUrl = new URL(requestUrl, "http://omniroute.local").pathname;
    this.wsFactory = wsFactory;
    this.pingIntervalMs = pingIntervalMs;
    this.idleTimeoutMs = idleTimeoutMs;
    this.maxBufferBytes = normalizePositiveInteger(maxBufferBytes, DEFAULT_MAX_WS_BUFFER_BYTES);
    this.maxMessageBytes = normalizePositiveInteger(maxMessageBytes, DEFAULT_MAX_WS_MESSAGE_BYTES);
    this.sessionId = randomUUID();
    this.owner = new ResponseOwner();
    this.binding = null;
    this.observer = null;
    this.preparedContext = null;
    this.operation = null;
    this.closed = false;
    this.buffer = Buffer.alloc(0);
    this.fragmentOpcode = null;
    this.fragmentParts = [];
    this.fragmentBytes = 0;
    this.processing = Promise.resolve();
    this.upstream = null;
    this.httpServed = false;
    this.httpTurn = null;
    this.httpAbort = null;
    this.lastSeenAt = Date.now();

    this.pingTimer = setInterval(() => {
      if (this.closed) return;
      const idleForMs = Date.now() - this.lastSeenAt;
      if (idleForMs >= this.idleTimeoutMs) {
        this.close(1001, "idle_timeout");
        return;
      }
      this.sendFrame(0x9);
    }, this.pingIntervalMs);

    this.socket.setNoDelay(true);
    this.socket.on("data", (chunk) => this.enqueueData(chunk));
    this.socket.on("close", () => this.dispose());
    this.socket.on("end", () => this.dispose());
    this.socket.on("error", () => this.dispose());
  }

  enqueueData(chunk) {
    this.processing = this.processing
      .then(() => this.onData(chunk))
      .catch((error) => {
        if (this.closed) return;
        const isTooLarge =
          error instanceof WebSocketInputTooLargeError || error?.closeCode === 1009;
        const ownWording = isTooLarge || error instanceof WebSocketProtocolError;
        if (!ownWording) {
          // Hard Rule #12: an unexpected failure keeps its text in the server log.
          console.error(
            "[responses-ws-proxy] frame handling failed:",
            error instanceof Error ? error.message : String(error)
          );
        }
        this.sendFailure(
          isTooLarge ? "message_too_large" : "frame_decode_failed",
          ownWording ? error.message : "WebSocket frame could not be processed"
        );
        this.close(
          isTooLarge ? 1009 : 1011,
          isTooLarge ? error.reason || "message_too_large" : "frame_decode_failed"
        );
      });
  }

  cleanupBuffers() {
    this.buffer = Buffer.alloc(0);
    this.fragmentOpcode = null;
    this.fragmentParts = [];
    this.fragmentBytes = 0;
  }

  sendFrame(opcode, payload) {
    if (this.closed || this.socket.destroyed) return;
    this.socket.write(encodeWsFrame(opcode, payload));
  }

  sendJson(payload) {
    this.sendFrame(0x1, Buffer.from(jsonStringifySafe(payload), "utf8"));
  }

  sendFailure(code, message) {
    const payload = buildFailurePayload(code, message);
    this.sendJson(payload);
    return payload;
  }

  async onData(chunk) {
    if (this.closed) return;
    this.lastSeenAt = Date.now();
    if (this.buffer.length + chunk.length > this.maxBufferBytes) {
      throw new WebSocketInputTooLargeError("WebSocket input buffer exceeds configured limit");
    }
    this.buffer = Buffer.concat([this.buffer, chunk]);
    const parsed = decodeClientFrames(this.buffer, { maxPayloadBytes: this.maxMessageBytes });
    this.buffer = parsed.remaining;

    if (this.buffer.length > this.maxBufferBytes) {
      throw new WebSocketInputTooLargeError("WebSocket input buffer exceeds configured limit");
    }

    for (const frame of parsed.frames) {
      if (this.closed) return;
      await this.handleFrame(frame);
    }
  }

  async handleFrame(frame) {
    switch (frame.opcode) {
      case 0x0:
        if (this.fragmentOpcode === null) {
          this.sendFailure("unexpected_continuation", "Unexpected continuation frame");
          return;
        }
        this.fragmentBytes += frame.payload.length;
        if (this.fragmentBytes > this.maxMessageBytes) {
          throw new WebSocketInputTooLargeError(
            "Fragmented WebSocket message exceeds configured limit"
          );
        }
        this.fragmentParts.push(frame.payload);
        if (frame.fin) {
          const payload = Buffer.concat(this.fragmentParts);
          const opcode = this.fragmentOpcode;
          this.fragmentOpcode = null;
          this.fragmentParts = [];
          this.fragmentBytes = 0;
          await this.handleDataFrame(opcode, payload);
        }
        return;
      case 0x1:
      case 0x2:
        if (!frame.fin) {
          this.fragmentOpcode = frame.opcode;
          this.fragmentParts = [frame.payload];
          this.fragmentBytes = frame.payload.length;
          if (this.fragmentBytes > this.maxMessageBytes) {
            throw new WebSocketInputTooLargeError(
              "Fragmented WebSocket message exceeds configured limit"
            );
          }
          return;
        }
        await this.handleDataFrame(frame.opcode, frame.payload);
        return;
      case 0x8:
        this.close();
        return;
      case 0x9:
        this.sendFrame(0xa, frame.payload);
        return;
      case 0xa:
        this.lastSeenAt = Date.now();
        return;
      default:
        this.sendFailure("unsupported_opcode", `Unsupported opcode ${frame.opcode}`);
    }
  }

  async handleDataFrame(opcode, payload) {
    if (payload.length > this.maxMessageBytes) {
      throw new WebSocketInputTooLargeError("WebSocket message exceeds configured limit");
    }
    if (opcode !== 0x1) {
      this.sendFailure("unsupported_payload", "Only UTF-8 text messages are supported");
      return;
    }

    const raw = textDecoder.decode(payload);
    let message;
    try {
      message = JSON.parse(raw);
    } catch {
      this.sendFailure("invalid_json", "WebSocket message must be valid JSON");
      return;
    }

    await this.forwardClientMessage(message);
  }

  fail(error) {
    if (this.closed) return;
    const protocol = error instanceof PiiWsError;
    const prepareFailure = error instanceof PrepareFailure;
    const idle = error instanceof SessionIdleError;
    const fallback = error === "responses_websocket_http_fallback";
    const code = protocol
      ? error.code
      : prepareFailure
        ? error.code
        : idle
          ? "codex_ws_idle_timeout"
          : fallback
            ? error
            : "upstream_websocket_connect_failed";
    const message = protocol
      ? error.message
      : prepareFailure
        ? error.message
        : idle
          ? error.message
          : fallback
            ? "Retry this request over HTTP/SSE Responses"
            : "Upstream WebSocket connection failed";
    const status = protocol
      ? 400
      : prepareFailure
        ? error.status
        : idle
          ? 504
          : fallback
            ? 426
            : 502;
    const terminalMessage = this.sendFailure(code, message);
    void this.persistHistory({
      status,
      success: false,
      errorCode: code,
      errorMessage: message,
      terminalMessage,
    });
    this.close(
      protocol ? 1008 : fallback ? 1013 : 1011,
      protocol ? code : fallback ? "http_fallback_required" : "upstream_connect_failed"
    );
  }

  active(op) {
    return (
      !this.closed &&
      !this.socket.destroyed &&
      this.socket.writable &&
      this.operation === op &&
      this.binding === op.binding &&
      performance.now() < op.deadline
    );
  }

  requireActive(op) {
    if (!this.active(op)) throw new Error("Operation ended");
  }

  async transition(op, action) {
    // Without a binding the server issued no lease for this turn (PII off), so
    // there is nothing to permit, attach or release.
    if (!op.binding) return;
    this.requireActive(op);
    const result = await callInternal(
      this.fetchImpl,
      this.baseUrl,
      this.bridgeSecret,
      action,
      { binding: op.binding },
      this.forwarding,
      op.controller.signal
    );
    this.requireActive(op);
    const ack = bindingSchema.safeParse(result.json?.binding);
    if (
      !result.ok ||
      !ack.success ||
      !sameBinding(ack.data, op.binding) ||
      (action === "permit" && result.json.granted !== true)
    )
      throw new PiiWsError();
  }

  async runPrepare(op, message) {
    const request = this.owner.begin(message, op.binding);
    const { ownerId, generation, turnId } = request.piiContext;
    const prepared = await callInternal(
      this.fetchImpl,
      this.baseUrl,
      this.bridgeSecret,
      "prepare",
      { requestUrl: this.requestUrl, headers: this.authHeaders, ...request },
      this.forwarding,
      op.controller.signal
    );
    if (!prepared.ok) {
      const code = prepared.json?.error?.code;
      if (code === "responses_websocket_http_fallback") throw code;
      // Keep the client-visible class of failure (auth, policy, bad request) but
      // never forward the upstream text: it can carry internal detail.
      const status =
        prepared.status >= 400 && prepared.status < 500
          ? prepared.status
          : prepared.status === 503
            ? 503
            : 502;
      const fixedMessage =
        code === "codex_ws_disabled"
          ? "Codex Responses WebSocket transport is disabled"
          : status === 503
            ? "No available Codex OAuth connection for Responses WebSocket"
            : status === 401
              ? "Codex OAuth access token is missing"
              : status === 403
                ? "Codex Responses WebSocket request is forbidden"
                : status === 400
                  ? "Codex Responses WebSocket request is invalid"
                  : "Prepare failed";
      throw new PrepareFailure(status, code || "codex_ws_prepare_failed", fixedMessage);
    }
    if (prepared.json?.transport === "http") {
      // Not a Codex turn: nothing to lease, mask or adopt here; the HTTP pipeline does it all.
      this.owner.abandon();
      return { http: request.response };
    }
    if (!prepared.json?.piiResult) {
      // No vault result to adopt. Preserve per-turn accounting on the ordinary
      // unbound path without treating a response as permission to change a binding.
      this.requireActive(op);
      if (op.binding) this.owner.abandon();
      else this.owner.trackUnmasked(request.response, prepared.json);
      const { browser, os, headers, proxy } = prepared.json;
      this.preparedContext = {
        upstreamUrl: toStringOrNull(prepared.json?.upstreamUrl),
        connectionId: toStringOrNull(prepared.json?.connectionId),
        account: toStringOrNull(prepared.json?.account),
        provider: toStringOrNull(prepared.json?.provider) || "codex",
        model: toStringOrNull(prepared.json?.model),
        reasoningRouting: prepared.json?.reasoningRouting ?? null,
      };
      return {
        frame: withPreparedResponseCreate(message, prepared.json?.response ?? {}),
        options: {
          browser: browser || newestChromeBrowser(),
          os: os || "windows",
          headers: headers || {},
          ...(proxy ? { proxy } : {}),
        },
      };
    }
    if (!op.binding) {
      const parsed = bindingSchema.safeParse(prepared.json?.piiResult?.binding);
      if (
        !parsed.success ||
        parsed.data.ownerId !== ownerId ||
        parsed.data.generation !== generation ||
        parsed.data.operationId !== turnId
      )
        throw new PiiWsError();
      const observer = leaseObserver(this, parsed.data);
      if (!this.active(op)) {
        observer.finish("never-started");
        throw new Error("Prepare expired");
      }
      this.observer = observer;
      this.binding = op.binding = Object.freeze(parsed.data);
    }
    this.requireActive(op);
    const { frame, drain } = this.owner.adopt(prepared.json, op.binding);
    for (const tail of drain) this.sendJson(tail);
    const { browser, os, headers, proxy } = prepared.json;
    return {
      frame,
      options: {
        browser: browser || newestChromeBrowser(),
        os: os || "windows",
        headers: headers || {},
        ...(proxy ? { proxy } : {}),
      },
    };
  }

  onUpstreamMessage(data) {
    if (this.closed) return;
    try {
      const raw = typeof data === "string" ? data : Buffer.from(data).toString("utf8");
      const event = parseJsonRecord(raw);
      const terminal = getTerminalResponseEvent(raw);
      const routed =
        event &&
        this.owner.route(
          event,
          !!terminal,
          terminal?.success === true,
          responsesEventCarriesOutput(raw)
        );
      if (routed === DROP_FRAME) {
        // Nothing more for that response is expected: a duplicate terminal or a late
        // echo, dropped so a raw surrogate never reaches the client wire.
        const dropped = (this.dropped = (this.dropped ?? 0) + 1);
        if (dropped === 1 || dropped % 100 === 0) {
          console.warn(`[responses-ws] duplicate upstream events dropped: ${dropped}`);
        }
        return;
      }
      if (!routed) {
        // Unattributable frames are forwarded for compatibility, but the bypass
        // skips the detokenizer; keep the rate visible instead of silent.
        const unattributed = (this.unattributed = (this.unattributed ?? 0) + 1);
        if (unattributed === 1 || unattributed % 100 === 0) {
          console.warn(`[responses-ws] unattributed upstream events forwarded: ${unattributed}`);
        }
        this.sendFrame(0x1, Buffer.from(raw, "utf8"));
        return;
      }
      if (routed.history) void this.persistHistory(terminal, routed.history);
      for (const message of routed.messages) this.sendJson(message);
    } catch (error) {
      // Only protocol violations are the client's fault; a socket or internal
      // failure here is a bridge-side error, not a 400.
      this.fail(error instanceof PiiWsError ? error : undefined);
    }
  }

  async connect(op, options) {
    await this.transition(op, "permit");
    this.requireActive(op);
    const observer = this.observer;
    const upstreamUrl = op.binding?.upstreamUrl ?? this.preparedContext?.upstreamUrl ?? null;
    const upstream = await this.wsFactory(upstreamUrl, options);
    if (!this.active(op)) {
      stopTransport(upstream, observer);
      throw new Error("Connect expired");
    }
    this.upstream = upstream;
    upstream.onclose = (event) => {
      observer?.finish("closed");
      if (this.closed) return;
      this.upstream = null;
      void this.persistHistory({
        status: event.code === 1000 ? 499 : 502,
        success: false,
        errorCode: "upstream_websocket_closed",
        errorMessage: event.reason || "Codex upstream WebSocket closed before completion",
        terminalMessage: buildFailurePayload(
          "upstream_websocket_closed",
          event.reason || "Codex upstream WebSocket closed before completion"
        ),
      });
      this.close(event.code === 1000 ? 1000 : 1011, "upstream_closed");
    };
    upstream.onerror = () => this.fail();
    upstream.onmessage = (event) => this.onUpstreamMessage(event.data);
    await this.transition(op, "attach");
  }

  async forwardClientMessage(message) {
    if (this.closed) return;
    const op = {
      binding: this.binding,
      controller: new AbortController(),
      deadline: performance.now() + this.idleTimeoutMs,
    };
    this.operation = op;
    const timer = setTimeout(() => this.fail(new SessionIdleError()), this.idleTimeoutMs);
    try {
      if (!this.upstream && this.httpServed && message?.type !== "response.create") {
        // No upstream socket exists to steer. Answer an interrupt as rejected; ignore other frames.
        if (String(message?.type).startsWith("response.interrupt")) {
          this.sendJson({ type: "response.interrupt.failed", response_id: message.response_id });
        }
        return;
      }
      if (message?.type === "response.create") {
        const { frame, options, http } = await this.runPrepare(op, message);
        this.requireActive(op);
        if (http) return this.serveOverHttp(http);
        if (!this.upstream) await this.connect(op, options);
        message = frame;
      }
      this.requireActive(op);
      if (!this.upstream) throw new Error("Expected response.create");
      this.upstream.send(jsonStringifySafe(message));
    } catch (error) {
      // Defensive only: client frames are serialized, so a newer response.create
      // cannot be in flight while this one runs. Kept for the day that changes.
      if (this.operation !== op) return;
      this.fail(error);
    } finally {
      clearTimeout(timer);
      if (this.operation === op) this.operation = null;
    }
  }

  // A non-Codex model: run the turn through the normal HTTP Responses pipeline (same auth, combos,
  // translation, call log) and write each SSE event as one text frame. The stream runs detached so
  // client pings and pongs keep flowing; turns on one connection stay in order.
  serveOverHttp(responseBody) {
    this.httpServed = true;
    const { generate, ...body } = responseBody;
    if (generate === false) {
      // A warm-up primes upstream state a non-Codex model does not have: acknowledge it locally.
      // The empty id makes Codex send its next turn in full, not chained to a response nobody stored.
      const response = { id: "", object: "response", output: [] };
      this.sendJson({ type: "response.created", response: { ...response, status: "in_progress" } });
      this.sendJson({ type: "response.completed", response: { ...response, status: "completed" } });
      return;
    }
    this.httpTurn = (this.httpTurn ?? Promise.resolve()).then(() =>
      this.runHttpTurn({ ...body, stream: true })
    );
  }

  async runHttpTurn(body) {
    if (this.closed) return;
    const abort = (this.httpAbort = new AbortController());
    try {
      const response = await this.fetchImpl(new URL("/api/v1/responses", this.baseUrl), {
        method: "POST",
        headers: {
          ...this.authHeaders,
          "content-type": "application/json",
          accept: "text/event-stream",
        },
        body: JSON.stringify(body),
        signal: abort.signal,
      });
      if (!response.ok) {
        this.sendJson(buildHttpErrorEvent(response.status, await response.text()));
        return;
      }
      let finished = false;
      for await (const data of readSseData(response.body)) {
        if (this.closed) return;
        this.sendFrame(0x1, Buffer.from(data, "utf8"));
        finished = HTTP_TURN_TERMINAL_TYPES.has(parseJsonRecord(data)?.type);
        if (finished) break;
      }
      if (!finished && !this.closed) {
        this.sendJson(
          buildHttpErrorEvent(
            502,
            '{"error":{"code":"stream_ended_early","message":"Upstream stream ended before completion"}}'
          )
        );
      }
    } catch {
      // Hard Rule #12: a fetch error can carry the internal address; the client gets a fixed message.
      if (!this.closed) {
        this.sendJson(
          buildHttpErrorEvent(
            502,
            '{"error":{"code":"http_pipeline_failed","message":"Request failed"}}'
          )
        );
      }
    } finally {
      if (this.httpAbort === abort) this.httpAbort = null;
      abort.abort();
    }
  }

  async persistHistory(result, turn = {}) {
    const finished = Date.now();
    const { started = finished, first = null, ...projection } = turn;
    const path = new URL(this.requestUrl, "http://omniroute.local").pathname;
    try {
      await callInternal(
        this.fetchImpl,
        this.baseUrl,
        this.bridgeSecret,
        "log",
        {
          sessionId: this.sessionId,
          transport: "responses_websocket",
          path,
          requestUrl: path,
          headers: this.authHeaders,
          startedAt: new Date(started).toISOString(),
          completedAt: new Date(finished).toISOString(),
          durationMs: Math.max(0, finished - started),
          firstOutputMs: first === null ? null : Math.max(0, first - started),
          sourceFormat: "openai-responses",
          targetFormat: "openai-responses",
          ...projection,
          ...result,
        },
        this.forwarding,
        AbortSignal.timeout(10000)
      );
    } catch {
      // Logging cannot change transport ownership.
    }
  }

  shutdown() {
    this.closed = true;
    this.owner.close();
    this.operation?.controller.abort();
    this.httpAbort?.abort();
    clearInterval(this.pingTimer);
    this.cleanupBuffers();
    this.authHeaders = null;
    this.requestUrl = null;
    if (this.upstream) {
      this.observer?.uncertain();
      stopTransport(this.upstream, this.observer);
    } else {
      // No transport ever existed (prepare failed, wsFactory threw, or it closed
      // before shutdown): the lease is still connect-permitted and forever
      // unreleasable once marked uncertain, so release it as never-started.
      this.observer?.finish("never-started");
    }
    this.upstream = null;
  }

  close(code = 1000, reason = "normal_closure") {
    if (this.closed) return;
    this.shutdown();
    const reasonBuffer = Buffer.from(reason, "utf8");
    const payload = Buffer.allocUnsafe(2 + reasonBuffer.length);
    payload.writeUInt16BE(code, 0);
    reasonBuffer.copy(payload, 2);
    if (!this.socket.destroyed && this.socket.writable) {
      this.socket.write(encodeWsFrame(0x8, payload));
    }
    this.socket.end();
    setTimeout(() => {
      if (!this.socket.destroyed) {
        this.socket.destroy();
      }
    }, 50).unref?.();
  }

  dispose() {
    if (!this.closed) this.shutdown();
  }
}

export function createResponsesWsProxy({
  baseUrl,
  bridgeSecret,
  fetchImpl = fetch,
  wsFactory = getWebSocketTransport(),
  pingIntervalMs = 25000,
  idleTimeoutMs = 90000,
  maxBufferBytes = DEFAULT_MAX_WS_BUFFER_BYTES,
  maxMessageBytes = DEFAULT_MAX_WS_MESSAGE_BYTES,
} = {}) {
  if (!isText(baseUrl)) {
    throw new Error("createResponsesWsProxy requires a baseUrl");
  }
  if (!isText(bridgeSecret)) {
    throw new Error("createResponsesWsProxy requires a bridgeSecret");
  }

  return {
    isResponsesWsPath,
    async handleUpgrade(req, socket, head) {
      const pathname = new URL(req.url || "/", baseUrl).pathname;
      if (!isResponsesWsPath(pathname)) {
        return false;
      }

      if (!wsFactory) {
        writeHttpError(
          socket,
          503,
          JSON.stringify({
            error: {
              message:
                "Responses WebSocket proxy unavailable: wreq-js is not installed on this platform",
              code: "wreq_js_unavailable",
            },
          })
        );
        return true;
      }

      const upgradeHeader = String(req.headers.upgrade || "").toLowerCase();
      if (upgradeHeader !== "websocket") {
        writeHttpError(
          socket,
          426,
          JSON.stringify({
            error: {
              message: "Upgrade Required",
              code: "upgrade_required",
            },
          }),
          { Upgrade: "websocket" }
        );
        return true;
      }

      try {
        const forwarding = relayForwardingHeaders(
          req.socket && req.socket.remoteAddress,
          req.headers
        );
        const auth = await callInternal(
          fetchImpl,
          baseUrl,
          bridgeSecret,
          "authenticate",
          {
            requestUrl: req.url || pathname,
            headers: getAuthHeaders(req.url || pathname, req.headers, forwarding),
            handshake: getHandshakeOriginHeaders(req),
          },
          forwarding
        );
        if (!auth.ok) {
          // Do NOT forward the internal fetch's response headers onto the raw
          // upgrade socket — they carry chunked transfer-encoding + Next security
          // headers that collide with writeHttpError's Content-Length framing.
          // The sanitized JSON body alone is enough for the client.
          writeHttpError(socket, auth.status, auth.text || "{}");
          return true;
        }

        const wsKey = req.headers["sec-websocket-key"];
        if (!isText(wsKey)) {
          writeHttpError(
            socket,
            400,
            JSON.stringify({
              error: {
                message: "Missing sec-websocket-key header",
                code: "bad_websocket_handshake",
              },
            })
          );
          return true;
        }

        const acceptKey = createHash("sha1").update(`${wsKey}${WS_GUID}`).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${acceptKey}`,
          "",
          "",
        ].join("\r\n");

        socket.write(headers);
        if (head && head.length > 0) {
          socket.unshift(head);
        }

        new ResponsesWsSession({
          baseUrl,
          bridgeSecret,
          fetchImpl,
          socket,
          requestUrl: req.url || pathname,
          requestHeaders: req.headers,
          forwarding,
          wsFactory,
          pingIntervalMs,
          idleTimeoutMs,
          maxBufferBytes,
          maxMessageBytes,
        });
        return true;
      } catch (error) {
        // Hard Rule #12: the exception text can carry filesystem paths and stack frames —
        // keep it in the server log and give the client a fixed message.
        console.error(
          "[responses-ws-proxy] upgrade failed:",
          error instanceof Error ? error.message : String(error)
        );
        writeHttpError(
          socket,
          500,
          JSON.stringify({
            error: {
              message: "Responses WebSocket proxy failed",
              code: "responses_websocket_proxy_failed",
            },
          })
        );
        return true;
      }
    },
  };
}
