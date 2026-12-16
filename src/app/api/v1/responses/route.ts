import { z } from "zod";
import { handleChat } from "@/sse/handlers/chat";
import { runWithPersistentDispatchCapture } from "@/lib/responses/persistentDispatchContext";
import {
  inspectPersistentRequestIntent,
  recordCreatedPersistentResponse,
  resolveVerifiedResponseOwner,
} from "@/lib/responses/persistentLifecycle";
import { maybeQueueQuotaSessionRecovery } from "@/lib/quota/quotaSessionRecovery";
import { logAdmissionRejection } from "@/sse/handlers/admissionRejectionLog";
import { CORS_HEADERS } from "@/shared/utils/cors";
import { createInjectionGuard } from "@/middleware/promptInjectionGuard";
import { resolveResponsesApiModel } from "@/app/api/internal/codex-responses-ws/modelResolution";
import { getModelInfo, getComboForModel } from "@/sse/services/model";
import { generateRequestId } from "@/shared/utils/requestId";
import { enforceClientApiRouteAuth } from "@/shared/utils/clientApiRouteAuth";
import { resolveIncomingCorrelationId } from "@/shared/utils/correlationPreserve.ts";
import {
  admitChatRequest,
  admitChatStructure,
  CHAT_ADMISSION_QUEUE_MAX_MS,
  releaseChatAdmissionAfterHandler,
  releaseChatAdmissionWhenDone,
  resolveSessionId,
} from "@/shared/middleware/chatBodyAdmission";
import { SSE_HEARTBEAT_INTERVAL_MS } from "@omniroute/open-sse/config/constants";
import { resolveClientStreamFlag, resolveStreamFlag } from "@omniroute/open-sse/utils/aiSdkCompat";
import { errorResponse } from "@omniroute/open-sse/utils/error";
import { formatResponsesContextOverflow } from "@omniroute/open-sse/utils/streamErrorFormat";
import { OPENAI_RESPONSES_ERROR_FRAME } from "@omniroute/open-sse/utils/earlyStreamKeepalive";
import { withRequiredApiKeyKeepalive } from "@/shared/utils/requiredApiKeyTransport";
import {
  resolveJsonKeepaliveThresholdMs,
  withEarlyJsonKeepalive,
} from "@omniroute/open-sse/utils/earlyJsonKeepalive";
import { createStreamDeadlineSignal } from "@omniroute/open-sse/utils/streamDeadlineSignal";
import { resolveKeepaliveThreshold } from "@omniroute/open-sse/utils/keepaliveThreshold";
import {
  buildKeepaliveResponseId,
  buildResponsesInProgressFrame,
} from "@omniroute/open-sse/utils/responsesKeepaliveFrame";
import {
  isResponsesTransportKeepaliveEnabled,
  RESPONSES_KEEPALIVE_FRAME,
} from "@omniroute/open-sse/utils/sseHeartbeat";

// NOTE: We do NOT call initTranslators() here — the translator registry is
// bootstrapped at module level inside open-sse/translator/index.ts when it
// is first imported. Calling it again from a Next.js Route Handler caused a
// "the worker has exited" uncaughtException crash on Codex CLI requests (#450)
// because the dynamic import runs in a Next.js server worker context where
// certain Node APIs used by the translator bootstrap are not available.
// The translators are always initialized via the open-sse side (chatCore),
// so /v1/responses just delegates to handleChat which handles everything.

// `logger: null` — the guardrail registry re-evaluates this request inside
// handleChat with the pino logger (#11936 dedupe).
const injectionGuard = createInjectionGuard({ logger: null });

export async function OPTIONS() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  });
}

/**
 * Rewrite a bare ChatGPT-style model id to the codex/ prefix when the model
 * resolves to a codex provider. This fixes the Codex CLI WS→HTTP fallback path:
 * the CLI sends bare "gpt-5.5" over HTTP after WS closes (1008 Policy), and
 * without this rewrite OmniRoute routes it to openrouter instead of codex.
 *
 * Accepts an optional `preParsedBody` so the route-level admission and injection
 * checks can parse once and avoid re-cloning the request on the hot path.
 *
 * Safe: only rewrites when codex/model is genuinely registered; all other models
 * pass through unchanged. Errors are caught and the original request + body are returned.
 */
export async function withCodexPreferredModel(
  request: Request,
  preParsedBody: any = null
): Promise<{ request: Request; body: any }> {
  try {
    const body =
      preParsedBody ??
      (await request
        .clone()
        .json()
        .catch(() => null));
    if (!body || typeof body !== "object" || typeof body.model !== "string") {
      return { request, body };
    }
    const { model, changed } = await resolveResponsesApiModel(
      body.model,
      getModelInfo,
      async (name) => !!(await getComboForModel(name))
    );
    if (!changed) return { request, body };

    const rewrittenBody = { ...body, model };
    return {
      request: new Request(request.url, {
        method: request.method,
        headers: request.headers,
        body: JSON.stringify(rewrittenBody),
        signal: request.signal,
      }),
      body: rewrittenBody,
    };
  } catch {
    return { request, body: preParsedBody };
  }
}

/**
 * POST /v1/responses - OpenAI Responses API format
 * Handled by the unified chat handler (openai-responses format auto-detected).
 */
// #17825: per-request complete frame (stable id, request-time created_at, request model).
export function buildRequestKeepaliveFrame(body: { model?: unknown } | null | undefined) {
  if (isResponsesTransportKeepaliveEnabled()) return RESPONSES_KEEPALIVE_FRAME;
  const model = body?.model;
  return buildResponsesInProgressFrame({
    id: buildKeepaliveResponseId(),
    model: typeof model === "string" ? model : undefined,
  });
}

type ChatAdmissionLease = Parameters<typeof releaseChatAdmissionAfterHandler>[1];

/**
 * The request did not ask for the route's own SSE transport. When the handler will answer
 * with JSON, no byte reaches the client until the answer is complete, so a proxy with an
 * idle-read timeout (Cloudflare 524 at ~120 s) cuts slow reasoning answers. Keep that
 * connection open with leading whitespace; the admission lease is held until the handler
 * settles, not just until the keepalive response opens.
 */
async function respondWithoutTransportStream(ctx: {
  request: any;
  resolved: Parameters<typeof handleChat>[0];
  body: Parameters<typeof handleChat>[2];
  correlationId: string;
  accept: string;
  lease: ChatAdmissionLease;
  finishAdmission: (response: Response) => Response | Promise<Response>;
}): Promise<Response> {
  const { request, resolved, body, correlationId, accept } = ctx;
  const persistentIntent = inspectPersistentRequestIntent(body);
  const bodyRec =
    body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  const shouldTrackLifecycle = persistentIntent.active || bodyRec?.background === true;

  const answer = (async () => {
    const owner = shouldTrackLifecycle ? await resolveVerifiedResponseOwner(resolved) : null;
    const capture = owner
      ? { ownerKeyId: owner.ownerKeyId, noLog: owner.noLog, meta: null }
      : null;
    const handlerResponse = capture
      ? await runWithPersistentDispatchCapture(capture, () =>
          handleChat(resolved, null, body, correlationId)
        )
      : await handleChat(resolved, null, body, correlationId);
    const recovered = await maybeQueueQuotaSessionRecovery({
      request: resolved,
      body,
      response: handlerResponse,
      endpoint: "responses",
    });
    if (capture && owner) {
      await recordCreatedPersistentResponse({
        response: recovered,
        ownerKeyId: owner.ownerKeyId,
        noLog: owner.noLog,
        provider: capture.meta?.provider || "openai",
        connectionId: capture.meta?.connectionId ?? null,
        model: capture.meta?.model || (typeof bodyRec?.model === "string" ? bodyRec.model : ""),
        transport: capture.meta?.transport || "openai-responses",
        persistentMode: persistentIntent.active,
        deadline: persistentIntent.deadline ?? null,
        background: bodyRec?.background === true,
      });
    }
    return recovered;
  })();
  const userAgent = request.headers.get("user-agent");
  if (resolveClientStreamFlag(body, accept, "openai-responses", userAgent)) {
    return ctx.finishAdmission(await answer);
  }
  return withEarlyJsonKeepalive(
    releaseChatAdmissionAfterHandler(answer, ctx.lease, { signal: request.signal }),
    {
      thresholdMs: resolveJsonKeepaliveThresholdMs(),
      extraHeaders: { "X-Correlation-Id": correlationId },
    }
  );
}

async function postHandler(request: any) {
  // Defense-in-depth: the authz proxy (src/proxy.ts) is the primary gate, but
  // its matcher can miss path variants (e.g. uppercase /V1/ aliases), so the
  // handler enforces authentication independently.
  const authRejection = await enforceClientApiRouteAuth(request);
  if (authRejection) return authRejection;

  // Keep the framework Request untouched until the route has parsed enough state
  // to know this is a streaming response. Deadline lifecycle belongs to that branch.
  const sessionId = resolveSessionId(request);
  const admissionResult = await admitChatRequest(request, {
    sessionId,
    queueMs: CHAT_ADMISSION_QUEUE_MAX_MS,
  });
  if (admissionResult.admit === false) {
    void logAdmissionRejection(admissionResult.response, {
      path: new URL(request.url).pathname,
      model: "-",
      requestBody: null,
      apiKeyId: null,
      apiKeyName: null,
      correlationId: resolveIncomingCorrelationId(request.headers.get("x-correlation-id")),
    });
    return admissionResult.response;
  }

  const admission = admissionResult;
  request = admission.request;
  const finishAdmission = (response: Response) =>
    releaseChatAdmissionWhenDone(response, admission.lease, { signal: request.signal });

  try {
    let parsedBody;
    try {
      parsedBody = await request.json();
    } catch {
      return finishAdmission(errorResponse(400, "Invalid JSON body"));
    }
    const parsed = z.object({}).passthrough().safeParse(parsedBody);
    if (!parsed.success || Array.isArray(parsed.data)) {
      return finishAdmission(errorResponse(400, "Request body must be a JSON object"));
    }
    parsedBody = parsed.data;

    const structuralAdmission = await admitChatStructure(parsedBody, admission.lease, {
      sessionId,
      queueMs: CHAT_ADMISSION_QUEUE_MAX_MS,
      signal: request.signal,
    });
    if (structuralAdmission.admit === false) {
      void logAdmissionRejection(structuralAdmission.response, {
        path: new URL(request.url).pathname,
        model: typeof parsedBody?.model === "string" && parsedBody.model ? parsedBody.model : "-",
        requestBody: parsedBody ?? null,
        apiKeyId: null,
        apiKeyName: null,
        correlationId: resolveIncomingCorrelationId(request.headers.get("x-correlation-id")),
      });
      admission.lease?.release();
      return finishAdmission(structuralAdmission.response);
    }
    admission.lease = structuralAdmission.lease;

    let guardResult;
    try {
      guardResult = injectionGuard(parsedBody);
    } catch (error) {
      console.error("[SECURITY] Injection guard error:", error);
      return finishAdmission(
        new Response(JSON.stringify({ error: "Security check failed" }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        })
      );
    }

    const { blocked, result } = guardResult;
    if (blocked) {
      return finishAdmission(
        new Response(
          JSON.stringify({
            error: {
              message: "Request blocked: potential prompt injection detected",
              type: "injection_detected",
              code: "SECURITY_001",
              detections: result.detections.length,
            },
          }),
          { status: 400, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } }
        )
      );
    }
    if (result.flagged) {
      try {
        request.headers.set("X-Injection-Flagged", "true");
        request.headers.set("X-Injection-Detections", String(result.detections.length));
      } catch {
        // Detection already ran; metadata propagation is best-effort.
      }
    }

    // Codex CLI (wire_api="responses") consumes this endpoint over SSE and its reqwest
    // client drops the connection if no bytes arrive within ~5s. Keep the connection
    // warm with transport comments plus sparse parser-visible events while the upstream
    // produces its first token (#2544). RESPONSES_TRANSPORT_KEEPALIVE_ENABLED sends only bytes.
    const { request: resolved, body: resolvedBody } = await withCodexPreferredModel(
      request,
      parsedBody
    );
    const accept = String(request.headers?.get?.("accept") || "");
    const correlationId =
      resolveIncomingCorrelationId(request.headers.get("x-correlation-id")) ??
      resolveIncomingCorrelationId(request.headers.get("x-request-id")) ??
      generateRequestId();
    const wantsStreaming = resolveStreamFlag(resolvedBody?.stream, accept, "openai-responses");
    if (wantsStreaming) {
      const thresholdMs = resolveKeepaliveThreshold(resolvedBody?.model);
      const { signal: streamSignal, deadlineController } = createStreamDeadlineSignal(
        request.signal
      );
      const keepaliveFrame = buildRequestKeepaliveFrame(resolvedBody);
      const dispatch = () =>
        releaseChatAdmissionAfterHandler(
          handleChat(resolved, null, resolvedBody, correlationId, streamSignal).then((response) =>
            formatResponsesContextOverflow(response, keepaliveFrame)
          ),
          admission.lease,
          { signal: streamSignal }
        );
      return await withRequiredApiKeyKeepalive(dispatch, {
        signal: streamSignal,
        thresholdMs,
        startupFrame: keepaliveFrame,
        applicationKeepalive: {
          frame: keepaliveFrame,
          intervalMs: SSE_HEARTBEAT_INTERVAL_MS,
        },
        errorFrame: OPENAI_RESPONSES_ERROR_FRAME,
        extraHeaders: { "X-Correlation-Id": correlationId },
        correlationId,
        deadlineController,
      });
    }

    return await respondWithoutTransportStream({
      request,
      resolved,
      body: resolvedBody,
      correlationId,
      accept,
      lease: admission.lease,
      finishAdmission,
    });
  } catch (error) {
    admission.lease?.release();
    throw error;
  }
}

export const POST = postHandler;
