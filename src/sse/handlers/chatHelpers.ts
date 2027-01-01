import { inheritLocalProcessPressureResponse } from "@omniroute/open-sse/utils/localPressureResponse.ts";
import {
  credentialCooldownResponse,
  terminalCredentialResponse,
} from "./credentialCooldownResponse";
import {
  getModelInfo,
  getComboForModel,
  getModelInfoOrRetirementResponse,
} from "../services/model";
import {
  withModalityBridgeResponseHeaders,
  type ModalityBridgeResponseHeaders,
} from "@/lib/guardrails/modalityBridge/bridgeResponseHeaders";
import { isOpencodeGoPlanLimitExemptForModel } from "@omniroute/open-sse/config/opencodeGoFreeModels.ts";
import {
  clearAccountError,
  markAccountUnavailable,
  buildExhaustionOptions,
} from "../services/auth";
import { maybeReactivateAfterExplicitProbe } from "../services/explicitInactiveProbe";
import { connectionHasExtraKeys } from "@omniroute/open-sse/services/apiKeyRotator.ts";
import { clearRequestRejectedStreak } from "@omniroute/open-sse/services/requestRejectedStreak.ts";
import { clearAntigravityVerificationUrl } from "@omniroute/open-sse/handlers/chatCore/antigravityVerificationState.ts";
import {
  createBuiltinAutoCombo,
  isBuiltInAutoRoute,
  prepareBuiltinAutoComboInputs,
} from "@omniroute/open-sse/services/autoCombo/builtinCatalog.ts";
import * as log from "../utils/logger";
import { saveCredentialsForRequest } from "../services/tokenRefresh";
import { detectFormatFromEndpoint } from "@omniroute/open-sse/services/provider.ts";
import { noteUpstreamAnswer } from "./chat/claudeLimitHeaders.ts";
import { parseModelServiceTier } from "@omniroute/open-sse/utils/modelServiceTier.ts";
import { resolveChatCoreTargetFormat } from "@omniroute/open-sse/handlers/chatCore/targetFormat.ts";
import { handleChatCore } from "@omniroute/open-sse/handlers/chatCore.ts";
import { isCodexAppServerRequired } from "@omniroute/open-sse/executors/codex/appServerTransport.ts";
import { runWithAppServerPersistentContext } from "@omniroute/open-sse/executors/codex/appServerPersistent.ts";
import {
  getPersistentDispatchCapture,
  recordPersistentDispatchMetadata,
} from "@/lib/responses/persistentDispatchContext";
import {
  checkResourcePressureGuard,
  recordBackgroundPressureShed,
  type ResourcePressureGuardResult,
} from "@omniroute/open-sse/utils/resourcePressure.ts";
import {
  resolveRequestPriorityClass,
  type RequestPriorityClass,
} from "@omniroute/open-sse/utils/requestPriority.ts";
import { isInternalAdmissionBypass } from "@/shared/middleware/chatAdmissionIdentity.ts";
import {
  errorResponse,
  providerCircuitOpenResponse,
  unavailableResponse,
} from "@omniroute/open-sse/utils/error.ts";
import { inheritTrustedLocalRateLimitResponse } from "@omniroute/open-sse/services/rateLimitManager/errors.ts";
import { isRequestScopedUpstreamFailure } from "./comboFailureLogging";
import { evictAffinityAfterStreamFailure } from "./chat/streamFailureAffinity";
import { isUpstreamTransportCutMessage } from "@omniroute/open-sse/utils/streamFailureFinalization.ts";
import { isChatGPTSubscriptionSharingQuotaCode } from "@omniroute/open-sse/services/accountFallback/chatgptSubscriptionQuota.ts";
import { markCredentialRefreshRejected } from "./chat/revokedCredentialFailover";
import { isCodexNativeResponsesRequest } from "./requestShapeGuards";
import { preferSonnetForClaudeCode } from "./claudeCodeAuto";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { isDecisionsOnlyProvider } from "@omniroute/open-sse/config/decisionsProviders.ts";
import { getRegistryEntry } from "@omniroute/open-sse/config/providerRegistry.ts";
import { isReservedComboName } from "@/lib/combos/autoNames";
import { getComboOverBuiltInRoute, resolveStoredAutoCombo } from "@/lib/combos/storedAutoCombo";
import {
  createVirtualAutoCombo,
  emptyAutoRouteResponse,
  explainForKey,
  resolveAutoRoutingState,
  resolveKeyAccounts,
  unknownAutoComboResponse,
  type RouteKey,
} from "./autoRouting";
import { isEmptyClosedRoute } from "@omniroute/open-sse/services/autoCombo/failClosedPool.ts";
import type { VirtualAutoCombo } from "@omniroute/open-sse/services/autoCombo/virtualFactory.ts";
import { getCachedProviderNodes } from "@/lib/db/readCache";
import {
  runWithProxyContext,
  runWithAppliedProxyCapture,
  runWithTlsTracking,
  isTlsFingerprintActive,
  type AppliedProxySink,
} from "@omniroute/open-sse/utils/proxyFetch.ts";
import { resolveProxyForConnection } from "@/lib/db/settings";
import { hasBlockingProxyAssignment } from "@/lib/db/proxies";
import {
  type CircuitBreaker,
  CircuitBreakerOpenError,
  getCircuitBreaker,
  isLocalStreamLifecycleError,
} from "../../shared/utils/circuitBreaker";
import { classify429FromError, type FailureKind } from "../../shared/utils/classify429";
import { resolveUseUpstream429BreakerHints } from "../../shared/utils/providerHints";
import { resolveProviderId } from "../../shared/constants/providers";
import { classifyProviderProbeResult } from "./providerProbeClassification";
import { markProviderProbeResponse } from "../../shared/utils/providerProbeResult";
import { markLocalModelPolicyResponse } from "../../shared/utils/resolvedModelAccess";
import {
  isAutoRequestResolvedCapabilitiesEnabled,
  isFeatureFlagEnabled,
} from "../../shared/utils/featureFlags";

import { isProxyPathFailure } from "./chatPredicates";
import { noteProxyOutcome } from "./proxyOutcomeMemory";
import { logProxyJournal } from "./proxyJournal";
import type { AttemptJournalEntry } from "./proxyJournal";
import { logTranslationEvent } from "../../lib/translatorEvents";
import { getRuntimeProviderProfile } from "@omniroute/open-sse/services/accountFallback.ts";
import { recordConnectionOutcome } from "@omniroute/open-sse/services/connectionLatencyTracker.ts";
import { describeConnectionRestriction } from "../services/credentialSelectionDiagnostics.ts";
import { keyScopeRefusalMessage } from "@omniroute/open-sse/services/comboKeyScope.ts";
import { isProviderInKeyConnections } from "@omniroute/open-sse/services/model.ts";

// #14960: circuit-open 503 that also names the breaker's classified failure kind.
function breakerOpenResponse(provider: string, breaker: CircuitBreaker, retryAfterSec: number) {
  return providerCircuitOpenResponse(provider, retryAfterSec, breaker.getStatus().lastFailureKind);
}

// Models that explicitly cannot run on the codex/ChatGPT-Pro OAuth pool — when
// a caller writes `codex/deepseek-v4-pro` we transparently reroute to the
// canonical provider whose API key is configured. Saves callers from having
// to know about the OAuth-vs-API-key split.
const NON_OAUTH_MODEL_PREFIX = /^(deepseek|qwen|kimi|glm|minimax|mimo)/i;
const PREFERRED_BY_FAMILY: Record<string, string> = {
  deepseek: "deepseek",
  qwen: "bailian",
  kimi: "kimi",
  glm: "zhipu",
  minimax: "minimax",
  mimo: "kimi",
};

const CODEX_NATIVE_RESPONSES_MODELS = new Set(["gpt-5.5"]);

type TrafficType = "production" | "shadow";

type ExecuteChatWithBreakerOptions = {
  trustedComboLiveTest?: boolean;
  request?: Request | null;
  requestPriority?: RequestPriorityClass;
  trafficType?: TrafficType;
  /** Connections marked failover-only earlier in this request; never replay them (#23766). */
  usedConnectionIds?: ReadonlySet<string> | null;
  [key: string]: any;
};

type ExecuteChatWithBreakerResult =
  | { result: any; tlsFingerprintUsed: boolean; wasProviderProbe?: boolean }
  | { localResourcePressureResult: ResourcePressureGuardResult; tlsFingerprintUsed: false };

async function hasOnlyActiveCodexAccount() {
  try {
    const { getProviderConnections } = await import("@/lib/db/providers");
    const connections = await getProviderConnections({ isActive: true });
    const providers = new Set(
      connections
        .map((connection: any) => String(connection?.provider || "").trim())
        .filter(Boolean)
    );
    return providers.size === 1 && providers.has("codex");
  } catch {
    return false;
  }
}

export async function resolveModelOrError(
  modelStr: string,
  body: any,
  endpointPath: string = "",
  requestHeaders: Record<string, unknown> | null | undefined = null,
  resolveAutoAlias?: ((suffix: string) => Promise<VirtualAutoCombo | Response | null>) | null,
  key?: RouteKey | null
) {
  const isReservedModel = isReservedComboName(modelStr);
  const saved = await resolveStoredAutoCombo(modelStr);
  if (saved || (isReservedModel && !isBuiltInAutoRoute(modelStr))) {
    const model = modelStr.toLowerCase();
    if (!saved) return { error: unknownAutoComboResponse(model) };
    const suffix = model.slice("auto/".length);
    return { combo: saved, provider: "auto", model: suffix, isVirtualAutoCombo: false };
  }
  if (isReservedModel) modelStr = modelStr.toLowerCase();
  if (modelStr === "auto") {
    const state = await resolveAutoRoutingState(modelStr);
    if (state.response) return { error: state.response };
    const combo = await createVirtualAutoCombo(state, null, key);
    if (combo instanceof Response) return { error: combo };
    if (combo?.models?.length) {
      preferSonnetForClaudeCode(requestHeaders, state, combo);
      return { combo, provider: "auto", model: "", isVirtualAutoCombo: true };
    }
    return {
      error: combo
        ? emptyAutoRouteResponse(modelStr, combo)
        : errorResponse(HTTP_STATUS.SERVICE_UNAVAILABLE, "No connected providers match 'auto'."),
    };
  }

  const tierModifier = parseModelServiceTier(modelStr);
  // A key limited to some connections chooses the provider of a bare id among them. A
  // `provider/model` id and a model alias still name their provider themselves.
  const keyAccounts = key ? await resolveKeyAccounts(key) : null;
  const modelInfo = await getModelInfoOrRetirementResponse(
    tierModifier?.model ?? modelStr,
    keyAccounts
  );
  if ("error" in modelInfo) return modelInfo;
  const sourceFormat = detectFormatFromEndpoint(body, endpointPath);

  if (
    modelInfo.provider === "openai" &&
    typeof modelInfo.model === "string" &&
    CODEX_NATIVE_RESPONSES_MODELS.has(modelInfo.model) &&
    sourceFormat === "openai-responses" &&
    isCodexNativeResponsesRequest(body, endpointPath, requestHeaders) &&
    // A key limited to connections keeps the provider chosen among them unless one is Codex.
    (await isProviderInKeyConnections("codex", keyAccounts))
  ) {
    log.info("ROUTING", `${modelStr} → codex/${modelInfo.model} (Codex native responses)`);
    modelInfo.provider = "codex";
  }

  if (
    modelInfo.provider === "openai" &&
    modelInfo.model === "gpt-5.5" &&
    sourceFormat === "openai-responses" &&
    !isCodexNativeResponsesRequest(body, endpointPath, requestHeaders) &&
    (await hasOnlyActiveCodexAccount())
  ) {
    // #2877: keep the bare model id (do NOT bake a `-medium` suffix). The Codex
    // executor reads a model-name suffix as an explicit `modelEffort` that (per
    // #2331) overrides the client's `reasoning.effort`, so injecting `-medium`
    // here silently demoted a genuine `reasoning.effort=xhigh`. The default
    // effort still comes from the connection fallback when the client sends none.
    log.info("ROUTING", `${modelStr} → codex/gpt-5.5 (Codex-only active account)`);
    modelInfo.provider = "codex";
    modelInfo.model = "gpt-5.5";
  }

  // Forced-rewrite: codex provider doesn't serve DeepSeek/Qwen/Kimi/etc. Reroute
  // these to their canonical native provider so the request lands on the right
  // upstream API key instead of failing with a 400 on the OAuth account.
  // Ambiguous candidates (e.g. deepseek-v4-pro lives on both ds + opencode-go)
  // resolve to the model-family's native provider via NON_OAUTH_PROVIDER_BY_FAMILY.
  if (
    modelInfo.provider === "codex" &&
    typeof modelInfo.model === "string" &&
    NON_OAUTH_MODEL_PREFIX.test(modelInfo.model)
  ) {
    log.info(
      "ROUTING",
      `codex/${modelInfo.model} → re-resolving via native provider (codex OAuth does not serve this model)`
    );
    const rerouted = await getModelInfo(modelInfo.model, keyAccounts);
    if (rerouted.provider && rerouted.provider !== "codex") {
      log.info("ROUTING", `codex/${modelInfo.model} → ${rerouted.provider}/${rerouted.model}`);
      Object.assign(modelInfo, rerouted);
    } else if ((rerouted as any).errorType === "ambiguous_model") {
      const candidates: string[] = (rerouted as any).candidateProviders || [];
      const family = modelInfo.model.match(NON_OAUTH_MODEL_PREFIX)?.[1]?.toLowerCase();
      const pick = family && PREFERRED_BY_FAMILY[family];
      if (pick && candidates.includes(pick)) {
        log.info(
          "ROUTING",
          `codex/${modelInfo.model} → ${pick}/${modelInfo.model} (ambiguity resolved by family)`
        );
        modelInfo.provider = pick;
        modelInfo.model = (rerouted as any).model;
      }
    }
  }

  // "auto" is a built-in virtual combo prefix, not a provider. parseModel("auto/fast")
  // splits it into provider="auto" model="fast", so resolve it before credential lookup.
  if (isReservedModel || modelInfo.provider === "auto") {
    const suffix = isReservedModel ? modelStr.slice("auto/".length) : modelInfo.model || "";
    const fuzzyCandidates = [`auto/best-${suffix}`, `auto/${suffix}`];

    if (!isReservedModel) {
      const combo = await getComboForModel(modelStr);
      if (combo) return { combo, provider: "auto", model: suffix, isVirtualAutoCombo: false };
      // An alias never stands for a saved combo of the auto namespace.
      if (await getComboOverBuiltInRoute(`auto/${suffix}`)) {
        return { error: unknownAutoComboResponse(modelStr) };
      }
      const route = await resolveAutoAlias?.(suffix);
      if (route instanceof Response) return { error: route };
      if (route) return { combo: route, provider: "auto", model: suffix, isVirtualAutoCombo: true };
    }

    // One pool preparation shared by the attempt below and the fuzzy fallbacks,
    // built only when an id actually materializes (unknown ids never prepare).
    // Default: the same inputs as createVirtualAutoCombo() (capabilities resolve on
    // demand). AUTO_REQUEST_RESOLVED_CAPABILITIES (opt-in) resolves them up front,
    // which also feeds them to the snapshot weights.
    let prepared: Awaited<ReturnType<typeof prepareBuiltinAutoComboInputs>> | undefined;
    const loadPrepared = async () =>
      (prepared ??= await prepareBuiltinAutoComboInputs(undefined, {
        includeResolvedCapabilities: isAutoRequestResolvedCapabilitiesEnabled(),
      }));

    try {
      const virtualCombo = await createBuiltinAutoCombo(modelStr, suffix, loadPrepared, {
        route: `auto/${suffix}`,
        apiKeyId: key?.id,
      });
      const poolSize = virtualCombo.candidatePool?.length || 0;
      log.info(
        "AUTO",
        `"auto" provider → built-in virtual combo "${modelStr}" (${poolSize} candidates)`
      );
      // #6458: fail fast instead of leaking a silent 15s upstream timeout when
      // the category/tier filter (e.g. auto/coding:pro, auto/reasoning) matches
      // zero connected candidates. An empty virtual combo has no targets to
      // dispatch to, so downstream combo routing stalls on an empty set.
      if (poolSize === 0) {
        return { error: emptyAutoRouteResponse(modelStr, await explainForKey(virtualCombo, key)) };
      }
      return { combo: virtualCombo, provider: "auto", model: suffix, isVirtualAutoCombo: true };
    } catch (err) {
      log.warn("CHAT", `Failed to create built-in auto combo "${modelStr}"`, { err });
    }

    // Fuzzy: "fast" → "auto/best-fast", "chat" → "auto/best-chat"
    for (const candidate of fuzzyCandidates) {
      try {
        const virtualCombo = await createBuiltinAutoCombo(
          candidate,
          candidate.replace(/^auto\/?/, ""),
          loadPrepared,
          { route: candidate, apiKeyId: key?.id }
        );
        log.info(
          "AUTO",
          `"auto/${suffix}" → built-in virtual combo "${candidate}" (fuzzy, ${virtualCombo.candidatePool?.length || 0} candidates)`
        );
        if (isEmptyClosedRoute(virtualCombo)) {
          return {
            error: emptyAutoRouteResponse(modelStr, await explainForKey(virtualCombo, key)),
          };
        }
        return { combo: virtualCombo, provider: "auto", model: suffix, isVirtualAutoCombo: true };
      } catch {
        /* Try next fuzzy candidate */
      }
    }

    return { error: unknownAutoComboResponse(modelStr) };
  }

  if (!modelInfo.provider) {
    // model_not_found: raised by resolveModelByProviderInference when no
    // provider could be inferred — return a clear error instead of the
    // misleading "openai" default that the old code silently fell back to.
    if ((modelInfo as any).errorType === "model_not_found") {
      const message =
        (modelInfo as any).errorMessage ||
        `Model '${modelStr}' could not be resolved to a known provider.`;
      log.warn("CHAT", message, { model: modelStr });
      return { error: errorResponse(HTTP_STATUS.NOT_FOUND, message) };
    }

    if ((modelInfo as any).errorType === "ambiguous_model") {
      // Family disambiguation: if the model name begins with a known
      // non-OAuth family prefix, auto-pick the family-native provider
      // from the candidate set instead of returning a 400. Saves callers
      // (codex CLI, hermes, etc.) from having to guess the right alias.
      const candidates: string[] = (modelInfo as any).candidateProviders || [];
      const modelLower = (modelInfo.model || modelStr).toLowerCase();
      const family = modelLower.match(NON_OAUTH_MODEL_PREFIX)?.[1];
      const pick = family && PREFERRED_BY_FAMILY[family];
      if (pick && candidates.includes(pick)) {
        log.info(
          "ROUTING",
          `${modelStr} → ${pick}/${modelInfo.model} (ambiguity auto-resolved by family)`
        );
        modelInfo.provider = pick;
      } else {
        const message =
          (modelInfo as any).errorMessage ||
          `Ambiguous model '${modelStr}'. Use provider/model prefix (ex: gh/${modelStr} or cc/${modelStr}).`;
        log.warn("CHAT", message, {
          model: modelStr,
          candidates:
            (modelInfo as any).candidateAliases || (modelInfo as any).candidateProviders || [],
        });
        return { error: errorResponse(HTTP_STATUS.BAD_REQUEST, message) };
      }
    } else {
      log.warn("CHAT", "Invalid model format", { model: modelStr });
      return { error: errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid model format") };
    }
  }

  const { provider, model, extendedContext } = modelInfo;
  if (isDecisionsOnlyProvider(provider)) {
    return {
      error: errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `Provider "${provider}" is a System One decisions provider. Use POST /v1/systemone.`
      ),
    };
  }
  // apiFormat: optional custom-model marker — see chatCore.ts for shape narrowing rationale.
  const apiFormat: string | undefined =
    modelInfo && typeof modelInfo === "object" && "apiFormat" in modelInfo
      ? typeof (modelInfo as { apiFormat?: unknown }).apiFormat === "string"
        ? ((modelInfo as { apiFormat?: string }).apiFormat as string)
        : undefined
      : undefined;
  // customModelTargetFormat: #2905 per-model wire-format override for custom models,
  // injected by getModelInfo. Must be threaded into the same resolution formula
  // chatCore.ts uses (static registry > custom-model DB override > provider default) —
  // a model that's ALSO a static registry entry (e.g. a Vertex Claude model with no
  // per-model registry targetFormat) otherwise silently drops the DB override and
  // falls through to the provider default, breaking response translation.
  const customModelTargetFormat: string | undefined =
    modelInfo && typeof modelInfo === "object" && "targetFormat" in modelInfo
      ? typeof (modelInfo as { targetFormat?: unknown }).targetFormat === "string"
        ? ((modelInfo as { targetFormat?: string }).targetFormat as string)
        : undefined
      : undefined;
  const { alias: providerAlias, targetFormat } = resolveChatCoreTargetFormat({
    provider,
    resolvedModel: model,
    apiFormat,
    customModelTargetFormat,
    providerSpecificData: undefined,
  });

  const ctxTag = extendedContext && providerAlias === "claude" ? " [1m]" : "";
  if (modelStr !== `${provider}/${model}`) {
    log.info("ROUTING", `${modelStr} → ${provider}/${model}${ctxTag}`);
  } else {
    log.info("ROUTING", `Provider: ${provider}, Model: ${model}${ctxTag}`);
  }

  return {
    provider,
    model,
    sourceFormat,
    targetFormat,
    customModelTargetFormat,
    extendedContext,
    apiFormat,
    resolvedThinkingEffort: modelInfo.resolvedThinkingEffort,
    modelInfo: tierModifier?.selection
      ? { ...modelInfo, modelServiceTier: tierModifier.selection }
      : modelInfo,
  };
}

// Credential-provider override for a combo target. An explicit providerId wins;
// otherwise the target's own provider still applies (#11840: an alias-prefixed
// passthrough target such as kilocode/cline must keep routing to that provider),
// except the "unknown" sentinel getTargetProvider() stamps on bare model ids,
// which must never override the provider inferred from the model (#14743).
export function comboTargetCredentialProviderId(
  target?: { providerId?: string | null; provider?: string | null } | null
): string | null {
  if (target?.providerId != null) return target.providerId;
  const provider = target?.provider;
  return provider && provider !== "unknown" ? provider : null;
}

export async function checkPipelineGates(
  provider: string,
  _model: string,
  options: {
    ignoreCircuitBreaker?: boolean;
    ignoreModelCooldown?: boolean;
    bypassReason?: string;
    providerProfile?: {
      circuitBreakerThreshold?: number;
      circuitBreakerReset?: number;
      failureThreshold?: number;
      degradationThreshold?: number;
      resetTimeoutMs?: number;
    } | null;
  } = {}
) {
  const bypassReason = options.bypassReason || "pipeline override";
  const providerProfile = options.providerProfile ?? (await getRuntimeProviderProfile(provider));
  // Issue #2100 follow-up: opt-in upstream 429 hint trust per provider.
  const useHints429 = resolveUseUpstream429BreakerHints(
    provider,
    (providerProfile as { useUpstream429BreakerHints?: boolean }).useUpstream429BreakerHints
  );
  const breaker = getCircuitBreaker(resolveProviderId(provider), {
    failureThreshold: providerProfile.failureThreshold ?? providerProfile.circuitBreakerThreshold,
    degradationThreshold: providerProfile.degradationThreshold,
    resetTimeout: providerProfile.resetTimeoutMs ?? providerProfile.circuitBreakerReset,
    // A local stream error or a dead proxy never reached the provider.
    isFailure: (e) => !isProxyPathFailure(e) && !isLocalStreamLifecycleError(e),
    onStateChange: (name: string, from: string, to: string) =>
      log.info("CIRCUIT", `${name}: ${from} → ${to}`),
    ...(useHints429
      ? {
          cooldownByKind: {
            rate_limit: 60_000,
            quota_exhausted: 3_600_000,
          } satisfies Partial<Record<FailureKind, number>>,
          classifyError: classify429FromError,
        }
      : {}),
  });
  if (options.ignoreCircuitBreaker && !breaker.canExecute()) {
    log.info("CIRCUIT", `Bypassing OPEN circuit breaker for ${provider} (${bypassReason})`);
  } else if (!breaker.canExecute()) {
    const retryAfterMs = breaker.getRetryAfterMs();
    const retryAfterSec = Math.max(Math.ceil(retryAfterMs / 1000), 1);
    log.warn("CIRCUIT", `Circuit breaker OPEN for ${provider}, rejecting request`);
    return breakerOpenResponse(provider, breaker, retryAfterSec);
  }
  return null;
}

export function checkResourcePressureBeforeProviderWork(
  request?: Request | null,
  requestPriority?: RequestPriorityClass
): ResourcePressureGuardResult | null {
  if (request && isInternalAdmissionBypass(request)) return null;
  try {
    const priority = requestPriority ?? resolveRequestPriorityClass(request);
    const guard = checkResourcePressureGuard(priority);
    if (guard && priority === "background") recordBackgroundPressureShed();
    return guard;
  } catch {
    return null;
  }
}

interface PersistentExecutionMeta {
  activeCapture: boolean;
  ownerKeyId: string | null;
  noLog: boolean;
}

function extractApiKeyId(apiKeyInfo: unknown): string | null {
  if (!apiKeyInfo || typeof apiKeyInfo !== "object") return null;
  const id = (apiKeyInfo as { id?: unknown }).id;
  return typeof id === "string" ? id : null;
}

function resolvePersistentExecutionMeta(params: {
  provider: string;
  model: string;
  refreshedCredentials: unknown;
  credentials: unknown;
  apiKeyInfo: unknown;
}): PersistentExecutionMeta {
  const dispatchCapture = getPersistentDispatchCapture();
  const ownerKeyId = dispatchCapture?.ownerKeyId ?? extractApiKeyId(params.apiKeyInfo);
  const noLog = dispatchCapture?.noLog ?? false;
  const activeCreds = params.refreshedCredentials ?? params.credentials;
  if (dispatchCapture) {
    recordServedPersistentMetadata(
      { activeCapture: true, ownerKeyId, noLog },
      params.provider,
      activeCreds,
      params.model
    );
  }
  return { activeCapture: Boolean(dispatchCapture), ownerKeyId, noLog };
}

function recordServedPersistentMetadata(
  meta: PersistentExecutionMeta,
  provider: string,
  creds: unknown,
  model: string
): void {
  if (!meta.activeCapture) return;
  const rec = creds as
    { connectionId?: string | null; providerSpecificData?: unknown } | null | undefined;
  const isAppServerTransport = isCodexAppServerRequired(
    rec as Parameters<typeof isCodexAppServerRequired>[0]
  );
  recordPersistentDispatchMetadata({
    provider,
    connectionId: rec?.connectionId ?? null,
    model,
    transport: isAppServerTransport ? "codex-app-server" : "openai-responses",
    noLog: meta.noLog,
  });
}

function invokeChatCoreWithContext(
  meta: PersistentExecutionMeta,
  coreParams: Record<string, unknown>
) {
  return runWithAppServerPersistentContext({ ownerKeyId: meta.ownerKeyId, noLog: meta.noLog }, () =>
    (handleChatCore as any)(coreParams)
  );
}

// Resolved failures are accounted by callers; acquired probes settle inside execute()'s fence.
const chatPathOwnsBreakerAccounting = () => "ignore" as const;
export async function executeChatWithBreaker({
  trustedComboLiveTest = false,
  bypassCircuitBreaker,
  breaker,
  body,
  provider,
  model,
  refreshedCredentials,
  proxyInfo,
  appliedProxySink,
  log: handlerLog,
  clientRawRequest,
  request,
  requestPriority,
  credentials,
  apiKeyInfo,
  userAgent,
  comboName,
  comboStrategy,
  isCombo,
  isVirtualAutoCombo = false,
  comboNoLog = false,
  comboStepId,
  comboExecutionKey,
  extendedContext,
  modelApiFormat,
  modelTargetFormat,
  runtimeModelInfo,
  resolvedThinkingEffort,
  providerProfile,
  cachedSettings,
  skipUpstreamRetry = false,
  skipSameUrl429Retry = false,
  accountFailoverAvailable = false,
  trafficType = "production",
  correlationId = null,
  conversationId = null,
  modelPinned = false,
  routingComboId = null,
  reasoningTransportFallback = "drop",
  sessionAffinityKey = null,
  managedLease = null,
  beforeUpstreamAttempt = undefined,
  // #12150 P1b: additive, optional video-bridge log/Memory shadow — undefined for every
  // non-video request. Passed straight through to handleChatCore; see its own destructure default.
  videoBridgeLog = undefined,
  checkVisionUrls = false,
  fallbackAttempts = undefined,
  requestUpstreamStartTimeoutMs = undefined,
  forcedConnectionId = null,
  allowedConnections = null,
  // optional resume flag from a rehydrated previous_response_id —
  // forwarded to handleChatCore, which notes it under the attempt store.
  previousResponseResumed = undefined,
  usedConnectionIds = null,
}: ExecuteChatWithBreakerOptions): Promise<ExecuteChatWithBreakerResult> {
  const normalizedTrafficType: TrafficType =
    typeof trafficType === "string" && trafficType.trim().toLowerCase() === "shadow"
      ? "shadow"
      : "production";
  const isShadowTraffic = normalizedTrafficType === "shadow";

  // #5217: capture the proxy actually applied during execution so the caller can
  // merge it into proxyInfo before the egress log (executors pinning a per-account
  // proxy internally otherwise leave the egress log reading "direct").
  // Pool re-selection: when the resolved egress came from a live connection pool
  // (source "registry"), publish a resolver on the sink so the executor may ask
  // the pool for another member after a per-address refusal (see
  // publishPoolReselectResolver below). Anything else (direct, pinned
  // assignment) leaves the sink without a resolver and the executor keeps its
  // current behavior.
  const capture = <T>(fn: () => T): T => {
    if (!appliedProxySink) return fn();
    publishPoolReselectResolver(appliedProxySink, proxyInfo, {
      connectionId: credentials?.connectionId,
      apiKeyId: (apiKeyInfo as { id?: unknown } | null)?.id,
      provider,
      sessionKey: sessionAffinityKey,
    });
    return runWithAppliedProxyCapture(appliedProxySink, fn);
  };

  const pressureGuard = checkResourcePressureBeforeProviderWork(
    request,
    requestPriority ?? resolveRequestPriorityClass(request, { trafficType: normalizedTrafficType })
  );
  if (pressureGuard) {
    return { localResourcePressureResult: pressureGuard, tlsFingerprintUsed: false };
  }

  try {
    // Set when the token endpoint rejects this attempt's refresh token (revokedCredentialFailover).
    let credentialRefreshRejected = false;
    const persistentMeta = resolvePersistentExecutionMeta({
      provider,
      model,
      refreshedCredentials,
      credentials,
      apiKeyInfo,
    });

    const coreParams = {
      body: { ...body, model: `${provider}/${model}` },
      // Preserve the resolved catalog metadata and per-model wire format
      // through the dispatch boundary, including native reasoning tiers.
      modelInfo: {
        ...runtimeModelInfo,
        provider,
        model,
        extendedContext,
        apiFormat: modelApiFormat,
        targetFormat: modelTargetFormat,
        resolvedThinkingEffort,
      },
      credentials: refreshedCredentials,
      log: handlerLog,
      clientRawRequest,
      connectionId: credentials.connectionId,
      apiKeyInfo,
      userAgent,
      comboName,
      comboStrategy,
      isCombo,
      isVirtualAutoCombo,
      comboNoLog,
      comboStepId,
      comboExecutionKey,
      cachedSettings,
      skipUpstreamRetry,
      skipSameUrl429Retry,
      accountFailoverAvailable,
      trafficType: normalizedTrafficType,
      correlationId,
      conversationId,
      modelPinned,
      routingComboId,
      sessionAffinityKey,
      reasoningTransportFallback,
      managedLease,
      beforeUpstreamAttempt,
      videoBridgeLog,
      checkVisionUrls,
      previousResponseResumed,
      fallbackAttempts,
      requestUpstreamStartTimeoutMs,
      forcedConnectionId,
      allowedConnections,
      usedConnectionIds,
      trustedComboLiveTest,
      skipResourcePressureGuard: true,
      onCredentialRefreshRejected: () => {
        credentialRefreshRejected = true;
      },
      onCredentialsRefreshed: async (newCreds: any) => {
        // An in-pipeline account rotation rewrites refreshedCredentials: the tokens just
        // refreshed belong to that account, not to the one selected first.
        const servedId = refreshedCredentials?.connectionId || credentials.connectionId;
        await saveCredentialsForRequest(
          servedId,
          {
            accessToken: newCreds.accessToken,
            refreshToken: newCreds.refreshToken,
            expiresIn: newCreds.expiresIn,
            expiresAt: newCreds.expiresAt,
            providerSpecificData: newCreds.providerSpecificData,
            // Cookie/session providers may rotate apiKey mid-request; forward it so the DB
            // credential doesn't go stale after Set-Cookie rotation.
            apiKey: newCreds.apiKey,
            testStatus: newCreds.testStatus ?? "active",
            isActive: newCreds.isActive,
          },
          undefined,
          provider,
          // A renewed ChatGPT Web login carries the stored login the request opened: the write
          // applies only while the connection still holds it, in the same transaction.
          newCreds.expectedApiKey !== undefined ||
            newCreds.expectedProviderSpecificData !== undefined
            ? {
                expectedApiKey: newCreds.expectedApiKey,
                expectedProviderSpecificData: newCreds.expectedProviderSpecificData,
              }
            : undefined
        );
      },
      onRequestSuccess: async () => {
        if (isShadowTraffic) return;
        // An in-pipeline account rotation rewrites refreshedCredentials; the account
        // that served is the one whose error state a success clears.
        const served = refreshedCredentials?.connectionId ? refreshedCredentials : credentials;
        recordServedPersistentMetadata(persistentMeta, provider, served, model);
        // Only a real success ends the per-request refusal streak (#12859), and only for
        // the model that succeeded: a sibling model's success must not reset another
        // model's refusal count (the streak is keyed by connection + model).
        if (served.connectionId) {
          clearRequestRejectedStreak(served.connectionId, model);
        }
        const servedRateLimitedUntil =
          typeof served.rateLimitedUntil === "string" ? Date.parse(served.rateLimitedUntil) : NaN;
        const preserveOpencodeGoPlanLimit =
          Number.isFinite(servedRateLimitedUntil) &&
          servedRateLimitedUntil > Date.now() &&
          isOpencodeGoPlanLimitExemptForModel(served, provider, model);
        if (!preserveOpencodeGoPlanLimit) {
          await clearAccountError(served.connectionId, served);
        }
        await clearAntigravityVerificationUrl(
          provider,
          served.connectionId,
          served.providerSpecificData
        );
        await maybeReactivateAfterExplicitProbe({
          connectionId: served.connectionId,
          reactivatedFromInactive: served.reactivatedFromInactive,
          isShadowTraffic,
          requestedModel: model,
          provider,
        });
      },
      onStreamFailure: async (failure: any) => {
        if (isShadowTraffic) return;
        if (!credentials.connectionId) return;
        if (
          Number(failure?.status) === 499 ||
          failure?.code === "client_disconnected" ||
          failure?.type === "client_disconnected" ||
          (isRequestScopedUpstreamFailure(failure) && failure?.code !== "stream_idle_timeout") ||
          isLocalStreamLifecycleError(failure?.message ?? failure) // client abort, #4602
        ) {
          return;
        }
        // Like onRequestSuccess: after an in-pipeline rotation, the account that
        // served (and failed) is in refreshedCredentials.
        await evictAffinityAfterStreamFailure(
          sessionAffinityKey,
          provider,
          refreshedCredentials?.connectionId || credentials.connectionId
        );
        // A 200 stream cut without an upstream status is a transport event, not an
        // account refusal: a real refusal carries its own status/code and keeps cooling.
        // A missing terminal found after the stream was recorded as served (#22014) is
        // the same kind of upstream drop, so it only moves the session pin. The passthrough
        // stream reports that verdict itself (stream_early_eof): same rule.
        if (
          failure?.afterCompletion === true ||
          failure?.code === "stream_idle_timeout" ||
          failure?.code === "stream_early_eof" ||
          (failure?.code === "stream_terminated" &&
            Number(failure?.status) === HTTP_STATUS.BAD_GATEWAY) ||
          // Post-commit transport cut. The pipeline codes are only ever stamped by
          // onPipelineStreamError (open-sse/utils/streamFailureFinalization.ts), which
          // cannot run before an SSE pipeline exists — so the upstream returned 200,
          // passed ensureStreamReadiness and streamed to this client. When the message is
          // a socket-level cut, the account is demonstrably healthy; the socket died on a
          // long turn (Codex effort=max against the ChatGPT backend's ~15 min ceiling).
          // Cooling it here writes errorCode=502 onto the connection, and once the pool is
          // fully cooled the next request reads that 502 as credentials.lastErrorCode and
          // trips the whole provider — a duration cut laundered into a provider outage.
          // A genuinely dead provider never reaches here: it fails before the pipeline and
          // still trips via the pre-commit path. Provider prose such as "Agent execution
          // terminated due to error" does not match and keeps cooling the connection.
          // The 502/0-token usage row is still written either way, so the failure stays visible.
          ((failure?.code === "stream_terminated" || failure?.code === "stream_pipeline_error") &&
            Number(failure?.status) === HTTP_STATUS.BAD_GATEWAY &&
            isUpstreamTransportCutMessage(failure?.message))
        ) {
          return;
        }
        // A3: a 401 with extra keys is handled per key, not per connection.
        const extraKeys =
          (credentials.providerSpecificData?.extraApiKeys as string[] | undefined) ?? [];
        const hasExtraKeys =
          extraKeys.length > 0 || connectionHasExtraKeys(credentials.connectionId);
        const is401 = Number(failure?.status) === 401;
        if (is401 && hasExtraKeys) {
          log.debug(
            "AUTH",
            `A3 guard: skipping markAccountUnavailable for 401 with extra keys on ${credentials.connectionId.slice(0, 8)}`
          );
          return;
        }
        const streamOutputEmitted = failure?.outputEmitted === true;
        await markAccountUnavailable(
          // Like onRequestSuccess: an in-pipeline account rotation rewrites
          // refreshedCredentials, and the account that served (and failed) is the one to cool.
          refreshedCredentials?.connectionId || credentials.connectionId,
          Number(failure?.status || HTTP_STATUS.BAD_GATEWAY),
          String(failure?.message || failure?.code || "stream failure"),
          provider,
          model,
          providerProfile,
          buildExhaustionOptions(correlationId ?? null, {
            isCombo,
            streamOutputEmitted,
            callerHeaders: clientRawRequest?.headers ?? null,
            // #23854: preserve the typed ChatGPT quota code for account fallback;
            // the message alone carries the wording on prose-only relays.
            structuredError: isChatGPTSubscriptionSharingQuotaCode(failure?.code)
              ? { code: failure?.code ?? null, type: failure?.type ?? null }
              : undefined,
          })
        );
      },
    };

    const chatFn = () =>
      capture(() =>
        runWithProxyContext(proxyInfo?.proxy || null, () =>
          invokeChatCoreWithContext(persistentMeta, coreParams)
        )
      ).then((result) => {
        const connectionId = refreshedCredentials?.connectionId || credentials.connectionId;
        noteUpstreamAnswer({ provider, connectionId, apiKeyInfo, isCombo }, result);
        return markCredentialRefreshRejected(result, credentialRefreshRejected);
      });

    const tlsTrackingIdentity = {
      provider,
      sessionScope: credentials.connectionId,
    };
    // Track whenever direct TLS is possible. proxyFetch decides against wreq only
    // after resolving NO_PROXY/local bypasses, so predicting from proxyInfo here
    // would drop the account scope when a configured proxy resolves to direct.
    const tlsFingerprintActive = isTlsFingerprintActive(provider);

    if (isShadowTraffic) {
      if (!bypassCircuitBreaker && breaker && !breaker.canExecute()) {
        const retryAfterMs = breaker.getRetryAfterMs();
        return {
          result: {
            success: false,
            response: breakerOpenResponse(provider, breaker, Math.ceil(retryAfterMs / 1000)),
            status: HTTP_STATUS.SERVICE_UNAVAILABLE,
          },
          tlsFingerprintUsed: false,
        };
      }

      if (tlsFingerprintActive) {
        const tracked = await runWithTlsTracking(tlsTrackingIdentity, chatFn);
        return { result: tracked.result, tlsFingerprintUsed: tracked.tlsFingerprintUsed };
      }

      const result = await chatFn();
      return { result, tlsFingerprintUsed: false };
    }

    if (bypassCircuitBreaker) {
      if (tlsFingerprintActive) {
        const tracked = await runWithTlsTracking(tlsTrackingIdentity, chatFn);
        return { result: tracked.result, tlsFingerprintUsed: tracked.tlsFingerprintUsed };
      }

      const result = await chatFn();
      return { result, tlsFingerprintUsed: false };
    }

    let wasProviderProbe = false;
    const probeOptions = {
      classifyResult: chatPathOwnsBreakerAccounting,
      classifyProbeResult: (value: Parameters<typeof classifyProviderProbeResult>[0]) =>
        classifyProviderProbeResult(value, provider),
      onProbeAcquired: () => (wasProviderProbe = true),
    };
    const tracked = await breaker.execute(
      () =>
        tlsFingerprintActive
          ? runWithTlsTracking(tlsTrackingIdentity, chatFn)
          : chatFn().then((result: any) => ({ result, tlsFingerprintUsed: false })),
      probeOptions
    );
    if (wasProviderProbe) markProviderProbeResponse(tracked.result.response);
    return { ...tracked, wasProviderProbe };
  } catch (cbErr: any) {
    if (cbErr instanceof CircuitBreakerOpenError) {
      log.warn("CIRCUIT", `${provider} circuit open during retry: ${cbErr.message}`);
      return {
        result: {
          success: false,
          response: breakerOpenResponse(provider, breaker, Math.ceil(cbErr.retryAfterMs / 1000)),
          status: HTTP_STATUS.SERVICE_UNAVAILABLE,
        },
        tlsFingerprintUsed: false,
      };
    }

    if (cbErr?.code === "PROXY_UNREACHABLE" || /proxy unreachable/i.test(cbErr?.message || "")) {
      const detail = cbErr?.message || "Proxy unreachable";
      log.warn("PROXY", detail);
      return {
        result: {
          success: false,
          response: unavailableResponse(HTTP_STATUS.SERVICE_UNAVAILABLE, detail, 2),
          status: HTTP_STATUS.SERVICE_UNAVAILABLE,
          error: detail,
          errorCode: "proxy_unreachable",
        },
        tlsFingerprintUsed: false,
      };
    }

    throw cbErr;
  }
}

/** A compatible provider node whose prefix is reserved by a built-in provider (#11943). */
export interface ShadowedProviderNode {
  id: string;
  name: string | null;
  prefix: string;
}

/**
 * #11943: find a compatible provider node whose configured prefix collides with
 * the built-in `provider` (registry id or alias). The runtime model resolver
 * deliberately gives built-in ids/aliases precedence over user-defined node
 * prefixes (src/sse/services/model.ts, reserved-prefix guard), so such a node is
 * unreachable through its prefix — every `<prefix>/model` request lands on the
 * built-in provider instead. The write-path validation rejects reserved prefixes
 * at node creation time, but a node created BEFORE the built-in existed (the
 * issue: an `of/` node predating the `openference` provider, alias `of`) is
 * never re-validated. Only consulted on the credential-failure path, so the hot
 * path is untouched; any lookup failure degrades to "no diagnostic".
 */
export async function findShadowedCompatibleNode(
  provider: unknown
): Promise<ShadowedProviderNode | null> {
  const reservedByProvider = reservedPrefixesOf(provider);
  if (!reservedByProvider) return null;

  try {
    const nodes = await getCachedProviderNodes();
    for (const node of Array.isArray(nodes) ? nodes : []) {
      const shadowed = asShadowedCompatibleNode(node, reservedByProvider);
      if (shadowed) return shadowed;
    }
  } catch {
    // Diagnostic only — never let a node lookup failure change the error path.
  }
  return null;
}

/** Node types whose user-configured prefix the reserved-prefix guard can shadow. */
const SHADOWABLE_NODE_TYPES: ReadonlySet<unknown> = new Set([
  "openai-compatible",
  "anthropic-compatible",
]);

/**
 * Registry id + alias that `provider` reserves, or null when it is not a
 * built-in provider (or reserves nothing).
 */
function reservedPrefixesOf(provider: unknown): ReadonlySet<string> | null {
  if (typeof provider !== "string" || provider.trim().length === 0) return null;
  const entry = getRegistryEntry(provider) as { id?: unknown; alias?: unknown } | null;
  if (!entry) return null;
  const reserved = new Set<string>();
  for (const value of [entry.id, entry.alias]) {
    if (typeof value === "string" && value.length > 0) reserved.add(value);
  }
  return reserved.size > 0 ? reserved : null;
}

function trimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** The node as a `ShadowedProviderNode` when its prefix is one of `reserved`, else null. */
function asShadowedCompatibleNode(
  node: unknown,
  reserved: ReadonlySet<string>
): ShadowedProviderNode | null {
  if (!node || typeof node !== "object") return null;
  const record = node as { type?: unknown; prefix?: unknown; id?: unknown; name?: unknown };
  if (!SHADOWABLE_NODE_TYPES.has(record.type)) return null;
  const prefix = trimmedString(record.prefix);
  const id = trimmedString(record.id);
  if (!id || !prefix || !reserved.has(prefix)) return null;
  return { id, name: trimmedString(record.name) || null, prefix };
}

// The status-table defaults read as "your OmniRoute API key is invalid" (401) or
// "unknown model" (404); the actual fix is connecting an account in the dashboard.
// Only the code is overridden so the status/type pairing SDKs rely on is kept.
const PROVIDER_NOT_CONFIGURED = { code: "provider_not_configured" } as const;

export function handleNoCredentials(
  credentials: any,
  excludeConnectionId: string | null,
  provider: string,
  model: string,
  lastError: string | null,
  lastStatus: number | null,
  candidateAliases?: readonly string[],
  isCombo: boolean = false,
  shadowedNode: ShadowedProviderNode | null = null,
  correlationId?: string | null,
  lastErrorCode?: string | null
) {
  if (credentials?.clientVersionRefusal) {
    log.warn("AUTH", credentials.clientVersionRefusal);
    // Combos keep the 404: a 400 is a hard stop there, and another target may accept the client.
    return errorResponse(
      isCombo ? HTTP_STATUS.NOT_FOUND : HTTP_STATUS.BAD_REQUEST,
      credentials.clientVersionRefusal,
      { code: "client_version_unsupported" }
    );
  }
  if (credentials?.modelUnavailable) {
    return errorResponse(404, "Model is unavailable for the selected upstream endpoint", {
      code: "model_not_found",
    });
  }
  if (credentials?.allRateLimited) {
    return credentialCooldownResponse(credentials, provider, model, lastError, lastStatus);
  }

  if (lastError && lastStatus) {
    log.warn("CHAT", "Preserving last upstream error after credential exhaustion", {
      provider,
      model,
      lastStatus,
      ...(correlationId ? { correlationId } : {}),
    });
    // Keep the upstream's own code (e.g. gemini_web_signed_out); without it the status
    // table's default (401 → invalid_api_key) reads as "your OmniRoute key is invalid".
    return errorResponse(
      lastStatus,
      lastError,
      lastErrorCode ? { code: lastErrorCode } : undefined
    );
  }
  if (credentials?.allExpired) return terminalCredentialResponse(credentials, provider);
  if (credentials?.blockedByKeyPolicy) {
    // #15889: the effective restriction is not necessarily an API-key policy.
    const restriction = describeConnectionRestriction(credentials.connectionRestrictionSources);
    // The provider and the number of its connections go to the log only: the caller may
    // hold a key that someone else scoped, and must not learn what is connected outside it.
    log.warn(
      "AUTH",
      `[${provider}] ${credentials.blockedCount || 1} connection(s) exist but are excluded by ${restriction}`
    );
    const message = keyScopeRefusalMessage(
      restriction,
      "review the connection routing constraints in the dashboard"
    );
    // The refusal is decided here, before any upstream call. The code is for the
    // caller; the local marker is what the combo executor trusts, because a
    // provider can send the same code. An unmarked 403 feeds the global model
    // lockout (403 is in modelLockoutSettings.errorCodes), so one request from a
    // connection-restricted key would park the (provider, connection, model)
    // lane for every OTHER key until the cooldown expires.
    return markLocalModelPolicyResponse(
      errorResponse(HTTP_STATUS.FORBIDDEN, message, { code: "blocked_by_key_policy" })
    );
  }
  if (!excludeConnectionId) {
    // Ported from upstream decolua/9router#336 (Ibrahim Ryan): surface as 404
    // NOT_FOUND instead of 400 BAD_REQUEST so combo routing can fall through to
    // the next target. The combo target loop (open-sse/services/combo.ts) treats
    // 400 as a hard stop to break body-specific infinite fallback loops
    // (PR #4316 / issue #4279). 404 flows through checkFallbackError as
    // `shouldFallback: true` (generic-error catch-all path in
    // open-sse/services/accountFallback.ts), letting a combo like
    // `antigravity/opus → github/opus` skip a provider whose credentials are
    // all disabled. log level is `warn` rather than `error` because zero active
    // credentials is an expected operator-driven state, not a server fault.
    log.warn("AUTH", `No active credentials for provider: ${provider}`);
    // #FIX: surface the candidate aliases (from resolveModelOrError) so the
    // operator can pick a working provider/model prefix instead of guessing.
    // Without this, "No active credentials for provider: byNara" leaves the
    // user staring at a wall — most bugs in this area are actually "wrong
    // provider was picked", not "the provider is broken".
    const aliasHint =
      Array.isArray(candidateAliases) && candidateAliases.length > 0
        ? ` Try one of: ${candidateAliases
            .slice(0, 3)
            .map((a) => `${a}/${model}`)
            .join(", ")}.`
        : "";

    // #11943: "No active credentials for provider: openference" is technically
    // true but misleading when the operator's own compatible node carries the
    // prefix that resolved to that built-in — the node's connections are healthy,
    // they were simply never consulted. Say so, and name the node.
    let shadowHint = "";
    if (shadowedNode) {
      const nodeLabel = shadowedNode.name
        ? `"${shadowedNode.name}" (${shadowedNode.id})`
        : shadowedNode.id;
      log.warn(
        "AUTH",
        `Custom provider node ${nodeLabel} is shadowed: its prefix "${shadowedNode.prefix}" is reserved by built-in provider "${provider}", so "${shadowedNode.prefix}/${model}" routed to the built-in instead of the node`
      );
      shadowHint = ` The prefix "${shadowedNode.prefix}" is reserved by the built-in provider "${provider}", so requests using it (e.g. "${shadowedNode.prefix}/${model}") route to that built-in and never reach your custom provider node ${nodeLabel}. Rename that node's prefix to an unreserved value and update your model ids.`;
    }
    const hint = `${aliasHint}${shadowHint}`;

    // Issue #2: for single-model (non-combo) requests, a 404 leaks a misleading
    // "No active credentials" status to a direct API client (e.g. OpenCode) that
    // then mis-files it as "resource not found" instead of an auth/credential
    // failure. The 404 is only meaningful as a combo fall-through signal, so
    // remap it to an explicit error status for single-model traffic: a 401 when
    // the provider exists but has no usable credentials, else 503 when the
    // provider itself is unknown/unreachable. Combo routing keeps the 404 so it
    // can still skip past a disabled-credentials leg.
    if (!isCombo) {
      const singleModelStatus =
        provider && String(provider).trim().length > 0
          ? HTTP_STATUS.UNAUTHORIZED
          : HTTP_STATUS.SERVICE_UNAVAILABLE;
      return errorResponse(
        singleModelStatus,
        `No active credentials for provider: ${provider}.${hint}`,
        singleModelStatus === HTTP_STATUS.UNAUTHORIZED ? PROVIDER_NOT_CONFIGURED : undefined
      );
    }

    return errorResponse(
      HTTP_STATUS.NOT_FOUND,
      `No active credentials for provider: ${provider}.${hint}`,
      PROVIDER_NOT_CONFIGURED
    );
  }
  log.warn("CHAT", "No more accounts available", { provider });
  return errorResponse(
    lastStatus || HTTP_STATUS.SERVICE_UNAVAILABLE,
    lastError || "All accounts unavailable"
  );
}

/**
 * Bug #3758 (Problem A): NVIDIA NIM (and other flaky OpenAI-compatible upstreams)
 * intermittently send HTTP 200, then close the SSE early with zero useful frames.
 * The readiness gate surfaces this as `STREAM_EARLY_EOF` / HTTP 502. On the
 * single-model (non-combo) path that 502 used to be returned immediately for every
 * provider except `antigravity`, so a transient upstream hang-up looked like a hard
 * failure to the caller (e.g. the test-chat scenario).
 *
 * This decides whether a single-model request should re-attempt after an early
 * close. It deliberately:
 *  - retries ONLY on `STREAM_EARLY_EOF` (the strong "upstream hung up after 200"
 *    signal) — NOT on `STREAM_READINESS_TIMEOUT` / `stream_timeout`, which is a
 *    slow-but-alive upstream where retrying would only double latency; and
 *  - is bounded to exactly ONE retry via the per-request `attempt` counter, so it
 *    can never loop (the second consecutive early close surfaces the 502).
 *
 * Pure function (no side effects): the caller performs a plain same-connection
 * re-attempt and must NOT mark the account unavailable for an early close — it is a
 * transient upstream glitch, not a bad key.
 */
export const STREAM_EARLY_EOF_MAX_RETRIES = 1;

// A genuine 0-byte upstream empty response (emitClaudeEmptyStreamErrorAndAbort,
// code "empty_response" — call logs 1788132529140-96ef4a / 1788142914004-062cf6)
// is the same class of transient upstream glitch as STREAM_EARLY_EOF: the
// upstream sent HTTP 200 then closed with zero useful frames. Treat it the
// same — ONE bounded same-connection re-attempt, never a loop.
const RETRYABLE_STREAM_EMPTY_CODES: ReadonlySet<string> = new Set([
  "STREAM_EARLY_EOF",
  "empty_response",
  "empty_content",
]);

export function shouldRetryStreamEarlyEof(
  errorCode: string | null | undefined,
  attempt: number
): boolean {
  return (
    typeof errorCode === "string" &&
    RETRYABLE_STREAM_EMPTY_CODES.has(errorCode) &&
    attempt < STREAM_EARLY_EOF_MAX_RETRIES
  );
}

export const STREAM_READINESS_TIMEOUT_MAX_RETRIES = 1;

export function shouldRetryStreamReadinessTimeout(
  errorCode: string | null | undefined,
  attempt: number,
  isCombo: boolean,
  clientAborted: boolean
): boolean {
  return (
    !isCombo &&
    !clientAborted &&
    errorCode === "STREAM_READINESS_TIMEOUT" &&
    attempt < STREAM_READINESS_TIMEOUT_MAX_RETRIES
  );
}

// The sibling hop widens the terminal/failover boundary, so it ships off
// behind STREAM_EARLY_EOF_SIBLING_FAILOVER_ENABLED until observed live.
export function isEarlyEofSiblingFailoverOn(): boolean {
  try {
    return isFeatureFlagEnabled("STREAM_EARLY_EOF_SIBLING_FAILOVER_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve STREAM_EARLY_EOF_SIBLING_FAILOVER_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

export function decideProxyResolutionFailure(
  err: unknown,
  env: { PROXY_FAIL_OPEN?: string } = process.env
): null {
  if ((env.PROXY_FAIL_OPEN ?? "").trim().toLowerCase() === "true") {
    log.warn(
      "PROXY",
      `Proxy resolution failed — PROXY_FAIL_OPEN=true, falling back to DIRECT: ${
        err instanceof Error ? err.message : String(err)
      }`
    );
    return null;
  }
  throw err instanceof Error ? err : new Error(String(err));
}

export async function safeResolveProxy(
  connectionId: string,
  apiKeyId?: string,
  providerId?: string,
  comboName?: string | null,
  sessionKey?: string | null
) {
  try {
    const resolved = await resolveProxyForConnection(connectionId, apiKeyId, providerId, {
      sessionKey,
    });
    // #6246: a connection that resolves to DIRECT only because its assigned proxy
    // is dead/inactive must fail closed — egressing on the real IP leaks it. Reuse
    // the existing proxy-resolution-failure policy (blocks by default; PROXY_FAIL_OPEN
    // opts back into direct). Explicit "proxy off" is not a leak (see the guard).
    if (
      !(resolved as { proxy?: unknown } | null)?.proxy &&
      hasBlockingProxyAssignment(connectionId, providerId, comboName)
    ) {
      return decideProxyResolutionFailure(
        Object.assign(
          new Error(
            "PROXY_ASSIGNED_UNAVAILABLE: assigned proxy is inactive/unreachable; refusing to egress on a direct connection"
          ),
          { code: "PROXY_ASSIGNED_UNAVAILABLE" }
        )
      );
    }
    return resolved;
  } catch (proxyErr) {
    return decideProxyResolutionFailure(proxyErr);
  }
}

/**
 * #5217: merge a proxy the executor applied internally (captured via
 * AppliedProxySink) into the pre-execution proxyInfo so the egress logger reflects
 * the real egress. No applied proxy → proxyInfo unchanged. A pre-existing
 * non-direct level is preserved; otherwise reported as "account" (per-account
 * proxy, e.g. OpenCode rotation). Pure + unit-testable.
 */
export function applyExecutorProxyToInfo(
  proxyInfo: { proxy?: unknown; level?: string; levelId?: string | null } | null | undefined,
  appliedProxy: unknown
) {
  if (!appliedProxy) return proxyInfo;
  const priorLevel = proxyInfo?.level;
  return {
    ...(proxyInfo || {}),
    proxy: appliedProxy,
    level: priorLevel && priorLevel !== "direct" ? priorLevel : "account",
  };
}

/**
 * Carry the HTTP status the provider actually returned (captured on the applied-proxy
 * sink around the patched fetch) into proxyInfo. Nothing received -> info unchanged.
 * Pure + unit-testable.
 */
export function withUpstreamStatus<T extends object>(
  info: T | null | undefined,
  sink: { upstreamStatus?: number }
) {
  if (typeof sink.upstreamStatus !== "number") return info;
  return { ...(info || {}), upstreamStatus: sink.upstreamStatus };
}

/**
 * Publish a pool-member resolver on the applied-proxy capture sink when the
 * resolved egress came from a live connection pool (source "registry"). The
 * executor calls it after a per-address 429 to serve the next attempt from
 * another member. The pool's own selection (round-robin advance, sticky hold,
 * set-aside order) decides what comes back, including repeating the same
 * member when the pool holds it — the executor treats a repeat as "nothing
 * else to offer". Never throws, never overwrites an existing resolver.
 */
export function publishPoolReselectResolver(
  sink: AppliedProxySink | null | undefined,
  proxyInfo: { proxy?: unknown; source?: unknown } | null | undefined,
  ids: { connectionId?: unknown; apiKeyId?: unknown; provider?: unknown; sessionKey?: unknown }
): void {
  try {
    if (!sink || proxyInfo?.source !== "registry" || proxyInfo?.proxy == null) return;
    if (typeof (sink as { reselectPoolMember?: unknown }).reselectPoolMember === "function") {
      return;
    }
    const connectionId = typeof ids.connectionId === "string" ? ids.connectionId : null;
    if (!connectionId) return;
    const apiKeyId = typeof ids.apiKeyId === "string" ? ids.apiKeyId : undefined;
    const providerId = typeof ids.provider === "string" ? ids.provider : undefined;
    const sessionKey = typeof ids.sessionKey === "string" ? ids.sessionKey : null;
    (sink as { reselectPoolMember?: () => Promise<unknown> }).reselectPoolMember = async () => {
      const next = await resolveProxyForConnection(connectionId, apiKeyId, providerId, {
        sessionKey,
      });
      return (next as { proxy?: unknown } | null)?.proxy ?? null;
    };
  } catch {
    /* resolver publication is best-effort; the executor falls back */
  }
}

/** Merge both things the applied-proxy sink captured: the executor proxy, then the status. */
export type { AttemptJournalEntry } from "./proxyJournal";
export function mergeAppliedProxySink(
  proxyInfo: { proxy?: unknown; level?: string; levelId?: string | null } | null | undefined,
  sink: { proxy: unknown; upstreamStatus?: number; attempts?: AttemptJournalEntry[] }
) {
  const merged = withUpstreamStatus(applyExecutorProxyToInfo(proxyInfo, sink.proxy), sink);
  if (sink.attempts?.length) return { ...(merged || {}), attempts: sink.attempts };
  return merged;
}

// Async because the egress-IP lookup lazy-imports proxyEgress; callers treat
// this as fire-and-forget logging (the internal try/catch swallows everything).
export async function safeLogEvents({
  result,
  proxyInfo,
  proxyLatency,
  provider,
  model,
  sourceFormat,
  targetFormat,
  credentials,
  comboName,
  clientRawRequest,
  tlsFingerprintUsed = false,
  rotationAccount = null,
  correlationId = null,
}) {
  // Feed the provider's real answer back to proxy selection (never result.status: some 429s
  // are generated locally; proxyInfo carries the status captured around fetch). Must stay
  // BEFORE the first await: callers fire-and-forget this function, and only the code ahead
  // of that await runs synchronously at the call site, so a request picking from the same
  // pool right after already sees a refused member set aside (#13602).
  try {
    noteProxyOutcome(provider, proxyInfo);
  } catch {
    // proxy selection feedback is best-effort; never break the request path
  }
  // Rolling per-connection TTFB/outcome for the opt-in p2c latency term (never throws).
  recordConnectionOutcome(credentials?.connectionId, model, proxyLatency, result?.success === true);

  try {
    await logProxyJournal({
      result,
      proxyInfo,
      proxyLatency,
      provider,
      model,
      credentials,
      comboName,
      clientRawRequest,
      tlsFingerprintUsed,
      rotationAccount,
      correlationId,
    });
  } catch {}

  try {
    logTranslationEvent({
      provider,
      model,
      sourceFormat,
      targetFormat,
      status: result.success ? "success" : "error",
      statusCode: result.success ? 200 : result.status || 500,
      latency: proxyLatency,
      endpoint: clientRawRequest?.endpoint || "/v1/chat/completions",
      connectionId: credentials.connectionId || null,
      comboName: comboName || null,
    });
  } catch {}
}

/**
 * Returns the response with a session ID header, or unchanged when no session ID is given.
 * Immutable headers require a wrapper preserving trusted rate-limit and pressure markers.
 */
export function withSessionHeader(response: Response, sessionId: string | null): Response {
  if (!response || !sessionId) return response;

  try {
    response.headers.set("X-OmniRoute-Session-Id", sessionId);
    return response;
  } catch {
    const cloned = new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
    cloned.headers.set("X-OmniRoute-Session-Id", sessionId);
    return inheritLocalProcessPressureResponse(
      response,
      inheritTrustedLocalRateLimitResponse(response, cloned)
    );
  }
}

/**
 * Returns the response with a correlation ID header, or unchanged when no ID is given.
 * Immutable headers require a wrapper preserving trusted rate-limit and pressure markers.
 */
export function withCorrelationId(response: Response, correlationId: string | null): Response {
  if (!response || !correlationId) return response;

  try {
    response.headers.set("X-Correlation-Id", correlationId);
    return response;
  } catch {
    const cloned = new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
    cloned.headers.set("X-Correlation-Id", correlationId);
    return inheritLocalProcessPressureResponse(
      response,
      inheritTrustedLocalRateLimitResponse(response, cloned)
    );
  }
}

/**
 * Modality Bridge transparency (PR-1 Task 9): stamp the
 * `x-omniroute-modality-bridge` header on responses whose request payload was
 * transparently transformed (e.g. image→text describe). `value` comes from
 * buildModalityBridgeHeader(); null (untouched/rerouted request) is a no-op.
 * Same try-set/clone-fallback shape as withSessionHeader — the clone reuses
 * `response.body`, so SSE streams pass through untouched.
 */
export function withModalityBridgeHeader(
  response: Response,
  value: string | ModalityBridgeResponseHeaders | null
): Response {
  return withModalityBridgeResponseHeaders(response, value);
}

export function withConversationId(response: Response, conversationId: string | null): Response {
  if (!response || !conversationId) return response;

  try {
    response.headers.set("X-ConversationId", conversationId);
    return response;
  } catch {
    const cloned = new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
    cloned.headers.set("X-ConversationId", conversationId);
    return cloned;
  }
}

export { withSelectedConnectionHeader } from "./chat/selectedConnectionHeader.ts";
