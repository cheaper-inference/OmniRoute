// Allow large audio/video file uploads — 5min for processing large files (up to 2GB)
export const maxDuration = 300;
import { getRequestedModelEndpointMismatch } from "@/lib/providerModels/modelEndpointGuard";
import { handleAudioTranscription } from "@omniroute/open-sse/handlers/audioTranscription.ts";
import { fetchRemoteMedia } from "@/shared/network/remoteImageFetch";
import {
  getProviderCredentialsWithQuotaPreflight,
  getProviderCredentials,
  clearRecoveredProviderState,
} from "@/sse/services/auth";
import {
  parseTranscriptionModel,
  resolveStrictTranscriptionModel,
  getTranscriptionProvider,
  audioModelAliasCandidates,
  findAlternateAudioProvider,
  listAlternateAudioModelIds,
  missingAudioProviderCredentialsMessage,
  AUDIO_TRANSCRIPTION_PROVIDERS,
} from "@omniroute/open-sse/config/audioRegistry.ts";
import { resolveDynamicAudioProviders } from "@/app/api/v1/_shared/audioProviderNodes";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { getCombinedModelAliases } from "@/sse/services/model";
import { resolveModel, wildcardMatch } from "@omniroute/open-sse/services/wildcardRouter.ts";
import { resolveModelAliasFromMap } from "@omniroute/open-sse/services/model.ts";
import { isModelAllowedForKey } from "@/lib/db/apiKeys";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import {
  createComboTargetKeyGate,
  isKeyScopeBlockedCredentials,
  keyScopeBlockedResponse,
  keylessProviderRejection,
  resolveKeyConnectionScope,
} from "@/sse/services/keyConnectionScope";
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
import { getQuotaFetcher } from "@omniroute/open-sse/services/quotaPreflight.ts";
import type { StrictSttAttempt } from "@omniroute/open-sse/utils/strictSttTransport.ts";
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
  strictAttempt?: StrictSttAttempt
): Promise<Response> {
  // Provider nodes eligible for transcription: this route's own audio type plus
  // general chat/responses gateways. Remote hosts are opt-in (default OFF).
  const exact = strictAttempt ? resolveStrictTranscriptionModel(modelStr) : null;
  if (strictAttempt && !exact) return errorResponse(400, "Unsupported strict STT route");
  const dynamicProviders = strictAttempt ? [] : await resolveDynamicAudioProviders(
    "/audio/transcriptions",
    "audio-transcriptions"
  );

  const endpointMismatch = await getRequestedModelEndpointMismatch(
    modelStr,
    "audio-transcriptions"
  );
  if (endpointMismatch) return errorResponse(HTTP_STATUS.BAD_REQUEST, endpointMismatch);

  const parsed = exact ?? parseTranscriptionModel(modelStr, dynamicProviders);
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
    exact?.config || getTranscriptionProvider(provider) || dynamicProviders.find((dp) => dp.id === provider) || null;

  // Get credentials — skip for local providers (authType: "none").
  // A dynamic node is addressed by its prefix but stores connections under the node
  // id, so credentials must be looked up under `credentialProviderId` when present.
  let credentials = null;
  if (strictAttempt) {
    if (!exact || getQuotaFetcher(provider)) {
      return errorResponse(503, "Strict STT local credential admission unavailable");
    }
    // Local cached eligibility only; never invoke quota preflight or rotate after dispatch.
    credentials = await getProviderCredentials(provider, null, allowedConnections, exact.model, {
      serviceKind: "stt",
    });
    const selected = credentials as {
      provider?: string; authType?: string; apiKey?: string; connectionId?: string;
    } | null;
    if (
      !selected?.apiKey || !selected.connectionId || selected.provider !== provider ||
      selected.authType !== "apikey" ||
      (allowedConnections !== null && !allowedConnections.includes(selected.connectionId)) ||
      isKeyScopeBlockedCredentials(credentials) || isAllRateLimitedCredentials(credentials)
    ) return errorResponse(503, "No eligible exact strict STT credential");
    strictAttempt.provider = provider;
    strictAttempt.model = exact.model;
  } else if (providerConfig && providerConfig.authType !== "none") {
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
    // key's scope may still be served by an in-scope gateway.
    if (!credentials || isKeyScopeBlockedCredentials(credentials)) {
      const candidates = audioModelAliasCandidates(modelStr, provider, resolvedModel);
      const alternate = findAlternateAudioProvider(
        AUDIO_TRANSCRIPTION_PROVIDERS,
        provider,
        candidates
      );
      if (alternate) {
        const alternateCredentials = await getProviderCredentialsWithQuotaPreflight(
          alternate.provider,
          null,
          allowedConnections,
          null,
          { serviceKind: "stt" }
        );
        if (
          alternateCredentials &&
          !isAllRateLimitedCredentials(alternateCredentials) &&
          !isKeyScopeBlockedCredentials(alternateCredentials)
        ) {
          provider = alternate.provider;
          resolvedModel = alternate.model;
          providerConfig = alternate.config;
          credentials = alternateCredentials;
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
    strictAttempt,
  });

  if (codexAccounts) credentials = codexAccounts.lastAccount();
  const connectionId = (credentials as { connectionId?: string } | null)?.connectionId || undefined;
  const logModel = `${provider}/${resolvedModel}`;

  const endpoint = strictAttempt ? "/v1/audio/transcriptions/strict-v1" : "/v1/audio/transcriptions";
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
        endpoint,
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
    if (strictAttempt && typeof usage.seconds === "number") {
      response.headers.set("X-OmniRoute-STT-Duration-Seconds", String(usage.seconds));
    }
    saveCallLog({
      id: requestId,
      method: "POST",
      path: endpoint,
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
  } else if (response && (!strictAttempt || strictAttempt.count === 1)) {
    const errorText = strictAttempt ? "Strict STT upstream failure" : await response
      .clone()
      .text()
      .catch(() => "");
    saveCallLog({
      method: "POST",
      path: endpoint,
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
    signal
  );
}

/**
 * POST /v1/audio/transcriptions — transcribe audio files
 * OpenAI Whisper API compatible (multipart/form-data)
 */
export async function POST(request: Request) {
  return postTranscription(request);
}

export async function handleStrictTranscription(request: Request): Promise<Response> {
  const attempt: StrictSttAttempt = { count: 0 };
  let response: Response;
  try {
    response = await postTranscription(request, attempt);
  } catch {
    response = errorResponse(request.signal.aborted ? 499 : 503, "Strict STT failed");
  }
  if (!response.ok) response.headers.set("X-OmniRoute-Cost-Status", "unknown");
  response.headers.set("X-OmniRoute-STT-Duration-Status",
    response.headers.has("X-OmniRoute-STT-Duration-Seconds") ? "known" : "unknown");
  response.headers.set("X-OmniRoute-STT-Contract", "strict-v1");
  response.headers.set("X-OmniRoute-STT-Attempts", String(attempt.count));
  response.headers.set("X-OmniRoute-STT-Status",
    response.ok ? "success" : attempt.count === 0 ? "rejected" :
      attempt.upstreamStatus === undefined ? "unknown" : "failed");
  if (attempt.provider) response.headers.set("X-OmniRoute-STT-Provider", attempt.provider);
  if (attempt.model) response.headers.set("X-OmniRoute-STT-Model", attempt.model);
  if (attempt.upstreamStatus !== undefined) {
    response.headers.set("X-OmniRoute-STT-Upstream-Status", String(attempt.upstreamStatus));
  }
  return response;
}

async function postTranscription(request: Request, strictAttempt?: StrictSttAttempt) {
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
  if (strictAttempt && (
    typeof model !== "string" || formData.getAll("model").length !== 1 ||
    formData.getAll("file").length !== 1 || !(formData.get("file") instanceof Blob) ||
    formData.has("url") || !resolveStrictTranscriptionModel(modelStr)
  )) return errorResponse(400, "Strict STT requires one file and an exact supported provider/model");

  // Enforce API key policies (model restrictions + budget limits)
  const policy = await enforceApiKeyPolicy(request, modelStr, { comboRouting: "exact-bare" });
  if (policy.rejection) return policy.rejection;
  if (strictAttempt && (!policy.apiKey || !policy.apiKeyInfo?.id)) {
    return errorResponse(401, "Strict STT requires an authenticated API key");
  }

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
  if (strictAttempt) {
    if (request.signal.aborted) return errorResponse(499, "Strict STT cancelled");
    const aliases = await getCombinedModelAliases();
    if (
      await getComboByName(modelStr) ||
      Object.hasOwn(aliases, modelStr) ||
      Object.keys(aliases).some((pattern) => /[*?]/.test(pattern) && wildcardMatch(modelStr, pattern))
    ) {
      return errorResponse(400, "Strict STT rejects aliases and combos");
    }
    return transcribeWithModel(
      formData, modelStr, startTime, apiKeyId, apiKeyName, allowedConnections,
      request.signal, strictAttempt
    );
  }

  // A bare name (no "/") may be a combo. /v1/models advertises combos, and chat and
  // embeddings both resolve them — resolving here too keeps the catalog honest and
  // frees callers from hardcoding a provider's internal model id.
  if (!modelStr.includes("/")) {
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
              request.signal ?? null
            ),
          isModelAvailable: createComboTargetKeyGate(policy, modelStr),
          log,
          settings,
          allCombos: allCombos as any,
          relayOptions: undefined,
          signal: undefined,
        } as any);
      }
    } catch (err) {
      log.error("AUDIO", `Combo resolution failed for ${modelStr}: ${err}`);
    }
  }

  return transcribeWithAlias(
    formData,
    modelStr,
    startTime,
    apiKeyId,
    apiKeyName,
    policy.apiKey,
    allowedConnections,
    request.signal ?? null
  );
}
