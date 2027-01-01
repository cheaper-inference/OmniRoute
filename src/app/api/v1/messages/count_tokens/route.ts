import { CORS_HEADERS } from "@/shared/utils/cors";
import { v1CountTokensSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { readRouteJsonBody } from "@/shared/middleware/bodySizeGuard";
import { countTextTokens, type TokenizerContext } from "@/shared/utils/tiktokenCounter";
import { isRuntimeProviderRetirementError } from "@/shared/constants/providerRetirement";
import { getExecutor } from "@omniroute/open-sse/executors/index.ts";
import { IMAGE_TOKEN_ESTIMATE } from "@omniroute/open-sse/services/contextManager.ts";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";
import { isCommonChatGptWebRetirementError } from "@/shared/constants/chatgptWebRetirement";
import { getModelInfo } from "@/sse/services/model";
import { wouldRefuseAgent } from "@/lib/guardrails/agentGuard/enforcement";
import { getProviderCredentials } from "@/sse/services/auth";
import { resolveApiKeyUpstreamScope } from "@/shared/utils/apiKeyUpstreamScope";
import { isCredentialDiagnosticSentinel } from "@/sse/services/credentialSentinel";
import { safeResolveProxy } from "@/sse/handlers/chatHelpers";
import * as log from "@/sse/utils/logger";
import { isInputTokenCountPlausible } from "@omniroute/open-sse/utils/usageTracking.ts";

/**
 * Handle CORS preflight
 */
export async function OPTIONS() {
  return new Response(null, { headers: CORS_HEADERS });
}

/**
 * POST /v1/messages/count_tokens - Hybrid token count response.
 * Uses real provider-side count when supported, falling back to estimation.
 */
export async function POST(request) {
  const rawBody = await readRouteJsonBody(request, (tooLarge) =>
    tooLarge
      ? new Response(JSON.stringify({ error: "Request body too large" }), {
          status: 413,
          headers: { "Content-Type": "application/json", ...CORS_HEADERS },
        })
      : new Response(JSON.stringify({ error: "Invalid JSON body" }), {
          status: 400,
          headers: { "Content-Type": "application/json", ...CORS_HEADERS },
        })
  );
  if (rawBody instanceof Response) return rawBody;

  const validation = validateBody(v1CountTokensSchema, rawBody);
  if (isValidationFailure(validation)) {
    return new Response(JSON.stringify({ error: validation.error }), {
      status: 400,
      headers: { "Content-Type": "application/json", ...CORS_HEADERS },
    });
  }
  const body = validation.data;

  const tokenizerContext: TokenizerContext = {
    model: typeof body.model === "string" ? body.model : undefined,
  };
  const estimated = buildEstimatedCountResponse(body, tokenizerContext);
  const requestedModel = typeof body.model === "string" ? body.model : "";
  if (!requestedModel) {
    return estimated;
  }

  try {
    const modelInfo = await getModelInfo(requestedModel);
    // A client the agent guard would refuse on this provider gets the local estimate.
    if (
      !modelInfo?.provider ||
      !modelInfo?.model ||
      wouldRefuseAgent({ headers: request.headers, provider: modelInfo.provider, log })
    ) {
      return estimated;
    }

    // The provider-side count sends the whole conversation upstream, so it must
    // stay inside the caller key's scope exactly like chat: a key that may not
    // reach this model, or none of whose allowed connections serve it, gets the
    // local estimate — never another connection's credential.
    const keyScope = await resolveApiKeyUpstreamScope(request, requestedModel, modelInfo);
    if (!keyScope.permitted) {
      return estimated;
    }

    const credentials = await getProviderCredentials(
      modelInfo.provider,
      null,
      keyScope.allowedConnections,
      modelInfo.model
    );
    if (!credentials || isCredentialDiagnosticSentinel(credentials)) {
      return estimated;
    }

    const executor = await getExecutor(modelInfo.provider);
    // The provider-side count is a real upstream call — it must honor the
    // connection's proxy assignment exactly like chat execution does.
    const proxyInfo = await safeResolveProxy(
      credentials.connectionId,
      undefined,
      modelInfo.provider
    );
    const counted = await runWithProxyContext(proxyInfo?.proxy || null, () =>
      executor?.countTokens?.({
        model: modelInfo.model,
        body,
        credentials,
        log,
      })
    );

    if (
      !counted ||
      !Number.isFinite(counted.input_tokens) ||
      !isInputTokenCountPlausible(counted.input_tokens, body) ||
      // A provider count of 0 for a non-empty request is bogus (#15763).
      (counted.input_tokens === 0 && estimateInputTokens(body, tokenizerContext) > 0)
    ) {
      return estimated;
    }

    return new Response(
      JSON.stringify({
        input_tokens: counted.input_tokens,
        model: modelInfo.model,
        provider: modelInfo.provider,
        source: counted.source || "provider",
      }),
      {
        headers: { "Content-Type": "application/json", ...CORS_HEADERS },
      }
    );
  } catch (error) {
    if (isRuntimeProviderRetirementError(error) || isCommonChatGptWebRetirementError(error)) {
      return new Response(
        JSON.stringify(
          buildErrorBody(error.status, error.message, null, {
            type: "provider_error",
            code: error.code,
          })
        ),
        {
          status: error.status,
          headers: { "Content-Type": "application/json", ...CORS_HEADERS },
        }
      );
    }
    log.debug(
      "COUNT_TOKENS",
      `Falling back to estimate for ${requestedModel}: ${error instanceof Error ? error.message : String(error)}`
    );
    return estimated;
  }
}

function safeStringify(value) {
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value) ?? "";
  } catch {
    return "";
  }
}

// Estimate tokens for a single Anthropic content block. Real agentic
// conversations carry most of their tokens in `tool_use` inputs, `tool_result`
// content, and `thinking` blocks — counting only `text` (as before) reported
// near-zero for those messages and silently broke Claude Code's auto-compaction
// (#2337). An image has a flat cost; redacted_thinking blocks count 0.
function estimateContentBlockTokens(part, tokenizerContext: TokenizerContext) {
  if (!part || typeof part !== "object") return 0;
  let tokens = 0;
  switch (part.type) {
    case "text":
      if (typeof part.text === "string") tokens += countTextTokens(part.text, tokenizerContext);
      break;
    case "tool_use":
      if (typeof part.name === "string") tokens += countTextTokens(part.name, tokenizerContext);
      if (part.input !== undefined)
        tokens += countTextTokens(safeStringify(part.input), tokenizerContext);
      break;
    case "image":
      tokens += IMAGE_TOKEN_ESTIMATE;
      break;
    case "tool_result":
      tokens += estimateToolResultTokens(part.content, tokenizerContext);
      break;
    case "thinking":
      if (typeof part.thinking === "string")
        tokens += countTextTokens(part.thinking, tokenizerContext);
      break;
    default:
      break;
  }
  return tokens;
}

// A `tool_result` content can be a plain string or an array of nested blocks
// (text / image). Count string content, nested text blocks and images.
function estimateToolResultTokens(content, tokenizerContext: TokenizerContext) {
  if (typeof content === "string") return countTextTokens(content, tokenizerContext);
  if (Array.isArray(content)) {
    let tokens = 0;
    for (const block of content) {
      if (block?.type === "text" && typeof block.text === "string") {
        tokens += countTextTokens(block.text, tokenizerContext);
      } else if (block?.type === "image") {
        tokens += IMAGE_TOKEN_ESTIMATE;
      }
    }
    return tokens;
  }
  return 0;
}

function estimateInputTokens(body, tokenizerContext: TokenizerContext = {}): number {
  const messages = Array.isArray(body?.messages) ? body.messages : [];
  let inputTokens = 0;

  for (const msg of messages) {
    if (typeof msg?.content === "string") {
      inputTokens += countTextTokens(msg.content, tokenizerContext);
      continue;
    }

    if (Array.isArray(msg?.content)) {
      for (const part of msg.content) {
        inputTokens += estimateContentBlockTokens(part, tokenizerContext);
      }
    }
  }

  // The tool definitions are part of the prompt that the model reads.
  if (Array.isArray(body?.tools)) {
    inputTokens += countTextTokens(safeStringify(body.tools), tokenizerContext);
  }

  if (typeof body?.system === "string") {
    inputTokens += countTextTokens(body.system, tokenizerContext);
  } else if (Array.isArray(body?.system)) {
    for (const block of body.system) {
      if (block?.type === "text" && typeof block.text === "string") {
        inputTokens += countTextTokens(block.text, tokenizerContext);
      }
    }
  }

  return inputTokens;
}

function buildEstimatedCountResponse(body, tokenizerContext: TokenizerContext = {}) {
  const inputTokens = estimateInputTokens(body, tokenizerContext);
  return new Response(
    JSON.stringify({
      input_tokens: inputTokens,
      source: "local",
    }),
    {
      headers: { "Content-Type": "application/json", ...CORS_HEADERS },
    }
  );
}
