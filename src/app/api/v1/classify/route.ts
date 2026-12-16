import { isSelectedProviderCredentials } from "@/sse/services/credentialSentinel";
import { handleJinaFoundationProxy } from "@omniroute/open-sse/handlers/jinaFoundation.ts";
import {
  getProviderCredentialsWithQuotaPreflight,
  clearRecoveredProviderState,
} from "@/sse/services/auth";
import { withInjectionGuard } from "@/middleware/promptInjectionGuard";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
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
import { v1ClassifySchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import {
  isAllRateLimitedCredentials,
  rateLimitedProviderResponse,
} from "@/app/api/v1/_shared/rateLimit";
import { JINA_FOUNDATION_BASE_URL, JINA_FOUNDATION_PROVIDER_ID } from "@/lib/providers/jina";

/**
 * Handle CORS preflight
 */
export async function OPTIONS() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  });
}

/**
 * POST /v1/classify — Jina zero/few-shot classification.
 *
 * Proxies to https://api.jina.ai/v1/classify using jina-ai dashboard
 * credentials (or JINA_AI_API_KEY when no dashboard key exists).
 */
async function postHandler(request: Request) {
  const startTime = Date.now();
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid JSON body");
  }

  const validation = validateBody(v1ClassifySchema, rawBody);
  if (isValidationFailure(validation)) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, validation.error.message);
  }
  const body = validation.data;
  const model = typeof body.model === "string" ? body.model : undefined;

  const policy = await enforceApiKeyPolicy(request, model || "jina-ai/classify");
  if (policy.rejection) return policy.rejection;
  // GHSA-3w2r: credential selection stays inside the key's connection scope,
  // the same scope chat applies.
  const scope = await resolveKeyConnectionScope(policy.apiKeyInfo);
  if (scope.rejection) return scope.rejection;

  const credentials = await getProviderCredentialsWithQuotaPreflight(
    JINA_FOUNDATION_PROVIDER_ID,
    null,
    scope.allowedConnections
  );
  if (!credentials) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `No credentials for provider: ${JINA_FOUNDATION_PROVIDER_ID}`
    );
  }
  if (isKeyScopeBlockedCredentials(credentials)) {
    return keyScopeBlockedResponse(JINA_FOUNDATION_PROVIDER_ID, credentials);
  }
  if (isAllRateLimitedCredentials(credentials)) {
    return rateLimitedProviderResponse(JINA_FOUNDATION_PROVIDER_ID, credentials);
  }

  if (!isSelectedProviderCredentials(credentials))
    return errorResponse(HTTP_STATUS.SERVICE_UNAVAILABLE, "Provider credentials unavailable");
  const identity = toCallLogApiKeyContext(policy.apiKeyInfo, credentials);
  const response = await runWithCallLogApiKeyContext(identity, () =>
    handleJinaFoundationProxy({
      path: "/v1/classify",
      upstreamUrl: `${JINA_FOUNDATION_BASE_URL}/v1/classify`,
      body,
      credentials,
      provider: JINA_FOUNDATION_PROVIDER_ID,
      model: model || null,
    })
  );
  if (response?.ok) {
    await clearRecoveredProviderState(credentials);
    await recordSpecialtyRequestUsage({
      ...identity,
      endpoint: "/v1/classify",
      provider: JINA_FOUNDATION_PROVIDER_ID,
      model: model || "classify",
      startTime,
    });
  }
  return response;
}

export const POST = withInjectionGuard(postHandler);
