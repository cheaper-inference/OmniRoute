/**
 * POST /v1/decisions — native OpenAI and Gemini Decisions.
 *
 * CORS preflight → bounded body read → Zod → model resolution → API key policy (model
 * allowlist, endpoint category, budget and usage limits) → connection scope → scoped
 * credential selection with quota preflight → handler. Credential and scope handling mirror
 * /v1/systemone; the credential record comes from the shared decision credential resolver
 * (stored connection inside the key's allowlist, never the environment key).
 */
import { handleOpenAiDecisionsProxy } from "@omniroute/open-sse/handlers/openaiDecisions.ts";
import {
  MAX_DECISIONS_REQUEST_BYTES,
  OPENAI_DECISIONS_PROVIDER_ID,
  openAiDecisionsRequestSchema,
  resolveOpenAiDecisionModel,
} from "@omniroute/open-sse/services/decision/native/openaiDecisions.ts";
import { resolveDecisionConnectionCredentials } from "@omniroute/open-sse/services/decision/credentials.ts";
import {
  readBoundedJsonWithSize,
  type DecisionTransport,
} from "@omniroute/open-sse/services/decision/transport.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { CORS_HEADERS } from "@omniroute/open-sse/utils/cors.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import {
  clearRecoveredProviderState,
  getProviderCredentialsWithQuotaPreflight,
} from "@/sse/services/auth";
import { createInjectionGuard } from "@/middleware/promptInjectionGuard";
import { enforceClientApiRouteAuth } from "@/shared/utils/clientApiRouteAuth";
import {
  GEMINI_DECISION_MODEL,
  GEMINI_DECISION_PUBLIC_MODEL,
  isGeminiDecisionsEnabled,
  MAX_DECISIONS_REQUEST_BYTES as MAX_GEMINI_DECISIONS_REQUEST_BYTES,
} from "@/shared/validation/schemas/geminiDecisions";
import { dispatchGeminiDecision } from "./geminiDecisionsRoute";
import type { handleGeminiDecisionRequest } from "@omniroute/open-sse/handlers/geminiDecisionWorkflow.ts";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import {
  runWithCallLogApiKeyContext,
  toCallLogApiKeyContext,
} from "@/lib/usage/callLogApiKeyContext";
import { recordSpecialtyRequestUsage } from "@/lib/usage/specialtyRequestAccounting";
import {
  isKeyScopeBlockedCredentials,
  keyScopeBlockedResponse,
  resolveKeyConnectionScope,
} from "@/sse/services/keyConnectionScope";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import {
  isAllRateLimitedCredentials,
  rateLimitedProviderResponse,
} from "@/app/api/v1/_shared/rateLimit";

function optionsResponse() {
  return new Response(null, { headers: CORS_HEADERS });
}

function tooLargeResponse(limit: number): Response {
  return errorResponse(
    HTTP_STATUS.PAYLOAD_TOO_LARGE,
    `Decisions request body exceeds ${limit} bytes`
  );
}

function isGeminiModel(body: unknown): boolean {
  const model = (body as { model?: unknown } | null)?.model;
  return model === GEMINI_DECISION_MODEL || model === GEMINI_DECISION_PUBLIC_MODEL;
}

const injectionGuard = createInjectionGuard();

function checkInjection(request: Request, body: unknown): Response | null {
  try {
    const { blocked, result } = injectionGuard(body);
    if (!blocked) {
      if (result.flagged) {
        try {
          request.headers.set("X-Injection-Flagged", "true");
          request.headers.set("X-Injection-Detections", String(result.detections.length));
        } catch {
          // Immutable request headers do not disable injection detection.
        }
      }
      return null;
    }
    return Response.json({
      error: {
        message: "Request blocked: potential prompt injection detected",
        type: "injection_detected",
        code: "SECURITY_001",
        detections: result.detections.length,
      },
    }, { status: 400, headers: CORS_HEADERS });
  } catch {
    console.error("[Decisions] Security check failed");
    return errorResponse(HTTP_STATUS.SERVER_ERROR, "Security check failed");
  }
}

export interface DecisionsRouteDeps {
  /** Test seam; production leaves through the guarded decision transport. */
  transport?: DecisionTransport;
  /** Test seam for the validated, key-scoped Gemini workflow. */
  geminiWorkflow?: typeof handleGeminiDecisionRequest;
}

async function postHandler(request: Request, deps: DecisionsRouteDeps): Promise<Response> {
  const authFailure = await enforceClientApiRouteAuth(request);
  if (authFailure) return authFailure;
  const geminiEnabled = isGeminiDecisionsEnabled();
  const readLimit = geminiEnabled ? MAX_GEMINI_DECISIONS_REQUEST_BYTES : MAX_DECISIONS_REQUEST_BYTES;
  const declared = Number(request.headers.get("content-length"));
  if (declared > readLimit) {
    await request.body?.cancel().catch(() => {});
    return tooLargeResponse(readLimit);
  }
  let read: Awaited<ReturnType<typeof readBoundedJsonWithSize>>;
  try {
    read = await readBoundedJsonWithSize(request, readLimit);
  } catch (error) {
    if (error instanceof Error && error.message === "oversized") {
      return tooLargeResponse(readLimit);
    }
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid JSON body");
  }
  const gemini = isGeminiModel(read.body);
  if (gemini && !geminiEnabled) {
    return errorResponse(404, "Native Gemini Decisions is disabled");
  }
  const limit = gemini ? MAX_GEMINI_DECISIONS_REQUEST_BYTES : MAX_DECISIONS_REQUEST_BYTES;
  if (declared > limit || read.bytes > limit) return tooLargeResponse(limit);
  const injectionFailure = checkInjection(request, read.body);
  if (injectionFailure) return injectionFailure;
  if (gemini) return dispatchGeminiDecision(request, read.body, deps.geminiWorkflow);
  return postOpenAiDecision(request, read.body, deps);
}

async function postOpenAiDecision(
  request: Request,
  raw: unknown,
  deps: DecisionsRouteDeps
): Promise<Response> {
  const validation = validateBody(openAiDecisionsRequestSchema, raw);
  if (isValidationFailure(validation)) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, validation.error.message);
  }
  const body = validation.data;
  const model = resolveOpenAiDecisionModel(body.model);
  if (!model) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `Unknown Decisions model: ${body.model}. POST /v1/decisions serves "openai/gpt-6-luna"` +
        (isGeminiDecisionsEnabled() ? ' and "gemini/gemini-decision-1"; ' : "; ") +
        `System One models (typesafe/…, jev-*, openrouter/…) use POST /v1/systemone.`
    );
  }

  // Key policy before any credential is read: model allowlist, endpoint category, budget.
  const policy = await enforceApiKeyPolicy(request, model.qualified);
  if (policy.rejection) return policy.rejection;
  const scope = await resolveKeyConnectionScope(policy.apiKeyInfo);
  if (scope.rejection) return scope.rejection;

  const credentials = await resolveDecisionConnectionCredentials(
    { provider: OPENAI_DECISIONS_PROVIDER_ID, apiKeyAllowedConnections: scope.allowedConnections },
    {
      getCredentials: (provider, allowlist) =>
        getProviderCredentialsWithQuotaPreflight(provider, null, allowlist, model.upstream),
    }
  );
  if (!credentials) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `No active credentials for provider: ${OPENAI_DECISIONS_PROVIDER_ID}`
    );
  }
  if (isKeyScopeBlockedCredentials(credentials)) {
    return keyScopeBlockedResponse(OPENAI_DECISIONS_PROVIDER_ID, credentials);
  }
  if (isAllRateLimitedCredentials(credentials)) {
    return rateLimitedProviderResponse(OPENAI_DECISIONS_PROVIDER_ID, credentials);
  }

  const identity = toCallLogApiKeyContext(policy.apiKeyInfo);
  const response = await runWithCallLogApiKeyContext(identity, () =>
    handleOpenAiDecisionsProxy({
      path: new URL(request.url).pathname,
      model,
      body,
      credentials: credentials as Parameters<typeof handleOpenAiDecisionsProxy>[0]["credentials"],
      transport: deps.transport,
      recordUsage: (usage) =>
        recordSpecialtyRequestUsage({ ...identity, ...usage, endpoint: "/v1/decisions" }),
    })
  );
  if (response.ok) await clearRecoveredProviderState(credentials);
  return response;
}

export function createDecisionsRouteHandlers(deps: DecisionsRouteDeps = {}) {
  return {
    OPTIONS: optionsResponse,
    POST: (request: Request) => postHandler(request, deps),
  };
}
