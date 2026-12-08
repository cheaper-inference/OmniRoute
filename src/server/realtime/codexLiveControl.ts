import { Agent as HttpsAgent } from "node:https";

import { HttpsProxyAgent } from "https-proxy-agent";
import WebSocket from "ws";
import { z } from "zod";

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
const MAX_AGENT_TEXT_BYTES = 16_384;
const MAX_NATIVE_APPEND_BYTES = 500;
const MAX_PENDING_WRITE_BYTES = 128 * 1024;
const WRITE_TIMEOUT_MS = 10_000;

const requestIdSchema = z
  .string()
  .max(256)
  .refine((value) => value.trim().length > 0);
const delegationEventSchema = z.object({
  item: z.object({
    type: z.literal("delegation"),
    target: z.literal("client"),
    id: requestIdSchema,
    content: z.array(z.unknown()),
  }),
});
const inputTextSchema = z.object({ type: z.literal("input_text"), text: z.string() });
const eventTypeSchema = z.object({ type: z.string() });

type ProviderEndReason = "provider_closed" | "provider_failed" | "provider_timeout";
type AgentDelegation = { request_id: string; task: string };
type AgentResult = { request_id: string; text: string };

export interface CodexLiveAgentSideband {
  markProviderReady(): void;
  markProviderUnavailable(): void;
  requestDelegation(delegation: AgentDelegation): void;
  providerEnded(reason: ProviderEndReason): void;
}

interface ControlOptions extends CodexLiveCallIdentity {
  account: CodexLiveAccount;
  agent?: CodexLiveAgentSideband;
  onClose(): void;
}

type SidebandSocket = Pick<
  WebSocket,
  "on" | "once" | "readyState" | "bufferedAmount" | "send" | "close" | "terminate"
>;
type SocketFactory = (
  url: URL,
  options: WebSocket.ClientOptions & { maxBufferedChunks: number; maxFragments: number }
) => SidebandSocket;
const openSocket: SocketFactory = (url, options) => new WebSocket(url, options);

function isBoundedText(text: string) {
  return text.trim().length > 0 && Buffer.byteLength(text) <= MAX_AGENT_TEXT_BYTES;
}

function readDelegation(value: unknown): AgentDelegation | undefined {
  const event = delegationEventSchema.safeParse(value);
  if (!event.success) return;
  const { id, content } = event.data.item;
  const fragments: string[] = [];
  let bytes = 0;
  for (const fragment of content) {
    const input = inputTextSchema.safeParse(fragment);
    if (!input.success) continue;
    bytes += Buffer.byteLength(input.data.text);
    if (bytes > MAX_AGENT_TEXT_BYTES) return;
    fragments.push(input.data.text);
  }
  const task = fragments.join("");
  if (task.trim().length > 0) return { request_id: id, task };
}

function handleAgentEvent(data: Buffer, agent: CodexLiveAgentSideband, fail: () => void) {
  let value: unknown;
  try {
    value = JSON.parse(data.toString("utf8"));
  } catch {
    return;
  }
  const event = eventTypeSchema.safeParse(value);
  if (event.data?.type === "delegation.created") {
    const delegation = readDelegation(value);
    if (delegation) agent.requestDelegation(delegation);
  } else if (event.data?.type === "error") {
    fail();
  }
}

function contextFrames(text: string, requestId?: string) {
  if (!isBoundedText(text)) throw new Error("Invalid Codex Live context");
  const event =
    requestId === undefined
      ? { type: "session.context.append" }
      : { type: "delegation.context.append", delegation_item_id: requestId };
  const bytes = Buffer.from(text);
  const frames: string[] = [];
  for (let start = 0; start < bytes.length;) {
    let end = Math.min(start + MAX_NATIVE_APPEND_BYTES, bytes.length);
    // Keep every UTF-8 code point intact at the native frame boundary.
    while (end < bytes.length && (bytes[end] & 0xc0) === 0x80) end -= 1;
    frames.push(
      JSON.stringify({
        ...event,
        channel: "speakable",
        content: [{ type: "input_text", text: bytes.toString("utf8", start, end) }],
      })
    );
    start = end;
  }
  return frames;
}

function sendContextFrames(
  active: SidebandSocket,
  frames: string[],
  pendingWrites: Set<() => void>
): Promise<void> {
  return new Promise((resolve, reject) => {
    let remaining = frames.length;
    const timer = setTimeout(() => active.terminate(), WRITE_TIMEOUT_MS);
    timer.unref();
    const rejectWrite = () => {
      clearTimeout(timer);
      pendingWrites.delete(rejectWrite);
      reject(new Error("Codex Live sideband write interrupted"));
    };
    const onWrite = (error?: Error) => {
      if (!pendingWrites.has(rejectWrite)) return;
      if (error || active.readyState !== WebSocket.OPEN) {
        active.terminate();
      } else if (--remaining === 0) {
        clearTimeout(timer);
        pendingWrites.delete(rejectWrite);
        resolve();
      }
    };
    pendingWrites.add(rejectWrite);
    try {
      for (const frame of frames) {
        if (active.readyState !== WebSocket.OPEN) break;
        active.send(frame, onWrite);
      }
    } catch {
      active.terminate();
    }
  });
}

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
 * Attach to the exact call created by OmniRoute. Codex configures the session in
 * the SDP POST. An existing call can use the sideband as soon as its WSS upgrade
 * succeeds, while the peer establishes media independently.
 * https://github.com/openai/codex/blob/1ba03545ac700b0fd79cef72ab60746caf3e71af/codex-rs/codex-api/src/endpoint/realtime_websocket/methods.rs#L1064-L1108
 */
export function activateCodexLiveControl(
  { callId, sessionId, account, agent, onClose }: ControlOptions,
  createSocket: SocketFactory = openSocket
) {
  if (!CALL_ID_PATTERN.test(callId)) throw new Error("Invalid Codex Live call identifier");

  const url = new URL(encodeURIComponent(callId), LIVE_ENDPOINT);
  let socket: SidebandSocket | undefined;
  let retryTimer: NodeJS.Timeout | undefined;
  let closeTimer: NodeJS.Timeout | undefined;
  let retries = 0;
  let attached = false;
  let providerReady = false;
  let stopping: ProviderEndReason | undefined;
  let finished = false;
  let agentEnded = false;
  const pendingWrites = new Set<() => void>();
  const trackingTimer = setTimeout(() => {
    if (stopping) finish(stopping);
    else stop("provider_timeout");
  }, TRACKING_TIMEOUT_MS);
  trackingTimer.unref();

  function endAgent(reason: ProviderEndReason) {
    if (!agent || agentEnded) return;
    agentEnded = true;
    agent.providerEnded(reason);
  }

  function finish(reason: ProviderEndReason) {
    if (finished) return;
    finished = true;
    clearTimeout(trackingTimer);
    clearTimeout(retryTimer);
    clearTimeout(closeTimer);
    socket?.terminate();
    socket = undefined;
    endAgent(reason);
    onClose();
  }

  function sendHangup(active: SidebandSocket) {
    // Native Frameless Bidi control message. A normal browser hang-up closes the
    // peer. This requests an upstream close when the sideband is available.
    try {
      active.send('{"type":"session.close"}');
      active.close(1000);
    } catch {
      active.terminate();
    }
  }

  function holdUnconfirmedHangup(reason: ProviderEndReason) {
    // The audio peer can still be active while the agent sideband is disconnected.
    return agent !== undefined && attached && reason !== "provider_timeout";
  }

  function stop(reason: ProviderEndReason) {
    if (finished || stopping) return;
    stopping = reason;
    clearTimeout(retryTimer);
    if (reason === "provider_failed") endAgent(reason);
    const active = socket;
    if (!active) {
      if (!holdUnconfirmedHangup(reason)) finish(reason);
      return;
    }

    closeTimer = setTimeout(() => {
      if (holdUnconfirmedHangup(reason)) active.terminate();
      else finish(reason);
    }, CLOSE_TIMEOUT_MS);
    closeTimer.unref();
    if (active.readyState === WebSocket.OPEN) sendHangup(active);
  }

  function retryOrHold(status?: number, failure?: ProviderEndReason) {
    if (finished) return;
    if (
      status === 410 ||
      (status === 404 && attached) ||
      (stopping && !holdUnconfirmedHangup(stopping))
    ) {
      finish(stopping ?? "provider_closed");
      return;
    }
    if (stopping) return;
    const delay = RETRY_DELAY_MS[retries];
    if (
      failure === "provider_failed" ||
      delay === undefined ||
      (status !== undefined && status !== 404 && status < 500)
    ) {
      // Losing the observer does not prove the independently negotiated RTP call ended.
      log.warn("REALTIME", "Codex Live call observer unavailable");
      endAgent(failure ?? "provider_failed");
      return;
    }

    retries += 1;
    retryTimer = setTimeout(connect, delay);
    retryTimer.unref();
  }

  async function writeContext(text: string, requestId?: string) {
    const active = socket;
    if (
      !agent ||
      agentEnded ||
      stopping ||
      !providerReady ||
      active?.readyState !== WebSocket.OPEN
    ) {
      throw new Error("Codex Live sideband unavailable");
    }

    const frames = contextFrames(text, requestId);
    const pendingBytes = frames.reduce(
      (sum, frame) => sum + Buffer.byteLength(frame),
      active.bufferedAmount
    );
    if (pendingBytes > MAX_PENDING_WRITE_BYTES) throw new Error("Codex Live sideband busy");
    await sendContextFrames(active, frames, pendingWrites);
  }

  function connect() {
    const handshake = new AbortController();
    let transport: ReturnType<typeof sidebandAgent> | undefined;
    let active: SidebandSocket;
    let status: number | undefined;
    let failure: ProviderEndReason | undefined;
    try {
      transport = sidebandAgent(account.proxyConfig, handshake.signal);
      active = createSocket(url, {
        agent: transport,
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
      transport?.destroy();
      log.warn("REALTIME", "Codex Live call observer could not initialize");
      queueMicrotask(() => endAgent("provider_failed"));
      return;
    }
    socket = active;
    const handshakeTimer = setTimeout(() => {
      failure = "provider_timeout";
      active.terminate();
    }, HANDSHAKE_TIMEOUT_MS);
    handshakeTimer.unref();
    active.once("open", () => {
      clearTimeout(handshakeTimer);
      attached = true;
      if (stopping) {
        sendHangup(active);
      } else if (agent) {
        providerReady = true;
        agent.markProviderReady();
      }
    });
    if (agent) {
      active.on("message", (data, isBinary) => {
        if (socket !== active || !providerReady || stopping || isBinary || !Buffer.isBuffer(data))
          return;
        handleAgentEvent(data, agent, () => stop("provider_failed"));
      });
    }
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
      clearTimeout(closeTimer);
      handshake.abort();
      transport.destroy();
      socket = undefined;
      const wasReady = providerReady;
      providerReady = false;
      // Some native frames may have reached the provider. End agent control instead of replaying.
      if (pendingWrites.size > 0) {
        failure = "provider_failed";
        for (const rejectWrite of pendingWrites) rejectWrite();
      }
      // Native Codex recognizes close 1000 as terminal for Frameless Bidi.
      if (code === 1000) {
        finish(stopping ?? failure ?? "provider_closed");
      } else {
        if (wasReady && !stopping) agent?.markProviderUnavailable();
        retryOrHold(status, failure);
      }
    });
  }

  connect();
  return {
    appendContext: (text: string) => writeContext(text),
    sendResult: async ({ request_id, text }: AgentResult) => {
      if (!requestIdSchema.safeParse(request_id).success)
        throw new Error("Invalid Codex Live delegation identifier");
      await writeContext(text, request_id);
    },
    close: () => stop("provider_closed"),
  };
}
