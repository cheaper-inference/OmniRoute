import { isDashboardSessionAuthenticated } from "@/shared/utils/apiAuth";
import { rosebudModelConnections } from "@/lib/rosebud/provider";
import { handleRosebudImageGeneration } from "@/lib/rosebud/imageGeneration";
import {
  rosebudImageBinding,
  scopedRosebudKey,
  matchesRosebudPin,
  selectRosebudImageCredentials,
} from "@omniroute/open-sse/services/rosebud/imageBinding.ts";
import { RosebudError } from "@omniroute/open-sse/services/rosebud/cli.ts";
import { getFalCompatibilityPreparer } from "@/lib/fal/compatibility";
import { handleImageGeneration } from "@omniroute/open-sse/handlers/imageGeneration.ts";
import { getRequestedModelEndpointMismatch } from "@/lib/providerModels/modelEndpointGuard";
import { withInjectionGuard } from "@/middleware/promptInjectionGuard";
import { readRouteJsonBody } from "@/shared/middleware/bodySizeGuard";
import {
  getProviderCredentialsWithQuotaPreflight,
  clearRecoveredProviderState,
} from "@/sse/services/auth";
import {
  parseImageModel,
  getImageProvider,
  getImageModelEntry,
  modalitiesRequireImageInput,
} from "@omniroute/open-sse/config/imageRegistry.ts";
import {
  errorResponse,
  sanitizeErrorMessage,
  unavailableResponse,
} from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { QODER_IMAGE_PAT_REQUIRED } from "@omniroute/open-sse/services/qoderCapabilities.ts";
import { isAllRateLimitedCredentials } from "@/app/api/v1/_shared/rateLimit";
import * as log from "@/sse/utils/logger";
import { toJsonErrorPayload } from "@/shared/utils/upstreamError";
import { usesNativeRequiredApiKeyTransport } from "@/shared/utils/requiredApiKeyContext";
import { authorizeRequiredApiKeyStream } from "@/shared/utils/requiredApiKeyTransport";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import { withEndUserAttribution } from "@/lib/usage/verifiedEndUser";
import {
  createComboTargetKeyGate,
  isKeyScopeBlockedCredentials,
  keyScopeBlockedResponse,
  keylessProviderRejection,
  narrowConnectionScope,
  resolveKeyConnectionScope,
  withoutKeyScopeBlocked,
} from "@/sse/services/keyConnectionScope";
import { v1ImageGenerationSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

import { getComboByName } from "@/lib/db/combos";
import { getAllCustomModels } from "@/lib/db/models";
import { safeResolveProxy } from "@/sse/handlers/chatHelpers";
import { resolveImageRouteModel } from "@/lib/images/imageRouteModel";
import { retiredProviderResponse } from "@/app/api/v1/_shared/retiredProvider";
import { isMinimaxH3 } from "@omniroute/open-sse/handlers/imageGeneration/providers/minimaxH3Request.ts";
import { serveMinimaxH3 } from "@/lib/images/minimaxH3Route";
import { preferCodexNativeImageModel } from "@/lib/images/codexNativeImageModel";
import {
  isMicrosoftDesignerWebProviderRetiredError,
  isMicrosoftDesignerWebRetiredProviderId,
  MICROSOFT_DESIGNER_WEB_RETIRED_MESSAGE,
} from "@/shared/constants/designerWebRetirement";
import {
  resolveLocalSyncedEndpointRoute,
  type LocalSyncedEndpointRoute,
} from "@/lib/providerModels/syncedEndpointRouting";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";
import { attachOmniRouteMetaHeaders } from "@/domain/omnirouteResponseMeta";
import {
  attachCodexImageQuotaHeaders,
  canExposeCodexImageQuota,
  type CodexImageQuotaSnapshot,
} from "@omniroute/open-sse/services/codexImageQuotaTelemetry.ts";
import { generateRequestId } from "@/shared/utils/requestId";
import { getSpecialtyModelsResponse } from "@/app/api/v1/_shared/specialtyCatalog";
import { enforceClientApiRouteAuth } from "@/shared/utils/clientApiRouteAuth";
import {
  imageRequestBill,
  runImageRequestWithAccounting,
} from "@/lib/usage/imageRequestAccounting";
import { executeImageWithCredentialFallback } from "@/sse/services/imageCredentialRetry";
import { saveCredentialsForRequest } from "@/sse/services/tokenRefresh";
import { imageQuotaPreflightOptions } from "@/sse/services/imageQuotaSelectionPolicy";
import { AUTHZ_HEADER_OWN_PROCESS_CALL, AUTHZ_HEADER_PEER_LOCALITY } from "@/server/authz/headers";
import {
  assertCommonChatGptWebModelAvailable,
  CHATGPT_WEB_RETIRED_ERROR_CODE,
  isCommonChatGptWebRetirementError,
} from "@/shared/constants/chatgptWebRetirement";
import { PLAYGROUND_IMAGE_STREAM_HEADER } from "@/shared/utils/playgroundImageStream";
import {
  createAuthorizedImageStreamResponse,
  createPlaygroundImageStreamResponse,
} from "@/lib/playground/imageGenerationStream";
import { getImageLongJobOptions } from "@/lib/images/imageGenerationLongJobs";
import { isImageGenerationLongJobsEnabled } from "@/shared/utils/featureFlags";

export const dynamic = "force-dynamic";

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

/**
 * GET /v1/images/generations — list available image models
 */
export async function GET(request?: Request) {
  return getSpecialtyModelsResponse(
    request,
    "/v1/images/generations",
    (model) => model.type === "image"
  );
}

/**
 * POST /v1/images/generations — generate images
 */
function hasImageGenerationInput(body: Record<string, unknown>) {
  if (typeof body.image_url === "string" && body.image_url.trim()) return true;
  if (typeof body.image === "string" && body.image.trim()) return true;
  if (Array.isArray(body.imageUrls) && body.imageUrls.some((value) => typeof value === "string")) {
    return true;
  }
  if (
    Array.isArray(body.image_urls) &&
    body.image_urls.some((value) => typeof value === "string")
  ) {
    return true;
  }
  return false;
}

// Forward only the host-shaped headers the Gemini Web image handler needs
// to derive the browser-facing public base URL. Avoid copying the full
// request header set: it's wider than the handler needs (auth tokens,
// content-type, etc.) and `Headers.forEach` collapses repeated values, which
// would silently drop entries if a wider helper were reused for headers
// that can legitimately repeat (e.g., set-cookie).
const PUBLIC_BASE_URL_HEADER_KEYS = ["host", "x-forwarded-host", "x-forwarded-proto"] as const;

function publicBaseUrlHeaders(headers: Headers): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of PUBLIC_BASE_URL_HEADER_KEYS) {
    const value = headers.get(key);
    if (value !== null) out[key] = value;
  }
  return out;
}

/** The caller to judge before starting a process on this machine: never the server calling itself. */
function localProcessPeer(request: Request): string | null {
  if (request.headers.has(AUTHZ_HEADER_OWN_PROCESS_CALL)) return "remote";
  return request.headers.get(AUTHZ_HEADER_PEER_LOCALITY);
}

async function postHandler(request, _context) {
  const rawBody = await readRouteJsonBody(request, (tooLarge) => {
    if (tooLarge) return errorResponse(HTTP_STATUS.PAYLOAD_TOO_LARGE, "Request body too large");
    log.warn("IMAGE", "Invalid JSON body");
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid JSON body");
  });
  if (rawBody instanceof Response) return rawBody;

  const validation = validateBody(v1ImageGenerationSchema, rawBody);
  if (isValidationFailure(validation)) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, validation.error.message);
  }
  const body = validation.data;
  const startTime = Date.now();

  // Authenticate before policy enforcement. Policy checks intentionally allow
  // keyless local mode and assume the route has already rejected invalid keys.
  const authRejection = await enforceClientApiRouteAuth(request);
  if (authRejection) return authRejection;

  // Fail closed on the raw wire id before combo/alias/custom-node remapping can erase it.
  try {
    assertCommonChatGptWebModelAvailable(body.model);
  } catch (error) {
    if (isCommonChatGptWebRetirementError(error)) {
      return errorResponse(error.status, error.message, {
        type: "provider_error",
        code: CHATGPT_WEB_RETIRED_ERROR_CODE,
      });
    }
    throw error;
  }

  // Enforce API key policies (model restrictions + budget limits)
  const policy = await enforceApiKeyPolicy(request, body.model, { comboRouting: "exact" });
  if (policy.rejection) return policy.rejection;
  // GHSA-3w2r: credential selection (direct, account fallback and per combo
  // target) stays inside the key's connection scope, the same scope chat applies.
  const scope = await resolveKeyConnectionScope(policy.apiKeyInfo);
  if (scope.rejection) return scope.rejection;
  // Respect the authenticated API key's credential scope before checking model capabilities.
  const endpointMismatch = await getRequestedModelEndpointMismatch(body.model, "images");
  if (endpointMismatch) return errorResponse(HTTP_STATUS.BAD_REQUEST, endpointMismatch);
  const { allowedConnections } = scope;

  const modelPrefix = body.model.includes("/")
    ? body.model.slice(0, body.model.indexOf("/"))
    : body.model;
  if (isMicrosoftDesignerWebRetiredProviderId(modelPrefix)) {
    return errorResponse(HTTP_STATUS.GONE, MICROSOFT_DESIGNER_WEB_RETIRED_MESSAGE);
  }

  // #9239: Detect combo name and divert to full image combo execution.
  // Checks before resolveImageRouteModel so we skip single-target flattening.
  if (body.model && typeof body.model === "string") {
    const combo = await getComboByName(body.model as string);
    if (combo) {
      const { executeImageCombo } = await import("@omniroute/open-sse/services/imageCombo");
      const transportRejection = await authorizeRequiredApiKeyStream(request.signal);
      if (transportRejection) return transportRejection;
      return executeImageCombo(
        body.model as string,
        body,
        {
          prepareFalInput: getFalCompatibilityPreparer(),
          request,
          policy,
          keyScope: {
            allowedConnections,
            isTargetAllowed: createComboTargetKeyGate(policy, body.model as string),
          },
        },
        startTime,
        log
      );
    }
  }

  // #3205/#3215: resolve a combo/alias name (`image`) or a user-prefixed custom image
  // model (`myImg/gpt-image-2`) to its internal `<nodeId>/<model>` form so the
  // custom-model lookup and handler's resolvedProvider extraction resolve correctly.
  // Built-in and already-internal ids pass through unchanged. Shared with /images/edits.
  try {
    body.model = await resolveImageRouteModel(body.model);
  } catch (error) {
    const retired = retiredProviderResponse(error);
    if (retired) return retired;
    if (isMicrosoftDesignerWebProviderRetiredError(error)) {
      return errorResponse(HTTP_STATUS.GONE, error.message);
    }
    throw error;
  }

  // Bare ids such as `gpt-image-2` stay on their default provider unless the
  // operator turned on Codex native images. Prefixed ids are not rewritten.
  body.model = await preferCodexNativeImageModel(body.model);

  // Parse model to get provider
  let { provider, model: requestedModel } = parseImageModel(body.model);
  if (isMinimaxH3(provider, requestedModel)) {
    return serveMinimaxH3({
      request,
      provider,
      model: requestedModel,
      operation: "generations",
      body,
      startTime,
      scope: { policy, allowedConnections },
    });
  }
  let isCustomModel = false;
  let syncedEndpointRoute: LocalSyncedEndpointRoute | null = null;

  if (!provider) {
    syncedEndpointRoute = await resolveLocalSyncedEndpointRoute(body.model, "images");
    if (syncedEndpointRoute) {
      provider = syncedEndpointRoute.provider;
      body.model = `${syncedEndpointRoute.provider}/${syncedEndpointRoute.model}`;
      isCustomModel = true;
    }
  }

  // If not in built-in registry, check custom models tagged for images
  if (!provider) {
    try {
      const customModelsMap = (await getAllCustomModels()) as Record<string, any>;
      for (const [providerId, models] of Object.entries(customModelsMap)) {
        if (!Array.isArray(models)) continue;
        for (const model of models) {
          if (!model?.id || !Array.isArray(model.supportedEndpoints)) continue;
          if (!model.supportedEndpoints.includes("images")) continue;
          const fullId = `${providerId}/${model.id}`;
          if (fullId === body.model) {
            provider = providerId;
            requestedModel = model.id;
            isCustomModel = true;
            break;
          }
        }
        if (provider) break;
      }
    } catch {}
  }

  if (!provider) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `Invalid image model: ${body.model}. Use format: provider/model`
    );
  }

  // Check provider config for auth bypass
  const providerConfig = getImageProvider(provider);
  const imageModelEntry = getImageModelEntry(body.model);
  if (imageModelEntry?.editOnly) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `Model ${body.model} only supports image edits with a reference image`
    );
  }
  const inputModalities = imageModelEntry?.inputModalities || ["text"];
  const requiresPrompt = inputModalities.includes("text");
  // imageRequired is an explicit registry override for models that list "text" among
  // their modalities (they accept a prompt) but mechanically require an input image
  // regardless — e.g. Stability AI's dedicated edit/control/upscale endpoints. Without
  // it, modalitiesRequireImageInput() would infer "image optional" for any model that
  // also lists "text", which is wrong for those.
  const requiresImageInput =
    Boolean(imageModelEntry?.imageRequired) || modalitiesRequireImageInput(inputModalities);
  const hasPrompt = typeof body.prompt === "string" && body.prompt.trim().length > 0;
  const hasImageInput = hasImageGenerationInput(body);

  if (requiresPrompt && !hasPrompt) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `Prompt is required for image model: ${body.model}`
    );
  }

  if (requiresImageInput && !hasImageInput) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `Image input is required for image model: ${body.model}`
    );
  }

  // Get credentials — skip for local providers (authType: "none")
  if (
    provider === "rosebud" &&
    !policy.apiKeyInfo?.id &&
    !(await isDashboardSessionAuthenticated(request))
  )
    return errorResponse(401, "Rosebud image generation requires authentication");
  if (provider === "rosebud" && !["loopback", "lan"].includes(localProcessPeer(request) || ""))
    return errorResponse(403, "Rosebud CLI requires a trusted local or LAN caller");
  if (provider === "rosebud" && request.headers.has("idempotency-key"))
    body.idempotency_key = request.headers.get("idempotency-key");
  let rosebudPinned: string | undefined;
  const bindRosebud = (candidate?: string) =>
    rosebudImageBinding(
      policy.apiKeyInfo?.id || "dashboard",
      body.idempotency_key,
      body,
      allowedConnections,
      candidate
    );
  if (provider === "rosebud") {
    try {
      rosebudPinned = await bindRosebud();
    } catch (error) {
      return errorResponse(
        error instanceof RosebudError ? error.status : 503,
        error instanceof RosebudError ? error.code : "Rosebud retry binding unavailable"
      );
    }
  }
  let rosebudEligible: string[] | null = null;
  if (provider === "rosebud") {
    try {
      rosebudEligible = await rosebudModelConnections(body.model, allowedConnections);
    } catch {
      return errorResponse(503, "Rosebud model discovery unavailable");
    }
    if (!rosebudEligible.length)
      return errorResponse(404, "No connected Rosebud account supports this model");
    if (rosebudPinned && !rosebudEligible.includes(rosebudPinned))
      return errorResponse(409, "Original Rosebud account is unavailable for this model");
  }
  let credentials = null;
  if (provider === "rosebud") {
    try {
      const selected = await selectRosebudImageCredentials({
        pinned: rosebudPinned,
        eligible: rosebudEligible || [],
        lookup: (ids, forced) =>
          getProviderCredentialsWithQuotaPreflight(
            provider,
            null,
            narrowConnectionScope(allowedConnections, ids),
            requestedModel,
            forced ? { forcedConnectionId: forced } : {}
          ),
        bind: (id) => bindRosebud(id),
        usable: (value) =>
          !isKeyScopeBlockedCredentials(value) && !isAllRateLimitedCredentials(value),
      });
      credentials = selected.credentials;
      rosebudPinned = selected.pinned;
    } catch (error) {
      return errorResponse(
        error instanceof RosebudError ? error.status : 503,
        error instanceof RosebudError ? error.code : "Rosebud account selection unavailable"
      );
    }
    if (!credentials) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `No credentials for image provider: ${provider}`
      );
    }
    if (isKeyScopeBlockedCredentials(credentials)) {
      return keyScopeBlockedResponse(provider, credentials);
    }
    if (isAllRateLimitedCredentials(credentials)) {
      return unavailableResponse(
        HTTP_STATUS.RATE_LIMITED,
        `[${provider}] All accounts rate limited`,
        credentials.retryAfter,
        credentials.retryAfterHuman
      );
    }
  } else if (providerConfig && providerConfig.authType !== "none") {
    credentials = await getProviderCredentialsWithQuotaPreflight(
      provider,
      null,
      allowedConnections,
      requestedModel,
      imageQuotaPreflightOptions(provider)
    );
    if (!credentials) {
      if (provider === "qoder")
        return errorResponse(HTTP_STATUS.FORBIDDEN, QODER_IMAGE_PAT_REQUIRED);
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `No credentials for image provider: ${provider}`
      );
    }
    if (isKeyScopeBlockedCredentials(credentials)) {
      return keyScopeBlockedResponse(provider, credentials);
    }
    if (credentials.allRateLimited) {
      return unavailableResponse(
        HTTP_STATUS.RATE_LIMITED,
        `[${provider}] All accounts rate limited`,
        credentials.retryAfter,
        credentials.retryAfterHuman
      );
    }
  } else if (isCustomModel) {
    credentials = await getProviderCredentialsWithQuotaPreflight(
      provider,
      null,
      narrowConnectionScope(allowedConnections, syncedEndpointRoute?.connectionIds ?? null),
      requestedModel,
      { serviceKind: "image" }
    );
    if (!credentials) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `No credentials for custom image provider: ${provider}`
      );
    }
    if (isKeyScopeBlockedCredentials(credentials)) {
      return keyScopeBlockedResponse(provider, credentials);
    }
    if (credentials.allRateLimited) {
      return unavailableResponse(
        HTTP_STATUS.RATE_LIMITED,
        `[${provider}] All accounts rate limited`,
        credentials.retryAfter,
        credentials.retryAfterHuman
      );
    }
  } else if (providerConfig && providerConfig.authType === "none") {
    // #6928: best-effort per-connection base-URL override lookup for local
    // no-auth media providers (ComfyUI). A connection is optional here — unlike
    // the authType !== "none" branch above, we never 400 when none exists.
    // A connection outside the key's scope is never used for the override, and
    // a connection-scoped key reaches the zero-config default only when its
    // allowlist admits keyless providers (chat's #9057 rule).
    const lookup = await getProviderCredentialsWithQuotaPreflight(
      provider,
      null,
      allowedConnections,
      requestedModel,
      { serviceKind: "image" }
    );
    const keylessRejection = await keylessProviderRejection(
      provider,
      allowedConnections,
      async () => lookup
    );
    if (keylessRejection) return keylessRejection;
    const localCredentials = withoutKeyScopeBlocked(lookup);
    if (localCredentials && !isAllRateLimitedCredentials(localCredentials)) {
      credentials = localCredentials;
    }
  }

  if (provider === "rosebud" && typeof body.idempotency_key === "string")
    body.idempotency_key = scopedRosebudKey(
      policy.apiKeyInfo?.id || "dashboard",
      body.idempotency_key
    );
  const transportRejection = await authorizeRequiredApiKeyStream(request.signal);
  if (transportRejection) return transportRejection;
  const execution = await executeImageWithCredentialFallback({
    provider,
    requestedModel,
    credentials,
    allowedConnections,
    execute: async (attemptCredentials) => {
      if (
        provider === "rosebud" &&
        !matchesRosebudPin(rosebudPinned, attemptCredentials?.connectionId)
      )
        return { success: false, status: 409, error: "Original Rosebud account is unavailable" };
      const generateImage = () =>
        runImageRequestWithAccounting(
          {
            endpoint: "/v1/images/generations",
            provider,
            model: isCustomModel ? body.model : requestedModel,
            apiKeyInfo: policy.apiKeyInfo,
            credentials: attemptCredentials,
            startTime,
          },
          (requestApiKeyId) =>
            handleImageGeneration({
              prepareFalInput: getFalCompatibilityPreparer(),
              requestApiKeyId,
              body,
              credentials: attemptCredentials,
              log,
              ...(isCustomModel && { resolvedProvider: provider }),
              signal: request.signal,
              // #16260 — IMAGE_GENERATION_LONG_JOBS (default off): null keeps the default path.
              longJobs: getImageLongJobOptions(),
              // Providers that refresh OAuth credentials mid-request persist them like chat does.
              onCredentialsRefreshed: attemptCredentials?.connectionId
                ? async (next: Record<string, unknown>) => {
                    await saveCredentialsForRequest(attemptCredentials.connectionId, {
                      accessToken: next.accessToken,
                      refreshToken: next.refreshToken,
                      expiresIn: next.expiresIn,
                      expiresAt: next.expiresAt,
                      providerSpecificData: next.providerSpecificData,
                    });
                  }
                : undefined,
              clientHeaders: publicBaseUrlHeaders(request.headers),
              // Trusted "loopback"|"lan"|"remote" verdict stamped by the authz
              // pipeline from the real TCP peer (never the spoofable Host
              // header). Only the spawn-capable cursor-agent-image and Rosebud
              // providers consume this (Hard Rules #15 + #17) — every other image
              // provider ignores it.
              peerLocality: localProcessPeer(request),
              rosebudImageHandler: handleRosebudImageGeneration,
            })
        );

      return attemptCredentials?.connectionId
        ? // Same proxy rule as chat: a lookup that fails ends the call, it never goes out direct.
          safeResolveProxy(attemptCredentials.connectionId)
            .then((info) => runWithProxyContext(info?.proxy || null, generateImage))
            .catch((err: any) => ({
              success: false,
              status: err.statusCode || 500,
              // Hard Rule #12 (#15159 wave 1.2): sanitize where the raw value is
              // captured. The response below already goes through `errorResponse`,
              // which sanitizes internally, but the gate judges per LINE and cannot
              // see through the downstream builder — so without this the site stayed
              // frozen in KNOWN_MISSING_ERROR_HELPER.
              error: sanitizeErrorMessage(err.message),
            }))
        : generateImage();
    },
  });
  credentials = execution.credentials;
  const result = execution.result;

  if (result.success) {
    await clearRecoveredProviderState(credentials);
    const bill = imageRequestBill(result);
    const costUsd = bill?.costUsd ?? null;
    const headers = new Headers({ "Content-Type": "application/json" });
    attachOmniRouteMetaHeaders(headers, {
      provider,
      model: body.model,
      costUsd,
      latencyMs: Date.now() - startTime,
      requestId: bill?.requestId || generateRequestId(),
    });
    attachCodexImageQuotaHeaders(
      headers,
      (result as { telemetry?: { codexQuota?: CodexImageQuotaSnapshot } }).telemetry?.codexQuota,
      canExposeCodexImageQuota(provider, request.headers, policy.apiKeyInfo?.scopes)
    );
    if (costUsd === null) headers.delete("X-OmniRoute-Response-Cost");
    headers.set("X-OmniRoute-Cost-Status", costUsd === null ? "unknown" : "known");
    return new Response(JSON.stringify((result as { data: unknown }).data), {
      status: 200,
      headers,
    });
  }

  const errorPayload = toJsonErrorPayload(
    (result as any).error,
    "Image generation provider error"
  ) as {
    error?: { message?: string };
  };
  const message =
    typeof errorPayload?.error?.message === "string"
      ? errorPayload.error.message
      : "Image generation provider error";
  const response = errorResponse((result as any).status, message);
  if (provider === "rosebud") {
    const usage = (result as { rosebudUsage?: unknown }).rosebudUsage;
    if (usage)
      return Response.json(
        { ...(await response.json()), rosebud_usage: usage },
        { status: response.status, headers: { "x-should-retry": "false" } }
      );
  }
  return response;
}

const guardedPost = withEndUserAttribution(withInjectionGuard(postHandler));

export function POST(request: Request, context?: unknown) {
  // #16260 — the Playground SSE keepalive wrapper is honoured only with
  // IMAGE_GENERATION_LONG_JOBS on; off, the header is ignored and the JSON response is unchanged.
  if (
    request.headers.get(PLAYGROUND_IMAGE_STREAM_HEADER) === "1" &&
    isImageGenerationLongJobsEnabled()
  ) {
    return usesNativeRequiredApiKeyTransport()
      ? createAuthorizedImageStreamResponse(request, context, guardedPost)
      : createPlaygroundImageStreamResponse(request, context, guardedPost);
  }
  return guardedPost(request, context);
}
