import { z } from "zod";
import { CORS_HEADERS, handleCorsOptions } from "@/shared/utils/cors";
import { handleChat, normalizeChatPrompt } from "@/sse/handlers/chat";
import { logAdmissionRejection } from "@/sse/handlers/admissionRejectionLog";
import { generateRequestId } from "@/shared/utils/requestId";
import { resolveIncomingCorrelationId } from "@/shared/utils/correlationPreserve.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { resolveRequestAutoControls } from "@omniroute/open-sse/services/autoCombo/requestControls.ts";
import {
  handleSelfHostedCompletions,
  isSelfHostedEntryConfigured,
} from "@omniroute/open-sse/services/selfHostedEntry.ts";
import { initTranslators } from "@omniroute/open-sse/translator/index.ts";
import { createInjectionGuard } from "@/middleware/promptInjectionGuard";
import {
  acceptHeaderForcesStream,
  resolveClientStreamFlag,
} from "@omniroute/open-sse/utils/aiSdkCompat.ts";
import {
  applyForceClientStreaming,
  isForceClientStreamingEnabled,
} from "@omniroute/open-sse/handlers/chatCore/forceClientStreaming.ts";
import {
  OPENAI_CHAT_ERROR_FRAME,
  OPENAI_KEEPALIVE_FRAME,
  OPENAI_STARTUP_FRAME,
} from "@omniroute/open-sse/utils/earlyStreamKeepalive";
import {
  resolveJsonKeepaliveThresholdMs,
  withEarlyJsonKeepalive,
} from "@omniroute/open-sse/utils/earlyJsonKeepalive";
import { createStreamDeadlineSignal } from "@omniroute/open-sse/utils/streamDeadlineSignal";
import { resolveKeepaliveThreshold } from "@omniroute/open-sse/utils/keepaliveThreshold";
import {
  admitChatRequest,
  admitChatStructure,
  CHAT_ADMISSION_QUEUE_MAX_MS,
  releaseChatAdmissionAfterHandler,
  releaseChatAdmissionWhenDone,
  resolveSessionId,
} from "@/shared/middleware/chatBodyAdmission";
import {
  readCompressionRequestHeader,
  withCompressionHeaderEcho,
} from "@/shared/utils/compressionHeaderEcho";
import { resolveModelAliasWithSeedFallbackOnBody } from "@/lib/modelAliasResolver";
import { usesNativeRequiredApiKeyTransport } from "@/shared/utils/requiredApiKeyContext";
import {
  dispatchWithRequiredApiKeyAuthorization,
  withRequiredApiKeyKeepalive,
} from "@/shared/utils/requiredApiKeyTransport";
import { enforceApiKeyPolicy, resolvePolicyApiKey } from "@/shared/utils/apiKeyPolicy";
import { getApiKeyMetadata } from "@/lib/db/apiKeys";
import { getIdempotencyKey } from "@/lib/idempotencyLayer";
import { withEndUserAttribution } from "@/lib/usage/verifiedEndUser";
import { enforceClientApiRouteAuth } from "@/shared/utils/clientApiRouteAuth";
import {
  assertRuntimeModelProviderAvailable,
  isRuntimeProviderRetirementError,
} from "@/shared/constants/providerRetirement";
import {
  assertCommonChatGptWebModelAvailable,
  isCommonChatGptWebRetirementError,
} from "@/shared/constants/chatgptWebRetirement";
import { ensureSemanticCacheDbBridge } from "@/lib/cache/semanticCacheDbBridge";
import { maybeQueueQuotaSessionRecovery } from "@/lib/quota/quotaRecoveryEnqueue";
import {
  getBifrostRoutingConfig,
  resolveRelayRoutingBackend,
  shouldTryBifrostForRequest,
  getActiveBifrostCooldown,
  recordBifrostFailure,
  clearBifrostFailure,
  getRoutingFallbackHeader,
  getRoutingFallbackReasonHeader,
} from "@/shared/services/bifrost/bifrostRouting";
import { dispatchToBifrost } from "@/shared/services/bifrost/bifrostClient";
import { gateBifrostFastPath } from "@/shared/services/bifrost/bifrostFastPathGate";

import { buildInjectionBlockedBody } from "@/lib/guardrails/injectionBlockedResponse";
import { trustedInternalTestMark } from "@omniroute/open-sse/utils/selfHop";
import {
  getCallLogRequestTypeContext,
  INTERNAL_REQUEST_TYPE_COMBO_TEST,
  runWithCallLogRequestType,
} from "@/lib/usage/callLogRequestTypeContext";

let initPromise = null;

// Singleton injection guard instance. `logger: null` — warn/log-mode flags are re-evaluated by the
// guardrail registry inside handleChat (#11936 dedupe), but BLOCKED requests return here before it
// runs, so the block itself is logged via buildInjectionBlockedBody (#20526).
const injectionGuard = createInjectionGuard({ logger: null });

/**
 * Initialize translators once (Promise-based singleton — no race condition)
 */
function ensureInitialized() {
  if (!initPromise) {
    ensureSemanticCacheDbBridge();
    initPromise = Promise.resolve(initTranslators()).then(() => {
      console.log("[SSE] Translators initialized");
    });
  }
  return initPromise;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function hasStrictChaosBudget(model: unknown, headers: Headers): boolean {
  if (typeof model !== "string" || model.toLowerCase() !== "auto/chaos") return false;
  const { budgetCap, budgetFallback } = resolveRequestAutoControls(headers);
  return budgetCap !== undefined && budgetFallback === "strict";
}

// Minimal request-shape validation (Rule #7 / T06 gate). This is the hottest path in the
// proxy, and the body is already parsed exactly once above into `parsedBody` (see the
// #4380/#7862 comment on the single `request.json()` call) — so this only runs `.safeParse()`
// over that already-parsed object, it does NOT read the body again.
//
// Deliberately permissive: `src/sse/handlers/chat.ts` (deeper in `handleChat`) owns the real
// validation of this payload — messages/model/temperature/top_p/max_tokens/n — and accepts
// shapes this schema must not newly reject, e.g. a `model` that is entirely absent (resolved
// later via `input`/antigravity) or `null`, and message `role`s such as `"developer"` (see
// `open-sse/services/roleNormalizer.ts`) that a stricter enum would exclude. `.passthrough()`
// keeps every other field (stream, tools, reasoning, provider-specific extras, ...) intact.
// This schema only asserts what the route already assumes before handing `parsedBody` to
// `handleChat`: a non-null object, `model` a nullable string when present, `messages` an
// array when present — so `.safeParse()` failing here is always a shape the deep validation
// would already have rejected with its own 400, never a new rejection.
const chatCompletionsRouteShapeSchema = z
  .object({
    model: z.string().nullable().optional(),
    messages: z.array(z.unknown()).optional(),
  })
  .passthrough();

/**
 * OMNIROUTE_FORCE_CLIENT_STREAMING opt-in. The key lookup runs only for a
 * candidate request; if it fails the body stays as the client sent it.
 */
async function forceClientStreamingForRequest(body: unknown, request: Request) {
  if (!isForceClientStreamingEnabled() || !isRecord(body) || body.stream !== false) return body;
  try {
    const apiKey = await resolvePolicyApiKey(request);
    const apiKeyInfo = apiKey ? await getApiKeyMetadata(apiKey) : null;
    return applyForceClientStreaming(body, {
      acceptHeader: request.headers.get("accept"),
      idempotencyKey: getIdempotencyKey(request.headers),
      quotaRecovery: request.headers.get("x-omniroute-quota-recovery"),
      streamDefaultMode: apiKeyInfo?.streamDefaultMode,
    });
  } catch {
    return body;
  }
}

/**
 * Handle CORS preflight
 */
export async function OPTIONS() {
  return handleCorsOptions();
}

export const POST = withEndUserAttribution(postHandler);

function postHandler(request: Request) {
  // Combo-test loopback requests carry the self-hop token + X-Internal-Test mark.
  // trustedInternalTestMark verifies both against this process's secret.
  // Skip when an ALS tag is already set (e.g. model-test calls this handler in-process
  // with combo-health-check headers) so the outer tag is not overwritten.
  const internalMark = trustedInternalTestMark(request.headers);
  if (internalMark === "combo-health-check" && !getCallLogRequestTypeContext()) {
    return runWithCallLogRequestType(INTERNAL_REQUEST_TYPE_COMBO_TEST, () =>
      handleChatCompletionPost(request)
    );
  }
  return handleChatCompletionPost(request);
}

async function handleChatCompletionPost(request) {
  await ensureInitialized();

  // Defense-in-depth: the authz proxy (src/proxy.ts) is the primary gate, but
  // its matcher can miss path variants (e.g. uppercase /V1/ aliases), so the
  // handler enforces authentication independently. Without this, a proxy
  // bypass means unauthenticated upstream dispatch.
  const nativeOnly = usesNativeRequiredApiKeyTransport(request);
  const authRejection = await enforceClientApiRouteAuth(request);
  if (authRejection) return authRejection;

  // Content-Type guard (#6414) — reject non-JSON POST bodies with 415 per RFC 7231.
  // OpenAI/Anthropic reject `text/plain` or missing Content-Type at the edge; matching
  // that behavior prevents a text/plain body from silently reaching provider lookup.
  const contentType = request.headers.get("content-type") ?? "";
  const requestContentLengthHeader = request.headers.get("content-length");
  if (!contentType.toLowerCase().split(";")[0].trim().startsWith("application/json")) {
    return new Response(
      JSON.stringify({
        error: {
          message: "Content-Type must be application/json",
          type: "invalid_request_error",
          code: "unsupported_media_type",
        },
      }),
      { status: 415, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } }
    );
  }

  // Reserve heavyweight capacity atomically and ingest the body with a hard byte bound
  // BEFORE JSON parsing. Missing or dishonest Content-Length values cannot bypass
  // the actual-byte limit. Capacity exhaustion is retryable rather than process-fatal.
  // The slow-stream deadline is created only after the route knows this is a streaming
  // request; non-streaming calls keep the framework Request object untouched.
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
    // One-line marker for diagnosing 413 / Server-Action interceptions.
    // Logs only when Content-Length is present so debug noise stays low for
    // typical chat payloads. Opt-in via OMNIROUTE_LOG_REQUEST_SHAPE=1.
    if (process.env.OMNIROUTE_LOG_REQUEST_SHAPE === "1") {
      const ct = contentType;
      const cl = requestContentLengthHeader;
      if (cl && Number(cl) > 256 * 1024) {
        console.error(`[CHAT-ROUTE] large body content-type="${ct}" content-length=${cl}`);
      }
    }

    // Prompt injection guard — inspect body before forwarding. Parse the body ONCE here
    // and thread it to handleChat so the handler does not JSON-parse the (often 270-550 KB)
    // coding-agent payload a second time — the double parse doubled the body's heap
    // residency on the hot path and fed the OOM crash-loop (#4380). #7862 parse-once over
    // the admission-rebuilt request: the bytes are already buffered in memory by
    // admitChatRequest(), so json() parses them directly — no clone(), no second stream read.
    let parsedBody = null;
    try {
      parsedBody = await request.json().catch(() => null);
      if (parsedBody) {
        // Route-level shape gate (T06) — validates the object already parsed above; it
        // never reads the request body a second time. See chatCompletionsRouteShapeSchema
        // for why this stays scoped to record-shaped bodies and deliberately permissive.
        if (isRecord(parsedBody)) {
          const shapeCheck = chatCompletionsRouteShapeSchema.safeParse(parsedBody);
          if (!shapeCheck.success) {
            const issue = shapeCheck.error.issues[0];
            const field = issue?.path?.length ? issue.path.join(".") : "body";
            return finishAdmission(
              errorResponse(400, `${field}: ${issue?.message ?? "Invalid request"}`)
            );
          }

          // Normalize before dispatch paths that may answer without calling handleChat.
          const normalized = normalizeChatPrompt(parsedBody);
          if (normalized instanceof Response) return finishAdmission(normalized);
          parsedBody = normalized;

          // Self-hosted unified entry (D4 — RIC-738): when a provider config is
          // present, divert BEFORE the cloud-only model retirement/alias checks so
          // self-hosted model ids (`local/llama3`, `ollama/qwen2`, ...) never trip
          // cloud-peer 410s or alias rewrites. Config-absent requests proceed to the
          // normal cloud pipeline unchanged.
          //
          // #14485: the divert must still run the same key-policy enforcement as
          // the normal cloud pipeline (enforceApiKeyPolicy, called deep inside
          // handleChat() on that path) — otherwise a disabled/rate-limited/
          // schedule-restricted OmniRoute API key reaches the self-hosted upstream
          // unchecked. Run it ONLY when the divert is configured (it then answers
          // every request): the cloud path already runs it once in handleChat(),
          // and a second run would consume the rate-limit window twice, apply
          // throttleDelayMs twice and check allowedModels before alias resolution.
          if (!nativeOnly && isSelfHostedEntryConfigured()) {
            const keyPolicy = await enforceApiKeyPolicy(
              request,
              typeof parsedBody.model === "string" ? parsedBody.model : null,
              // The divert answers with the requested model, never a combo.
              { directModelDispatch: true, comboRouting: "none" }
            );
            if (keyPolicy.rejection) {
              return finishAdmission(keyPolicy.rejection);
            }

            // Fail closed: a throw here must never fall through to the cloud
            // pipeline below (the surrounding catch only logs and continues).
            let selfHostedResponse: Response | null;
            try {
              selfHostedResponse = await handleSelfHostedCompletions(request, parsedBody);
            } catch (error) {
              console.error("[SELF-HOSTED] Unified entry failed:", error);
              return finishAdmission(errorResponse(500, "Self-hosted provider entry failed"));
            }
            if (selfHostedResponse) {
              return finishAdmission(selfHostedResponse);
            }
          }

          try {
            assertCommonChatGptWebModelAvailable(parsedBody.model);
          } catch (error) {
            if (isCommonChatGptWebRetirementError(error)) {
              return finishAdmission(
                errorResponse(error.status, error.message, {
                  type: "provider_error",
                  code: error.code,
                })
              );
            }
            throw error;
          }
        }

        const structuralAdmission = await admitChatStructure(parsedBody, admission.lease, {
          sessionId,
          queueMs: CHAT_ADMISSION_QUEUE_MAX_MS,
          signal: request.signal,
        });
        if (structuralAdmission.admit === false) {
          void logAdmissionRejection(structuralAdmission.response, {
            path: new URL(request.url).pathname,
            model:
              typeof parsedBody?.model === "string" && parsedBody.model ? parsedBody.model : "-",
            requestBody: parsedBody ?? null,
            apiKeyId: null,
            apiKeyName: null,
            correlationId: resolveIncomingCorrelationId(request.headers.get("x-correlation-id")),
          });
          admission.lease?.release();
          return finishAdmission(structuralAdmission.response);
        }
        admission.lease = structuralAdmission.lease;

        // Preserve the caller-supplied provider identity long enough to enforce
        // retirement. A persisted alias can otherwise rewrite felo-web/... to a
        // healthy provider before getModelInfo or the executor tombstones see it.
        try {
          assertRuntimeModelProviderAvailable(parsedBody.model);
        } catch (error) {
          if (isRuntimeProviderRetirementError(error)) {
            return finishAdmission(
              errorResponse(error.status, error.message, {
                type: "provider_error",
                code: error.code,
              })
            );
          }
          throw error;
        }

        // Resolve model alias before forwarding to handleChat
        if (parsedBody && typeof parsedBody === "object") {
          await resolveModelAliasWithSeedFallbackOnBody(parsedBody).catch(() => {
            /* swallow — fall through with original model */
          });
        }

        const { blocked, result } = injectionGuard(parsedBody);
        if (blocked) {
          return finishAdmission(
            new Response(
              JSON.stringify(buildInjectionBlockedBody(result.detections, parsedBody?.model)),
              { status: 400, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } }
            )
          );
        }
      }
    } catch (error) {
      console.error("[SECURITY] Prompt injection guard failed:", error);
    }

    // Runs before the keepalive gate so a converted request gets early bytes too.
    parsedBody = await forceClientStreamingForRequest(parsedBody, request);

    // Gate the early SSE keepalive wrapper: only wrap when the client explicitly
    // asks for streaming (body `stream: true`) or the Accept header forces SSE.
    // The parsed body is otherwise passed through UNTOUCHED — the actual stream/JSON framing
    // stays decided by chatCore/resolveStreamFlag (legacy streaming default and the
    // per-key `streamDefaultMode: "json"` opt-in are preserved).
    const parsedBodyIsRecord = isRecord(parsedBody);
    const acceptHeader = request.headers.get("accept") || "";
    const acceptForcesStream =
      parsedBodyIsRecord && acceptHeaderForcesStream(acceptHeader, parsedBody.stream);
    const wantsStreaming = (parsedBodyIsRecord && parsedBody.stream === true) || acceptForcesStream;

    // #6422 — capture the compression request header once so we can echo it back
    // on the response when internal early-returns (idempotency cache, some combo
    // paths) drop the meta the docs promise.
    const compressionRequestHeader = readCompressionRequestHeader(request);

    // #11739: preserve caller-provided X-Correlation-Id when present; generate only when absent.
    const callerCorrelationId = resolveIncomingCorrelationId(
      request.headers.get("x-correlation-id")
    );
    const reqId = callerCorrelationId ?? generateRequestId();

    // Bifrost Go sidecar fast-path routing check
    const relayBackend = nativeOnly ? "ts" : resolveRelayRoutingBackend();
    const bifrostConfig = nativeOnly ? null : getBifrostRoutingConfig();
    let fallbackHeaderValue: string | undefined = undefined;

    if (parsedBodyIsRecord && bifrostConfig) {
      const bifrostDecision = shouldTryBifrostForRequest(relayBackend, bifrostConfig, parsedBody);

      if (bifrostDecision.tryBifrost) {
        const cooldown =
          relayBackend === "auto" ? getActiveBifrostCooldown(bifrostConfig.baseUrl) : null;
        // The sidecar answers before handleChat(), which owns the API-key policy
        // (allowedModels, budget, schedule, rate limit): gate it first, or a disabled
        // key would be served with the server's BIFROST_API_KEY. Skipped during a
        // cooldown, where handleChat() serves (and polices) the request itself.
        const fastPathGate = cooldown
          ? null
          : await gateBifrostFastPath(request, parsedBody as Record<string, unknown>);
        if (fastPathGate?.rejection) {
          return finishAdmission(fastPathGate.rejection);
        }
        if (cooldown) {
          fallbackHeaderValue = `bifrost-cooldown; remaining=${cooldown.remainingMs}`;
        } else if (fastPathGate && !fastPathGate.allow) {
          fallbackHeaderValue = "bifrost-ineligible";
        } else {
          try {
            const bifrostResult = await dispatchToBifrost({
              request,
              body: parsedBody as Record<string, unknown>,
              config: bifrostConfig,
            });

            if (bifrostResult.statusCode < 500) {
              clearBifrostFailure(bifrostConfig.baseUrl);
              return finishAdmission(
                withCompressionHeaderEcho(bifrostResult.response, compressionRequestHeader)
              );
            }

            // Bifrost returned 5xx -> trip circuit cooldown & fall through to native handleChat
            recordBifrostFailure(bifrostConfig.baseUrl, `http_${bifrostResult.statusCode}`);
            fallbackHeaderValue = "bifrost-error";
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            recordBifrostFailure(bifrostConfig.baseUrl, message);
            fallbackHeaderValue = "bifrost-error";
          }
        }
      }
    }

    const applyFallbackHeaders = (res: Response) => {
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
    };

    if (wantsStreaming) {
      const { signal: routeDeadlineSignal, deadlineController: routeDeadlineController } =
        createStreamDeadlineSignal(request.signal);
      // Wrap the real handler response, not the synthetic early-keepalive response. If the
      // client cancels while handleChat is still pending, earlyStreamKeepalive will cancel the
      // eventual handler body; only that confirmed cleanup releases heavyweight capacity.
      const dispatch = () =>
        releaseChatAdmissionAfterHandler(
          handleChat(request, null, parsedBody, reqId, routeDeadlineSignal),
          admission.lease,
          { signal: routeDeadlineSignal }
        );
      // Let the chaos budget check finish before committing HTTP 200 to a keepalive stream.
      const streamedResponse = hasStrictChaosBudget(parsedBody?.model, request.headers)
        ? await dispatchWithRequiredApiKeyAuthorization(
            dispatch,
            routeDeadlineSignal,
            routeDeadlineController
          )
        : await withRequiredApiKeyKeepalive(dispatch, {
            signal: routeDeadlineSignal,
            thresholdMs: resolveKeepaliveThreshold(parsedBody?.model),
            keepaliveFrame: OPENAI_KEEPALIVE_FRAME,
            startupFrame: OPENAI_STARTUP_FRAME,
            errorFrame: OPENAI_CHAT_ERROR_FRAME,
            correlationId: reqId,
            extraHeaders: { "X-Correlation-Id": reqId },
            deadlineController: routeDeadlineController,
          });
      return withCompressionHeaderEcho(
        applyFallbackHeaders(streamedResponse),
        compressionRequestHeader
      );
    }

    const answer = handleChat(request, null, parsedBody, reqId).then((handlerResponse) =>
      maybeQueueQuotaSessionRecovery({
        request,
        body: parsedBody,
        response: handlerResponse,
        endpoint: "chat/completions",
      })
    );
    const userAgent = request.headers.get("user-agent");
    if (resolveClientStreamFlag(parsedBody, acceptHeader, "openai", userAgent)) {
      return finishAdmission(
        withCompressionHeaderEcho(applyFallbackHeaders(await answer), compressionRequestHeader)
      );
    }
    // JSON answer: no byte reaches the client until it is complete, so a proxy with an
    // idle-read timeout (Cloudflare 524 at ~120 s) cuts slow reasoning answers. Keep the
    // connection open with leading whitespace; the admission lease is held until the
    // handler settles, not just until the keepalive response opens.
    const jsonResponse = await withEarlyJsonKeepalive(
      releaseChatAdmissionAfterHandler(answer, admission.lease, { signal: request.signal }),
      {
        thresholdMs: resolveJsonKeepaliveThresholdMs(),
        extraHeaders: { "X-Correlation-Id": reqId },
      }
    );
    return withCompressionHeaderEcho(applyFallbackHeaders(jsonResponse), compressionRequestHeader);
  } catch (error) {
    admission.lease?.release();
    throw error;
  }
}
