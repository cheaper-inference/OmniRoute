/**
 * POST /v1/decisions — native OpenAI Decisions (#18838).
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
  type OpenAiDecisionsRequest,
} from "@omniroute/open-sse/services/decision/native/openaiDecisions.ts";
import { OPENROUTER_EU_DECISION_MODEL } from "@omniroute/open-sse/config/systemOneRegistry.ts";
import { buildOpenRouterEuPredicatePlan } from "@omniroute/open-sse/services/decision/native/openRouterEuDecisions.ts";
import { resolveDecisionConnectionCredentials } from "@omniroute/open-sse/services/decision/credentials.ts";
import {
  readBoundedJson,
  type DecisionTransport,
} from "@omniroute/open-sse/services/decision/transport.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { CORS_HEADERS } from "@omniroute/open-sse/utils/cors.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import {
  clearRecoveredProviderState,
  getProviderCredentialsWithQuotaPreflight,
} from "@/sse/services/auth";
import { withInjectionGuard } from "@/middleware/promptInjectionGuard";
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
import { resolveConfiguredSystemOneTarget } from "./systemOneRoute";
import {
  isAllRateLimitedCredentials,
  rateLimitedProviderResponse,
} from "@/app/api/v1/_shared/rateLimit";

function optionsResponse() {
  return new Response(null, { headers: CORS_HEADERS });
}

function tooLargeResponse(): Response {
  return errorResponse(
    HTTP_STATUS.PAYLOAD_TOO_LARGE,
    `Decisions request body exceeds ${MAX_DECISIONS_REQUEST_BYTES} bytes`
  );
}

/** Refuse a declared oversized body before anything (the injection guard included) reads it. */
function withDeclaredSizeLimit(handler: (request: Request) => Promise<Response>) {
  return async (request: Request): Promise<Response> => {
    const declared = Number(request.headers.get("content-length"));
    if (Number.isFinite(declared) && declared > MAX_DECISIONS_REQUEST_BYTES) {
      await request.body?.cancel().catch(() => {});
      return tooLargeResponse();
    }
    return handler(request);
  };
}

async function readRequestBody(request: Request): Promise<{ body: unknown } | Response> {
  try {
    return { body: await readBoundedJson(request, MAX_DECISIONS_REQUEST_BYTES) };
  } catch (error) {
    if (error instanceof Error && error.message === "oversized") return tooLargeResponse();
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid JSON body");
  }
}

export interface DecisionsRouteDeps {
  /** Test seam; production leaves through the guarded decision transport. */
  transport?: DecisionTransport;
}

async function resolveDecisionsRoute(body: OpenAiDecisionsRequest) {
  const native = resolveOpenAiDecisionModel(body.model);
  if (native) return { model: native, provider: OPENAI_DECISIONS_PROVIDER_ID };

  if (body.model.endsWith("/" + OPENROUTER_EU_DECISION_MODEL)) {
    const target = await resolveConfiguredSystemOneTarget(body.model);
    if (target?.backend === "openrouter-eu") {
      const plan = buildOpenRouterEuPredicatePlan(body);
      if (!plan) {
        return errorResponse(
          HTTP_STATUS.BAD_REQUEST,
          "EU OpenRouter Decisions requires a bounded text input and text predicate questions"
        );
      }
      return {
        model: { qualified: body.model, upstream: target.upstreamModel },
        provider: target.provider,
        regional: { provider: target.provider, plan },
      };
    }
  }

  return errorResponse(
    HTTP_STATUS.BAD_REQUEST,
    `Unknown Decisions model: ${body.model}. Use "openai/gpt-6-luna" or Microsoft Decision through a configured EU OpenRouter connection. Other System One models use POST /v1/systemone.`
  );
}

async function postHandler(request: Request, deps: DecisionsRouteDeps): Promise<Response> {
  const read = await readRequestBody(request);
  if (read instanceof Response) return read;

  const validation = validateBody(openAiDecisionsRequestSchema, read.body);
  if (isValidationFailure(validation)) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, validation.error.message);
  }
  const body = validation.data;
  const target = await resolveDecisionsRoute(body);
  if (target instanceof Response) return target;
  const { model, provider, regional } = target;

  // Key policy before any credential is read: model allowlist, endpoint category, budget.
  const policy = await enforceApiKeyPolicy(request, model.qualified);
  if (policy.rejection) return policy.rejection;
  const scope = await resolveKeyConnectionScope(policy.apiKeyInfo);
  if (scope.rejection) return scope.rejection;

  const credentials = await resolveDecisionConnectionCredentials(
    { provider, apiKeyAllowedConnections: scope.allowedConnections },
    {
      getCredentials: (provider, allowlist) =>
        getProviderCredentialsWithQuotaPreflight(provider, null, allowlist, model.upstream),
    }
  );
  if (!credentials) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `No active credentials for provider: ${provider}`
    );
  }
  if (isKeyScopeBlockedCredentials(credentials)) {
    return keyScopeBlockedResponse(OPENAI_DECISIONS_PROVIDER_ID, credentials);
  }
  if (isAllRateLimitedCredentials(credentials)) {
    return rateLimitedProviderResponse(provider, credentials);
  }

  const identity = toCallLogApiKeyContext(policy.apiKeyInfo);
  const response = await runWithCallLogApiKeyContext(identity, () =>
    handleOpenAiDecisionsProxy({
      path: new URL(request.url).pathname,
      model,
      body,
      credentials: credentials as Parameters<typeof handleOpenAiDecisionsProxy>[0]["credentials"],
      transport: deps.transport,
      regional,
      signal: regional ? request.signal : undefined,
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
    POST: withDeclaredSizeLimit(
      withInjectionGuard((request: Request) => postHandler(request, deps))
    ),
  };
}
