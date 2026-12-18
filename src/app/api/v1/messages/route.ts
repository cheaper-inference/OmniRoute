import { AsyncLocalStorage } from "node:async_hooks";
import { handleChat } from "@/sse/handlers/chat";
import { generateRequestId } from "@/shared/utils/requestId";
import { resolveIncomingCorrelationId } from "@/shared/utils/correlationPreserve.ts";
import { initTranslators } from "@omniroute/open-sse/translator/index.ts";
import { withInjectionGuard } from "@/middleware/promptInjectionGuard";
import { withChatAdmission } from "@/shared/middleware/withChatAdmission";
import { requireJsonContentType } from "@/shared/middleware/requireJsonContentType";
import { enforceClientApiRouteAuth } from "@/shared/utils/clientApiRouteAuth";
import {
  withEarlyStreamKeepalive,
  ANTHROPIC_PING_FRAME,
} from "@omniroute/open-sse/utils/earlyStreamKeepalive";
import {
  withEarlyJsonKeepalive,
  resolveJsonKeepaliveThresholdMs,
} from "@omniroute/open-sse/utils/earlyJsonKeepalive";
import { createStreamDeadlineSignal } from "@omniroute/open-sse/utils/streamDeadlineSignal";
import { resolveMessagesKeepaliveThreshold } from "@omniroute/open-sse/utils/keepaliveThreshold";
import { resolveStreamFlag } from "@omniroute/open-sse/utils/aiSdkCompat";
import { toAnthropicErrorResponse } from "@omniroute/open-sse/utils/anthropicError";
import {
  getBifrostRoutingConfig,
  resolveRelayRoutingBackend,
  shouldTryBifrostForRequest,
  getActiveBifrostCooldown,
  recordBifrostFailure,
  clearBifrostFailure,
  getRoutingFallbackHeader,
  getRoutingFallbackReasonHeader,
  type BifrostRoutingConfig,
  type RelayRoutingBackend,
} from "@/shared/services/bifrost/bifrostRouting.ts";
import { dispatchToBifrost } from "@/shared/services/bifrost/bifrostClient.ts";
import { gateBifrostFastPath } from "@/shared/services/bifrost/bifrostFastPathGate.ts";

// Bifrost's Anthropic-compatible endpoint (the Anthropic SDK integration, mounted under
// /anthropic). The Anthropic-format body of /v1/messages must go here: posting it to the
// sidecar's OpenAI /v1/chat/completions endpoint would answer Claude clients in OpenAI shape.
const BIFROST_ANTHROPIC_MESSAGES_PATH = "/anthropic/v1/messages";

// A sidecar build without the Anthropic integration answers these for the path above.
// They mean "unsupported here", not "the request is bad": serve it natively instead.
const BIFROST_UNSUPPORTED_STATUSES = new Set([404, 405, 501]);

// Cooldown key for this route: the unsupported-endpoint case must not park the sidecar's
// OpenAI endpoint used by /v1/chat/completions (that cooldown is keyed by the base URL).
function bifrostMessagesCooldownKey(config: BifrostRoutingConfig): string {
  return `${config.baseUrl}${BIFROST_ANTHROPIC_MESSAGES_PATH}`;
}

let initialized = false;

/**
 * Initialize translators once
 */
async function ensureInitialized() {
  if (!initialized) {
    await initTranslators();
    initialized = true;
    console.log("[SSE] Translators initialized for /v1/messages");
  }
}

/**
 * Handle CORS preflight
 */
export async function OPTIONS() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  });
}

async function executeBifrostAttempt(
  request: Request,
  body: Record<string, unknown>,
  bifrostConfig: BifrostRoutingConfig
): Promise<{ response?: Response; fallbackHeader?: string }> {
  const cooldownKey = bifrostMessagesCooldownKey(bifrostConfig);
  try {
    const bifrostResult = await dispatchToBifrost({
      request,
      body,
      config: bifrostConfig,
      targetPath: BIFROST_ANTHROPIC_MESSAGES_PATH,
    });

    if (
      bifrostResult.statusCode < 500 &&
      !BIFROST_UNSUPPORTED_STATUSES.has(bifrostResult.statusCode)
    ) {
      clearBifrostFailure(cooldownKey);
      return { response: bifrostResult.response };
    }

    recordBifrostFailure(cooldownKey, `http_${bifrostResult.statusCode}`);
    return { fallbackHeader: "bifrost-error" };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    recordBifrostFailure(cooldownKey, message);
    return { fallbackHeader: "bifrost-error" };
  }
}

async function tryBifrostFastPath(
  request: Request,
  body: Record<string, unknown> | null,
  bifrostConfig: BifrostRoutingConfig | null,
  relayBackend: RelayRoutingBackend
): Promise<{ response?: Response; fallbackHeader?: string }> {
  if (!body || typeof body !== "object" || Array.isArray(body) || !bifrostConfig) return {};
  const bifrostDecision = shouldTryBifrostForRequest(relayBackend, bifrostConfig, body);
  if (!bifrostDecision.tryBifrost) return {};

  const cooldown =
    relayBackend === "auto"
      ? getActiveBifrostCooldown(bifrostMessagesCooldownKey(bifrostConfig))
      : null;
  if (cooldown) {
    return { fallbackHeader: `bifrost-cooldown; remaining=${cooldown.remainingMs}` };
  }

  // The sidecar answers before handleChat(), which owns the API-key policy: gate it
  // first (a rejection is returned as-is), and leave pinned/X-Route-Model requests to
  // the native pipeline.
  const gate = await gateBifrostFastPath(request, body);
  if (gate.rejection) return { response: gate.rejection };
  if (!gate.allow) return { fallbackHeader: "bifrost-ineligible" };

  return executeBifrostAttempt(request, body, bifrostConfig);
}

/** Per-call flag: set when the JSON keepalive committed the 200 for this request. */
const keepaliveCall = new AsyncLocalStorage<{ committed: boolean }>();

function applyBifrostHeaders(
  res: Response,
  bifrostConfig: BifrostRoutingConfig | null,
  relayBackend: RelayRoutingBackend,
  fallbackHeaderValue?: string
): Response {
  if (!bifrostConfig) return res;
  const fallbackHeader = getRoutingFallbackHeader(relayBackend, bifrostConfig);
  if (fallbackHeader || fallbackHeaderValue) {
    res.headers.set("X-Routing-Fallback", fallbackHeaderValue || fallbackHeader || "bifrost");
    const reasonCode = getRoutingFallbackReasonHeader(fallbackHeaderValue);
    if (reasonCode) {
      res.headers.set("X-Routing-Fallback-Reason", reasonCode);
    }
  }
  return res;
}

/**
 * POST /v1/messages - Claude format (auto convert via handleChat)
 *
 * `preParsedBody` is threaded from withInjectionGuard (#4041) so the body is
 * parsed at most once per request.
 */
async function postHandler(request: any, context: any, preParsedBody: any = null) {
  // Defense-in-depth: the authz proxy (src/proxy.ts) is the primary gate, but
  // its matcher can miss path variants (e.g. uppercase /V1/ aliases), so the
  // handler enforces authentication independently.
  const authRejection = await enforceClientApiRouteAuth(request);
  if (authRejection) return authRejection;

  // Reject non-JSON Content-Type with 415 before touching the body — mirrors OpenAI's
  // reference API and matches /v1/chat/completions (#6414).
  const ctRejection = requireJsonContentType(request);
  if (ctRejection) return ctRejection;

  await ensureInitialized();
  // Streaming Anthropic clients (Claude Code, the Anthropic SDK) drop the connection
  // when no bytes arrive while a large prompt is processed before the first token — a
  // big context can exceed the client's stream/first-token watchdog. OmniRoute holds
  // the response until the first useful upstream byte (ensureStreamReadiness), so keep
  // the connection warm with early keepalives during that gap — same wrapper used by
  // /v1/responses (#2544). Anthropic clients ignore SSE comments for their watchdog, so
  // emit a real `event: ping` (ANTHROPIC_PING_FRAME). Non-streaming callers get the
  // JSON keepalive below.
  let body = preParsedBody;
  if (body == null) {
    try {
      body = await request
        .clone()
        .json()
        .catch(() => null);
    } catch {
      // body unavailable / non-JSON — handleChat will return its normal validation error
    }
  }
  const accept = String(request.headers?.get?.("accept") || "");
  const wantsStreaming = resolveStreamFlag(body?.stream, accept, "claude");

  // Bifrost sidecar fast-path (falls back to the native pipeline below on 5xx / error).
  const relayBackend = resolveRelayRoutingBackend();
  const bifrostConfig = getBifrostRoutingConfig();
  if (wantsStreaming) {
    const fastPathResult = await tryBifrostFastPath(request, body, bifrostConfig, relayBackend);
    if (fastPathResult.response) {
      return fastPathResult.response;
    }
    // Single id for handler + keepalive bytes + deadline warn (matches the
    // chat/completions convention: caller id preserved, generated when absent).
    const correlationId =
      resolveIncomingCorrelationId(request.headers.get("x-correlation-id")) ?? generateRequestId();
    const { signal: streamSignal, deadlineController } = createStreamDeadlineSignal(request.signal);
    return applyBifrostHeaders(
      await withEarlyStreamKeepalive(handleChat(request, null, body, correlationId, streamSignal), {
        signal: streamSignal,
        thresholdMs: resolveMessagesKeepaliveThreshold(body?.model, request.headers),
        keepaliveFrame: ANTHROPIC_PING_FRAME,
        correlationId,
        extraHeaders: { "X-Correlation-Id": correlationId },
        deadlineController,
      }),
      bifrostConfig,
      relayBackend,
      fastPathResult.fallbackHeader
    );
  }
  return respondNonStreaming(request, body, bifrostConfig, relayBackend);
}

/**
 * Non-streaming: a proxy with an idle-read timeout (Cloudflare 524 at ~100-120 s) cuts a
 * slow answer before its first byte. Claude Code retries a failed stream this way. The
 * keepalive covers the Bifrost attempt and the native fallback together, so a slow
 * sidecar cannot hold back the first byte either.
 */
async function respondNonStreaming(
  request: Request,
  body: Record<string, unknown> | null,
  bifrostConfig: BifrostRoutingConfig | null,
  relayBackend: RelayRoutingBackend
): Promise<Response> {
  const correlationId =
    resolveIncomingCorrelationId(request.headers.get("x-correlation-id")) ?? generateRequestId();
  // nativeFallback is set once the Bifrost attempt hands the request to the native pipeline.
  const state: { nativeFallback?: { header?: string }; dispatched?: Response } = {};
  const dispatch = async (): Promise<Response> => {
    const fastPath = await tryBifrostFastPath(request, body, bifrostConfig, relayBackend);
    if (fastPath.response) return fastPath.response;
    state.nativeFallback = { header: fastPath.fallbackHeader };
    const native = await handleChat(request, null, body, correlationId);
    return applyBifrostHeaders(native, bifrostConfig, relayBackend, fastPath.fallbackHeader);
  };
  // Normalized here, before the keepalive: once the 200 is committed the late body is
  // forwarded as is, so it must already be the Anthropic shape.
  const response = await withEarlyJsonKeepalive(
    dispatch()
      .then(toAnthropicErrorResponse)
      .then((res) => (state.dispatched = res)),
    {
      thresholdMs: resolveJsonKeepaliveThresholdMs(),
      extraHeaders: { "X-Correlation-Id": correlationId },
    }
  );
  // Returned before the threshold: the sidecar or native response, unchanged.
  if (response === state.dispatched) return response;
  // The keepalive body is streaming whitespace: reading it again on the way out would
  // hold every keepalive byte until the answer is ready and defeat the keepalive.
  const call = keepaliveCall.getStore();
  if (call) call.committed = true;
  // Keepalive committed early. The routing headers are known only when the Bifrost
  // attempt had already handed over; while it is still running, the sidecar may answer.
  const fallback = state.nativeFallback;
  return fallback
    ? applyBifrostHeaders(response, bifrostConfig, relayBackend, fallback.header)
    : response;
}

// `logger: null` — the guardrail registry re-evaluates this request inside
// handleChat with the pino logger (#11936 dedupe).
// The outer admission wrapper still owns the route-level lease. On a stream deadline,
// the synthetic SSE body closes, so its response lifecycle releases that lease while
// handleChat receives the explicit streamSignal and tears provider work down directly.
const guardedPost = withChatAdmission(withInjectionGuard(postHandler, { logger: null }));

// Whatever leaves this route as a failure is an Anthropic error, with a status
// that tells the client to back off: `{"type":"error","error":{"type":...,"message":...}}`.
// Never a 200 that carries an error, and never an OpenAI-shaped body.
// A non-streaming response already committed by the JSON keepalive was normalized before
// the commit and is passed through, so its keepalive bytes reach the client as they are written.
export const POST = async (request: Request, context: unknown) => {
  const call = { committed: false };
  const response = await keepaliveCall.run(call, () =>
    (guardedPost as (r: Request, c: unknown) => Promise<Response>)(request, context)
  );
  return call.committed ? response : toAnthropicErrorResponse(response);
};
