import { Agent as HttpsAgent } from "node:https";

import { HttpsProxyAgent } from "https-proxy-agent";
import WebSocket from "ws";
import { z } from "zod";

import { detectIpLiteralFamily } from "../../utils/proxyFamily.ts";
import { isRealtimeModel } from "../../config/realtimeRegistry.ts";
import type { RealtimeAdapter, RealtimeClientAction, RealtimeConnectOptions } from "./adapter.ts";

const OPENAI_REALTIME_URL = "https://api.openai.com/v1/realtime";
const CLIENT_FORWARD_EVENTS = new Set([
  "input_audio_buffer.clear",
  "conversation.item.retrieve",
  "conversation.item.truncate",
  "conversation.item.delete",
  "response.cancel",
  "output_audio_buffer.clear",
]);

const count = z.number().int().nonnegative();
const responseDone = z.object({
  type: z.literal("response.done"),
  response: z.object({
    id: z.string().min(1),
    status: z.enum(["completed", "cancelled", "failed", "incomplete"]).optional().catch(undefined),
    usage: z.object({
      input_tokens: count,
      output_tokens: count,
      total_tokens: count,
      input_token_details: z
        .object({
          audio_tokens: count.optional().catch(undefined),
          text_tokens: count.optional().catch(undefined),
          image_tokens: count.optional().catch(undefined),
          cached_tokens: count.optional().catch(undefined),
          cached_tokens_details: z
            .object({
              audio_tokens: count.optional().catch(undefined),
              text_tokens: count.optional().catch(undefined),
              image_tokens: count.optional().catch(undefined),
            })
            .optional()
            .catch(undefined),
        })
        .optional()
        .catch(undefined),
      output_token_details: z
        .object({
          audio_tokens: count.optional().catch(undefined),
          text_tokens: count.optional().catch(undefined),
        })
        .optional()
        .catch(undefined),
    }),
  }),
});

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;
}

function isManualTurnDetection(value: unknown): boolean {
  if (value === null) return true;
  const config = asRecord(value);
  return config?.create_response === false && config.idle_timeout_ms == null;
}

/** Hosted tools can perform billable work independently of response usage. */
function hasOnlyClientTools(config: Record<string, unknown>): boolean {
  if (asRecord(config.tool_choice)?.type === "mcp") return false;
  return (
    config.tools == null ||
    (Array.isArray(config.tools) &&
      config.tools.every((tool) => asRecord(tool)?.type === "function"))
  );
}

/** Do not enable independent transcription or unmetered automatic responses. */
function permitsSessionUpdate(
  session: Record<string, unknown>,
  allowAutomaticResponses = false
): boolean {
  if (session.type !== undefined && session.type !== "realtime") return false;
  const input = asRecord(asRecord(session.audio)?.input);
  if (
    session.prompt != null ||
    session.input_audio_transcription != null ||
    input?.transcription != null ||
    !hasOnlyClientTools(session)
  )
    return false;
  if (allowAutomaticResponses) return true;
  return (
    (session.turn_detection === undefined || isManualTurnDetection(session.turn_detection)) &&
    (input?.turn_detection === undefined || isManualTurnDetection(input.turn_detection))
  );
}

function classifyClientMessage(
  event: unknown,
  model: string,
  { allowAutomaticResponses = false } = {}
): RealtimeClientAction {
  const message = asRecord(event);
  if (
    !message ||
    typeof message.type !== "string" ||
    (message.model !== undefined && message.model !== model)
  ) {
    return "reject";
  }
  switch (message.type) {
    case "session.update": {
      const session = asRecord(message.session);
      return session &&
        (session.model === undefined || session.model === model) &&
        permitsSessionUpdate(session, allowAutomaticResponses)
        ? "forward"
        : "reject";
    }
    case "response.create": {
      if (message.response === undefined) return "response";
      const response = asRecord(message.response);
      return response &&
        (response.model === undefined || response.model === model) &&
        response.prompt == null &&
        hasOnlyClientTools(response)
        ? "response"
        : "reject";
    }
    case "input_audio_buffer.append":
    case "input_audio_buffer.commit":
      return "audio";
    case "conversation.item.create": {
      const item = asRecord(message.item);
      if (typeof item?.type === "string" && item.type.startsWith("mcp_")) return "reject";
      return Array.isArray(item?.content) &&
        item.content.some((entry) => asRecord(entry)?.type === "input_audio")
        ? "audio"
        : "forward";
    }
    default:
      return CLIENT_FORWARD_EVENTS.has(message.type) ? "forward" : "reject";
  }
}

function isSessionManualResponse(event: unknown): boolean | undefined {
  const message = asRecord(event);
  if (message?.type === "session.created") return false;
  if (message?.type !== "session.updated") return undefined;
  const session = asRecord(message.session);
  if (!session || !permitsSessionUpdate(session)) return false;
  const input = asRecord(asRecord(session.audio)?.input);
  return (
    isManualTurnDetection(input?.turn_detection) || isManualTurnDetection(session.turn_detection)
  );
}

function createProxyAgent(proxy: string | null, signal?: AbortSignal) {
  if (proxy === null) return undefined;
  const url = new URL(proxy);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("OpenAI Realtime requires an HTTP or HTTPS CONNECT proxy");
  }
  const directive = url.searchParams.get("family");
  const family = directive === "ipv4" ? 4 : directive === "ipv6" ? 6 : undefined;
  const literalFamily = detectIpLiteralFamily(url.hostname);
  if (family && literalFamily && family !== literalFamily) {
    throw new Error("OpenAI Realtime proxy address family does not match the configured host");
  }
  return new HttpsProxyAgent(url, { family, signal });
}

function connect({ model, apiKey, proxy, signal, maxPayload }: RealtimeConnectOptions): WebSocket {
  if (!isRealtimeModel("openai", model) || model.includes("/")) {
    throw new Error("Unsupported OpenAI Realtime conversation model");
  }
  if (!apiKey) throw new Error("OpenAI Realtime requires a provider API key");
  if (signal.aborted) throw new Error("OpenAI Realtime connection cancelled");
  const url = new URL(OPENAI_REALTIME_URL);
  url.protocol = "wss:";
  url.searchParams.set("model", model);
  const proxyHandshake = proxy === null ? undefined : new AbortController();
  const agent =
    createProxyAgent(proxy, proxyHandshake?.signal) ?? new HttpsAgent({ keepAlive: false });
  const socketOptions: WebSocket.ClientOptions & {
    maxBufferedChunks: number;
    maxFragments: number;
  } = {
    agent,
    headers: { Authorization: `Bearer ${apiKey}` },
    followRedirects: false,
    handshakeTimeout: 15_000,
    maxPayload,
    maxBufferedChunks: 1024,
    maxFragments: 1024,
    perMessageDeflate: false,
  };
  try {
    const socket = new WebSocket(url, socketOptions);
    const abort = () => {
      proxyHandshake?.abort();
      socket.terminate();
    };
    const detachAbort = () => signal.removeEventListener("abort", abort);
    signal.addEventListener("abort", abort, { once: true });
    socket.once("open", detachAbort);
    socket.once("close", () => {
      detachAbort();
      proxyHandshake?.abort();
      agent.destroy();
    });
    return socket;
  } catch (error) {
    proxyHandshake?.abort();
    agent.destroy();
    throw error;
  }
}

export const openAIRealtimeAdapter: RealtimeAdapter = {
  proxyTarget: OPENAI_REALTIME_URL,
  connect,
  classifyClientMessage,
  isSessionManualResponse,
  isResponseCreated: (event) => asRecord(event)?.type === "response.created",
  isResponseDone: (event) => asRecord(event)?.type === "response.done",
  getUsage(event) {
    const parsed = responseDone.safeParse(event);
    if (!parsed.success) return undefined;
    const { id, status, usage } = parsed.data.response;
    const input = usage.input_token_details;
    return {
      responseId: id,
      status,
      inputTokens: usage.input_tokens,
      inputTextTokens: input?.text_tokens,
      outputTokens: usage.output_tokens,
      outputTextTokens: usage.output_token_details?.text_tokens,
      totalTokens: usage.total_tokens,
      cachedInputTokens: input?.cached_tokens,
      cachedInputTextTokens: input?.cached_tokens_details?.text_tokens,
      inputAudioTokens: input?.audio_tokens,
      inputImageTokens: input?.image_tokens,
      outputAudioTokens: usage.output_token_details?.audio_tokens,
      cachedInputAudioTokens: input?.cached_tokens_details?.audio_tokens,
      cachedInputImageTokens: input?.cached_tokens_details?.image_tokens,
    };
  },
};
