import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { getRequestedModelEndpointMismatch } from "@/lib/providerModels/modelEndpointGuard";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import * as log from "@/sse/utils/logger";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import { withEndUserAttribution } from "@/lib/usage/verifiedEndUser";
import {
  createComboTargetKeyGate,
  resolveKeyConnectionScope,
} from "@/sse/services/keyConnectionScope";
import { v1EmbeddingsSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { readRouteJsonBody } from "@/shared/middleware/bodySizeGuard";

import { createEmbeddingResponse, type EmbeddingHandlerOptions } from "@/lib/embeddings/service";
import { enforceClientApiRouteAuth } from "@/shared/utils/clientApiRouteAuth";
import { withInjectionGuard } from "@/middleware/promptInjectionGuard";
import { getSpecialtyModelsResponse } from "@/app/api/v1/_shared/specialtyCatalog";
import { trustedInternalTestMark } from "@omniroute/open-sse/utils/selfHop";
import {
  getCallLogRequestTypeContext,
  INTERNAL_REQUEST_TYPE_COMBO_TEST,
  runWithCallLogRequestType,
} from "@/lib/usage/callLogRequestTypeContext";

export const dynamic = "force-dynamic";

export async function OPTIONS() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  });
}

export async function GET(request?: Request) {
  return getSpecialtyModelsResponse(
    request,
    "/v1/embeddings",
    (model) => model.type === "embedding"
  );
}

type ValidatedEmbeddingBody = Record<string, unknown> & { model: string };

export async function handleValidatedEmbeddingRequestBody(
  body: ValidatedEmbeddingBody,
  options: EmbeddingHandlerOptions = {}
) {
  return createEmbeddingResponse(body, options);
}

async function postHandler(request, _context) {
  const rawBody = await readRouteJsonBody(request, (tooLarge) => {
    if (tooLarge) return errorResponse(HTTP_STATUS.PAYLOAD_TOO_LARGE, "Request body too large");
    log.warn("EMBED", "Invalid JSON body");
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid JSON body");
  });
  if (rawBody instanceof Response) return rawBody;

  const validation = validateBody(v1EmbeddingsSchema, rawBody);
  if (isValidationFailure(validation)) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, validation.error.message);
  }
  const body = validation.data;

  // Route-level auth, the same rule clientApiPolicy applies: a valid key or a
  // signed-in dashboard session passes; with REQUIRE_API_KEY=false an invalid
  // key degrades to anonymous (#7785, KEA-9515).
  const authError = await enforceClientApiRouteAuth(request);
  if (authError) return authError;

  // Enforce API key policies (model restrictions + budget limits)
  // createEmbeddingResponse runs a combo for any stored name or `combo/<name>`.
  const policy = await enforceApiKeyPolicy(request, body.model, {
    comboRouting: "exact-or-prefixed",
  });
  if (policy.rejection) return policy.rejection;
  // GHSA-3w2r: credential selection (direct and per combo target) stays inside
  // the key's connection scope, the same scope chat applies.
  const scope = await resolveKeyConnectionScope(policy.apiKeyInfo);
  if (scope.rejection) return scope.rejection;
  // Respect the authenticated API key's credential scope before checking model capabilities.
  const endpointMismatch = await getRequestedModelEndpointMismatch(body.model, "embeddings");
  if (endpointMismatch) return errorResponse(HTTP_STATUS.BAD_REQUEST, endpointMismatch);

  // Extract API key info for logging
  const apiKeyMeta = policy.apiKeyInfo;

  // Build client raw request for logging
  const clientRawRequest = {
    endpoint: "/v1/embeddings",
    body: rawBody,
    headers: Object.fromEntries(request.headers.entries()),
  };

  return handleValidatedEmbeddingRequestBody(body as ValidatedEmbeddingBody, {
    clientRawRequest,
    apiKeyId: apiKeyMeta?.id || null,
    apiKeyName: apiKeyMeta?.name || null,
    connectionId: null,
    allowedConnections: scope.allowedConnections,
    isComboTargetAllowed: createComboTargetKeyGate(policy, body.model),
    slashedComboNames: true,
  });
}

const guardedPostHandler = withInjectionGuard(postHandler);

function postWithInternalTestMark(request, context?) {
  const internalMark = trustedInternalTestMark(request.headers);
  if (internalMark === "combo-health-check" && !getCallLogRequestTypeContext()) {
    return runWithCallLogRequestType(INTERNAL_REQUEST_TYPE_COMBO_TEST, () =>
      guardedPostHandler(request, context)
    );
  }
  return guardedPostHandler(request, context);
}

export const POST = withEndUserAttribution(postWithInternalTestMark);
