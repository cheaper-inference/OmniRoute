/**
 * Live Dashboard WebSocket Server
 *
 * Separate process (runs alongside Next.js on port 20132).
 * Forwards EventBus events to subscribed dashboard clients.
 *
 * Protocol:
 *   Client → Server: { type: "subscribe", channels: ["requests", "combo"] }
 *   Server → Client: { type: "event", channel: "requests", event: "request.started", data: {...} }
 *   Client → Server: { type: "ping" }
 *   Server → Client: { type: "pong" }
 *   Server → Client: { type: "welcome", version, sessionId, channels, backlog }
 *   Server → Client: { type: "error", code, message }
 *
 * Liveness: besides the application ping/pong above, the server sends a protocol-level
 * ping (RFC 6455 §5.5.2) each HEARTBEAT_INTERVAL_MS. Conformant clients answer it with a
 * pong control frame automatically, so a quiet-but-alive subscriber survives.
 */

import { WebSocketServer, WebSocket } from "ws";
import { createServer, type IncomingMessage, type ServerResponse } from "http";
import { randomUUID } from "crypto";
import {
  verifyDashboardSessionToken,
  DASHBOARD_SESSION_COOKIE,
} from "@/shared/utils/dashboardSessionToken";

// ── Types ─────────────────────────────────────────────────────────────────

import type { WsClientMessage, WsServerMessage, WsEventMessage, WsAuthResult } from "./types";

import { emit, on, onAny, getEventHistory, type HistoryEntry } from "@/lib/events/eventBus";

import type { DashboardEventName, DashboardEventMap, DashboardChannel } from "@/lib/events/types";

import { CHANNEL_EVENTS, getChannelForEvent } from "@/lib/events/types";
import { isAutomatedTestProcess, isBuildProcess } from "@/shared/utils/testProcess";
import { hasProxyHopHeader } from "@/server/authz/proxyHeaders";
// Pure constant module (no DB / Next.js imports) — safe to load statically here.
import { hasManageScope } from "@/shared/constants/managementScopes";
import { warnIfNonLoopbackWithoutApiKey } from "@/lib/startup/nonLoopbackApiKeyGuard";

import {
  attachRequestStreamGuards,
  installProcessCrashGuard,
} from "@/shared/utils/httpClientAbortGuard.mjs";

import {
  buildAllowedOrigins,
  buildAllowedHosts,
  isLiveWsAuthAcceptedForOrigin,
  resolveLiveWsOriginVerdict,
  type LiveWsOriginVerdict,
} from "./liveServerAllowList";

// ── Config ────────────────────────────────────────────────────────────────

const DEFAULT_PORT = 20132;
// Loopback by default. Opt-in to LAN exposure via LIVE_WS_HOST=0.0.0.0 — the
// caller is then responsible for fronting it with a TLS terminator + origin
// allow-list. Mirrors the route guard "local-only by default" posture.
const DEFAULT_HOST = "127.0.0.1";
const HEARTBEAT_INTERVAL_MS = 15_000;
const HEARTBEAT_TIMEOUT_MS = 35_000;
const MAX_CLIENTS = 500;
const MAX_EVENTS_PER_SECOND = 100;
const MAX_PENDING_MESSAGES_PER_CLIENT = 32;
const MAX_PENDING_MESSAGE_BYTES = 16_384;
/**
 * Outbound bytes a connection may have queued (ws userland buffer plus the socket's
 * write queue, i.e. `ws.bufferedAmount`) before it is dropped. A dashboard that reads
 * normally stays far below this; a client that stopped reading, or that keeps sending
 * "subscribe" to replay the backlog, reaches it and is closed instead of growing the
 * server's memory. Dropping (not skipping frames) tells the client it is out of date
 * instead of leaving it to miss frames silently. On reconnect it gets the welcome backlog
 * again: the newest events that fit in MAX_WELCOME_BACKLOG_BYTES, at most BACKLOG_MAX. That
 * can repeat events the client already had, and it can still miss events that were queued
 * but never read if larger events after them filled the byte limit.
 */
const MAX_BUFFERED_BYTES_PER_CLIENT = 4 * 1024 * 1024;
/**
 * Serialized size of the backlog replayed in one welcome frame. The newest events are
 * kept. Without a bound, one welcome could be larger than MAX_BUFFERED_BYTES_PER_CLIENT,
 * and a client on a slow link would be dropped before it ever received a full welcome.
 */
const MAX_WELCOME_BACKLOG_BYTES = 1024 * 1024;
let slowClientDrops = 0;

/** Whether a connection with this much queued output is dropped (exported for tests). */
export function isOverOutboundLimit(bufferedAmount: number): boolean {
  return bufferedAmount > MAX_BUFFERED_BYTES_PER_CLIENT;
}

/**
 * The newest entries whose JSON fits in maxBytes, oldest first (exported for tests).
 * Stops at the first entry that does not fit, so the result has no gaps. If the newest
 * entry alone is larger than maxBytes, the result is empty.
 */
export function newestWithinBytes<T>(entries: T[], maxBytes = MAX_WELCOME_BACKLOG_BYTES): T[] {
  let total = 0;
  let start = entries.length;
  while (start > 0) {
    total += Buffer.byteLength(JSON.stringify(entries[start - 1]));
    if (total > maxBytes) break;
    start--;
  }
  return entries.slice(start);
}

const ALLOWED_ORIGINS = buildAllowedOrigins();
const ALLOWED_HOSTS = buildAllowedHosts();

/**
 * The Origin verdict for a WS upgrade: allow-listed, same-origin (the dashboard's own
 * origin, relayed through the main HTTP port, KEA-9514) or forbidden.
 *
 * Delegates to `liveServerAllowList` for the actual policy; this wrapper
 * exists so the connection handler can read the closure-bound allow-lists
 * without re-parsing env on every connection.
 */
function originVerdict(request: IncomingMessage): LiveWsOriginVerdict {
  const origin = request.headers["origin"];
  const originStr = Array.isArray(origin) ? origin[0] : origin;
  return resolveLiveWsOriginVerdict(originStr, request.headers, process.env, {
    allowedOrigins: ALLOWED_ORIGINS,
    allowedHosts: ALLOWED_HOSTS,
  });
}

// ── Client State ──────────────────────────────────────────────────────────

interface ClientState {
  ws: WebSocket;
  sessionId: string;
  subscribedChannels: Set<DashboardChannel>;
  lastActivity: number;
  /** Per-second rate limit counter */
  eventCounter: number;
  eventCounterReset: number;
  /** Current IP for rate limiting */
  remoteAddress: string;
  /** Upgrade request, kept so the heartbeat can re-check its credential */
  request: IncomingMessage;
  /** True while a heartbeat re-check of the credential is in flight */
  revalidating: boolean;
  /** Origin verdict at upgrade time; a same-origin client must keep a real credential */
  originVerdict: LiveWsOriginVerdict;
}

const clients = new Map<string, ClientState>();
let eventHistoryBacklog: HistoryEntry[] = [];
const BACKLOG_MAX = 500;

// ── Auth ──────────────────────────────────────────────────────────────────

function toWebHeaders(headers: import("http").IncomingMessage["headers"]): Headers {
  const webHeaders = new Headers();

  for (const [name, value] of Object.entries(headers)) {
    if (typeof value === "string") {
      webHeaders.set(name, value);
    } else if (Array.isArray(value)) {
      webHeaders.set(name, name.toLowerCase() === "cookie" ? value.join("; ") : value.join(", "));
    }
  }

  return webHeaders;
}

// Auth-module warmer. The SSE auth graph is large (hundreds of transitive
// modules); a cold dynamic import takes several seconds and runs synchronously
// enough to stall the single-threaded event loop. Loading it lazily inside the
// connection handler meant the FIRST API-key WebSocket connection blocked the
// loop long enough that any connection arriving in that window (e.g. a
// same-origin cookie client) could not complete its handshake and timed out.
// Memoize the import and warm it once during startup (before listen) so
// connection handling never pays that cost. Kept as a dynamic import (not a
// top-level static one) to preserve the sidecar's decoupling from the SSE auth
// graph at module-load time.
let authModulePromise: Promise<typeof import("../../sse/services/auth.ts")> | null = null;
function loadAuthModule(): Promise<typeof import("../../sse/services/auth.ts")> {
  if (!authModulePromise) {
    authModulePromise = import("../../sse/services/auth.ts");
  }
  return authModulePromise;
}

// Same treatment for the API-key store: the scope lookup after validation needs
// `getApiKeyMetadata`, and the auth graph above already pulls this module in, so
// warming both together costs nothing extra while keeping the sidecar free of a
// static dependency on the DB layer.
let apiKeysModulePromise: Promise<typeof import("@/lib/db/apiKeys")> | null = null;
function loadApiKeysModule(): Promise<typeof import("@/lib/db/apiKeys")> {
  if (!apiKeysModulePromise) {
    apiKeysModulePromise = import("@/lib/db/apiKeys");
  }
  return apiKeysModulePromise;
}

/**
 * True when the upgrade's real TCP peer is this machine. Forwarding headers
 * (x-forwarded-*, x-real-ip, forwarded, via) mark a reverse-proxy or tunnel hop: the socket
 * peer is the proxy, not the local dashboard user, so fail closed — same
 * discipline as isLoopbackRequest() on the HTTP routes, which never trusts a
 * client-controllable header for locality.
 */
function isLocalWsPeer(request: import("http").IncomingMessage): boolean {
  if (hasProxyHopHeader(request.headers)) return false;
  let peer = request.socket?.remoteAddress ?? null;
  if (!peer) return false;
  peer = peer.replace(/^::ffff:/i, "");
  return peer === "127.0.0.1" || peer === "::1" || peer === "localhost";
}

/**
 * Return true when the dashboard is in open/anonymous mode — i.e. the operator
 * has explicitly disabled login (requireLogin=false) or this is a fresh
 * single-user install with no password configured running on the default
 * loopback interface. Mirrors the semantics of isAuthRequired() from
 * shared/utils/apiAuth.ts without importing Next.js-only modules.
 */
async function isLiveWsAuthRequired(request: import("http").IncomingMessage): Promise<boolean> {
  try {
    const { getSettings } = await import("@/lib/db/settings");
    const settings = await getSettings();

    // Operator explicitly disabled login.
    if (settings.requireLogin === false) return false;

    // Fresh install: no password, no OIDC, no INITIAL_PASSWORD, and the server
    // is loopback-bound (default) → allow unauthenticated dashboard access just
    // like the Next.js routes do in this mode.
    const hasPassword = typeof settings.password === "string" && settings.password.length > 0;
    const hasOidc =
      settings.oidcEnabled === true &&
      typeof settings.oidcIssuer === "string" &&
      settings.oidcIssuer.trim().length > 0;
    if (!hasPassword && !hasOidc && !process.env.INITIAL_PASSWORD) {
      const host = process.env.LIVE_WS_HOST || DEFAULT_HOST;
      const isLoopback = host === "127.0.0.1" || host === "::1" || host === "localhost";
      if (isLoopback && settings.setupComplete !== true && isLocalWsPeer(request)) return false;
    }

    return true;
  } catch {
    // Fail-closed: if we cannot read settings, require auth.
    return true;
  }
}

/**
 * The API-key checks read SQLite, not this process's key cache, on the upgrade and on
 * every heartbeat re-check. The cache is only cleared in the process that changed the
 * key, and the sidecar runs separately (scripts/start-ws-server.mjs), so a cached
 * entry could still say valid after a revoke made elsewhere.
 */
async function authorizeConnection(request: import("http").IncomingMessage): Promise<WsAuthResult> {
  const sessionId = randomUUID().slice(0, 8);

  // Skip all credential checks when the dashboard is running in open/anonymous
  // mode (requireLogin=false or a fresh loopback-bound install without a
  // password). Every other authenticated surface in the app grants anonymous
  // access in this mode; the WebSocket must behave consistently. Without this
  // bypass, a no-password deployment can never establish a Live Dashboard
  // connection because no auth_token cookie is ever issued (there is no login
  // flow to mint one). See issue #14256.
  if (!(await isLiveWsAuthRequired(request))) {
    return { authorized: true, sessionId, anonymous: true };
  }

  // Token MUST come from the Authorization header (or X-Live-WS-Token).
  // Query-string tokens leak into access logs, browser history, and Referer
  // headers — a single screenshot of the URL bar exposes the API key.
  const token = extractBearerToken(request) || extractAltTokenHeader(request);

  // Browser WebSocket clients cannot set custom Authorization headers. When
  // LiveWS is exposed same-origin through a reverse proxy, accept the existing
  // dashboard session cookie before falling back to API-key authentication. Keep
  // the check local to this sidecar so it does not import Next.js-only modules.
  if (!token) {
    if (await isDashboardCookieAuthenticated(request)) {
      return { authorized: true, sessionId };
    }
    return { authorized: false, sessionId, error: "Missing token" };
  }

  try {
    // Validate API key via the existing auth system (warmed at startup).
    const { extractApiKey, isValidApiKey } = await loadAuthModule();
    const apiKey = extractApiKey({ headers: { authorization: `Bearer ${token}` } } as any, {
      allowUrl: false,
    });

    if (!apiKey || !(await isValidApiKey(apiKey, { bypassCache: true }))) {
      return { authorized: false, sessionId, error: "Invalid API key" };
    }

    // The live channels carry operator telemetry for every tenant of the instance
    // (requests, combo routing, credential health, …), so a bearer key must hold a
    // management scope — an inference-only key is not an operator credential. The
    // env master key is materialised with `manage`, so it keeps working.
    const { getApiKeyMetadata } = await loadApiKeysModule();
    const metadata = await getApiKeyMetadata(apiKey, { bypassCache: true });
    if (!metadata || !hasManageScope(metadata.scopes ?? [])) {
      return { authorized: false, sessionId, error: "API key lacks management scope" };
    }

    return { authorized: true, sessionId };
  } catch {
    return { authorized: false, sessionId, error: "Auth system unavailable" };
  }
}

function extractAltTokenHeader(request: import("http").IncomingMessage): string | null {
  const raw = request.headers["x-live-ws-token"];
  if (Array.isArray(raw)) return raw[0] || null;
  return typeof raw === "string" ? raw : null;
}

export function getCookieValueFromHeader(
  headers: import("http").IncomingHttpHeaders,
  name: string
): string | null {
  const raw = headers.cookie;
  const cookieHeader = Array.isArray(raw) ? raw.join("; ") : raw;
  if (!cookieHeader) return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // NOTE: \\s (not \s) — this is a plain template literal, so \s would collapse to a
  // literal "s" and the pattern would only match auth_token when it is the FIRST cookie.
  // Browsers serialize the Cookie header as "a=1; b=2", so the leading-cookie case
  // (auth_token preceded by another cookie) must match too (#4004 same-origin proxy auth).
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${escaped}=([^;]*)`));
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    // Not a value this server wrote, so there is no such cookie.
    return null;
  }
}

async function isDashboardCookieAuthenticated(
  request: import("http").IncomingMessage
): Promise<boolean> {
  const token = getCookieValueFromHeader(request.headers, DASHBOARD_SESSION_COOKIE);
  if (!token || !process.env.JWT_SECRET) return false;
  return (await verifyDashboardSessionToken(token)) !== null;
}

function extractBearerToken(request: import("http").IncomingMessage): string | null {
  const auth = request.headers["authorization"];
  if (!auth || typeof auth !== "string") return null;
  const match = auth.match(/^Bearer\s+(.+)$/i);
  return match?.[1] || null;
}

// ── Protocol Handler ──────────────────────────────────────────────────────

function handleMessage(clientId: string, raw: string): void {
  const client = clients.get(clientId);
  if (!client) return;

  // Rate limiting
  const now = Date.now();
  if (now - client.eventCounterReset > 1000) {
    client.eventCounter = 0;
    client.eventCounterReset = now;
  }
  client.eventCounter++;
  if (client.eventCounter > MAX_EVENTS_PER_SECOND) {
    sendTo(client.ws, { type: "error", code: "RATE_LIMITED", message: "Too many messages" });
    return;
  }

  let msg: WsClientMessage;
  try {
    msg = JSON.parse(raw);
  } catch {
    sendTo(client.ws, { type: "error", code: "PARSE_ERROR", message: "Invalid JSON" });
    return;
  }
  if (typeof msg !== "object" || msg === null) {
    sendTo(client.ws, { type: "error", code: "PARSE_ERROR", message: "Expected a JSON object" });
    return;
  }

  // Inbound messages do not count as liveness: a client can keep writing while it has
  // stopped reading. Only a protocol pong refreshes lastActivity (see startHeartbeat).
  switch (msg.type) {
    case "subscribe": {
      // Keep only known channel names: the welcome echoes them, so a client-supplied
      // array would otherwise make the welcome as large as the inbound frame.
      const requested: unknown[] = Array.isArray(msg.channels) ? msg.channels : [];
      const channels = [
        ...new Set(
          requested.filter(
            (c): c is DashboardChannel => typeof c === "string" && Object.hasOwn(CHANNEL_EVENTS, c)
          )
        ),
      ];
      client.subscribedChannels = new Set(channels);

      // Send buffered events that match subscribed channels
      const relevantHistory = eventHistoryBacklog.filter((h) => {
        const ch = getChannelForEvent(h.event as DashboardEventName);
        return ch && channels.includes(ch);
      });
      const replay = newestWithinBytes(
        relevantHistory.map((h) => ({
          event: h.event,
          channel: getChannelForEvent(h.event as DashboardEventName),
          data: h.payload,
          timestamp: h.timestamp,
        }))
      );

      sendTo(client.ws, {
        type: "welcome",
        version: "1.0.0",
        sessionId: client.sessionId,
        serverTime: now,
        channels,
        backlog: replay.length,
        data: replay,
      } as any);
      break;
    }

    case "ping":
      sendTo(client.ws, { type: "pong" } as WsServerMessage);
      break;
  }
}

// ── Send ──────────────────────────────────────────────────────────────────

function sendTo(ws: WebSocket, msg: WsServerMessage | Record<string, unknown>): void {
  if (ws.readyState !== WebSocket.OPEN) return;
  // Every outbound frame, including the subscribe replay in the welcome, passes here,
  // so this one check bounds both a slow reader and replay amplification. terminate()
  // fires "close", which removes the client from the map.
  if (isOverOutboundLimit(ws.bufferedAmount)) {
    slowClientDrops++;
    let clientId = "unauthenticated";
    for (const [id, client] of clients) {
      if (client.ws === ws) clientId = id;
    }
    // One line per dropped connection: after terminate() readyState is no longer OPEN.
    console.warn(
      "[LiveWS] Dropping slow client %s: %d bytes queued [%d dropped since start]",
      clientId,
      ws.bufferedAmount,
      slowClientDrops
    );
    ws.terminate();
    return;
  }
  ws.send(JSON.stringify(msg));
}

// ── Event Bus → WebSocket Bridge ──────────────────────────────────────────

function publishDashboardEvent(
  event: DashboardEventName,
  payload: unknown,
  timestamp = Date.now()
): boolean {
  const channel = getChannelForEvent(event);
  if (!channel) return false;

  // Store in backlog so clients that subscribe just after a run still receive it.
  eventHistoryBacklog.push({ event, payload, timestamp });
  if (eventHistoryBacklog.length > BACKLOG_MAX) {
    eventHistoryBacklog.shift();
  }

  const msg: WsEventMessage = {
    type: "event",
    channel,
    event,
    data: payload,
  };

  for (const [clientId, client] of clients) {
    if (client.ws.readyState !== WebSocket.OPEN) {
      clients.delete(clientId);
      continue;
    }
    if (client.subscribedChannels.has(channel)) {
      sendTo(client.ws, msg);
    }
  }

  return true;
}

function subscribeToEventBus(): () => void {
  return onAny((event: DashboardEventName, payload: unknown) => {
    publishDashboardEvent(event, payload);
  });
}

function isLoopbackRequest(req: IncomingMessage): boolean {
  // A same-host reverse proxy also connects from loopback; its forwarding headers are
  // what tells its remote callers apart from the local publisher — same discipline as
  // isLocalWsPeer() on the upgrade path. The publisher posts without such headers.
  if (hasProxyHopHeader(req.headers)) return false;
  const addr = req.socket.remoteAddress;
  return addr === "127.0.0.1" || addr === "::1" || addr === "::ffff:127.0.0.1";
}

function handleInternalEventRequest(req: IncomingMessage, res: ServerResponse): void {
  if (req.method !== "POST" || req.url !== "/__omniroute_event") {
    res.writeHead(404).end();
    return;
  }
  if (!isLoopbackRequest(req)) {
    res.writeHead(403, { "content-type": "application/json" }).end(JSON.stringify({ ok: false }));
    return;
  }

  let body = "";
  req.setEncoding("utf8");
  req.on("data", (chunk) => {
    body += chunk;
    if (body.length > 1_000_000) {
      req.destroy(new Error("Internal event payload too large"));
    }
  });
  req.on("error", () => {
    if (!res.headersSent) res.writeHead(400).end();
  });
  req.on("end", () => {
    try {
      const parsed = JSON.parse(body || "{}");
      const event = parsed.event as DashboardEventName;
      if (!Object.values(CHANNEL_EVENTS).some((events) => events.includes(event))) {
        res
          .writeHead(400, { "content-type": "application/json" })
          .end(JSON.stringify({ ok: false }));
        return;
      }
      const ok = publishDashboardEvent(
        event,
        parsed.payload,
        Number(parsed.timestamp) || Date.now()
      );
      res
        .writeHead(ok ? 202 : 400, { "content-type": "application/json" })
        .end(JSON.stringify({ ok }));
    } catch {
      res.writeHead(400, { "content-type": "application/json" }).end(JSON.stringify({ ok: false }));
    }
  });
}

async function seedLatestCompressionRunFromDb(): Promise<void> {
  try {
    const { getLatestCompressionAnalyticsRun } = await import("@/lib/db/compressionAnalytics");
    const row = getLatestCompressionAnalyticsRun();
    if (!row) return;

    const originalTokens = Number(row.original_tokens) || 0;
    const compressedTokens = Number(row.compressed_tokens) || 0;
    const savingsPercent =
      originalTokens > 0
        ? Math.round(((originalTokens - compressedTokens) / originalTokens) * 100)
        : 0;
    const timestamp = Number.isFinite(Date.parse(row.timestamp))
      ? Date.parse(row.timestamp)
      : Date.now();

    publishDashboardEvent(
      "compression.completed",
      {
        requestId: row.request_id || `analytics-${row.id}`,
        comboId: row.compression_combo_id || row.combo_id || null,
        mode: row.mode,
        originalTokens,
        compressedTokens,
        savingsPercent,
        engineBreakdown: [
          {
            engine: row.engine || row.mode || "compression",
            originalTokens,
            compressedTokens,
            savingsPercent,
            techniquesUsed: [],
            rulesApplied: [],
            durationMs: row.duration_ms ?? undefined,
          },
        ],
        validationWarnings: [],
        fallbackApplied: Boolean(row.validation_fallback),
        timestamp,
      },
      timestamp
    );
    console.log(
      "[LiveWS] Seeded latest compression run from analytics: %s",
      row.request_id || row.id
    );
  } catch (err) {
    console.warn(
      "[LiveWS] Could not seed compression analytics backlog: %s",
      err instanceof Error ? err.message : String(err)
    );
  }
}

// ── Heartbeat ─────────────────────────────────────────────────────────────

/**
 * Begin a heartbeat credential re-check. Returns false when one is already in
 * flight for this client, so overlapping heartbeats do not stack authorize calls.
 */
export function beginClientRevalidation(client: { revalidating: boolean }): boolean {
  if (client.revalidating) return false;
  client.revalidating = true;
  return true;
}

/**
 * True when a finished re-check should close this client. Skip when the
 * credential still passes, or when the map entry for `clientId` was removed or
 * replaced while the check was in flight (closing the old socket would then
 * hit the wrong connection).
 */
export function shouldCloseClientAfterRevalidation<T extends object>(
  authorized: boolean,
  clientId: string,
  client: T,
  map: Map<string, T>
): boolean {
  return !authorized && map.get(clientId) === client;
}

/**
 * Re-run the upgrade-time authorization for an open connection. The credential is
 * otherwise only checked once, so a key revoked, disabled, expired, deleted or cut
 * below `manage` — or a dashboard session ended by sign-out or a password change —
 * would keep streaming operator telemetry for as long as the socket stays up. A
 * credential that no longer passes gets the same 4001 a new connection would, and so
 * does a check that fails because the database cannot be read (fail closed).
 */
function revalidateClient(clientId: string, client: ClientState): void {
  if (!beginClientRevalidation(client)) return;
  authorizeConnection(client.request)
    .catch((): WsAuthResult => ({ authorized: false, sessionId: clientId }))
    .then((auth) => {
      const accepted = isLiveWsAuthAcceptedForOrigin(client.originVerdict, auth);
      if (!shouldCloseClientAfterRevalidation(accepted, clientId, client, clients)) return;
      clients.delete(clientId);
      sendTo(client.ws, {
        type: "error",
        code: "UNAUTHORIZED",
        message: auth.error || "Unauthorized",
      });
      client.ws.close(4001, "Unauthorized");
    })
    .finally(() => {
      client.revalidating = false;
    })
    .catch((err: unknown) => {
      if (clients.get(clientId) === client) clients.delete(clientId);
      console.error(
        "[LiveWS] Client revalidation failed: %s",
        err instanceof Error ? err.name : "UnknownError"
      );
      try {
        client.ws.terminate();
      } catch (terminateError) {
        console.error(
          "[LiveWS] Failed to terminate client after revalidation: %s",
          terminateError instanceof Error ? terminateError.name : "UnknownError"
        );
      }
    });
}

function startHeartbeat(server: WebSocketServer): void {
  const interval = setInterval(() => {
    const now = Date.now();
    for (const [clientId, client] of clients) {
      if (client.ws.readyState !== WebSocket.OPEN) {
        clients.delete(clientId);
        continue;
      }
      // Check heartbeat timeout
      if (now - client.lastActivity > HEARTBEAT_TIMEOUT_MS) {
        client.ws.terminate();
        clients.delete(clientId);
        continue;
      }
      // Send the application-level heartbeat response for clients that still rely on it.
      sendTo(client.ws, { type: "pong" } as WsServerMessage);
      // Protocol-level ping: the client's automatic pong reply is what keeps a
      // silent-but-alive subscriber alive, while a half-open socket stays silent and is
      // still reaped. Nothing here refreshes lastActivity — only a received pong does,
      // so #10452 holds.
      client.ws.ping();
      revalidateClient(clientId, client);
    }
  }, HEARTBEAT_INTERVAL_MS);
  // Don't keep the process alive solely for the heartbeat (it is also cleared on close).
  (interval as { unref?: () => void })?.unref?.();

  server.on("close", () => clearInterval(interval));
}

// ── Server Start ──────────────────────────────────────────────────────────

/**
 * Start the live dashboard WebSocket server.
 *
 * Bound to 127.0.0.1 by default. Set LIVE_WS_HOST=0.0.0.0 to expose on the
 * LAN — the caller is then responsible for fronting it with TLS + an Origin
 * allow-list via LIVE_WS_ALLOWED_ORIGINS.
 */
export async function startLiveDashboardServer(
  port = DEFAULT_PORT,
  host = DEFAULT_HOST
): Promise<import("http").Server> {
  // Safety net: a client aborting a connection can emit `Error: aborted`/
  // ECONNRESET on the request stream; without this the single missed listener
  // becomes an uncaughtException that kills the server. Benign aborts are
  // swallowed; genuine errors still crash loudly (#fix-dev-server-aborted).
  installProcessCrashGuard();
  if (!process.env.JWT_SECRET) {
    console.warn(
      "  \x1b[33m⚠ Warning: JWT_SECRET is not set in the environment.\x1b[0m\n" +
        "    Dashboard cookie-based WebSocket authentication will fail.\n" +
        "    Please ensure JWT_SECRET is configured in your .env file."
    );
  }

  const server = createServer((req, res) => {
    // Absorb client-abort errors (browser closes the socket during navigation/
    // HMR/bfcache) on the request/response streams so they never surface as an
    // uncaughtException that kills the server (#fix-dev-server-aborted).
    attachRequestStreamGuards(req, res);
    handleInternalEventRequest(req, res);
  });
  const wss = new WebSocketServer({ server });

  // Subscribe to EventBus
  const unsubscribe = subscribeToEventBus();
  await seedLatestCompressionRunFromDb();

  // Warm the auth module before accepting clients so the first API-key connection
  // does not block the event loop on a cold import — which would starve concurrent
  // WebSocket handshakes (see loadAuthModule). A failed warm is non-fatal: the
  // handler retries the import lazily.
  await loadAuthModule().catch(() => {});
  await loadApiKeysModule().catch(() => {});

  const acceptClient = async (ws: WebSocket, request: IncomingMessage): Promise<void> => {
    const pendingMessages: string[] = [];
    let activeClientId: string | null = null;

    // Listen before the first refusal and the first await, so an early socket error is
    // handled like a later one.
    ws.on("error", (err) => {
      const who = activeClientId ?? "unauthenticated";
      console.error("[LiveWS] Client error %s: %s", who, err.message);
      if (activeClientId) clients.delete(activeClientId);
    });

    // Clients can send the subscribe frame immediately after the WS open event,
    // while dashboard cookie/API-key auth is still resolving. Queue those early
    // messages so the first subscribe is not dropped.
    ws.on("message", (data) => {
      const raw = data.toString();
      if (!activeClientId) {
        if (
          pendingMessages.length >= MAX_PENDING_MESSAGES_PER_CLIENT ||
          raw.length > MAX_PENDING_MESSAGE_BYTES
        ) {
          sendTo(ws, { type: "error", code: "RATE_LIMITED", message: "Too many early messages" });
          ws.close(4008, "Too many early messages");
          return;
        }
        pendingMessages.push(raw);
        return;
      }
      handleMessage(activeClientId, raw);
    });

    // Origin check — browsers always send Origin on the WS upgrade; reject
    // unknown origins to stop drive-by cross-origin WebSocket from a victim
    // page. Non-browser clients (CLI / MCP) omit Origin and are accepted
    // only when bound to loopback (see isOriginAllowed). The dashboard's own
    // origin, relayed through the main HTTP port, is accepted too, but only
    // with a real credential (checked after authorization below).
    const verdict = originVerdict(request);
    if (verdict === "forbidden") {
      sendTo(ws, { type: "error", code: "FORBIDDEN_ORIGIN", message: "Origin not allowed" });
      ws.close(4003, "Forbidden origin");
      return;
    }

    // Enforce max clients
    if (clients.size >= MAX_CLIENTS) {
      sendTo(ws, { type: "error", code: "SERVER_FULL", message: "Max clients reached" });
      ws.close(1013, "Server full");
      return;
    }

    // Authorize
    const auth = await authorizeConnection(request);
    if (!auth.authorized) {
      sendTo(ws, { type: "error", code: "UNAUTHORIZED", message: auth.error || "Unauthorized" });
      ws.close(4001, "Unauthorized");
      return;
    }
    if (!isLiveWsAuthAcceptedForOrigin(verdict, auth)) {
      // Same-origin but anonymous: refused like an unknown origin (KEA-9514).
      sendTo(ws, { type: "error", code: "FORBIDDEN_ORIGIN", message: "Origin not allowed" });
      ws.close(4003, "Forbidden origin");
      return;
    }
    // The client left while its credential was checked; its "close" event has already passed.
    if (ws.readyState !== WebSocket.OPEN) return;

    const clientId = auth.sessionId;
    activeClientId = clientId;
    const client: ClientState = {
      ws,
      sessionId: clientId,
      subscribedChannels: new Set(),
      lastActivity: Date.now(),
      eventCounter: 0,
      eventCounterReset: Date.now(),
      remoteAddress: request.socket?.remoteAddress || "unknown",
      request,
      revalidating: false,
      originVerdict: verdict,
    };

    clients.set(clientId, client);

    // Constant format string + %s args — keeps clientId / remoteAddress out
    // of the format slot so a malicious value cannot forge log lines via
    // injected format specifiers (CWE-134).
    console.log(
      "[LiveWS] Client connected: %s (%s) [%d total]",
      clientId,
      client.remoteAddress,
      clients.size
    );

    // Replay any subscribe/ping frames sent while auth was still pending.
    for (const raw of pendingMessages.splice(0)) {
      handleMessage(clientId, raw);
    }

    // Handle close
    ws.on("close", () => {
      clients.delete(clientId);
      console.log("[LiveWS] Client disconnected: %s [%d remaining]", clientId, clients.size);
    });

    // A control-frame pong (RFC 6455 §5.5.3) from the client is the only signal that
    // proves the socket is not half-open (see startHeartbeat).
    ws.on("pong", () => {
      const current = clients.get(clientId);
      if (current) current.lastActivity = Date.now();
    });
  };

  wss.on("connection", (ws, request) => {
    // A connection that cannot be set up is closed with the standard internal-error code.
    acceptClient(ws, request).catch((err: unknown) => {
      console.error(
        "[LiveWS] Connection setup failed: %s",
        err instanceof Error ? err.name : "UnknownError"
      );
      ws.close(1011, "Internal error");
    });
  });

  // Heartbeat
  startHeartbeat(wss);

  // Cleanup on close
  wss.on("close", () => {
    unsubscribe();
    clients.clear();
  });

  return new Promise((resolve, reject) => {
    // Reject on bind failure (e.g. EADDRINUSE when the API bridge already holds
    // 20129) instead of crashing the process — the crash-loop of issue #6324.
    // The listener MUST be on `wss`, not `server`: ws re-emits the server's
    // "error" via wss.emit(), which throws synchronously when wss has no
    // listener — before any `server.on("error")` handler could run. The server
    // never opened, so wss.on("close") won't fire; release the EventBus
    // subscription here so a failed start leaks nothing.
    wss.once("error", (err: NodeJS.ErrnoException) => {
      unsubscribe();
      clients.clear();
      reject(err);
    });
    server.listen(port, host, () => {
      console.log("[LiveWS] Dashboard WebSocket server listening on %s:%d", host, port);
      resolve(server);
    });
  });
}

// ── Auto-start on import ──────────────────────────────────────────────────
//
// Default: ON, bound to loopback (127.0.0.1). The live dashboard WebSocket
// starts automatically unless explicitly disabled. To disable, set:
//   OMNIROUTE_ENABLE_LIVE_WS=0   (or "false")
//
// LAN exposure remains opt-in via LIVE_WS_HOST=0.0.0.0 combined with
// LIVE_WS_ALLOWED_ORIGINS. DEFAULT_HOST stays "127.0.0.1".
//
// Build/test environments never auto-start regardless of the flag.

function isBuildOrTest(): boolean {
  return isBuildProcess() || isAutomatedTestProcess();
}

export function isLiveWsEnabled(): boolean {
  const v = process.env.OMNIROUTE_ENABLE_LIVE_WS;
  if (v === undefined) return true; // default ON (loopback-bound)
  return v === "1" || v.toLowerCase() === "true";
}

if (!isBuildOrTest() && isLiveWsEnabled()) {
  const port = parseInt(process.env.LIVE_WS_PORT || String(DEFAULT_PORT), 10);
  const host = process.env.LIVE_WS_HOST || DEFAULT_HOST;
  warnIfNonLoopbackWithoutApiKey("Live dashboard WebSocket", host);
  startLiveDashboardServer(port, host).catch((err) => {
    console.error("[LiveWS] Failed to start: %s", err instanceof Error ? err.message : String(err));
  });
}
