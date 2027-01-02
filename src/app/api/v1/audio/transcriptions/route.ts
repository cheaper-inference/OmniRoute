// Allow large audio/video file uploads — 5min for processing large files (up to 2GB)
export const maxDuration = 300;
import { getRequestedModelEndpointMismatch } from "@/lib/providerModels/modelEndpointGuard";
import { handleAudioTranscription } from "@omniroute/open-sse/handlers/audioTranscription.ts";
import { fetchRemoteMedia } from "@/shared/network/remoteImageFetch";
import {
  getProviderCredentialsWithQuotaPreflight,
  clearRecoveredProviderState,
} from "@/sse/services/auth";
import {
  parseTranscriptionModel,
  getTranscriptionProvider,
  audioModelAliasCandidates,
  findAlternateAudioProviders,
  listAlternateAudioModelIds,
  missingAudioProviderCredentialsMessage,
  AUDIO_TRANSCRIPTION_PROVIDERS,
} from "@omniroute/open-sse/config/audioRegistry.ts";
import { resolveDynamicAudioProviders } from "@/app/api/v1/_shared/audioProviderNodes";
import { rejectRetiredModelProvider } from "@/app/api/v1/_shared/retiredProvider";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { matchesProviderNodeEndpoint } from "@/shared/utils/localProviderBaseUrl";
import { getProbeConnectionId } from "@/shared/utils/probeOrigin";
import { getCombinedModelAliases } from "@/sse/services/model";
import { resolveModel } from "@omniroute/open-sse/services/wildcardRouter.ts";
import { resolveModelAliasFromMap } from "@omniroute/open-sse/services/model.ts";
import { isModelAllowedForKey, isModelBlockedByPatterns } from "@/lib/db/apiKeys";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import { withEndUserAttribution } from "@/lib/usage/verifiedEndUser";
import { isCredentialDiagnosticSentinel } from "@/sse/services/credentialSentinel";
import {
  createComboTargetKeyGate,
  isKeyScopeBlockedCredentials,
  keyScopeBlockedResponse,
  keylessProviderRejection,
  resolveKeyConnectionScope,
} from "@/sse/services/keyConnectionScope";
import { pinConnectionScope } from "@/app/api/v1/_shared/keyScopedRoute";
import {
  isAllRateLimitedCredentials,
  rateLimitedProviderResponse,
} from "@/app/api/v1/_shared/rateLimit";
import {
  attachMediaResponseMeta,
  normalizeMediaUsage,
  priceMediaRequest,
  recordMediaRequest,
} from "@/lib/usage/mediaRequestAccounting";
import { generateRequestId } from "@/shared/utils/requestId";
import { getComboByName, getCombos } from "@/lib/db/combos";
import { getUserDatabaseSettings } from "@/lib/db/databaseSettings";
import { handleComboChat } from "@omniroute/open-sse/services/combo.ts";
import { log } from "@omniroute/open-sse/utils/logger.ts";
import { saveCallLog } from "@/lib/usageDb";
import { createCodexAccountRunner } from "./codexAccounts";

/**
 * Best-effort peek at a successful transcription response for upstream duration
 * usage (e.g. Scaleway's `usage: {type:"duration", seconds:N}`) so it is at least
 * visible/auditable on the call_logs row even before a per-second cost rule
 * consumes it (#13544). Never touches the original response body/stream — reads
 * a clone, and any parse failure is swallowed so logging never blocks the reply.
 */
export async function peekDurationUsage(
  response: Response
): Promise<{ type?: string; seconds?: number } | undefined> {
  try {
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) return undefined;
    const parsed = (await response.clone().json()) as { usage?: unknown } | null;
    const usage = parsed && typeof parsed === "object" ? parsed.usage : null;
    if (usage && typeof usage === "object" && (usage as { type?: unknown }).type === "duration") {
      return usage as { type?: string; seconds?: number };
    }
  } catch {
    // Best-effort only — the transcription response itself already succeeded.
  }
  return undefined;
}

async function peekBillingUsage(response: Response): Promise<Record<string, unknown>> {
  try {
    if (!response.headers.get("content-type")?.includes("application/json")) return {};
    const parsed = await response.clone().json();
    return normalizeMediaUsage(parsed?.usage ?? { seconds: parsed?.duration });
  } catch {
    return {};
  }
}

/**
 * Copy a multipart body, swapping only the `model` field. Combo fan-out needs one
 * body per target, and the uploaded file part is reused as-is (a Blob can be read
 * more than once).
 */
function withModel(formData: FormData, modelStr: string): FormData {
  const next = new FormData();
  for (const [key, value] of formData.entries()) {
    if (key === "model") continue;
    next.append(key, value as string | Blob);
  }
  next.set("model", modelStr);
  return next;
}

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
 * Transcribe with one concrete `provider/model` string. Split out of POST so combo
 * fan-out can invoke it once per target.
 */
async function transcribeWithModel(
  formData: FormData,
  modelStr: string,
  startTime: number,
  apiKeyId?: string | null,
  apiKeyName?: string | null,
  allowedConnections: string[] | null = null,
  signal: AbortSignal | null = null,
  isModelAllowed?: (model: string) => Promise<boolean>
): Promise<Response> {
  // Provider nodes eligible for transcription: this route's own audio type plus
  // general chat/responses gateways. Remote hosts are opt-in (default OFF).
  const dynamicProviders = await resolveDynamicAudioProviders(
    "/audio/transcriptions",
    "audio-transcriptions"
  );

  const endpointMismatch = await getRequestedModelEndpointMismatch(
    modelStr,
    "audio-transcriptions"
  );
  if (endpointMismatch) return errorResponse(HTTP_STATUS.BAD_REQUEST, endpointMismatch);

  const parsed = parseTranscriptionModel(modelStr, dynamicProviders);
  let provider = parsed.provider;
  let resolvedModel = parsed.model;
  if (!provider) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `Invalid transcription model: ${modelStr}. Use format: provider/model`
    );
  }

  // Check provider config — hardcoded first, then dynamic
  let providerConfig =
    getTranscriptionProvider(provider) || dynamicProviders.find((dp) => dp.id === provider) || null;

  // For an automatic test or public call, local providers can run without an account..
  // A dynamic node is addressed by its prefix but stores connections under the node
  // id, so credentials must be looked up under `credentialProviderId` when present.
  const probeConnectionId = getProbeConnectionId();
  let credentials = null;
  if (providerConfig && (providerConfig.authType !== "none" || probeConnectionId)) {
    const credentialKey = providerConfig.credentialProviderId || provider;
    // NOTE: the 2nd arg of this helper is `excludeConnectionId`, not "use this
    // connection" — a combo target's connectionId must never be passed here.
    // GHSA-3w2r: the pool is bounded by the caller key's allowed connections.
    credentials = await getProviderCredentialsWithQuotaPreflight(
      credentialKey,
      null,
      allowedConnections,
      null,
      { serviceKind: "stt" }
    );
    // Prefix match wins (`deepgram/nova-3` → native Deepgram). If that
    // provider has no credentials, retry gateways that list the same nested
    // model id (e.g. OpenRouter's `deepgram/nova-3`). A pool emptied by the
    // key's scope may still be served by an in-scope gateway. Audio meant for a
    // custom provider stays with it.
    if (
      !probeConnectionId &&
      getTranscriptionProvider(provider) &&
      (!credentials || isKeyScopeBlockedCredentials(credentials))
    ) {
      const candidates = audioModelAliasCandidates(modelStr, provider, resolvedModel);
      for (const alternate of findAlternateAudioProviders(
        AUDIO_TRANSCRIPTION_PROVIDERS,
        provider,
        candidates
      )) {
        if (isModelAllowed && !(await isModelAllowed(`${alternate.provider}/${alternate.model}`))) {
          continue;
        }
        const alternateCredentials = await getProviderCredentialsWithQuotaPreflight(
          alternate.provider,
          null,
          allowedConnections,
          null,
          { serviceKind: "stt" }
        );
        if (alternateCredentials && !isCredentialDiagnosticSentinel(alternateCredentials)) {
          provider = alternate.provider;
          resolvedModel = alternate.model;
          providerConfig = alternate.config;
          credentials = alternateCredentials;
          break;
        }
      }
    }
    if (!credentials) {
      const candidates = audioModelAliasCandidates(modelStr, provider, resolvedModel);
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        missingAudioProviderCredentialsMessage(
          provider,
          listAlternateAudioModelIds(AUDIO_TRANSCRIPTION_PROVIDERS, provider, candidates)
        )
      );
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
        { serviceKind: "stt" }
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
          "/audio/transcriptions"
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

  const codexAccounts =
    providerConfig?.format === "codex-stt"
      ? createCodexAccountRunner(
          credentials,
          allowedConnections,
          apiKeyId ?? undefined,
          resolvedModel
        )
      : null;
  let response = await handleAudioTranscription({
    formData,
    credentials,
    resolvedProvider: providerConfig,
    resolvedModel,
    remoteMediaFetcher: fetchRemoteMedia,
    signal,
    runCodexAccounts: codexAccounts?.run,
  });

  if (codexAccounts) credentials = codexAccounts.lastAccount();
  const connectionId = (credentials as { connectionId?: string } | null)?.connectionId || undefined;
  const logModel = `${provider}/${resolvedModel}`;

  if (response?.ok) {
    await clearRecoveredProviderState(credentials);
    const usage = await peekBillingUsage(response);
    const durationUsage = await peekDurationUsage(response);
    const requestId = generateRequestId();
    const bill = await priceMediaRequest({
      provider,
      model: resolvedModel,
      unit: "second",
      quantity: typeof usage.seconds === "number" ? usage.seconds : null,
      usage,
    });
    await recordMediaRequest(
      {
        provider,
        model: resolvedModel,
        connectionId,
        apiKeyId,
        apiKeyName,
        startTime,
        requestId,
        endpoint: "/v1/audio/transcriptions",
      },
      bill
    );
    response = attachMediaResponseMeta(response, {
      provider,
      model: resolvedModel,
      costUsd: bill.costUsd,
      usage,
      latencyMs: Date.now() - startTime,
      requestId,
    });
    saveCallLog({
      id: requestId,
      method: "POST",
      path: "/v1/audio/transcriptions",
      status: 200,
      model: logModel,
      provider,
      connectionId,
      duration: Date.now() - startTime,
      responseBody: Object.keys(usage).length
        ? { usage: { ...durationUsage, ...usage } }
        : undefined,
      apiKeyId: apiKeyId || undefined,
      apiKeyName: apiKeyName || undefined,
    }).catch(() => {});
  } else if (response) {
    const errorText = await response
      .clone()
      .text()
      .catch(() => "");
    saveCallLog({
      method: "POST",
      path: "/v1/audio/transcriptions",
      status: response.status,
      model: logModel,
      provider,
      connectionId,
      duration: Date.now() - startTime,
      error: errorText.slice(0, 500),
      apiKeyId: apiKeyId || undefined,
      apiKeyName: apiKeyName || undefined,
    }).catch(() => {});
  }
  return response;
}

/** Resolve native exact/wildcard aliases without changing unknown audio model ids. */
async function resolveTranscriptionAlias(modelStr: string): Promise<string> {
  // Reuse the same DB/settings exact and wildcard alias stores as chat. Stored
  // combos above retain precedence, and unknown ids keep audio's own parser.
  const aliases = await getCombinedModelAliases();
  const wildcardAliases = Object.entries(aliases)
    .filter(([pattern, target]) => /[*?]/.test(pattern) && typeof target === "string")
    .map(([pattern, target]) => ({ pattern, target: target as string }));
  const exact = resolveModelAliasFromMap(modelStr, aliases);
  return exact ? `${exact.provider}/${exact.model}` : resolveModel(modelStr, {}, wildcardAliases);
}

/**
 * A combo named on the API key lets its own targets past `blockedModels`, not a provider
 * that stands in for one of them.
 */
function createStandInGate(
  apiKeyInfo: { blockedModels?: string[] | null } | null | undefined,
  isTargetAllowed: ((model: string) => Promise<boolean>) | undefined
) {
  if (!isTargetAllowed) return undefined;
  return async (model: string) =>
    !(await isModelBlockedByPatterns(apiKeyInfo?.blockedModels, model)) && isTargetAllowed(model);
}

async function transcribeWithAlias(
  formData: FormData,
  modelStr: string,
  startTime: number,
  apiKeyId: string | null,
  apiKeyName: string | null,
  apiKey: string | null,
  allowedConnections: string[] | null,
  signal: AbortSignal | null = null
) {
  const resolvedModel = await resolveTranscriptionAlias(modelStr);
  if (
    resolvedModel !== modelStr &&
    apiKey &&
    !(await isModelAllowedForKey(apiKey, modelStr, resolvedModel, apiKeyId ?? undefined))
  ) {
    return errorResponse(HTTP_STATUS.FORBIDDEN, "API key is not allowed to use the resolved model");
  }

  return transcribeWithModel(
    resolvedModel === modelStr ? formData : withModel(formData, resolvedModel),
    resolvedModel,
    startTime,
    apiKeyId,
    apiKeyName,
    allowedConnections,
    signal,
    apiKeyId ? (target) => isModelAllowedForKey(apiKey, modelStr, target, apiKeyId) : undefined
  );
}

/**
 * POST /v1/audio/transcriptions — transcribe audio files
 * OpenAI Whisper API compatible (multipart/form-data)
 */
export const POST = withEndUserAttribution(postHandler);

async function postHandler(request: Request) {
  let formData;
  try {
    formData = await request.formData();
  } catch {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid multipart form data");
  }

  const startTime = Date.now();

  const model = formData.get("model");
  if (!model) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Missing model");
  }
  const modelStr = String(model);

  // Enforce API key policies (model restrictions + budget limits)
  const policy = await enforceApiKeyPolicy(request, modelStr, { comboRouting: "exact" });
  if (policy.rejection) return policy.rejection;
  const retired = rejectRetiredModelProvider(modelStr);
  if (retired) return retired;

  // Forwarded into transcribeWithModel() (and combo fan-out below) so the
  // resulting call_logs row is attributable to the API key that made the
  // request, matching the pattern every other proxied route follows (#13544).
  const apiKeyId = policy.apiKeyInfo?.id || null;
  const apiKeyName = policy.apiKeyInfo?.name || null;
  // GHSA-3w2r: credential selection stays on the key's connection scope — for
  // the internal self-loop bearer, that of the caller key it names
  // (x-omniroute-self-loop-key-id, resolved by enforceApiKeyPolicy). null = the
  // key is not connection-scoped.
  const scope = await resolveKeyConnectionScope(policy.apiKeyInfo);
  if (scope.rejection) return scope.rejection;
  const { allowedConnections } = scope;

  // The name may be a stored combo, with or without a "/". /v1/models advertises combos,
  // and chat and embeddings both resolve them — resolving here too keeps the catalog
  // honest and frees callers from hardcoding a provider's internal model id.
  try {
    const combo = await getComboByName(modelStr);
    if (combo) {
      let allCombos: Awaited<ReturnType<typeof getCombos>> = [];
      try {
        allCombos = await getCombos();
      } catch {}
      let settings = {};
      try {
        settings = getUserDatabaseSettings();
      } catch {}

      const isTargetAllowed = createComboTargetKeyGate(policy, modelStr);
      const isStandInAllowed = createStandInGate(policy.apiKeyInfo, isTargetAllowed);
      return handleComboChat({
        endpointCapability: "audio-transcriptions",
        body: { model: modelStr } as any,
        combo: combo as any,
        handleSingleModel: async (_reqBody: any, targetModelStr: string) =>
          transcribeWithModel(
            withModel(formData, targetModelStr),
            targetModelStr,
            startTime,
            apiKeyId,
            apiKeyName,
            allowedConnections,
            request.signal ?? null,
            isStandInAllowed
          ),
        isModelAvailable: isTargetAllowed,
        log,
        settings,
        allCombos: allCombos as any,
        relayOptions: undefined,
        signal: undefined,
      } as any);
    }
  } catch (err) {
    // The key policy may have admitted this name as a combo, so never dispatch it directly.
    log.error("AUDIO", `Combo resolution failed for ${modelStr}: ${err}`);
    return errorResponse(HTTP_STATUS.SERVER_ERROR, "Failed to resolve combo");
  }

  return transcribeWithAlias(
    formData,
    modelStr,
    startTime,
    apiKeyId,
    apiKeyName,
    policy.apiKey,
    pinConnectionScope(request, allowedConnections),
    request.signal ?? null
  );
}
