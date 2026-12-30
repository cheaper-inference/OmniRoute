/**
 * chatCore non-streaming success response headers (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Extracted from handleChatCore's non-streaming success path: build the response header map for a
 * cache-MISS JSON response — the static Content-Type + cache marker, the OmniRoute meta headers
 * (provider/model/latency/usage/cost/request-id), and the optional compression header. Pure builder
 * (returns a fresh map; only mutates the map it owns). Behaviour is byte-identical to the previous
 * inline block, including `latencyMs: now - startTime`.
 */
import { OMNIROUTE_RESPONSE_HEADERS } from "@/shared/constants/headers";
import { attachOmniRouteMetaHeaders as defaultAttachMeta } from "@/domain/omnirouteResponseMeta";
import { FORMATS } from "../../translator/formats.ts";
import {
  pickForwardableAnthropicAccountHeaders,
  type AnthropicAccountHeaderPolicyKeyInfo,
} from "./upstreamAccountHeaders.ts";
import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";

/** Off by default: non-streaming responses carry no upstream Anthropic account headers. */
export const ANTHROPIC_NONSTREAMING_ACCOUNT_HEADERS_FLAG =
  "ANTHROPIC_NONSTREAMING_ACCOUNT_HEADERS_ENABLED";

/**
 * The window resolved before dispatch describes the resolved model (with any combo override).
 * After a family fallback another model served the response, so its window is unknown here and
 * the context headers are left out rather than describe the wrong model.
 */
export function contextWindowForServedModel(
  contextLimit: number | null | undefined,
  servedModel: string,
  resolvedModel: string
): number | null {
  return servedModel === resolvedModel ? (contextLimit ?? null) : null;
}

export function buildNonStreamingResponseHeaders(
  args: {
    provider: string | null | undefined;
    model: string | null | undefined;
    contextWindow?: number;
    startTime: number;
    responseUsage: Record<string, unknown> | null | undefined;
    estimatedCost: number;
    requestId: string | null | undefined;
    compressionResponseMeta?: string | null | undefined;
    effectiveEffortMeta?: string | null | undefined;
    /** Request fields the upstream never received (formatDroppedRequestFields). */
    droppedFields?: string | null;
    comboStrategy?: string | null | undefined;
    fallbackAttempts?: number;
    // #20345: with ANTHROPIC_NONSTREAMING_ACCOUNT_HEADERS_ENABLED on, a Claude-format client (/v1/messages)
    // also gets the upstream anthropic-ratelimit-* / anthropic-organization-id headers, under
    // the requesting key's policy (upstreamAccountHeaders.ts), the same set the streaming path
    // forwards. Off (the default), and for other client formats, it gets none, as before.
    sourceFormat?: string | null;
    providerHeaders?: Record<string, string> | null;
    apiKeyInfo?: AnthropicAccountHeaderPolicyKeyInfo | null;
    /** Resolved context window; emitted as response headers only when OMNIROUTE_CONTEXT_HEADERS is on. */
    resolvedContextWindow?: number | null;
  },
  deps: { attachOmniRouteMetaHeaders: typeof defaultAttachMeta; now: () => number } = {
    attachOmniRouteMetaHeaders: defaultAttachMeta,
    now: Date.now,
  }
): Record<string, string> {
  const responseHeaders: Record<string, string> = {
    ...(args.sourceFormat === FORMATS.CLAUDE &&
    isRegisteredFeatureFlagEnabled(ANTHROPIC_NONSTREAMING_ACCOUNT_HEADERS_FLAG)
      ? pickForwardableAnthropicAccountHeaders(args.providerHeaders, args.apiKeyInfo, args.provider)
      : {}),
    "Content-Type": "application/json",
    [OMNIROUTE_RESPONSE_HEADERS.cache]: "MISS",
  };
  deps.attachOmniRouteMetaHeaders(responseHeaders, {
    provider: args.provider,
    model: args.model,
    contextWindow: args.contextWindow,
    cacheHit: false,
    latencyMs: deps.now() - args.startTime,
    usage: args.responseUsage,
    costUsd: args.estimatedCost,
    requestId: args.requestId,
    strategy: args.comboStrategy ?? "single",
    ...(args.fallbackAttempts !== undefined ? { fallbackAttempts: args.fallbackAttempts } : {}),
    ...(/^(1|true|yes|on)$/i.test(process.env.OMNIROUTE_CONTEXT_HEADERS?.trim() ?? "")
      ? { resolvedContextWindow: args.resolvedContextWindow }
      : {}),
  });
  const { promptCompacted } = OMNIROUTE_RESPONSE_HEADERS;
  if (
    args.provider === "chatgpt-web" &&
    args.providerHeaders?.[promptCompacted.toLowerCase()] === "true"
  ) {
    responseHeaders[promptCompacted] = "true";
  }
  if (args.compressionResponseMeta) {
    responseHeaders[OMNIROUTE_RESPONSE_HEADERS.compression] = args.compressionResponseMeta;
  }
  if (args.effectiveEffortMeta) {
    responseHeaders[OMNIROUTE_RESPONSE_HEADERS.effectiveEffort] = args.effectiveEffortMeta;
  }
  if (args.droppedFields) {
    responseHeaders[OMNIROUTE_RESPONSE_HEADERS.droppedFields] = args.droppedFields;
  }
  return responseHeaders;
}
