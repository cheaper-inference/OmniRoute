import { createHash } from "node:crypto";
import { getIdempotencyKey, checkIdempotency } from "@/lib/idempotencyLayer";
import { calculateCost } from "@/lib/usage/costCalculator";
import { attachOmniRouteMetaHeaders } from "@/domain/omnirouteResponseMeta";
import { opaqueTokenFingerprint } from "../../utils/opaqueTokenFingerprint.ts";
import type { ModelServiceTierSelection } from "../../utils/modelServiceTier.ts";
import type { EffectiveServiceTier } from "./serviceTier.ts";
import { clientSessionIdFromRawRequest } from "./clientSessionId.ts";
import { resolveCompressionHeader } from "./headers.ts";
import {
  GEMINI_MESSAGES_REPLAY_PREFIX,
  isGeminiMessagesReplayKey,
  geminiMessagesReplayResponse,
  readGeminiMessagesReplay,
  watchPendingGeminiMessagesReplay,
} from "./geminiMessagesReplay.ts";
import { FORMATS } from "../../translator/formats.ts";
import { resolveExplicitStreamAlias, resolveStreamFlag } from "../../utils/aiSdkCompat.ts";
import { wantsProgress } from "../../utils/progressTracker.ts";

type HeadersLike = Headers | Record<string, unknown> | null | undefined;
type IdempotencyRequest = { endpoint?: string; headers?: HeadersLike } | null | undefined;
type LoggerLike = { debug?: (...args: unknown[]) => void } | null | undefined;
type IdempotencyReplay = { success: true; response: Response };
type IdempotencyReplayContext = {
  provider: string;
  model: string;
  comboStrategy?: string | null;
  effectiveServiceTier: EffectiveServiceTier | null | undefined;
  startTime: number;
  log: LoggerLike;
  geminiMessages?: GeminiMessagesScope;
};

const IDEMPOTENCY_SEMANTIC_FIELDS = [
  "messages",
  "input",
  "instructions",
  "tools",
  "tool_choice",
  "response_format",
  "text",
  "temperature",
  "top_p",
  "max_tokens",
  "max_completion_tokens",
  "max_output_tokens",
  "reasoning",
  "parallel_tool_calls",
  "stream",
  "stop",
  "seed",
  "n",
  "modalities",
  "audio",
  "frequency_penalty",
  "presence_penalty",
  "logit_bias",
  "logprobs",
  "top_logprobs",
  "verbosity",
  "previous_response_id",
  "conversation",
  "prompt",
  "include",
  "truncation",
  "service_tier",
  "prediction",
  "web_search_options",
  // Native Claude and Gemini bodies keep their prompt and controls under these names.
  "system",
  "thinking",
  "reasoning_effort",
  "output_config",
  "top_k",
  "stop_sequences",
  "contents",
  "systemInstruction",
] as const;

function stableSerialize(value: unknown): string {
  if (value === undefined) return "undefined";
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(stableSerialize).join(",")}]`;

  const record = value as Record<string, unknown>;
  return `{${Object.keys(record)
    .sort()
    .filter((key) => record[key] !== undefined)
    .map((key) => `${JSON.stringify(key)}:${stableSerialize(record[key])}`)
    .join(",")}}`;
}

function semanticRequestBody(body: unknown, legacyMessages: unknown): Record<string, unknown> {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { messages: legacyMessages };
  }
  const request = body as Record<string, unknown>;
  return Object.fromEntries(
    IDEMPOTENCY_SEMANTIC_FIELDS.filter((field) => request[field] !== undefined).map((field) => [
      field,
      request[field],
    ])
  );
}

/**
 * NEXA fusion-idempotency fix: compose the effective idempotency key from the raw
 * header key + target provider/model + a digest of semantic request fields.
 *
 * Why: combo-internal sub-requests (fusion panel members AND the judge) re-enter
 * chatCore SHARING the client's headers, so the raw `Idempotency-Key`/`x-request-id`
 * key was identical for all of them. A panel answer saved under the key and the
 * judge's check (~1ms later, well inside the 5s window) replayed it — the client
 * received a panel member's answer instead of the judge synthesis. Namespacing by
 * model separates panel members; the request digest separates the judge even when
 * it reuses a panel member's model (the judge body appends the judge directive
 * turn). A genuine client retry (same key, same model, same body) still replays.
 */
export function composeIdempotencyKey({
  rawKey,
  messagesReplayKey,
  provider,
  model,
  messages,
  body,
  apiKeyId,
  modelServiceTier,
}: {
  rawKey: string | null | undefined;
  messagesReplayKey?: ReturnType<typeof composeGeminiMessagesReplayKey>;
  provider: string;
  model: string;
  messages: unknown;
  body?: unknown;
  /** A model suffix is resolved before translation and lives outside the client body. */
  modelServiceTier?: ModelServiceTierSelection;
  /** The calling API key: keeps one caller's replay from being served to another caller. */
  apiKeyId?: string | null;
}): string | null {
  if (messagesReplayKey) return messagesReplayKey;
  if (!rawKey) return null;
  let digest = "";
  try {
    digest = createHash("sha256")
      .update(stableSerialize({ ...semanticRequestBody(body, messages), modelServiceTier }))
      .digest("hex")
      .slice(0, 16);
  } catch {
    digest = "nodigest";
  }
  return `${rawKey}|${apiKeyId ?? ""}|${provider}|${model}|${digest}`;
}

const SESSION_HEADERS = ["x-claude-code-session-id", "x-opencode-session", "session_id"];
const REPRESENTATION_HEADERS = [
  "anthropic-version",
  "anthropic-beta",
  "x-omniroute-thinking-marker",
  "x-omniroute-effort",
  "x-omniroute-thinking",
  "user-agent",
  "x-omniroute-disabled-guardrails",
  "x-disabled-guardrails",
  "x-omniroute-no-memory",
  "x-omniroute-session-id",
  "x-session-id",
  "x_session_id",
];

type GeminiMessagesScope = {
  disabled: boolean;
  forcedConnectionId: string | null;
  isPrivate: () => Promise<boolean>;
  pendingReply?: ReturnType<typeof watchPendingGeminiMessagesReplay>;
};

function replayHeader(headers: HeadersLike, name: string): string {
  const value = headers instanceof Headers ? headers.get(name) : headers?.[name];
  return typeof value === "string" ? value.trim() : "";
}

function geminiMessagesSession(headers: HeadersLike, body: unknown): string | null {
  const rawSession = SESSION_HEADERS.map((name) => replayHeader(headers, name)).find(Boolean);
  if (rawSession && rawSession.length > 128) return null;
  return clientSessionIdFromRawRequest({
    headers: Object.fromEntries(SESSION_HEADERS.map((name) => [name, replayHeader(headers, name)])),
    body,
  });
}

function resolveReplayHandles(headers: HeadersLike, body: unknown) {
  const explicitKey = replayHeader(headers, "idempotency-key");
  const noCache = replayHeader(headers, "x-omniroute-no-cache").toLowerCase() === "true";
  const cacheControl = replayHeader(headers, "cache-control");
  if (noCache || /\bno-(?:cache|store)\b/i.test(cacheControl) || wantsProgress(headers)) {
    return null;
  }
  if (!explicitKey || explicitKey.length > 256) return null;
  const streamFlag =
    resolveExplicitStreamAlias(body) ?? (body as { stream?: unknown } | null)?.stream;
  if (!resolveStreamFlag(streamFlag, replayHeader(headers, "accept"), FORMATS.CLAUDE)) return null;
  const sessionId = geminiMessagesSession(headers, body);
  return sessionId ? { explicitKey, sessionId } : null;
}

function composeGeminiMessagesReplayKey({
  clientRawRequest,
  provider,
  model,
  body,
  apiKeyId,
  geminiMessages,
  modelServiceTier,
}: {
  clientRawRequest: IdempotencyRequest;
  provider: string;
  model: string;
  body: unknown;
  apiKeyId?: string | null;
  geminiMessages?: GeminiMessagesScope;
  modelServiceTier?: ModelServiceTierSelection;
}): string | null {
  const isGeminiWeb = provider === "gemini-web" || provider === "gweb";
  const isMessages = /^\/(?:api\/)?v1\/messages\/?$/i.test(clientRawRequest?.endpoint ?? "");
  if (!geminiMessages || geminiMessages.disabled || !isGeminiWeb || !isMessages || !apiKeyId) {
    return null;
  }
  const headers = clientRawRequest?.headers;
  const handles = resolveReplayHandles(headers, body);
  if (!handles) return null;

  try {
    const serialized = stableSerialize(body);
    if (Buffer.byteLength(serialized, "utf8") > 8 * 1024 * 1024) return null;
    const context = [
      handles.explicitKey,
      apiKeyId,
      handles.sessionId,
      provider,
      model,
      modelServiceTier,
      geminiMessages.forcedConnectionId,
      resolveCompressionHeader(headers),
      ...REPRESENTATION_HEADERS.map((name) => replayHeader(headers, name)),
    ];
    // One digest over the context and the body, the same bytes the two updates hashed.
    return (
      GEMINI_MESSAGES_REPLAY_PREFIX + opaqueTokenFingerprint(JSON.stringify(context) + serialized)
    );
  } catch {
    // Invalid request data cannot fall into a shared replay namespace.
    return null;
  }
}

/**
 * Resolve the request's idempotency key once and check the idempotency store. Returns the
 * resolved `idempotencyKey` alongside the cache `hit` so the caller can reuse the SAME key
 * for the later save path instead of re-deriving it — eliminating the dual-derivation that
 * the chatCore modularization (#3598) introduced. (#3821-review LEDGER-6)
 */
export async function checkIdempotencyCache({
  clientRawRequest,
  geminiMessages,
  provider,
  model,
  comboStrategy,
  body,
  apiKeyId,
  modelServiceTier,
  effectiveServiceTier,
  startTime,
  log,
  videoTranscriptSensitive,
  skipReplay,
}: IdempotencyReplayContext & {
  clientRawRequest: IdempotencyRequest;
  body?: unknown;
  modelServiceTier?: ModelServiceTierSelection;
  /** The calling API key, so replays are never shared across callers. */
  apiKeyId?: string | null;
  videoTranscriptSensitive?: boolean;
  /**
   * PII-masked turns: compose the key (the turn execution lock needs it) but do NOT read the
   * replay — a cached masked response from another request's vault is unresolvable. The key is
   * still returned so the execution lock and duplicate-turn guard keep working unchanged.
   */
  skipReplay?: boolean;
}): Promise<{ hit: IdempotencyReplay | null; idempotencyKey: string | null }> {
  // A response may quote the video transcript. No key means neither a replay
  // from a previous entry nor a write at chatCore's later save site.
  if (videoTranscriptSensitive) return { hit: null, idempotencyKey: null };
  // NEXA fusion-idempotency fix: namespace the raw header key (see composeIdempotencyKey).
  const rawIdempotencyKey = getIdempotencyKey(clientRawRequest?.headers);
  const messagesCandidate = composeGeminiMessagesReplayKey({
    apiKeyId,
    body,
    clientRawRequest,
    geminiMessages,
    model,
    modelServiceTier,
    provider,
  });
  const messagesReplayKey =
    messagesCandidate && geminiMessages && !(await geminiMessages.isPrivate())
      ? messagesCandidate
      : null;
  const idempotencyKey = composeIdempotencyKey({
    rawKey: rawIdempotencyKey,
    messagesReplayKey,
    provider,
    model,
    messages: (body as { messages?: unknown } | undefined)?.messages,
    body,
    apiKeyId,
    modelServiceTier,
  });
  const hit =
    idempotencyKey && !skipReplay
      ? await readIdempotencyResponse(idempotencyKey, {
          provider,
          model,
          comboStrategy,
          geminiMessages,
          effectiveServiceTier,
          startTime,
          log,
        })
      : null;
  return { hit, idempotencyKey };
}

export function observeWaitingMessagesReplay(
  key: string | null,
  context: IdempotencyReplayContext
): (() => void) | undefined {
  if (context.geminiMessages && isGeminiMessagesReplayKey(key)) {
    const pending = watchPendingGeminiMessagesReplay(key);
    context.geminiMessages.pendingReply = pending;
    return pending?.stopWaiting;
  }
}

export async function readIdempotencyResponse(
  idempotencyKey: string,
  {
    provider,
    model,
    comboStrategy,
    effectiveServiceTier,
    startTime,
    log,
    geminiMessages,
  }: IdempotencyReplayContext
): Promise<IdempotencyReplay | null> {
  if (isGeminiMessagesReplayKey(idempotencyKey)) {
    if (!geminiMessages || (await geminiMessages.isPrivate())) return null;
    const pendingReply = geminiMessages?.pendingReply?.bytes;
    const response = pendingReply
      ? geminiMessagesReplayResponse(pendingReply)
      : readGeminiMessagesReplay(idempotencyKey);
    if (!response) return null;
    attachOmniRouteMetaHeaders(response.headers, {
      provider,
      model,
      cacheHit: false,
      latencyMs: Date.now() - startTime,
    });
    return { success: true, response };
  }
  const cachedIdemp = checkIdempotency(idempotencyKey);
  if (!cachedIdemp) return null;

  log?.debug?.("IDEMPOTENCY", `Hit for key=${idempotencyKey.slice(0, 12)}...`);
  const idempotentUsage =
    cachedIdemp.response && typeof cachedIdemp.response === "object"
      ? ((cachedIdemp.response as Record<string, unknown>).usage as
          Record<string, unknown> | undefined)
      : undefined;
  const idempotentCost = idempotentUsage
    ? await calculateCost(provider, model, idempotentUsage as Record<string, number>, {
        serviceTier: effectiveServiceTier,
      })
    : 0;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-OmniRoute-Idempotent": "true",
  };
  attachOmniRouteMetaHeaders(headers, {
    provider,
    model,
    strategy: comboStrategy ?? "single",
    cacheHit: false,
    latencyMs: Date.now() - startTime,
    usage: idempotentUsage,
    costUsd: idempotentCost,
  });
  return {
    success: true,
    response: new Response(JSON.stringify(cachedIdemp.response), {
      status: cachedIdemp.status,
      headers,
    }),
  };
}
