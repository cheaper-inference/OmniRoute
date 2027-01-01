import { handleAudioSpeech } from "@omniroute/open-sse/handlers/audioSpeech.ts";
import { getRequestedModelEndpointMismatch } from "@/lib/providerModels/modelEndpointGuard";
import { withInjectionGuard } from "@/middleware/promptInjectionGuard";
import {
  getProviderCredentialsWithQuotaPreflight,
  clearRecoveredProviderState,
} from "@/sse/services/auth";
import { parseSpeechModel, getSpeechProvider } from "@omniroute/open-sse/config/audioRegistry.ts";
import { resolveDynamicAudioProviders } from "@/app/api/v1/_shared/audioProviderNodes";
import { rejectRetiredModelProvider } from "@/app/api/v1/_shared/retiredProvider";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { matchesProviderNodeEndpoint } from "@/shared/utils/localProviderBaseUrl";
import { getProbeConnectionId } from "@/shared/utils/probeOrigin";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import { withEndUserAttribution } from "@/lib/usage/verifiedEndUser";
import {
  createComboTargetKeyGate,
  isKeyScopeBlockedCredentials,
  keyScopeBlockedResponse,
  keylessProviderRejection,
  resolveKeyConnectionScope,
} from "@/sse/services/keyConnectionScope";
import { v1AudioSpeechSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import {
  isAllRateLimitedCredentials,
  rateLimitedProviderResponse,
} from "@/app/api/v1/_shared/rateLimit";
import { accountSpeechResponse } from "@/lib/usage/speechRequestAccounting";
import { generateRequestId } from "@/shared/utils/requestId";
import { saveCallLog } from "@/lib/usageDb";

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
 * POST /v1/audio/speech — text-to-speech
 * OpenAI TTS API compatible. Returns audio stream.
 */
async function postHandler(request, context) {
  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid JSON body");
  }

  const validation = validateBody(v1AudioSpeechSchema, rawBody);
  if (isValidationFailure(validation)) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, validation.error.message);
  }
  const body = validation.data;
  const startTime = Date.now();

  // Enforce API key policies (model restrictions + budget limits)
  const policy = await enforceApiKeyPolicy(request, body.model, { comboRouting: "exact" });
  if (policy.rejection) return policy.rejection;
  const retired = rejectRetiredModelProvider(body.model);
  if (retired) return retired;
  // GHSA-3w2r: credential selection (direct and per combo target) stays inside
  // the key's connection scope, the same scope chat applies.
  const scope = await resolveKeyConnectionScope(policy.apiKeyInfo);
  if (scope.rejection) return scope.rejection;
  // Respect the authenticated API key's credential scope before checking model capabilities.
  const endpointMismatch = await getRequestedModelEndpointMismatch(body.model, "audio-speech");
  if (endpointMismatch) return errorResponse(HTTP_STATUS.BAD_REQUEST, endpointMismatch);
  const { allowedConnections } = scope;

  // Detect a combo name and divert to full speech combo execution, mirroring
  // the images route. Checks before parseSpeechModel so a combo name is never
  // rejected as an invalid `provider/model` id — /v1/models advertises these
  // names, so refusing them here made the catalogue dishonest.
  if (body.model && typeof body.model === "string") {
    const { getComboByName } = await import("@/lib/db/combos");
    const combo = await getComboByName(body.model);
    if (combo) {
      const { executeSpeechCombo } = await import("@omniroute/open-sse/services/speechCombo");
      return executeSpeechCombo(
        body.model,
        body,
        startTime,
        {
          allowedConnections,
          isTargetAllowed: createComboTargetKeyGate(policy, body.model),
        },
        policy.apiKeyInfo
      );
    }
  }

  // Provider nodes eligible for speech: this route's own audio type plus general
  // chat/responses gateways. Remote hosts are opt-in (default OFF).
  const dynamicProviders = await resolveDynamicAudioProviders("/audio/speech", "audio-speech");

  const { provider, model: resolvedModel } = parseSpeechModel(body.model, dynamicProviders);
  if (!provider) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `Invalid speech model: ${body.model}. Use format: provider/model`
    );
  }

  // Check provider config — hardcoded first, then dynamic
  let providerConfig =
    getSpeechProvider(provider) || dynamicProviders.find((dp) => dp.id === provider) || null;

  // For an automatic test or public call, local providers can run without an account.
  const probeConnectionId = getProbeConnectionId();
  let credentials = null;
  if (providerConfig && (providerConfig.authType !== "none" || probeConnectionId)) {
    const credentialKey = providerConfig.credentialProviderId || provider;
    credentials = await getProviderCredentialsWithQuotaPreflight(
      credentialKey,
      null,
      allowedConnections,
      null,
      { serviceKind: "tts" }
    );
    if (!credentials) {
      return errorResponse(HTTP_STATUS.BAD_REQUEST, `No credentials for provider: ${provider}`);
    }
    if (isKeyScopeBlockedCredentials(credentials)) {
      return keyScopeBlockedResponse(provider, credentials);
    }
    if (isAllRateLimitedCredentials(credentials)) {
      return rateLimitedProviderResponse(provider, credentials);
    }
  } else if (providerConfig) {
    // GHSA-3w2r: a keyless provider (local default or a keyless remote) is
    // reachable by a connection-scoped key only when its allowlist admits
    // keyless providers or an in-scope connection serves it (chat's #9057).
    const keylessCredentialKey = providerConfig.credentialProviderId || provider;
    const keylessRejection = await keylessProviderRejection(provider, allowedConnections, () =>
      getProviderCredentialsWithQuotaPreflight(
        keylessCredentialKey,
        null,
        allowedConnections,
        null,
        { serviceKind: "tts" }
      )
    );
    if (keylessRejection) return keylessRejection;
  }

  if (probeConnectionId) {
    if (credentials?.connectionId !== probeConnectionId) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        "Selected account is unavailable for this model"
      );
    }
    if (
      providerConfig &&
      (credentials.apiKey || credentials.accessToken) &&
      (providerConfig.authType === "none" || dynamicProviders.includes(providerConfig))
    ) {
      if (
        !matchesProviderNodeEndpoint(
          credentials.providerSpecificData?.baseUrl,
          providerConfig.baseUrl,
          "/audio/speech"
        )
      ) {
        return errorResponse(
          HTTP_STATUS.BAD_REQUEST,
          "The selected account endpoint does not match the audio provider node"
        );
      }
      if (providerConfig.authType === "none") {
        providerConfig = { ...providerConfig, authType: "apikey", authHeader: "bearer" };
      }
    }
  }

  let response = await handleAudioSpeech({
    body,
    credentials,
    resolvedProvider: providerConfig,
    resolvedModel,
  });

  const connectionId = (credentials as { connectionId?: string } | null)?.connectionId || undefined;
  const logModel = `${provider}/${resolvedModel || body.model}`;
  const apiKeyId = policy.apiKeyInfo?.id || undefined;
  const apiKeyName = policy.apiKeyInfo?.name || undefined;

  if (response?.ok) {
    await clearRecoveredProviderState(credentials);
    response = await accountSpeechResponse(response, {
      provider,
      model: resolvedModel || body.model,
      connectionId,
      apiKeyId,
      apiKeyName,
      startTime,
      requestId: generateRequestId(),
      endpoint: "/v1/audio/speech",
      characters: typeof body.input === "string" ? [...body.input].length : 0,
    });
  } else if (response) {
    const errorText = await response
      .clone()
      .text()
      .catch(() => "");
    saveCallLog({
      method: "POST",
      path: "/v1/audio/speech",
      status: response.status,
      model: logModel,
      provider,
      connectionId,
      duration: Date.now() - startTime,
      error: errorText.slice(0, 500),
      apiKeyId,
      apiKeyName,
    }).catch(() => {});
  }
  return response;
}

export const POST = withEndUserAttribution(withInjectionGuard(postHandler));
