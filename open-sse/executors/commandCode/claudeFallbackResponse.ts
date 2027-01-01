import { translateNonStreamingResponse } from "../../handlers/responseTranslator.ts";
import { FORMATS } from "../../translator/formats.ts";
import { createSSEStream } from "../../utils/stream.ts";
import { hasActiveClaudeThinking } from "../../utils/thinkingBudget.ts";

type ChatUsage = { completion_tokens_details?: { reasoning_tokens?: unknown } };

/** The Claude form of a Chat body. It keeps the reasoning count, which the shared translator drops. */
function toClaudeMessage(chat: { usage?: ChatUsage }, requestedThinking?: boolean) {
  const message = translateNonStreamingResponse(
    chat,
    FORMATS.OPENAI,
    FORMATS.CLAUDE,
    null,
    null,
    requestedThinking
  ) as { usage?: Record<string, unknown> };
  const thinkingTokens = chat.usage?.completion_tokens_details?.reasoning_tokens;
  if (message.usage && typeof thinkingTokens === "number") {
    message.usage.output_tokens_details = { thinking_tokens: thinkingTokens };
  }
  return message;
}

/**
 * The CLI endpoint answers in Chat format. The chat pipeline reads the answer of a request that
 * went to the Messages endpoint as Claude: every stream, and the JSON of a Claude client. Other
 * JSON passes it as Chat, and a direct caller names no client format.
 */
export async function toClaudeResponse(
  response: Response,
  request: {
    url: string;
    body: unknown;
    stream: boolean;
    clientResponseFormat?: string | null;
    model: string;
  }
): Promise<Response> {
  const { url, body: requestBody, stream, clientResponseFormat, model } = request;
  const readAsClaude = stream ? !!clientResponseFormat : clientResponseFormat === FORMATS.CLAUDE;
  if (!url.endsWith("/messages") || !readAsClaude || !response.ok || !response.body) {
    return response;
  }
  // A Claude client that did not ask for thinking gets no thinking block. For the other clients the
  // block carries the reasoning on to their own format.
  const requestedThinking =
    clientResponseFormat === FORMATS.CLAUDE
      ? hasActiveClaudeThinking(requestBody as Record<string, unknown>)
      : undefined;
  const body = stream
    ? response.body.pipeThrough(
        createSSEStream({
          targetFormat: FORMATS.OPENAI,
          sourceFormat: FORMATS.CLAUDE,
          provider: "command-code",
          model,
          requestedThinking,
          // Which calls that the model writes as text this request permits.
          clientTools: (requestBody as { tools?: unknown } | null)?.tools,
          clientToolChoice: (requestBody as { tool_choice?: unknown } | null)?.tool_choice,
          // The outer request owns the pending row and records a failure: this only translates.
          pendingRequestId: false,
        })
      )
    : JSON.stringify(toClaudeMessage(await response.json(), requestedThinking));
  return new Response(body, { status: response.status, headers: response.headers });
}
