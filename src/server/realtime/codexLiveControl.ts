import { Agent as HttpsAgent } from "node:https";

import { HttpsProxyAgent } from "https-proxy-agent";
import WebSocket from "ws";

import type {
  CodexLiveAccount,
  CodexLiveCallIdentity,
} from "@omniroute/open-sse/services/realtime/codexLive.ts";
import { detectIpLiteralFamily } from "@omniroute/open-sse/utils/proxyFamily.ts";
import * as log from "@/sse/utils/logger";

const LIVE_ENDPOINT = "wss://api.openai.com/v1/live/";
const CALL_ID_PATTERN = /^(?:rtc_[a-z\d_-]{1,128}|[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12})$/i;
const RETRY_DELAY_MS = [100, 300, 800, 2000, 5000];
const HANDSHAKE_TIMEOUT_MS = 15_000;
const CLOSE_TIMEOUT_MS = 1_000;
const TRACKING_TIMEOUT_MS = 60 * 60_000;

interface ControlOptions extends CodexLiveCallIdentity {
  account: CodexLiveAccount;
  onClose(): void;
}

type SidebandSocket = Pick<WebSocket, "once" | "readyState" | "send" | "close" | "terminate">;
type SocketFactory = (
  url: URL,
  options: WebSocket.ClientOptions & { maxBufferedChunks: number; maxFragments: number }
) => SidebandSocket;
const openSocket: SocketFactory = (url, options) => new WebSocket(url, options);

function sidebandAgent(proxy: string | null, signal: AbortSignal) {
  if (proxy === null) return new HttpsAgent({ keepAlive: false });
  const url = new URL(proxy);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Codex Live requires an HTTP CONNECT proxy");
  }
  const directive = url.searchParams.get("family");
  const family = directive === "ipv4" ? 4 : directive === "ipv6" ? 6 : undefined;
  const literalFamily = detectIpLiteralFamily(url.hostname);
  if (family && literalFamily && family !== literalFamily) {
    throw new Error("Codex Live proxy address family does not match the configured host");
  }
  return new HttpsProxyAgent(url, { family, signal });
}

/**
 * Observe the exact call created by OmniRoute. Codex v3 configures voice in the
 * SDP POST, so the browser can establish media while the observer attaches.
 * https://github.com/openai/codex/blob/1ba03545ac700b0fd79cef72ab60746caf3e71af/codex-rs/core/src/realtime_conversation.rs#L1020-L1049
 */
export function activateCodexLiveControl(
  { callId, sessionId, account, onClose }: ControlOptions,
  createSocket: SocketFactory = openSocket
) {
  if (!CALL_ID_PATTERN.test(callId)) throw new Error("Invalid Codex Live call identifier");

  const url = new URL(encodeURIComponent(callId), LIVE_ENDPOINT);
  let socket: SidebandSocket | undefined;
  let retryTimer: NodeJS.Timeout | undefined;
  let closeTimer: NodeJS.Timeout | undefined;
  let retries = 0;
  let attached = false;
  let stopping = false;
  let finished = false;
  const trackingTimer = setTimeout(close, TRACKING_TIMEOUT_MS);
  trackingTimer.unref();

  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(trackingTimer);
    clearTimeout(retryTimer);
    clearTimeout(closeTimer);
    socket?.terminate();
    socket = undefined;
    onClose();
  }

  function sendHangup(active: SidebandSocket) {
    // Native Frameless Bidi control message. A normal browser hang-up closes the
    // peer. This is only for local cancellation or expiry.
    active.send('{"type":"session.close"}');
    active.close(1000);
  }

  function close() {
    if (finished || stopping) return;
    stopping = true;
    clearTimeout(retryTimer);
    if (!socket) {
      finish();
      return;
    }

    closeTimer = setTimeout(finish, CLOSE_TIMEOUT_MS);
    closeTimer.unref();
    if (socket.readyState === WebSocket.OPEN) sendHangup(socket);
  }

  function retryOrHold(status?: number) {
    if (finished) return;
    if (stopping || status === 410 || (status === 404 && attached)) {
      finish();
      return;
    }
    const delay = RETRY_DELAY_MS[retries];
    if (delay === undefined || (status !== undefined && status !== 404 && status < 500)) {
      // Losing the observer does not prove the independently negotiated RTP call ended.
      log.warn("REALTIME", "Codex Live call observer unavailable");
      return;
    }

    retries += 1;
    retryTimer = setTimeout(connect, delay);
    retryTimer.unref();
  }

  function connect() {
    const handshake = new AbortController();
    let agent: ReturnType<typeof sidebandAgent> | undefined;
    let active: SidebandSocket;
    let status: number | undefined;
    try {
      agent = sidebandAgent(account.proxyConfig, handshake.signal);
      active = createSocket(url, {
        agent,
        followRedirects: false,
        handshakeTimeout: HANDSHAKE_TIMEOUT_MS,
        maxPayload: 2 * 1024 * 1024,
        maxBufferedChunks: 1024,
        maxFragments: 1024,
        perMessageDeflate: false,
        headers: {
          authorization: `Bearer ${account.accessToken}`,
          "chatgpt-account-id": account.accountId,
          "openai-alpha": "quicksilver=v2",
          "x-session-id": sessionId,
          "voice-session-id": sessionId,
        },
      });
    } catch {
      handshake.abort();
      agent?.destroy();
      log.warn("REALTIME", "Codex Live call observer could not initialize");
      return;
    }
    socket = active;
    const handshakeTimer = setTimeout(() => active.terminate(), HANDSHAKE_TIMEOUT_MS);
    handshakeTimer.unref();
    active.once("open", () => {
      clearTimeout(handshakeTimer);
      attached = true;
      if (stopping) sendHangup(active);
    });
    active.once("unexpected-response", (_request, response) => {
      status = response.statusCode;
      response.destroy();
      active.terminate();
    });
    active.once("error", () => {
      // ws follows errors with a close. Error details may include upstream data.
    });
    active.once("close", (code) => {
      clearTimeout(handshakeTimer);
      handshake.abort();
      agent.destroy();
      socket = undefined;
      // Native Codex recognizes close 1000 as terminal for Frameless Bidi.
      if (code === 1000) finish();
      else retryOrHold(status);
    });
  }

  connect();
  return { close };
}
