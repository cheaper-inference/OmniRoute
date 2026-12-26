/**
 * What the chat pipeline does with a provider's web_search when no interception rule is stored.
 *
 * The dashboard shows this next to the "Intercept web_search" switch (#20121). It sends one
 * request per client API through the functions handleChatCore uses (request format, target
 * format, native bypass), so the card cannot drift from the request path. The answer is for the
 * provider's default format: a model with its own target format can differ.
 */

import { prepareWebSearchFallbackBody } from "../../services/webSearchFallback.ts";
import {
  isResponsesShapedBody,
  shouldUseNativeOpenAICompatibleResponsesPassthrough,
} from "./passthroughHelpers.ts";
import { resolveChatCoreRequestFormat } from "./requestFormat.ts";
import { resolveChatCoreTargetFormat } from "./targetFormat.ts";

/** `client`: some clients get the provider's own search, the others get OmniRoute's. */
export type WebSearchInterceptionDefault = "on" | "off" | "client";

const CLIENT_REQUESTS = [
  {
    endpoint: "/v1/messages",
    body: { messages: [], tools: [{ type: "web_search_20250305", name: "web_search" }] },
  },
  { endpoint: "/v1/chat/completions", body: { messages: [], tools: [{ type: "web_search" }] } },
  { endpoint: "/v1/responses", body: { input: [], tools: [{ type: "web_search" }] } },
];

function isIntercepted(
  provider: string,
  { endpoint, body }: (typeof CLIENT_REQUESTS)[number],
  providerSpecificData: unknown
): boolean {
  const request = resolveChatCoreRequestFormat({
    clientRawRequest: { endpoint },
    body,
    provider,
    userAgent: null,
  });
  const { sourceFormat, nativeXaiResponsesPassthrough } = request;
  const nativeOpenAICompatibleResponsesPassthrough =
    shouldUseNativeOpenAICompatibleResponsesPassthrough({
      provider,
      sourceFormat,
      endpointPath: request.endpointPath,
      providerSpecificData,
      body,
    });
  const { targetFormat } = resolveChatCoreTargetFormat({
    provider,
    resolvedModel: "",
    apiFormat: undefined,
    sourceFormat,
    isResponsesRequest: request.isResponsesEndpoint && isResponsesShapedBody(body),
    customModelTargetFormat: undefined,
    providerSpecificData,
    nativeXaiResponsesPassthrough,
    nativeOpenAICompatibleResponsesPassthrough,
  });
  return prepareWebSearchFallbackBody<Record<string, unknown>>(body, {
    provider,
    sourceFormat,
    targetFormat,
    nativeCodexPassthrough:
      request.nativeCodexPassthrough ||
      nativeXaiResponsesPassthrough ||
      nativeOpenAICompatibleResponsesPassthrough,
  }).fallback.enabled;
}

export function resolveWebSearchInterceptionDefault(
  provider: string,
  providerSpecificData?: unknown
): WebSearchInterceptionDefault {
  const intercepted = CLIENT_REQUESTS.map((request) =>
    isIntercepted(provider, request, providerSpecificData)
  );
  if (intercepted.every(Boolean)) return "on";
  return intercepted.some(Boolean) ? "client" : "off";
}
