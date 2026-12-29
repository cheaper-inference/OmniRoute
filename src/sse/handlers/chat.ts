import { runWithResponseFences } from "@omniroute/open-sse/handlers/chatCore/apiKeyFailureFence.ts";
import { normalizeChatPrompt } from "./chat/normalizeChatPrompt.ts";
import { hasAccountQueue } from "@omniroute/open-sse/services/accountQueuePolicy.ts";
import { comboModelAddress, getComboPreflightModelInfo } from "./chat/comboPreflightModelInfo.ts";
import { requiresQoderHttpTransport } from "@omniroute/open-sse/services/qoderCapabilities";
import { resolveCodexAdvertisedVersion } from "@omniroute/open-sse/config/codexClient.ts";
import { isAstraSlug } from "@omniroute/open-sse/config/gpt62Models.ts";
import * as agFailover from "./chat/antigravityAccountFailover.ts";
import { randomUUID } from "crypto";
import { resolveChatRequestBody } from "./requestBody";
import { createComboCredentialPreflight } from "./chat/comboCredentialPreflight.ts";
import {
  comboDispatchConnectionOptions,
  comboConnectionAdmissionOptions,
  comboTargetConnectionOptions,
  pinnedAdmissionPreflightTarget,
} from "../services/freshSessionAdmission";
import * as chatAdmission from "./chatAdmission.ts";
import { buildClientRawRequest, resolveDispatchClientRawRequest } from "./chat/clientRawRequest.ts";
import type { ComboStalledConnections } from "./chat/comboStalledConnections.ts";
import {
  createRevokedCredentialFailoverGuard,
  excludeRevokedConnections,
  recordRevokedBeforeReselect,
  recordRevokedCredentialFailure,
  revokedCredentialFailoverBlockedResponse,
  revokedCredentialFailoverRefusal,
  servedRevokedAccount,
  startRevokedCredentialFailover,
  type RevokedCredentialFailoverGuard,
} from "./chat/revokedCredentialFailover.ts";
export { buildClientRawRequest, resolveDispatchClientRawRequest };
import { withOmniRouteVersionHeader } from "@/domain/omnirouteResponseMeta";
import { normalizeReasoningRequest } from "@/shared/reasoning/effortStandardization";
import { isDetailedLoggingEnabled } from "@/lib/db/detailedLogs";
import {
  resolvePreviousResponseState,
  withStoredHistory,
} from "@/lib/db/responsesContinuationStore";
import { resolveContinuation } from "@/lib/db/responsesContinuationStoreOwn";
import { resolveItemReferences } from "@/lib/db/responsesOutputItems";
import { normalizeResponsesPreviousResponseIdMode } from "@omniroute/open-sse/utils/responsesStatePolicy.ts";
import { FORMATS } from "@omniroute/open-sse/translator/formats.ts";
import { resolveRoutingModel, RoutingModelOps } from "./resolveRoutingModel";
import { resolveApiKeyForcedModel } from "./apiKeyForcedModel";
import {
  getProviderCredentialsWithQuotaPreflight,
  markAccountUnavailable,
  buildExhaustionOptions,
  isValidApiKey,
  extractSessionAffinityKey,
} from "../services/auth";
import { resolveClientApiKey } from "../services/clientApiKeyResolver";
import {
  getRuntimeProviderProfile,
  clearModelLock,
  clearModelLockExemptingUpstreamResets,
  lockModel,
  recordModelLockoutFailure,
  isDailyQuotaExhausted,
} from "@omniroute/open-sse/services/accountFallback.ts";
import { clearCodexUnsupportedModel } from "@/lib/db/providers";
import { codexServedModelVariants } from "@omniroute/open-sse/services/codexChatgptModelRejections.ts";
import {
  applyAvalancheSuppressionHeaders,
  evaluateAvalancheRisk,
  resolveAvalancheSettings,
} from "@omniroute/open-sse/services/accountFallback/antiAvalanche.ts";
import { estimateTokens } from "@omniroute/open-sse/services/contextManager.ts";
import { getCodexPlanType } from "@omniroute/open-sse/services/codexPlanEligibility.ts";
import { getCombo } from "../services/model";
import {
  listStoreEnabledConnectionIds,
  narrowToStoreEnabledConnections,
  PREVIOUS_RESPONSE_PASSTHROUGH_FIELD,
} from "./chat/previousResponsePassthrough.ts";
import { stripContextWindowSuffix } from "@omniroute/open-sse/services/model.ts";
import { parseModelServiceTier } from "@omniroute/open-sse/utils/modelServiceTier.ts";
import { resolveBareModelToConnectionDefault } from "@omniroute/open-sse/services/model.ts";
import { errorResponse, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { resolveRequestPriorityClass } from "@omniroute/open-sse/utils/requestPriority.ts";
import { trustedInternalTestMark } from "@omniroute/open-sse/utils/selfHop.ts";
import {
  isDescribeCall,
  isInternalAdmissionBypass,
} from "@/shared/middleware/chatAdmissionIdentity.ts";
import { ASSESSMENT_PROBE_MARK, refuseUnisolatedChatProbe } from "@/lib/providers/chatProbePolicy";
import { acceptHeaderForcesStream } from "@omniroute/open-sse/utils/aiSdkCompat.ts";
import { normalizeVisionImagesInBody } from "@omniroute/open-sse/utils/visionImageNormalization.ts";
import { translateOllamaChatRequest } from "@omniroute/open-sse/utils/ollamaRequest.ts";
import {
  isAntigravityRefusalReplay,
  usesAntigravity429Budget,
} from "@omniroute/open-sse/services/antigravity429Guard.ts";
import { applyNoThinkingAlias } from "@omniroute/open-sse/utils/noThinkingAlias.ts";
import { resolveCcDiscoveryAliasStrip } from "@/lib/ccDiscoveryAliasResolve";
import { handleComboChat, shouldSkipConnDisable } from "@omniroute/open-sse/services/combo.ts";
import "./chat/syncedModelsReader";
import type { ComboLike, SingleModelTarget } from "@omniroute/open-sse/services/combo/types.ts";
import { mergeAbortSignals } from "@omniroute/open-sse/executors/base.ts";
import { resolveRequestAutoControls } from "@omniroute/open-sse/services/autoCombo/requestControls.ts";
import { isVisionCategoryAutoRoute } from "@omniroute/open-sse/services/autoCombo/builtinCatalog.ts";
import {
  isVerifiedNativeCodexRequest,
  projectCodexRequestTraceMetadata,
} from "@omniroute/open-sse/config/codexIdentity.ts";
import { runWithTurnExecutionOwnership } from "@omniroute/open-sse/handlers/chatCore/turnExecutionContext.ts";
import { resolveComboCompressionOptions } from "./chat/comboCompressionOptions.ts";
import { resolveComboConfig } from "@omniroute/open-sse/services/comboConfig.ts";
import { injectHandoffIntoBody } from "@omniroute/open-sse/services/contextHandoff.ts";
import { runWithTransientBackendRetry } from "@omniroute/open-sse/services/transientBackendRetry.ts";
import { isClaudeEmptyStreamPreflightEnabled } from "@omniroute/open-sse/services/streamRecovery.ts";
import { isMarkedLocalProcessPressureResponse } from "@omniroute/open-sse/utils/localPressureResponse.ts";
import {
  HTTP_STATUS,
  ANTIGRAVITY_PRE_RESPONSE_TIMEOUT_CODE,
  REQUEST_SCOPED_UPSTREAM_TIMEOUT_CODE,
} from "@omniroute/open-sse/config/constants.ts";
import {
  getTargetFormat,
  detectFormatFromEndpoint,
  detectFormatFromUrl,
  isOllamaChatEndpoint,
} from "@omniroute/open-sse/services/provider.ts";
import {
  getModelTargetFormat,
  PROVIDER_ID_TO_ALIAS,
} from "@omniroute/open-sse/config/providerModels.ts";
import { getPassthroughProviders } from "@omniroute/open-sse/config/providerRegistry.ts";
import { isPassiveCodex } from "@omniroute/open-sse/services/tokenRefresh/passiveCodex.ts";
import * as log from "../utils/logger";
import { checkAndRefreshToken } from "../services/tokenRefresh";
import {
  isCodexResponseCurrent,
  readCodexQuotaOwner,
  STALE_CODEX_OPERATION_CODE,
  StaleCodexOperationError,
} from "@/lib/db/codexConnectionFences";
import { createHookContext, runHooks, initPreRequestRegistry } from "@/lib/middleware/registry";
import { rejectPeerRequest } from "@/shared/resilience/peerRouting";
import { isChatGptWebCodexModel } from "@/shared/constants/chatgptWebCodex";
import { deleteHandoff, getHandoff } from "@/lib/db/contextHandoffs";
import { scopeHandoffSessionId } from "@omniroute/open-sse/services/combo/handoffSessionScope.ts";
import { updateCombo } from "@/lib/db/combos";
import { isModelAllowedForKey } from "@/lib/db/apiKeys";
import { promoteSuccessfulComboModel } from "@/lib/combos/autoPromote";
import {
  deleteSessionAccountAffinity,
  getSessionAccountAffinity,
  evictSessionAccountAffinityForConnectionAsync as evictSessionAccountAffinityForConnection,
} from "@/lib/db/sessionAccountAffinity";
import { dispatchChatWithAffinityEviction } from "./chatDispatch";
import { expandChatPromptTemplates } from "@/lib/promptTemplateExpand";
import { getCachedSettings, getCombosCacheVersion } from "@/lib/db/readCache";
import { isManagedComboUnsupported } from "./chat/managedComboSupport.ts";
import * as muse from "./chat/museOwnership.ts";
import { upstreamErrorCodeOf } from "./chat/retryErrorCode.ts";
import { comboCheckProvider, ghComboGate } from "./chat/githubLiveCatalogFilter.ts";
import {
  markEmergencyFallback,
  mayUseEmergencyModel,
  resolveEmergencyFallbackDecision,
} from "./emergencyFallbackHeader.ts";
import { resolveInternalUpstreamStartTimeoutMs } from "../services/internalUpstreamStartTimeout";
import { resolveResilienceSettings } from "@/lib/resilience/settings";
import { resolvePreferredConnectionUpstreamStartTimeoutMs } from "../services/preferredConnectionFailover";
import { evaluateComboTargetPreflight } from "./chat/comboTargetKeyPolicy.ts";
import {
  agentGuardFusionJudgeRefusal,
  agentGuardRefusal,
  settleAgentGuardCombo,
} from "./chat/agentGuardGate.ts";
import * as resolvedPolicy from "./chat/resolvedModelPolicy.ts";
import { recordGateRejection, recordNoCredentialsRejection } from "./quotaParkedSkipUsage";
import { getCombos } from "@/lib/db/combos";
import { resolveModelLockoutSettings } from "@/lib/resilience/modelLockoutSettings";
import {
  ensureOpenAIStoreSessionFallback,
  isOpenAIResponsesStoreEnabled,
} from "@/lib/providers/requestDefaults";
import { guardrailRegistry, resolveDisabledGuardrails } from "@/lib/guardrails";
import { getActiveRequestTokenVault } from "@/lib/pii/tokenVault";
import { runWithRequestTokenVault } from "@/lib/pii/requestTokenVaultScope";
import {
  resolveModelOrError,
  comboTargetCredentialProviderId,
  checkPipelineGates,
  checkResourcePressureBeforeProviderWork,
  executeChatWithBreaker,
  findShadowedCompatibleNode,
  handleNoCredentials,
  safeResolveProxy,
  safeLogEvents,
  mergeAppliedProxySink,
  shouldRetryStreamEarlyEof,
  shouldRetryStreamReadinessTimeout,
  isEarlyEofSiblingFailoverOn,
  withSessionHeader,
  withSelectedConnectionHeader,
  withCorrelationId,
  withModalityBridgeHeader,
  withConversationId,
} from "./chatHelpers";
import { buildModalityBridgeResponseHeaders } from "@/lib/guardrails/modalityBridge/bridgeResponseHeaders";
import { type VideoBridgeLog, deriveVideoBridgeLog } from "./chat/videoBridgeLog.ts";
import { discardServerOnlyBodyFields } from "./chat/serverOnlyBodyFields.ts";
import { normalizePromptCacheKeyAlias } from "./chat/promptCacheKeyAlias.ts";
import {
  resolveClientSessionId,
  resolveConversationId,
} from "@omniroute/open-sse/services/conversationTracker.ts";
import { isRequestShapeError } from "../services/requestShape";
import {
  classifyProviderBreakerResult,
  isAntigravityMissingProjectError,
  isProviderBreakerFailureStatus,
  resolveStreamReadinessClassificationError,
} from "./chatPredicates";
import { markAntigravityMissingCloudCodeProject } from "@omniroute/open-sse/services/antigravityProjectPersist.ts";
import { connectionHasExtraKeys } from "@omniroute/open-sse/services/apiKeyRotator.ts";
import { wrapResponseWithOAuthSessionRelease } from "@omniroute/open-sse/services/oauthSessionOccupancy.ts";
import {
  inheritProviderProbeResponse,
  inheritResponsePolicies,
  isNoReplayResponse,
  markCustomNodeResponsePolicies,
} from "./chat/responsePolicies.ts";
import { createFailoverOnlyTracker } from "./chat/failoverOnlyResponse.ts";
import { readSpentClaudeAccount } from "./chat/spentClaudeAccount.ts";
import { isCustomOpenAICompatibleProvider } from "./chat/customNodeReplayPolicy.ts";
import { resolveProviderId } from "@/shared/constants/providers";
import {
  extractReasoningIntent,
  type ExtractedReasoningIntent,
  type ReasoningRuleDecision,
} from "@/lib/reasoningRouting/policy";
import {
  applyConnectionReasoningRule,
  applyReasoningRouting,
  filterReasoningCombo,
} from "./reasoningRouting";
import { resolveAutoRoutingState } from "./autoRouting";
import {
  aliasedAutoRouteResolver,
  getChatEndpointMismatch,
  getRedirectComboPolicy,
  getSpecialtyOnlyChatRejection,
  resolveChatCombo,
} from "./chat/reservedAutoComboRouting.ts";
import { describeCallLimits, readImageRouting } from "./chat/autoRouteImages.ts";
import { dispatchWithProviderFailover } from "./chat/providerFailover.ts";
import { resolveTaskAwareRoute } from "./chat/taskAwareRoute.ts";
import { getComboFailureLogError } from "./comboFailureLogging";
import {
  logAdmissionRejection,
  logHandlerRejection,
  previousResponseNotFoundRejection,
  rejectPayload,
} from "./admissionRejectionLog";

// Pipeline integration — wired modules
import { classify429FromError, type FailureKind } from "@/shared/utils/classify429";
import { isSubscriptionQuotaText } from "@omniroute/open-sse/services/quotaTextCooldowns.ts";
import { resolveUseUpstream429BreakerHints } from "@/shared/utils/providerHints";
import { isFeatureFlagEnabled, isRotationAttributionEnabled } from "@/shared/utils/featureFlags";
import * as reEgress from "../services/sameAccountEgressRetry";
import * as agyLease from "../services/antigravityLeaseLifecycle";
import { shouldIsolateProbeFailures } from "@/shared/utils/probeOrigin";
import { getCircuitBreaker, isLocalStreamLifecycleError } from "../../shared/utils/circuitBreaker";
import { maybeMarkChatAccountExhaustedFrom429 } from "../services/chatQuotaExhaustion";
import { noteFailedAnswer } from "./chat/failedAnswer.ts";
import { markQuotaHealthy } from "../../domain/quotaCache";
import { armCodexQuotaRecovery } from "../services/codexQuotaRecoveryRecheck";
import {
  lookupSessionAffinityConnectionId,
  resolveSessionAffinityTtlMs,
  type AffinityPinSettings,
} from "../services/sessionAffinityPin.ts";
import {
  canReusePreselectedChatCredentials,
  getChatCredentialExclusions,
  modelAvailabilitySelectionOptions,
  selectChatCredentials,
} from "./chatCredentialSelection.ts";
import { RequestTelemetry, recordTelemetry } from "../../shared/utils/requestTelemetry";
import { generateRequestId } from "../../shared/utils/requestId";
import { logAuditEvent } from "../../lib/compliance/index";
import { authorizeRequiredApiKeyStream } from "@/shared/utils/requiredApiKeyTransport";
import { enforceApiKeyPolicy } from "../../shared/utils/apiKeyPolicy";
import { bindKeyQuotaReservation } from "../../domain/keyQuota";
import { rejectIfMeteredBudgetExceeded } from "@/lib/usage/meteredBudgetPolicy";
import { hasProviderQuotaBypassScope } from "../../shared/constants/apiKeyPolicyScopes";
import { cloneBoundedForLog } from "@omniroute/open-sse/utils/requestLogger.ts";
import { handleInternalUsageCommand } from "@/lib/usage/internalUsageCommand";
import { getTaskRoutingConfig } from "@omniroute/open-sse/services/taskAwareRouter.ts";
import {
  hasNativeWebSearchTool,
  resolveWebSearchRouteOverride,
} from "@omniroute/open-sse/services/webSearchRouting.ts";
import {
  generateSessionId as generateStableSessionId,
  touchSession,
  extractExternalSessionId,
  checkSessionLimit,
  registerKeySession,
  isSessionRegisteredForKey,
} from "@omniroute/open-sse/services/sessionManager.ts";
import { startQuotaMonitor } from "@omniroute/open-sse/services/quotaMonitor.ts";
import { isFallbackDecision } from "@omniroute/open-sse/services/emergencyFallback.ts";
import {
  registerCodexConnection,
  registerCodexQuotaFetcher,
} from "@omniroute/open-sse/services/codexQuotaFetcher.ts";
import { registerBailianCodingPlanQuotaFetcher } from "@omniroute/open-sse/services/bailianQuotaFetcher.ts";
import { registerQwenTokenPlanQuotaFetcher } from "@omniroute/open-sse/services/qwenTokenPlanQuotaFetcher.ts";
import { registerCrofUsageFetcher } from "@omniroute/open-sse/services/crofUsageFetcher.ts";
import { registerDeepseekQuotaFetcher } from "@omniroute/open-sse/services/deepseekQuotaFetcher.ts";
import {
  registerMoonshotQuotaFetcher,
  registerMoonshotFetchersForNodes,
} from "@omniroute/open-sse/services/moonshotQuotaFetcher.ts";
import { registerOpenrouterQuotaFetcher } from "@omniroute/open-sse/services/openrouterQuotaFetcher.ts";
import { registerOpencodeQuotaFetcher } from "@omniroute/open-sse/services/opencodeQuotaFetcher.ts";
import { registerGrokWebQuotaFetcher } from "@omniroute/open-sse/services/grokQuotaFetcher.ts";
import { registerGenericQuotaFetchers } from "@omniroute/open-sse/services/genericQuotaFetcher.ts";
import { registerQuotaTrackersBatch } from "@omniroute/open-sse/services/quotaTrackersBatch.ts";
import {
  describeCooldownRetryDecline,
  disableCooldownAwareRetry,
  getCooldownAwareRetryDecision,
  resolveCooldownAwareRetrySettings,
  waitForCooldownAwareRetry,
} from "../services/cooldownAwareRetry";
import {
  shouldRetrySameAccountTransport,
  sameAccountTransportRetryDelayMs,
} from "../services/sameAccountTransportRetry";
import { runWithConnectionSlot } from "../utils/backpressure";
import {
  buildManagedLeaseErrorResponse,
  buildManagedLeaseSelectionErrorResponse,
  credentialLease,
  isExclusiveLeaseManagedKey,
  LeaseContextError,
  parseManagedLeaseRequestContext,
  validateExclusiveLeaseKeyConfiguration,
  type ManagedLeaseDispatchContext,
} from "../services/leaseContext";
import {
  resolveConnectionRestrictions,
  resolveScopedConnectionRestrictions,
} from "../services/connectionRestrictions.ts";
import { resolveAntigravityClientEffortRoute } from "../services/antigravityClientEffortRouting.ts";

registerCodexQuotaFetcher();
registerQuotaTrackersBatch();
// Register Bailian Coding Plan quota fetcher at module load (once per server start).
// This hooks into the quotaPreflight + quotaMonitor systems so that combos
// can proactively switch accounts before quota is exhausted.
registerBailianCodingPlanQuotaFetcher();

// Register the Qwen Cloud / Model Studio personal Token Plan fetcher (#9603).
// Cookie-authenticated console gateway — 5-hour + weekly sliding windows.
// Runs before registerGenericQuotaFetchers so the bespoke fetcher wins.
registerQwenTokenPlanQuotaFetcher();

// Register CrofAI usage fetcher (subscription requests + credits balance).
// Surfaces usable_requests + credits in the monitor and only blocks (preflight
// opt-in) when the active bucket reaches zero.
registerCrofUsageFetcher();
// Register DeepSeek balance quota fetcher.
// Hooks into quotaPreflight + quotaMonitor so combos can switch accounts before balance is exhausted.
registerDeepseekQuotaFetcher();
registerMoonshotQuotaFetcher();
void import("@/lib/db/providers")
  .then(({ getProviderNodes }) => getProviderNodes())
  .then((nodes) => {
    registerMoonshotFetchersForNodes(
      (Array.isArray(nodes) ? nodes : []).map((node) => ({
        id: typeof node.id === "string" ? node.id : null,
        prefix: typeof node.prefix === "string" ? node.prefix : null,
        baseUrl: typeof node.baseUrl === "string" ? node.baseUrl : null,
      }))
    );
  })
  .catch((error) => {
    console.warn("[STARTUP] Moonshot custom-node fetcher scan skipped:", error);
  });
registerOpenrouterQuotaFetcher();

// Register OpenCode quota fetcher (opencode-go / opencode / opencode-zen).
// Surfaces the $12/5h, $30/wk, $60/mo windows in the limits page and enables
// quota-aware preflight switching between connections. (#2852)
registerOpencodeQuotaFetcher();

// Register Grok Web quota fetcher.
// Reads account-level OIDC tokens from ~/.grok/auth.json (the local Grok CLI
// login) to surface the weekly credit-usage percentage in the dashboard.
// This runs before registerGenericQuotaFetchers so the bespoke fetcher takes
// precedence over the generic path (which can't resolve grok OIDC auth from
// cookie-based connections).
registerGrokWebQuotaFetcher();

// Register the generic quota fetcher for every other provider that has a
// usage implementation in usage.ts but no bespoke preflight fetcher. This is
// what lets the per-window cutoff modal in Dashboard › Limits actually
// enforce thresholds for Claude / GLM / Cursor / etc., not just Codex.
registerGenericQuotaFetchers();
let combosCachePromise: Promise<ComboLike[]> | null = null;
let combosCacheTs = 0;
let combosCacheVersionSnapshot = -1;
const COMBOS_CACHE_TTL_MS = 10_000;
const DEFER_METERED_BUDGET = { meteredBudget: "defer-to-candidate" } as const;

async function getCombosCachedForChat(): Promise<ComboLike[]> {
  const now = Date.now();
  // Explicit non-null check: we intentionally cache and return the Promise
  // itself (to dedupe concurrent callers), so this is not a forgotten await.
  // The version check makes combo edits (create/update/delete/reorder) take
  // effect immediately instead of after the 10s TTL — otherwise a removed
  // target/model could keep being served as a "phantom" for up to 10s (#3147).
  if (
    combosCachePromise !== null &&
    now - combosCacheTs < COMBOS_CACHE_TTL_MS &&
    combosCacheVersionSnapshot === getCombosCacheVersion()
  ) {
    return combosCachePromise;
  }

  combosCacheTs = now;
  combosCacheVersionSnapshot = getCombosCacheVersion();
  combosCachePromise = getCombos().catch(() => []) as Promise<ComboLike[]>;
  return combosCachePromise;
}

const managedComboRejection = () =>
  buildManagedLeaseErrorResponse(
    new LeaseContextError(
      409,
      "LEASE_UNSUPPORTED_ROUTE",
      "Managed leases do not support this route"
    )
  );

const comboPromoteDeps = { updateCombo, info: log.info, warn: log.warn };

// The provider breaker lives in the process-wide registry and getCircuitBreaker() replaces its
// callbacks on every call. A callback created inside the request handler shares that handler's
// V8 context, so the breaker kept the last request's whole scope alive — its body included: a
// 100k-token /v1/messages body survived forced GC through `onStateChange` (JON-562). The
// callbacks the breaker stores therefore never close over request state.
function breakerCountsAsFailure(error: unknown): boolean {
  return !isLocalStreamLifecycleError(error);
}

/** The trusted live combo test's agent guard exemption, also when a safety-net redirect carries it. */
function hasAgentGuardLiveTestExemption(options: {
  forceLiveComboTest?: boolean;
  agentGuardTrustedLiveTest?: boolean;
}): boolean {
  return options.forceLiveComboTest === true || options.agentGuardTrustedLiveTest === true;
}

/** The credential-selection flags a combo target may carry. */
type ComboTargetSelectionFlags = {
  allowRateLimitedConnection?: boolean;
  allowModelLockedConnection?: boolean;
};

/** The combo target fields the availability check reads. */
type ComboAvailabilityTarget = {
  allowRateLimitedConnection?: boolean;
  ignoreCachedQuotaExhaustion?: boolean;
  connectionId?: string | null;
  expandedConnection?: boolean;
  pinnedSessionAdmission?: boolean;
  stickyConnection?: boolean;
  stickyPreferredConnectionId?: string | null;
  allowedConnectionIds?: string[] | null;
  executionKey?: string | null;
  providerId?: string | null;
  trafficType?: "production" | "shadow";
};

/**
 * Credential-selection allowances a combo target may carry: a transiently
 * rate-limited provider, and the last target's same-model retry past the model
 * lock its own first failure created.
 */
function comboTargetSelectionAllowances(target: ComboTargetSelectionFlags) {
  return {
    ...(target.allowRateLimitedConnection ? { allowRateLimitedConnections: true } : {}),
    ...(target.allowModelLockedConnection ? { allowModelLockedConnections: true } : {}),
  };
}

/** A combo target's traffic type: shadow targets meet the agent guard without recording state. */
function trafficTypeOf(target: { trafficType?: "production" | "shadow" } | undefined) {
  return target?.trafficType;
}

/** A combo target's selection flags as the booleans handleSingleModelChat takes. */
function comboTargetSelectionOptions(target?: ComboTargetSelectionFlags) {
  return {
    allowRateLimitedConnection: target?.allowRateLimitedConnection === true,
    allowModelLockedConnection: target?.allowModelLockedConnection === true,
  };
}

/** The combo's bounded cached-quota recovery flag as a credential-selection option. */
function cachedQuotaRecoveryOption(target?: { ignoreCachedQuotaExhaustion?: boolean }) {
  return target?.ignoreCachedQuotaExhaustion ? { ignoreCachedQuotaExhaustion: true } : {};
}

function logBreakerStateChange(name: string, from: string, to: string): void {
  log.info("CIRCUIT", `${name}: ${from} → ${to}`);
}

export { shouldTripProviderBreakerForResult } from "./chatPredicates";
export { normalizeChatPrompt } from "./chat/normalizeChatPrompt.ts";

async function handleChatImplementation(...args: Parameters<typeof handleAdmittedChat>) {
  const [request, , , , , signal = request?.signal ?? null] = args;
  const peerRejection = rejectPeerRequest(request?.headers, log.warn, errorResponse);
  if (peerRejection) return peerRejection;

  return runWithConnectionSlot(signal, () => handleAdmittedChat(...args), log);
}

async function handleAdmittedChat(
  request: any,
  clientRawRequest: any = null,
  preParsedBody: any = null,
  correlationId: string | undefined,
  admissionContext: chatAdmission.ChatAdmissionContext,
  signal: AbortSignal | null = request?.signal ?? null // #15010 deadline-aware lifecycle signal
) {
  // Pipeline: Start request telemetry
  const reqId = correlationId || generateRequestId();
  const telemetry = new RequestTelemetry(reqId);

  let body;
  try {
    telemetry.startPhase("parse");
    body = await resolveChatRequestBody(request, preParsedBody);
    telemetry.endPhase();
  } catch {
    log.warn("CHAT", "Invalid JSON body");
    return logHandlerRejection(errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid JSON body"), {
      path: new URL(request.url).pathname,
      model: "-",
      requestBody: null,
      apiKeyId: null,
      apiKeyName: null,
      correlationId: reqId,
    });
  }

  if ((body = rejectPayload(body, request, reqId)) instanceof Response) return body;
  // Only the server's policy resolver may attach execution directives or route traces.
  // Discard lookalike JSON fields supplied by callers before evaluating any rule.
  body = discardServerOnlyBodyFields(body);
  const codexRequestTrace = projectCodexRequestTraceMetadata(body, request.headers);
  if (codexRequestTrace) {
    log.info(
      "CODEX_REQUEST_TRACE",
      `phase=received request=${reqId} kind=${codexRequestTrace.requestKind} thread=${codexRequestTrace.threadTag} turn=${codexRequestTrace.turnTag} session=${codexRequestTrace.sessionTag ?? "none"} tools=${codexRequestTrace.toolCount} strict_json=${codexRequestTrace.strictJson}`
    );
  }
  // Kilo's AI SDK sends `promptCacheKey`; every reader below looks for `prompt_cache_key`.
  body = normalizePromptCacheKeyAlias(body);

  const url = new URL(request.url);
  if (isOllamaChatEndpoint(url.pathname)) {
    body = translateOllamaChatRequest(body as Record<string, unknown>);
  }

  if ("prompt" in body && /\/chat\/completions\/?$/i.test(new URL(request.url).pathname)) {
    const normalized = normalizeChatPrompt(body);
    if (normalized instanceof Response) {
      return logHandlerRejection(normalized, {
        path: new URL(request.url).pathname,
        model: typeof body?.model === "string" && body.model ? body.model : "-",
        requestBody: body,
        apiKeyId: null,
        apiKeyName: null,
        correlationId: reqId,
      });
    }
    body = normalized;
  }

  const sourceFormat = detectFormatFromUrl(body, request.url);

  // Early guard: an invalid `messages` field is rejected here with a clear
  // OmniRoute-level 400 before any routing or upstream call (#5110, #6402).
  // Without this guard, schema-invalid bodies fell through to model resolution
  // and surfaced as a misleading 404 `model_not_found` from chatHelpers.ts (#6402).
  // Cases covered:
  //   - present-but-non-array (null, number, string, object) → 400 (#6402)
  //   - empty array → 400 ("at least one message is required") (#5110)
  //   - missing entirely, when the Responses-API `input` discriminator is also
  //     absent → 400 (#6402). Responses-API requests use `input` (not `messages`),
  //     and Antigravity requests use a cloudcode `request` envelope.
  const msgBody = body as { messages?: unknown; input?: unknown };
  if ("messages" in msgBody && !Array.isArray(msgBody.messages)) {
    log.warn("CHAT", "Rejecting request with non-array messages");
    return logHandlerRejection(errorResponse(HTTP_STATUS.BAD_REQUEST, "messages: Expected array"), {
      path: new URL(request.url).pathname,
      model: typeof body?.model === "string" && body.model ? body.model : "-",
      requestBody: body ?? null,
      apiKeyId: null,
      apiKeyName: null,
      correlationId: reqId,
    });
  }
  if (Array.isArray(msgBody.messages) && msgBody.messages.length === 0) {
    log.warn("CHAT", "Rejecting request with empty messages array");
    return logHandlerRejection(
      errorResponse(HTTP_STATUS.BAD_REQUEST, "messages: at least one message is required"),
      {
        path: new URL(request.url).pathname,
        model: typeof body?.model === "string" && body.model ? body.model : "-",
        requestBody: body ?? null,
        apiKeyId: null,
        apiKeyName: null,
        correlationId: reqId,
      }
    );
  }
  // Reject non-object entries before they reach code that reads `msg.role` /
  // `msg.content` off them (crash-then-500 in translators — #12643). The
  // route schema accepts `z.array(z.unknown())`, so `[null]` gets this far.
  if (
    Array.isArray(msgBody.messages) &&
    msgBody.messages.some((m) => m === null || typeof m !== "object" || Array.isArray(m))
  ) {
    log.warn("CHAT", "Rejecting request with non-object message entries");
    return logHandlerRejection(
      errorResponse(HTTP_STATUS.BAD_REQUEST, "messages: Expected array of objects"),
      {
        path: new URL(request.url).pathname,
        model: typeof body?.model === "string" && body.model ? body.model : "-",
        requestBody: body ?? null,
        apiKeyId: null,
        apiKeyName: null,
        correlationId: reqId,
      }
    );
  }
  if (!("messages" in msgBody) && !("input" in msgBody) && sourceFormat !== "antigravity") {
    log.warn("CHAT", "Rejecting request with missing messages");
    return logHandlerRejection(
      errorResponse(HTTP_STATUS.BAD_REQUEST, "messages: Expected array, received undefined"),
      {
        path: new URL(request.url).pathname,
        model: typeof body?.model === "string" && body.model ? body.model : "-",
        requestBody: body ?? null,
        apiKeyId: null,
        apiKeyName: null,
        correlationId: reqId,
      }
    );
  }

  // Opt-in prompt templates (OMNIROUTE_PROMPT_TEMPLATES=1): expand `template://slug` messages.
  const templated = expandChatPromptTemplates(body);
  if (templated instanceof Response) return templated;
  body = templated;

  // Reject non-string `model` before it reaches downstream code that calls
  // `.toLowerCase()` / `.split()` / `.startsWith()` on it (crash-then-500 with an
  // empty body, escaping the error sanitizer — #6407). An explicit `null`/`undefined`
  // stays permitted here because the existing `Missing model` guard below returns a
  // clean 400 for those; anything else that is not a string is a client type error.
  const rawModel = (body as { model?: unknown }).model;
  if (rawModel !== undefined && rawModel !== null && typeof rawModel !== "string") {
    log.warn("CHAT", `Rejecting non-string model (typeof=${typeof rawModel})`);
    return logHandlerRejection(
      errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `model: Expected string, received ${Array.isArray(rawModel) ? "array" : typeof rawModel}`
      ),
      {
        path: new URL(request.url).pathname,
        model: "-",
        requestBody: body ?? null,
        apiKeyId: null,
        apiKeyName: null,
        correlationId: reqId,
      }
    );
  }

  // Early schema validation for scalar params BEFORE provider/model resolution (#6412).
  // Previously, a bad `temperature: "not-a-number"` on an unknown provider returned
  // 404 "model_not_found" — hiding the real schema error. Validate the param shape
  // first so the client gets a 400 with the field name. Kept narrow to widely-supported
  // OpenAI-spec params (temperature 0..2, top_p 0..1, max_tokens int >=1) so we don't
  // reject legitimate provider-specific fields.
  {
    const b = body as {
      temperature?: unknown;
      top_p?: unknown;
      max_tokens?: unknown;
      n?: unknown;
    };
    const badParam = (name: string, msg: string) =>
      errorResponse(HTTP_STATUS.BAD_REQUEST, `${name}: ${msg}`);
    if (b.temperature !== undefined) {
      if (typeof b.temperature !== "number" || Number.isNaN(b.temperature)) {
        return badParam("temperature", "must be a number");
      }
      if (b.temperature < 0 || b.temperature > 2) {
        return badParam("temperature", "must be between 0 and 2");
      }
    }
    if (b.top_p !== undefined) {
      if (typeof b.top_p !== "number" || Number.isNaN(b.top_p)) {
        return badParam("top_p", "must be a number");
      }
      if (b.top_p < 0 || b.top_p > 1) {
        return badParam("top_p", "must be between 0 and 1");
      }
    }
    if (b.max_tokens !== undefined) {
      if (typeof b.max_tokens !== "number" || !Number.isInteger(b.max_tokens) || b.max_tokens < 1) {
        return badParam("max_tokens", "must be a positive integer");
      }
    }
    if (b.n !== undefined) {
      if (typeof b.n !== "number" || !Number.isInteger(b.n) || b.n < 1) {
        return badParam("n", "must be a positive integer");
      }
    }
  }

  const deferredClientRawBody = chatAdmission.captureDeferredClientRawBody(body);

  // T01 — Accept-header streaming opt-in (#302 / #5305). A bare `Accept:
  // text/event-stream` with `stream` omitted opts a curl/httpx-style client into
  // SSE; a client that ALSO lists application/json (OpenAI / Vercel AI SDK
  // non-stream signature) does NOT — it expects a JSON object. An explicit body
  // `stream` value (true or false) always wins. See acceptHeaderForcesStream.
  const acceptHeader = request.headers.get("accept") || "";
  if (acceptHeaderForcesStream(acceptHeader, body.stream)) {
    body = { ...body, stream: true };
    log.debug(
      "STREAM",
      "Accept: text/event-stream header → overriding stream=true (body had no stream field)"
    );
  }

  // No-thinking gateway alias (Fase 8.1): `no-think/<provider>/<model>`
  // resolves back to the real model with reasoning suppressed in place, before any
  // model resolution / combo routing sees it. Claude/Messages path forces
  // `thinking:{type:"disabled"}`. The OpenAI path sets `reasoning_effort:"none"`
  // and removes the client `thinking` and `reasoning` fields.
  const noThinking = applyNoThinkingAlias(body, {
    claudeFormat: url.pathname.includes("/messages"),
  });
  if (noThinking.applied) {
    log.debug("NO_THINKING", `Resolved no-thinking alias → ${noThinking.realModel}`);
  }

  // X-Route-Model header overrides body.model for routing purposes, and a per-key
  // enforced model overrides both (see resolveRoutingModel). The resolved model
  // still passes through enforceApiKeyPolicy below, so it cannot bypass per-key
  // allowlists or budgets.
  let modelStr = resolveRoutingModel(request, body, await resolveApiKeyForcedModel(request, log));
  if (typeof modelStr === "string") {
    // Preserve literal combo names such as "Claude [1m]". Context tags are
    // stripped only when the exact request does not identify a combo.
    const exactCombo = await getCombo(modelStr);
    if (!exactCombo) {
      modelStr = stripContextWindowSuffix(modelStr) || modelStr;
      if (body?.model !== modelStr) {
        body = { ...body, model: modelStr };
      }
    }
  }

  // cc discovery alias (`claude/<provider>/<model>`, `claude/combo/<name>`):
  // resolve back to the real id before any combo lookup / resolveModelOrError()
  // sees it — see resolveCcDiscoveryAliasStrip. A genuine claude/ model id (the
  // real Claude OAuth provider namespace) is always left untouched.
  const ccAliasStrip = await resolveCcDiscoveryAliasStrip(modelStr);
  if (ccAliasStrip.stripped) {
    log.debug("CC_DISCOVERY", `Resolved cc discovery alias: ${modelStr} → ${ccAliasStrip.model}`);
    modelStr = ccAliasStrip.model;
  }

  // Freeze the client-facing model and reasoning intent before automatic routers
  // mutate the working request. Reasoning policies always match this stable input.
  const reasoningIntent = extractReasoningIntent(modelStr, body);

  // Fold canonical and OpenRouter-style controls onto the common effort carriers only
  // after routing captures the raw intent. This keeps a Codex model suffix stronger than
  // the fallback `reasoning.enabled:false`, matching the Codex executor's precedence.
  body = normalizeReasoningRequest(body);

  // Align body.model with the routing model immediately (see applyRoutingModelAlignment).
  body = RoutingModelOps.align(body, modelStr, log);

  // Count messages (support both messages[] and input[] formats)
  const msgCount = body.messages?.length || body.input?.length || 0;
  const toolCount = body.tools?.length || 0;
  const effort = body.reasoning_effort || body.reasoning?.effort || null;
  log.request(
    "POST",
    `${url.pathname} | ${modelStr} | ${msgCount} msgs${toolCount ? ` | ${toolCount} tools` : ""}${effort ? ` | effort=${effort}` : ""}`
  );

  // Log only that an API key was provided — never the key itself, not even a
  // masked prefix/last4. These debug lines get copied verbatim into bug reports
  // and support tickets, so any key fragment is sensitive.
  const authHeader = request.headers.get("Authorization");
  const resolvedClientKey = await resolveClientApiKey(request);
  if (resolvedClientKey.rejection) return resolvedClientKey.rejection;
  // Reassigned below once policy resolves the effective (e.g. SSO shadow) key.
  let apiKey = resolvedClientKey.apiKey;
  if (authHeader && apiKey) {
    log.debug("AUTH", "API key provided");
  } else {
    log.debug("AUTH", "No API key provided (local mode)");
  }

  const internalUsageCommandResponse = await handleInternalUsageCommand(request, body);
  if (internalUsageCommandResponse) {
    recordTelemetry(telemetry);
    return internalUsageCommandResponse;
  }

  const isComboLiveTest = trustedInternalTestMark(request.headers) === "combo-health-check";
  // Every automated probe, a live test or an assessment, is gated against leaving a conversation
  // on a signed-in account; only the live test also bypasses breakers, cooldowns and quota policy.
  // That bypass needs this process's token; the assessment mark only makes its own request
  // stricter, so it is read as sent (assessment probes do not always reach the stamped listener).
  const isAutomatedProbe =
    isComboLiveTest || request.headers?.get?.("x-internal-test") === ASSESSMENT_PROBE_MARK;

  if (!modelStr) {
    log.warn("CHAT", "Missing model");
    return logHandlerRejection(errorResponse(HTTP_STATUS.BAD_REQUEST, "Missing model"), {
      path: new URL(request.url).pathname,
      model: "-",
      requestBody: body ?? null,
      apiKeyId: null,
      apiKeyName: null,
      correlationId: reqId,
    });
  }

  const specialtyPathname = new URL(request.url).pathname;
  const specialtyRejection = await getSpecialtyOnlyChatRejection(modelStr, specialtyPathname);
  if (specialtyRejection) {
    log.warn("CHAT", specialtyRejection.logMessage);
    return logHandlerRejection(
      errorResponse(HTTP_STATUS.BAD_REQUEST, specialtyRejection.errorMessage),
      {
        path: specialtyPathname,
        model: modelStr,
        requestBody: body ?? null,
        apiKeyId: null,
        apiKeyName: null,
        correlationId: reqId,
      }
    );
  }

  // A trusted endpoint-tag mismatch is a local client error, not a provider or
  // connection health failure. Exact combo names are exempt in the resolver.
  const endpointMismatch = await getChatEndpointMismatch(modelStr);
  if (endpointMismatch) {
    return logHandlerRejection(errorResponse(HTTP_STATUS.BAD_REQUEST, endpointMismatch), {
      path: new URL(request.url).pathname,
      model: modelStr,
      requestBody: body ?? null,
      apiKeyId: null,
      apiKeyName: null,
      correlationId: reqId,
    });
  }

  // T04: client-provided external session header has priority over generated fingerprint.
  const externalSessionId = extractExternalSessionId(request.headers);
  const sessionId = externalSessionId || generateStableSessionId(body);
  const unscopedSessionAffinityKey = extractSessionAffinityKey(body, request.headers) || sessionId;
  const requestedConnectionId = request.headers.get("x-omniroute-connection")?.trim() || null;
  if (sessionId) {
    touchSession(sessionId);
  }

  // Pipeline: API key policy enforcement (model restrictions + budget limits)
  telemetry.startPhase("policy");
  const tierModifier = parseModelServiceTier(modelStr);
  const policyModel = tierModifier && !(await getCombo(modelStr)) ? tierModifier.model : modelStr;
  const policy = await enforceApiKeyPolicy(request, policyModel, {
    ...DEFER_METERED_BUDGET,
    reserveKeyQuota: true,
    // The router resolves combos (glob mappings included) and the resolved models
    // are checked again before dispatch.
    comboRouting: "full",
  });
  if (policy.keyQuotaReservation) {
    admissionContext.holdKeyQuota(policy.keyQuotaReservation);
    if (policy.apiKeyInfo) bindKeyQuotaReservation(policy.apiKeyInfo, policy.keyQuotaReservation);
  }
  if (policy.rejection) {
    log.warn(
      "POLICY",
      `API key policy rejected: ${modelStr} (key=${policy.apiKeyInfo?.id || "unknown"})`
    );
    return logHandlerRejection(policy.rejection, {
      path: new URL(request.url).pathname,
      model: modelStr,
      requestBody: body ?? null,
      apiKeyId: policy.apiKeyInfo?.id ?? null,
      apiKeyName: policy.apiKeyInfo?.name ?? null,
      correlationId: reqId,
    });
  }
  const apiKeyInfo = policy.apiKeyInfo;
  // Two API keys can send the same session value (a shared header, or the same first message).
  // Scope the pin to the calling key so one key never reuses or replaces another key's pin.
  // Requests without an API key keep the plain key.
  const sessionAffinityKey =
    unscopedSessionAffinityKey && apiKeyInfo?.id
      ? `${unscopedSessionAffinityKey}#${apiKeyInfo.id}`
      : unscopedSessionAffinityKey;
  // Policy resolves the effective credential: for an OIDC bearer this is the
  // shadow-key secret, not the raw JWT that resolveClientApiKey() returned.
  // Downstream per-target authorization must evaluate the shadow key's groups.
  apiKey = policy.apiKey ?? apiKey;
  let managedLease: ManagedLeaseDispatchContext | null = null;
  if (isExclusiveLeaseManagedKey(apiKeyInfo)) {
    try {
      validateExclusiveLeaseKeyConfiguration(apiKeyInfo);
      managedLease = {
        apiKeyId: apiKeyInfo!.id,
        context: parseManagedLeaseRequestContext(request.headers),
      };
    } catch (error) {
      if (error instanceof LeaseContextError) return buildManagedLeaseErrorResponse(error);
      throw error;
    }
  }
  const bypassProviderQuotaPolicy = hasProviderQuotaBypassScope(apiKeyInfo?.scopes);
  telemetry.endPhase();

  // OmniRoute-native `previous_response_id` continuation: reconstruct the
  // full input server-side before ANY downstream validation/translation
  // sees this request, so everything after this point (message-shape
  // guards, token-budget checks, provider translation) treats it exactly
  // like an ordinary full-history request. This works regardless of
  // whether the eventually-selected upstream provider itself understands
  // Responses-API state -- OmniRoute always forwards the full reconstructed
  // history upstream, exactly as it does today for a non-continued request.
  // Client<->OmniRoute traffic shrinks to the new delta; OmniRoute<->
  // provider traffic is unchanged. See src/lib/db/responsesContinuationStore.ts.
  //
  // Skipped entirely when the operator has set responsesPreviousResponseIdMode
  // to "preserve": that mode is the explicit, connection-independent contract
  // for "never touch previous_response_id, let the upstream resolve it
  // natively" (see applyResponsesPreviousResponseIdPolicy in chatCore.ts,
  // which enforces it per-target once a connection is selected). Codex's own
  // executor relies on an untouched previous_response_id to delegate history
  // resolution upstream (stripOrphanedCodexFunctionCallOutputs in codex.ts);
  // reconstructing and deleting the field here would make that downstream
  // "preserve" enforcement a no-op since the field would already be gone.
  const settingsForContinuation = await getCachedSettings().catch(
    () => ({}) as Record<string, unknown>
  );
  const previousResponseIdMode = normalizeResponsesPreviousResponseIdMode(
    (settingsForContinuation as { responsesPreviousResponseIdMode?: unknown })
      .responsesPreviousResponseIdMode
  );
  if (
    previousResponseIdMode !== "preserve" &&
    !isChatGptWebCodexModel(modelStr) &&
    sourceFormat === FORMATS.OPENAI_RESPONSES &&
    typeof (body as { previous_response_id?: unknown }).previous_response_id === "string"
  ) {
    const previousResponseId = (body as { previous_response_id: string }).previous_response_id;
    const detailedLoggingEnabled = await isDetailedLoggingEnabled();
    // The own store (RESPONSES_CONTINUATION_STORE_ENABLED) works with call logging off; the
    // call-log artifact stays the fallback, exactly as before.
    const stored =
      resolveContinuation(previousResponseId, apiKeyInfo?.id ?? null) ??
      (detailedLoggingEnabled
        ? resolvePreviousResponseState(previousResponseId, apiKeyInfo?.id ?? null)
        : null);
    // resume flag for the attempt store in handleChatCore (best-effort).
    if (!stored) {
      // The id may live upstream: keep it for a connection that stores Responses state, and fail
      // only when no such connection can be selected (checked per target at selection).
      if (!(await listStoreEnabledConnectionIds(null, apiKeyInfo?.allowedConnections)).length) {
        return previousResponseNotFoundRejection({
          path: new URL(request.url).pathname,
          model: modelStr,
          requestBody: body ?? null,
          apiKeyId: apiKeyInfo?.id ?? null,
          apiKeyName: apiKeyInfo?.name ?? null,
          correlationId: reqId,
        });
      }
      body = { ...body, [PREVIOUS_RESPONSE_PASSTHROUGH_FIELD]: true };
    } else {
      const deltaInput = Array.isArray((body as { input?: unknown }).input)
        ? (body as { input: unknown[] }).input
        : [];
      body = { ...body, input: withStoredHistory(deltaInput, stored) };
      delete (body as { previous_response_id?: unknown }).previous_response_id;
      // resume flag for the attempt store in handleChatCore (inherited downstream via body).
      (body as { _omniroutePreviousResponseResumed?: boolean })._omniroutePreviousResponseResumed =
        true;
    }
  }

  // Opt-in (RESPONSES_ITEM_REFERENCE_RESOLVE): expand item_reference input items to the output
  // items this API key was served before. Unknown ids stay and are dropped later, as before.
  // Skipped in "preserve" mode, like the continuation above: the upstream resolves them itself.
  if (
    previousResponseIdMode !== "preserve" &&
    sourceFormat === FORMATS.OPENAI_RESPONSES &&
    Array.isArray((body as { input?: unknown }).input)
  ) {
    const referenced = resolveItemReferences((body as { input: unknown[] }).input, apiKeyInfo?.id);
    if (referenced.resolved + referenced.unresolved > 0) {
      body = { ...body, input: referenced.input };
      log.info(
        "CHAT",
        `item_reference: ${referenced.resolved} expanded, ${referenced.unresolved} not found (dropped)`
      );
    }
  }

  // KEA-9162: a verified self-hop already passed the outer admission; skip the pressure fuse.
  const internalSelfHop = isInternalAdmissionBypass(request);
  const admissionRejection = await admissionContext.acquire(
    apiKeyInfo?.id,
    { signal, internalSelfHop, requestPriority: resolveRequestPriorityClass(request) },
    body
  );
  if (admissionRejection) {
    void logAdmissionRejection(admissionRejection, {
      path: new URL(request.url).pathname,
      model: typeof body?.model === "string" && body.model ? body.model : "-",
      requestBody: body ?? null,
      apiKeyId: apiKeyInfo?.id ?? null,
      apiKeyName: apiKeyInfo?.name ?? null,
      correlationId: reqId,
    });
    return admissionRejection;
  }
  clientRawRequest = chatAdmission.resolveClientRawAfterAdmission(clientRawRequest, () =>
    deferredClientRawBody.withClientBody((b) => buildClientRawRequest(request, b, signal))
  );
  // Sibling of clientRawRequest.body, not a replacement: .body stays the raw
  // pre-reconstruction client bytes (see captureDeferredClientRawBody), while
  // this is the `input` actually dispatched with -- after the
  // previous_response_id reconstruction above ran, when it applies. A future
  // continuation lookup against THIS response must resolve from this field,
  // not the raw one. See the logClientRawRequest doc comment in requestLogger.ts.
  if (clientRawRequest && Array.isArray((body as { input?: unknown }).input)) {
    (clientRawRequest as { effectiveInput?: unknown }).effectiveInput = (
      body as { input: unknown[] }
    ).input;
  }

  // Guardrail pre-call pipeline — prompt injection, PII masking, and future custom rules.
  telemetry.startPhase("validate");
  const preCallGuardrails = await guardrailRegistry.runPreCallHooks(body, {
    apiKeyInfo: apiKeyInfo as any,
    disabledGuardrails: resolveDisabledGuardrails({
      apiKeyInfo: (apiKeyInfo ?? null) as any,
      body,
      headers: request.headers,
    }),
    endpoint: new URL(request.url).pathname,
    headers: request.headers,
    log,
    method: request.method,
    model: modelStr,
    signal,
    stream: body?.stream === true,
    tokenVault: getActiveRequestTokenVault() ?? null,
  });
  if (preCallGuardrails.blocked) {
    log.warn("GUARDRAIL", "Request blocked during pre-call guardrails", {
      guardrail: preCallGuardrails.guardrail,
      message: preCallGuardrails.message,
    });
    return logHandlerRejection(
      errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        preCallGuardrails.message || "Request rejected: suspicious content detected"
      ),
      {
        path: new URL(request.url).pathname,
        model: modelStr,
        requestBody: body ?? null,
        apiKeyId: apiKeyInfo?.id ?? null,
        apiKeyName: apiKeyInfo?.name ?? null,
        correlationId: reqId,
      }
    );
  }
  // Snapshot model BEFORE the guardrail payload (see reconcileGuardrailReroute).
  const modelBeforeGuardrails =
    typeof body?.model === "string" && body.model.length > 0 ? body.model : modelStr;
  body = preCallGuardrails.payload;
  // Opt-in (OMNIROUTE_IMAGE_NORMALIZATION=1): normalize inline vision images
  // (RGB, ≤4096 long edge, ~4MP, baseline JPEG/PNG) before any dispatch —
  // every combo target and retry sees the same normalized bytes. No-op and
  // zero cost when the env is unset. Fail-open on any per-image failure.
  {
    const visionNorm = await normalizeVisionImagesInBody(body);
    if (visionNorm.normalized > 0) {
      log.info(
        "VISION",
        `Normalized ${visionNorm.normalized} inline image(s) for upstream vision pipeline`,
        { skipped: visionNorm.skipped }
      );
    }
  }
  ({ body, modelStr } = await RoutingModelOps.reconcileGuardrailReroute({
    body,
    modelBeforeGuardrails,
    modelStr,
    apiKey,
    apiKeyId: apiKeyInfo?.id,
    isModelAllowedForKey,
    log,
  }));
  // Modality Bridge transparency (Task 9): non-null only when a pre-call bridge
  // guardrail transformed the payload (describe path) — stamped on the main
  // success exits below via withModalityBridgeHeader().
  const modalityBridgeHeader = buildModalityBridgeResponseHeaders(preCallGuardrails.results);
  const imageRouting = readImageRouting(preCallGuardrails.results);
  const { requireNativeVision } = imageRouting;
  const describeCall = describeCallLimits(internalSelfHop, requestedConnectionId);
  // #12150 P1b: video-bridge log/Memory shadow — undefined on every
  // non-video request. Threaded through handleSingleModelChat's
  // runtimeOptions -> executeChatWithBreaker -> handleChatCore.
  const videoBridgeLog = deriveVideoBridgeLog(preCallGuardrails.results, body);
  telemetry.endPhase();

  // Agentic conversation tracking (X-ConversationId): resolved once per
  // incoming HTTP request, before combo dispatch / credential retries, so
  // every attempt for this request shares the same id and the
  // agentic_conversations row is only touched once.
  const clientConversationHeader = request.headers.get("x-omniroute-session-id")?.trim() || null;
  let conversationId: string | null = null;
  try {
    ({ conversationId } = await resolveConversationId({
      body: body as Record<string, unknown>,
      model: modelStr,
      apiKeyId: apiKeyInfo?.id ?? null,
      clientSessionIdHeader: clientConversationHeader,
      clientSessionId: resolveClientSessionId(request.headers, body),
      correlationId: reqId,
    }));
  } catch (error) {
    // Best-effort tracking: a DB hiccup here must not turn an otherwise-working
    // chat request into a hard failure. Downstream conversationId consumers
    // already treat null/undefined as "untracked" (see withConversationId).
    log.warn("CHAT", "resolveConversationId failed, continuing without conversation tracking", {
      correlationId: reqId,
      error: error instanceof Error ? error.message : String(error),
    });
  }

  // T08: per-key active session limit (0 = unlimited).
  if (apiKeyInfo?.id && sessionId && !isDescribeCall(request)) {
    const maxSessions =
      typeof apiKeyInfo.maxSessions === "number" && apiKeyInfo.maxSessions > 0
        ? apiKeyInfo.maxSessions
        : 0;

    if (maxSessions > 0 && !isSessionRegisteredForKey(apiKeyInfo.id, sessionId)) {
      const sessionViolation = checkSessionLimit(apiKeyInfo.id, maxSessions);
      if (sessionViolation) {
        return withSessionHeader(
          errorResponse(HTTP_STATUS.RATE_LIMITED, sessionViolation.message),
          sessionId
        );
      }
      registerKeySession(apiKeyInfo.id, sessionId);
    }
  }

  // T09 — Pre-request Middleware Hooks
  // Execute user-defined hooks BEFORE task-aware routing and combo selection
  initPreRequestRegistry();
  const hookContext = createHookContext({
    body: body as Record<string, unknown>,
    headers: Object.fromEntries(request?.headers?.entries() || []) as Record<
      string,
      string | string[] | undefined
    >,
    model: modelStr,
    combo: undefined,
    apiKeyInfo: apiKeyInfo ? { ...apiKeyInfo } : undefined,
    log,
  });

  const { context: hookCtx, response: hookResponse } = await runHooks(hookContext);

  // Apply hook mutations
  body = hookCtx.body as any;
  ({ body, modelStr } = RoutingModelOps.reconcileModelOverride({
    body,
    modelStr,
    overrideModel: hookCtx.model,
    logTag: "Hook model override",
    log,
  }));

  // Short-circuit if a hook returned a direct response
  if (hookResponse) {
    return logHandlerRejection(errorResponse(hookResponse.status, hookResponse.body as any), {
      path: new URL(request.url).pathname,
      model: modelStr,
      requestBody: body ?? null,
      apiKeyId: apiKeyInfo?.id ?? null,
      apiKeyName: apiKeyInfo?.name ?? null,
      correlationId: reqId,
    });
  }

  // T05 — Task-Aware Smart Routing
  // Detect the semantic task type and optionally route to the optimal model
  let resolvedModelStr = modelStr;
  if (getTaskRoutingConfig().enabled && !describeCall) {
    telemetry.startPhase("task-route");
    const taskRoute = await resolveTaskAwareRoute(modelStr, body, apiKeyInfo);
    ({ modelStr: resolvedModelStr, body } = taskRoute);
    telemetry.endPhase();
  }

  // #4481 layer 2 — Web-Search Routing (CCR-style Router.webSearch): a native web_search
  // server tool + a configured `webSearchRouteModel` routes the whole request to that
  // model (some providers don't implement Anthropic's web_search_20250305 server tool).
  // Settings are read only when a web-search tool is present; the override lands before
  // auto/combo resolution and the layer-1 fallback so the target's own handling applies.
  if (hasNativeWebSearchTool(body)) {
    const wsSettings = await getCachedSettings().catch(() => ({}) as Record<string, unknown>);
    const wsRoute = resolveWebSearchRouteOverride(resolvedModelStr, body, wsSettings);
    if (wsRoute.wasRouted) {
      log.info(
        "WEBSEARCH-ROUTE",
        `web_search tool → model override: ${resolvedModelStr} → ${wsRoute.model}`
      );
      resolvedModelStr = wsRoute.model;
      body = { ...body, model: wsRoute.model };
    }
  }

  // Explicit reasoning-routing policies are the final model-routing layer before
  // combo/provider resolution. Existing behavior is untouched when no rule matches.
  let reasoningDecision: ReasoningRuleDecision | null = null;
  let requestRoutingTags: { tags: string[] } = { tags: [] };
  const reasoningRouting = await applyReasoningRouting({
    request,
    body,
    modelStr: resolvedModelStr,
    policy,
    apiKeyInfo,
    reasoningIntent,
  });
  if (reasoningRouting.response) return reasoningRouting.response;
  body = reasoningRouting.body;
  resolvedModelStr = reasoningRouting.modelStr;
  reasoningDecision = reasoningRouting.reasoningDecision;
  requestRoutingTags = reasoningRouting.requestRoutingTags;

  const autoRouting = await resolveAutoRoutingState(resolvedModelStr);
  if (autoRouting.response) return autoRouting.response;

  // Check if model is a combo (has multiple models with fallback)
  telemetry.startPhase("resolve");
  const comboRouting = await resolveChatCombo(
    request,
    apiKeyInfo,
    autoRouting,
    { ...reasoningRouting, signal, ...imageRouting, isDirect: describeCall !== null },
    reqId
  );
  if (comboRouting instanceof Response) return comboRouting;
  let { combo } = comboRouting;
  if (combo) {
    const { comboPolicyName, isVirtualAutoCombo } = comboRouting;
    if (reasoningDecision) {
      const filtered = filterReasoningCombo(combo, reasoningDecision);
      if (filtered instanceof Response) return filtered;
      combo = filtered;
    }
    const [settings, allCombos] = await Promise.all([
      getCachedSettings().catch(() => ({})),
      getCombosCachedForChat(),
    ]);
    if (managedLease && isManagedComboUnsupported(combo, settings, allCombos))
      return managedComboRejection();
    // A configured fusion judge the agent guard refuses fails before the panel fans out.
    const judgeRefusal = agentGuardFusionJudgeRefusal({
      request,
      combo,
      settings,
      apiKeyInfo,
      sourceFormat,
      trustedLiveTest: isComboLiveTest,
    });
    if (judgeRefusal) return judgeRefusal;
    log.info(
      "CHAT",
      `Combo "${modelStr}" [${combo.strategy || "priority"}] with ${combo.models.length} models`
    );

    // Pre-check function used by combo routing. A live-test marker may skip
    // availability only after target authorization succeeds.
    const comboPreselectedCredentials = new Map<string, any>();
    let pinnedSessionAdmissionBlocked = false;
    const notePinnedSessionAdmissionBlocked = () => {
      pinnedSessionAdmissionBlocked = true;
    };
    const foregroundDispatches: Array<{ upstreamDispatchedAt?: number | null }> = [];
    const trackComboDispatch = (sink: { upstreamDispatchedAt?: number | null }) => {
      foregroundDispatches.push(sink);
    };
    const availabilityForTarget = (modelString: string) =>
      modelAvailabilitySelectionOptions(
        new URL(request.url).pathname,
        modelString,
        isAutomatedProbe
      );
    const affinityTtlMs = resolveSessionAffinityTtlMs(
      "",
      {},
      (settings || {}) as AffinityPinSettings
    );
    const affinityBindingPending = Boolean(sessionAffinityKey && affinityTtlMs > 0);
    const { evaluateComboCredentials, takeComboPreselectedCredentials } =
      createComboCredentialPreflight(
        comboPreselectedCredentials,
        affinityBindingPending,
        notePinnedSessionAdmissionBlocked
      );
    // An owned Muse session continues on its owner: not a fresh admission (#22553).
    const museAdmissionTarget = <
      T extends {
        connectionId?: string | null;
        expandedConnection?: boolean;
        pinnedSessionAdmission?: boolean;
      },
    >(
      target: T | null | undefined,
      provider: string
    ) =>
      muse.museAdmissionTarget(target, provider, {
        body: body as Record<string, unknown>,
        headers: request?.headers ?? null,
        apiKeyId: apiKeyInfo?.id ?? null,
      });
    const checkModelAvailable = async (
      modelString: string,
      target?: ComboAvailabilityTarget,
      executingCombo: ComboLike = combo
    ) => {
      const preflightDecision = await evaluateComboTargetPreflight({
        apiKey,
        apiKeyInfo,
        requestedModelStr: comboPolicyName,
        isVirtualAutoCombo,
        targetModelStr: modelString,
        isComboLiveTest,
        isModelAllowedForKey,
      });
      if (preflightDecision === "deny") return false;
      if (preflightDecision === "bypass-availability") return true;

      // Use getModelInfo to resolve custom prefixes, but prefer the combo
      // target's providerId when available — the model string's provider
      // prefix may differ from the credential provider ID (e.g. model
      // "xiaomi/mimo-v2-flash" resolves to provider "xiaomi" but the combo
      // target specifies providerId: "opengate" for credential lookup).
      const effortPlan = await resolveAntigravityClientEffortRoute(
        modelString,
        body,
        sourceFormat,
        apiKeyInfo,
        target,
        true
      );
      if (effortPlan?.kind === "error") return false;
      const antigravityEffort = effortPlan?.kind === "route" ? effortPlan : null;
      const stepProvider = comboTargetCredentialProviderId(target);
      const modelInfo = await getComboPreflightModelInfo(
        antigravityEffort?.address ?? comboModelAddress(modelString, stepProvider)
      );
      if (!modelInfo) return false;
      if (modelInfo?.errorType === "model_not_found") return "model_not_in_catalog";
      const provider = comboCheckProvider(modelString, modelInfo, stepProvider);
      // A shadow target is checked without touching the foreground request's guard state.
      const recordState = trafficTypeOf(target) !== "shadow";
      if (agentGuardRefusal({ request, provider, modelStr: modelString, apiKeyInfo, recordState }))
        return "agent_guard_refused" as const;
      const resolvedModel = modelInfo.model || modelString;
      const githubGate = await ghComboGate(comboPreselectedCredentials, provider, resolvedModel);
      if (githubGate !== null) return githubGate;
      const restrictions = await resolveScopedConnectionRestrictions(
        resolveConnectionRestrictions(apiKeyInfo, target, true),
        apiKeyInfo?.allowedQuotas,
        antigravityEffort?.connectionIds
      );
      const { allowedConnections } = restrictions;
      if (Array.isArray(allowedConnections) && allowedConnections.length === 0) {
        return false;
      }

      const creds = await getProviderCredentialsWithQuotaPreflight(
        provider,
        null,
        allowedConnections,
        resolvedModel,
        {
          ...availabilityForTarget(modelString),
          connectionRestrictionSources: restrictions.sources,
          requireToolCalling: requiresQoderHttpTransport(body),
          sessionKey: sessionAffinityKey,
          affinityReadOnly: true,
          preferredConnectionIds: apiKeyInfo?.preferredConnections ?? null,
          ...(target?.allowRateLimitedConnection ? { allowRateLimitedConnections: true } : {}),
          ...cachedQuotaRecoveryOption(target),
          ...comboTargetConnectionOptions(
            await museAdmissionTarget(
              pinnedAdmissionPreflightTarget(target, modelString, executingCombo, {
                settings,
                body,
                sessionKey: sessionAffinityKey,
                callerScope: apiKeyInfo?.id ?? null,
              }),
              provider
            )
          ),
          ...(bypassProviderQuotaPolicy ? { bypassQuotaPolicy: true } : {}),
          ...(managedLease ? { lease: credentialLease(managedLease) } : {}),
        }
      );
      return evaluateComboCredentials(creds, modelString, target, recordState);
    };

    const relayConfig =
      combo.strategy === "context-relay" ? resolveComboConfig(combo, settings) : null;
    const reasoningTransportFallback =
      combo.config?.reasoningTransportFallback === "skip" ? "skip" : "drop";
    // Per-request Auto-Combo controls (#6023 / #6024 / #6025 / #3470): steer an
    // `auto` combo on this single request without mutating its stored config.
    const perRequestAutoControls = resolveRequestAutoControls(request.headers);
    const relayOptions = {
      sessionId,
      occupancySessionKey: sessionAffinityKey,
      ...(affinityBindingPending
        ? {
            lookupSessionAffinityConnectionId: (provider: string) =>
              lookupSessionAffinityConnectionId(provider, sessionAffinityKey, affinityTtlMs),
          }
        : {}),
      apiKeyId: apiKeyInfo?.id ?? null,
      ...(combo.strategy === "context-relay" ? { config: relayConfig } : {}),
      ...(bypassProviderQuotaPolicy ? { bypassProviderQuotaPolicy: true } : {}),
      ...perRequestAutoControls,
    };
    telemetry.endPhase();

    // Context-relay keeps generation in combo.ts, but handoff injection lives here
    // because only this layer knows which connectionId was actually selected.
    const comboCompression = await resolveComboCompressionOptions(log, apiKeyInfo);
    // Accounts this combo request's per-target timeout abandoned; later targets prefer others.
    const comboStalledConnections: ComboStalledConnections = new Map();
    // Accounts the opt-in revokedCredentialFailover setting closed for this combo request.
    const revokedCredentialFailoverGuard = createRevokedCredentialFailoverGuard();
    let response = await (handleComboChat as any)({
      body,
      combo,
      ...comboCompression,
      // #10503: same request-shape facts chatCore.ts resolves for itself
      // (resolveChatCoreRequestFormat), so getKnownContextOverflow's target-aware
      // deferral check can never drift from chatCore's own native-codex-passthrough
      // decision. See knownContextOverflow.ts::KnownContextOverflowOptions.
      sourceFormat,
      endpointPath: new URL(request.url).pathname,
      requestHeaders: request.headers,
      clientManagedResponsesContext:
        sourceFormat === "openai-responses" &&
        new URL(request.url).pathname.split("/").includes("responses") &&
        isVerifiedNativeCodexRequest(body, request.headers),
      handleSingleModel: (
        b: any,
        m: string,
        target?: ComboTargetSelectionFlags &
          ComboAvailabilityTarget & {
            stepId?: string | null;
            emptyTurnConnectionId?: string | null;
            failoverBeforeRetry?: boolean;
            effectiveComboStrategy?: string | null;
            modelAbortSignal?: AbortSignal | null;
            fallbackAttempts?: number;
            comboFirstOutput?: SingleModelTarget["comboFirstOutput"];
          }
      ) =>
        handleSingleModelChat(
          b,
          m,
          clientRawRequest,
          request,
          combo.name,
          apiKeyInfo,
          telemetry,
          {
            sessionId,
            sessionAffinityKey,
            forceLiveComboTest: isComboLiveTest,
            automatedProbe: isAutomatedProbe,
            ...resolvedPolicy.comboAuthorizationOptions(
              apiKeyInfo,
              comboPolicyName,
              isVirtualAutoCombo
            ),
            isVirtualAutoCombo,
            comboNoLog: resolvedPolicy.readComboNoLogFlag(combo),
            ...comboDispatchConnectionOptions(target),
            notePinnedSessionAdmissionBlocked:
              trafficTypeOf(target) === "shadow" ? undefined : notePinnedSessionAdmissionBlocked,
            trackComboDispatch: trafficTypeOf(target) === "shadow" ? undefined : trackComboDispatch,
            allowedConnectionIds: target?.allowedConnectionIds ?? null,
            emptyTurnConnectionId: target?.emptyTurnConnectionId ?? null,
            comboStepId: target?.stepId || null,
            comboExecutionKey: target?.executionKey || target?.stepId || null,
            skipUpstreamRetry: target?.failoverBeforeRetry ?? false,
            ...comboTargetSelectionOptions(target),
            ignoreCachedQuotaExhaustion: target?.ignoreCachedQuotaExhaustion === true,
            preselectedCredentials: takeComboPreselectedCredentials(m, target),
            cachedSettings: settings,
            providerId: comboTargetCredentialProviderId(target),
            correlationId: reqId,
            conversationId,
            modelPinned: (target as any)?.modelPinned ?? false,
            reasoningTransportFallback,
            reasoningDecision,
            reasoningIntent,
            reasoningRequestTags: requestRoutingTags.tags,
            managedLease,
            videoBridgeLog,
            requireNativeVision,
            // #7360 follow-up: without this, a target dispatch abandoned by
            // targetTimeoutRunner.ts's per-target timeout (comboTargetTimeoutMs)
            // never learns it was abandoned — it only watches the ORIGINAL
            // client's request.signal (see clientRawRequest below), which stays
            // open for as long as the overall combo keeps retrying elsewhere.
            // The abandoned dispatch then hangs forever inside withRateLimit/
            // acquireAccountSemaphore, leaking a permanent "pending" dashboard
            // entry (trackPendingRequest(false) never runs) — live incident,
            // log id 1784418258231-14961a.
            modelAbortSignal: target?.modelAbortSignal ?? null,
            trafficType: trafficTypeOf(target),
            comboStalledConnections,
            revokedCredentialFailoverGuard,
            fallbackAttempts: target?.fallbackAttempts,
            comboFirstOutput: target?.comboFirstOutput ?? null,
          },
          target?.effectiveComboStrategy ?? combo.strategy,
          true
        ).then(async (res: Response) => {
          // Auto-promote the winning combo model to position #1 (opt-in flag).
          if (res?.ok)
            await promoteSuccessfulComboModel(
              combo,
              m,
              settings as Record<string, unknown>,
              comboPromoteDeps
            );
          return res;
        }),
      isModelAvailable: checkModelAvailable,
      log,
      settings,
      allCombos,
      apiKeyAllowedConnections: apiKeyInfo?.allowedConnections ?? null,
      relayOptions,
      signal,
      correlationId: reqId,
      // #9654 Wave 2: per-target lane-aware admission probe for combo fan-out.
      perTargetAdmission: admissionContext.createPerTargetAdmissionHook(apiKeyInfo?.id, {
        signal,
        internalSelfHop,
      }),
    });

    for (const credentials of comboPreselectedCredentials.values()) {
      credentials.releaseOAuthSession?.();
    }
    comboPreselectedCredentials.clear();

    // ── Global Fallback Provider (#689) ────────────────────────────────────
    // If combo exhausted all models, try the global fallback before giving up. A local pressure
    // shed did not exhaust anything: the fallback would only be shed again, with retries.
    // A capacity refusal without an actual foreground dispatch must not escape the pool.
    if (
      !response.ok &&
      [502, 503].includes(response.status) &&
      (!pinnedSessionAdmissionBlocked ||
        foregroundDispatches.some((sink) => sink.upstreamDispatchedAt != null)) &&
      !isMarkedLocalProcessPressureResponse(response) &&
      !isNoReplayResponse(response) &&
      typeof (settings as any)?.globalFallbackModel === "string" &&
      (settings as any).globalFallbackModel.trim()
    ) {
      const fallbackModel = (settings as any).globalFallbackModel.trim();
      log.info(
        "GLOBAL_FALLBACK",
        `Combo "${combo.name}" exhausted — attempting global fallback: ${fallbackModel}`
      );
      try {
        const fallbackResponse = await runWithTransientBackendRetry(
          () =>
            handleSingleModelChat(
              body,
              fallbackModel,
              clientRawRequest,
              request,
              combo.name,
              apiKeyInfo,
              telemetry,
              {
                sessionId,
                sessionAffinityKey,
                emergencyFallbackTried: true,
                isVirtualAutoCombo,
                comboNoLog: resolvedPolicy.readComboNoLogFlag(combo),
                forceLiveComboTest: isComboLiveTest,
                automatedProbe: isAutomatedProbe,
                conversationId,
                managedLease,
                videoBridgeLog,
                // The global fallback is still this combo request: keep its revoked accounts closed.
                revokedCredentialFailoverGuard,
                requireNativeVision,
              },
              combo.strategy,
              true
            ),
          { signal: signal ?? undefined, source: "global-fallback" }
        );
        if (fallbackResponse.ok) {
          log.info("GLOBAL_FALLBACK", `Global fallback ${fallbackModel} succeeded`);
          recordTelemetry(telemetry);
          return withModalityBridgeHeader(
            withConversationId(withSessionHeader(fallbackResponse, sessionId), conversationId),
            modalityBridgeHeader
          );
        }
        log.warn(
          "GLOBAL_FALLBACK",
          `Global fallback ${fallbackModel} also failed (${fallbackResponse.status})`
        );
      } catch (err: any) {
        log.warn("GLOBAL_FALLBACK", `Global fallback error: ${err?.message || "unknown"}`);
      }
    }
    // ─────────────────────────────────────────────────────────────────────────

    // A combo whose every guarded target the agent guard refused answers the policy error.
    response = settleAgentGuardCombo(request, response, sourceFormat, combo);

    // Record telemetry
    recordTelemetry(telemetry);
    // Log combo failures that bypassed handleChatCore (e.g. all targets skipped by circuit breaker).
    // Records BOTH a call_logs row (dashboard/logs) AND a usage_history row attributed to the api key
    // (success:false) so gate/breaker-rejected traffic is counted per key — support-mesh 2026-07-08.
    if (!response.ok) {
      try {
        const { recordRejectedRequestUsage, resolveRejectedComboProvider, comboRejectionFields } =
          await import("./rejectedRequestUsage");
        await recordRejectedRequestUsage({
          status: response.status,
          model: body?.model || resolvedModelStr,
          provider: resolveRejectedComboProvider(body?.model || resolvedModelStr, combo.name),
          error: await getComboFailureLogError(response, combo.name),
          ...comboRejectionFields(combo, apiKeyInfo, clientRawRequest),
          correlationId: reqId,
          sessionTag: conversationId,
          startTime: telemetry?.startTime,
        });
      } catch {}
    }
    return withModalityBridgeHeader(
      withConversationId(
        withCorrelationId(withSessionHeader(response, sessionId), reqId),
        conversationId
      ),
      modalityBridgeHeader
    );
  }
  telemetry.endPhase();

  // Single model request
  // Try to resolve routing combo from model prefix for compression combo lookup
  let routingComboId: string | null = null;
  if (!combo) {
    const providerPrefix = resolvedModelStr.split("/")[0];
    if (providerPrefix && !autoRouting.isAutoRouting) {
      try {
        const { getComboByName } = await import("@/lib/db/combos");
        const routingCombo = await getComboByName(providerPrefix);
        if (typeof routingCombo?.id === "string") {
          routingComboId = routingCombo.id;
        }
      } catch {}
    }
  }
  // A body that continues another provider's session (opaque reasoning, continuation
  // ids, a response id) or an already-owned Muse session must not be replayed on a
  // different provider: provider failover is pinned for it.
  const bodyObject = (body ?? {}) as Record<string, unknown>;
  const boundContinuation =
    muse.bodyCarriesBoundContinuation(bodyObject) ||
    (await muse.museSessionIsOwned({
      body: bodyObject,
      headers: request?.headers ?? null,
      apiKeyId: apiKeyInfo?.id ?? null,
    }));
  // One revokedCredentialFailover guard for every provider this request may fail over to.
  const revokedCredentialFailoverGuard = createRevokedCredentialFailoverGuard();
  const response = await dispatchWithProviderFailover({
    modelStr: resolvedModelStr,
    apiKeyInfo,
    request,
    signal: clientRawRequest?.signal ?? request?.signal ?? null,
    pins: {
      forcedConnectionId: requestedConnectionId,
      managedLease,
      comboLiveTest: isComboLiveTest,
      boundContinuation,
    },
    dispatch: (targetModelStr, failoverOptions) =>
      handleSingleModelChat(
        body,
        targetModelStr,
        clientRawRequest,
        request,
        null,
        apiKeyInfo,
        telemetry,
        {
          ...failoverOptions,
          sessionId,
          sessionAffinityKey,
          forceLiveComboTest: isComboLiveTest,
          automatedProbe: isAutomatedProbe,
          forcedConnectionId: requestedConnectionId,
          correlationId: reqId,
          conversationId,
          routingComboId,
          reasoningDecision,
          reasoningIntent,
          reasoningRequestTags: requestRoutingTags.tags,
          managedLease,
          videoBridgeLog,
          ...imageRouting,
          ...describeCall,
          previousResponseResumed:
            (body as { _omniroutePreviousResponseResumed?: unknown })
              ._omniroutePreviousResponseResumed === true || undefined,
          revokedCredentialFailoverGuard,
        },
        null,
        false
      ),
  });
  recordTelemetry(telemetry);
  const clientResponse = await withUpstreamNotFoundContext(response);
  return withModalityBridgeHeader(
    withConversationId(
      withCorrelationId(withSessionHeader(clientResponse, sessionId), reqId),
      conversationId
    ),
    modalityBridgeHeader
  );
}

// One turn-execution ownership scope per client request (#18716): every account retry, rotation
// and combo leg of this request re-enters chatCore under it and reuses the turn slot the request
// already holds instead of 409ing itself. A scope per dispatch would not span those attempts.
// The reversible PII vault is scoped the same way: one vault per client request, restored once
// on the response that leaves here (a no-op unless both PII vault flags are on).
const handleChatWithAdmission = chatAdmission.withChatAdmission(
  (...args: Parameters<typeof handleChatImplementation>) =>
    runWithRequestTokenVault(() =>
      runWithTurnExecutionOwnership(() => handleChatImplementation(...args))
    )
);

export async function handleChat(...args: Parameters<typeof handleChatWithAdmission>) {
  return withOmniRouteVersionHeader(await handleChatWithAdmission(...args));
}

// Provider failover inspects the original response body before this context is added.
const upstreamNotFoundContext = new WeakMap<Response, string>();

async function withUpstreamNotFoundContext(response: Response): Promise<Response> {
  const context = upstreamNotFoundContext.get(response);
  if (!context) return response;

  const body = await response
    .clone()
    .json()
    .catch(() => null);
  const error = typeof body?.error?.message === "string" ? body.error : body;
  const field = typeof error?.message === "string" ? "message" : "_rawText";
  const message = error?.[field];
  if (typeof message !== "string") return response;

  error[field] = `${message} ${sanitizeErrorMessage(context)}`;
  const headers = new Headers(response.headers);
  headers.delete("Content-Length");
  return Response.json(body, { status: response.status, statusText: response.statusText, headers });
}

function readEmptyStreamSiblingRecoveryFlag(): boolean {
  try {
    return isFeatureFlagEnabled("EMPTY_STREAM_SIBLING_RECOVERY_ENABLED");
  } catch {
    return false;
  }
}

/** #21849: off by default; see settleLockoutsAfterSuccess. */
const UPSTREAM_RESET_LOCKOUT_GUARD_FLAG = "UPSTREAM_RESET_LOCKOUT_GUARD_ENABLED";

/**
 * Success path for model lockouts and quota health. With UPSTREAM_RESET_LOCKOUT_GUARD_ENABLED off (the
 * default), every success clears the model lockout and marks quota healthy, as before. On, a
 * success does not prove a rate/quota window reopened, since walls routinely let small or
 * test-shaped requests through while still rejecting real traffic:
 * (A) a lockout whose cooldown IS a verified upstream reset declaration (Retry-After /
 *     X-RateLimit-Reset / RetryInfo) stays until its declared instant; every other lockout
 *     clears exactly as before;
 * (B) an internal live-test probe (the model/combo/connection test routes self-loop through
 *     this handler with the self-hop-vouched internal-test mark) proves the credential
 *     answers, not that quota is healthy: it clears no lockout and never marks quota healthy,
 *     the same ruling the test routes apply to a future rate_limited_until.
 */
function settleLockoutsAfterSuccess(
  provider: string,
  connectionId: string,
  model: string | null | undefined,
  headers: Parameters<typeof trustedInternalTestMark>[0] | undefined
): void {
  if (!isFeatureFlagEnabled(UPSTREAM_RESET_LOCKOUT_GUARD_FLAG)) {
    clearModelLock(provider, connectionId, model);
    markQuotaHealthy(connectionId);
    return;
  }
  if (trustedInternalTestMark(headers) !== null) return;
  clearModelLockExemptingUpstreamResets(provider, connectionId, model);
  markQuotaHealthy(connectionId);
}

function astraCallerOptions(
  provider: string,
  model: string,
  request: { headers?: Record<string, string> | null } | null
) {
  return provider === "codex" && isAstraSlug(model)
    ? { codexClientVersion: resolveCodexAdvertisedVersion(request?.headers) }
    : {};
}

/** Handle one resolved model through gates, credentials, and retry/fallback. */
async function handleSingleModelChat(
  body: any,
  modelStr: string,
  clientRawRequest: any = null,
  request: any = null,
  comboName: string | null = null,
  apiKeyInfo: any = null,
  telemetry: any = null,
  runtimeOptions: {
    emergencyFallbackTried?: boolean;
    providerFailoverPending?: boolean; // another provider of this model is queued (providerFailover.ts)
    forceLiveComboTest?: boolean;
    /** An automated probe (live test or assessment): must not leave an account conversation. */
    automatedProbe?: boolean;
    sessionId?: string | null;
    sessionAffinityKey?: string | null;
    forcedConnectionId?: string | null;
    /** forcedConnectionId came from a combo's per-account expansion, not an explicit pin. */
    comboExpandedConnection?: boolean;
    comboPinnedSessionAdmission?: boolean;
    notePinnedSessionAdmissionBlocked?: () => void;
    trackComboDispatch?: (sink: { upstreamDispatchedAt?: number | null }) => void;
    /** The combo's session stickiness bound this conversation to an account (forced or preferred). */
    comboStickyConnection?: boolean;
    stickyPreferredConnectionId?: string | null;
    allowedConnectionIds?: string[] | null;
    emptyTurnConnectionId?: string | null;
    comboStepId?: string | null;
    comboExecutionKey?: string | null;
    skipUpstreamRetry?: boolean;
    allowRateLimitedConnection?: boolean;
    ignoreCachedQuotaExhaustion?: boolean;
    allowModelLockedConnection?: boolean;
    preselectedCredentials?: any;
    cachedSettings?: any;
    providerId?: string | null;
    correlationId?: string | null;
    conversationId?: string | null;
    routingComboId?: string | null;
    modelPinned?: boolean;
    reasoningDecision?: ReasoningRuleDecision | null;
    reasoningIntent?: ExtractedReasoningIntent | null;
    reasoningRequestTags?: string[];
    reasoningTransportFallback?: "skip" | "drop";
    authorizationContextModel?: string | null; // admitted combo/alias (resolvedModelPolicy.ts)
    isVirtualAutoCombo?: boolean;
    comboNoLog?: boolean; // `config.noLog` of the loaded combo that serves this dispatch
    comboGrantsTargets?: boolean; // server-computed allowedCombos grant (#14197)
    managedLease?: ManagedLeaseDispatchContext | null;
    /** #12150 P1b: video-bridge log/Memory shadow — undefined on every non-video request. */
    videoBridgeLog?: VideoBridgeLog;
    /** The bridge retained images for the native auto/vision route. */
    requireNativeVision?: boolean;
    useVisionModels?: boolean;
    /**
     * rehydrated-continuation flag; noted under the attempt store in
     * handleChatCore. Optional plumbing, no semantics.
     */
    previousResponseResumed?: boolean;
    /**
     * Per-target abort signal from combo.ts's targetTimeoutRunner
     * (comboTargetTimeoutMs) — see the #7360 follow-up comment at the
     * handleSingleModel call site above for why this must be merged into
     * the signal used for the actual dispatch, not left unused.
     */
    modelAbortSignal?: AbortSignal | null;
    /** Accounts an earlier target of this combo request stalled on (comboStalledConnections.ts). */
    comboStalledConnections?: ComboStalledConnections | null;
    /** Accounts a revoked credential closed earlier in this request (revokedCredentialFailover.ts). */
    revokedCredentialFailoverGuard?: RevokedCredentialFailoverGuard | null;
    fallbackAttempts?: number;
    comboFirstOutput?: SingleModelTarget["comboFirstOutput"];
    /** A shadow target's dispatch: the agent guard decides without recording request state. */
    trafficType?: "production" | "shadow";
    /** Carries the trusted live combo test's agent guard exemption alone, without breaker bypass. */
    agentGuardTrustedLiveTest?: boolean;
  } = {},
  comboStrategy: string | null = null,
  isCombo: boolean = false
): Promise<Response> {
  const requestUpstreamStartTimeoutMs = resolveInternalUpstreamStartTimeoutMs(request);

  // Resolve the optional family before model metadata, credential and breaker gates.
  const effortPlan = await resolveAntigravityClientEffortRoute(
    modelStr,
    body,
    detectFormatFromEndpoint(body, clientRawRequest?.endpoint || ""),
    apiKeyInfo,
    { ...runtimeOptions, connectionId: runtimeOptions.forcedConnectionId },
    isCombo
  );
  if (effortPlan?.kind === "error") {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, effortPlan.error);
  }
  const antigravityEffort = effortPlan?.kind === "route" ? effortPlan : null;

  // 1. Resolve model → provider/model
  const asked = { body, signal: clientRawRequest?.signal };
  const resolved = await resolveModelOrError(
    antigravityEffort?.address ??
      (isCombo ? comboModelAddress(modelStr, runtimeOptions.providerId) : modelStr),
    body,
    clientRawRequest?.endpoint,
    clientRawRequest?.headers,
    isCombo ? null : aliasedAutoRouteResolver(request, apiKeyInfo, modelStr, asked, runtimeOptions),
    apiKeyInfo
  );
  if (resolved.error) return resolved.error;
  const codexRequestTrace = projectCodexRequestTraceMetadata(
    body,
    clientRawRequest?.headers ?? request?.headers
  );
  // Safety net: if auto-combo resolution returned a combo object, redirect
  // to combo flow. This handles the case where the auto-fuzzy match in
  // resolveModelOrError found a combo but the main handler's combo lookup missed it.
  if ("combo" in resolved && resolved.combo) {
    const redirectCombo = resolved.combo;
    const redirectPolicy = getRedirectComboPolicy(request, apiKeyInfo, modelStr, resolved);
    if (redirectPolicy.rejection) return redirectPolicy.rejection;
    const { isStoredAutoCombo } = redirectPolicy;
    if (runtimeOptions.managedLease) return managedComboRejection();
    log.info(
      "ROUTING",
      `Safety-net combo redirect for "${modelStr}" → combo="${redirectCombo.name}"`
    );
    log.info("ROUTING", `Auto-combo redirect from handleSingleModelChat for "${modelStr}"`);
    log.info("ROUTING", `Auto-combo redirect to combo flow for "${modelStr}"`);
    const sNetCompression = await resolveComboCompressionOptions(log, apiKeyInfo);
    // #10503: same request-shape facts chatCore.ts resolves for itself — threaded
    // down so getKnownContextOverflow's target-aware deferral check can never drift
    // from chatCore's own native-codex-passthrough decision.
    const sNetSourceFormat = detectFormatFromEndpoint(body, clientRawRequest?.endpoint || "");
    // A combo target redirected here keeps sharing its outer combo request's record.
    const sNetStalledConnections: ComboStalledConnections =
      runtimeOptions.comboStalledConnections ?? new Map();
    const sNetRevokedFailoverGuard =
      runtimeOptions.revokedCredentialFailoverGuard ?? createRevokedCredentialFailoverGuard();
    // The trusted live test keeps its agent guard exemption through the redirect.
    const sNetTrustedLiveTest = hasAgentGuardLiveTestExemption(runtimeOptions);
    // Same judge pre-check as the main combo path; this combo runs with `settings: {}`.
    const sNetJudgeRefusal = agentGuardFusionJudgeRefusal({
      request,
      combo: redirectCombo,
      settings: {},
      apiKeyInfo,
      sourceFormat: sNetSourceFormat,
      trustedLiveTest: sNetTrustedLiveTest,
    });
    if (sNetJudgeRefusal) return sNetJudgeRefusal;
    const sNetResponse = await handleComboChat({
      body,
      combo: redirectCombo,
      ...sNetCompression,
      sourceFormat: sNetSourceFormat,
      endpointPath: clientRawRequest?.endpoint || "",
      requestHeaders: clientRawRequest?.headers,
      clientManagedResponsesContext:
        sNetSourceFormat === "openai-responses" &&
        String(clientRawRequest?.endpoint || "")
          .split("/")
          .includes("responses") &&
        isVerifiedNativeCodexRequest(body, clientRawRequest?.headers),
      handleSingleModel: (b: Record<string, unknown>, m: string, target?: SingleModelTarget) => {
        const resolvedTarget = target && "kind" in target ? target : null;
        const isShadow =
          runtimeOptions.trafficType === "shadow" || trafficTypeOf(resolvedTarget) === "shadow";
        return handleSingleModelChat(
          b,
          m,
          clientRawRequest,
          request,
          redirectCombo.name ?? modelStr,
          apiKeyInfo,
          telemetry,
          {
            sessionId: resolvedTarget?.pinnedSessionAdmission ? runtimeOptions.sessionId : "",
            sessionAffinityKey: resolvedTarget?.pinnedSessionAdmission
              ? runtimeOptions.sessionAffinityKey
              : undefined,
            forceLiveComboTest: false,
            agentGuardTrustedLiveTest: sNetTrustedLiveTest,
            // A probe stays a probe through the redirect, so each target is gated as one.
            automatedProbe: runtimeOptions.automatedProbe === true,
            authorizationContextModel: runtimeOptions.authorizationContextModel ?? modelStr,
            ...(isStoredAutoCombo &&
              resolvedPolicy.comboAuthorizationOptions(apiKeyInfo, redirectCombo.name, false)),
            isVirtualAutoCombo: resolved.isVirtualAutoCombo,
            comboNoLog: resolvedPolicy.eitherComboNoLog(runtimeOptions.comboNoLog, redirectCombo),
            // The redirected combo's own target pin and allow-list win over the caller's pin.
            // Expanded targets keep the legacy redirect path. Only configured pins opt in.
            ...(resolvedTarget?.pinnedSessionAdmission &&
              comboConnectionAdmissionOptions(resolvedTarget)),
            forcedConnectionId:
              resolvedTarget?.connectionId ?? runtimeOptions?.forcedConnectionId ?? null,
            notePinnedSessionAdmissionBlocked: isShadow
              ? undefined
              : runtimeOptions.notePinnedSessionAdmissionBlocked,
            trackComboDispatch: isShadow ? undefined : runtimeOptions.trackComboDispatch,
            allowedConnectionIds: resolvedTarget?.allowedConnectionIds ?? null,
            comboStepId: null,
            comboExecutionKey: null,
            skipUpstreamRetry: resolvedTarget?.failoverBeforeRetry === true,
            allowRateLimitedConnection: resolvedTarget?.allowRateLimitedConnection === true,
            ignoreCachedQuotaExhaustion: resolvedTarget?.ignoreCachedQuotaExhaustion === true,
            providerId: comboTargetCredentialProviderId(resolvedTarget),
            correlationId: runtimeOptions?.correlationId ?? null,
            reasoningTransportFallback:
              redirectCombo.config?.reasoningTransportFallback === "skip" ? "skip" : "drop",
            conversationId: runtimeOptions?.conversationId ?? null,
            managedLease: runtimeOptions.managedLease ?? null,
            videoBridgeLog: runtimeOptions.videoBridgeLog,
            requireNativeVision: runtimeOptions.requireNativeVision,
            previousResponseResumed: runtimeOptions.previousResponseResumed,
            // #7360 follow-up — see the primary handleSingleModel closure above.
            modelAbortSignal: target?.modelAbortSignal ?? null,
            comboStalledConnections: sNetStalledConnections,
            revokedCredentialFailoverGuard: sNetRevokedFailoverGuard,
            fallbackAttempts: target?.fallbackAttempts,
            comboFirstOutput: target?.comboFirstOutput ?? null,
          },
          resolvedTarget?.effectiveComboStrategy ?? redirectCombo.strategy ?? "priority",
          isStoredAutoCombo
        );
      },
      isModelAvailable: async () => true,
      log,
      settings: {},
      allCombos: [],
      relayOptions: undefined,
      signal: clientRawRequest?.signal ?? request?.signal ?? null,
      // #9654 Wave 2: safety-net redirect — same per-target probe as the primary path.
      perTargetAdmission: chatAdmission.createPerTargetAdmissionHookForRequest(apiKeyInfo?.id, {
        signal: clientRawRequest?.signal ?? request?.signal ?? null,
        internalSelfHop: request ? isInternalAdmissionBypass(request) : false,
      }),
    });
    return settleAgentGuardCombo(request, sNetResponse, sNetSourceFormat, redirectCombo);
  }

  const {
    provider: resolvedProvider,
    model,
    sourceFormat,
    targetFormat,
    customModelTargetFormat,
    extendedContext,
    apiFormat,
    resolvedThinkingEffort,
  } = resolved;
  // Use explicit credential redirects, but preserve resolved node IDs for implicit prefixes.
  const provider = (() => {
    if (!runtimeOptions.providerId) return resolvedProvider;
    if (runtimeOptions.providerId === resolvedProvider) return resolvedProvider;
    if (modelStr.startsWith(runtimeOptions.providerId + "/")) return resolvedProvider;
    return runtimeOptions.providerId;
  })();
  if (codexRequestTrace) {
    log.info(
      "CODEX_REQUEST_TRACE",
      `phase=route_selected request=${runtimeOptions.correlationId ?? "none"} kind=${codexRequestTrace.requestKind} thread=${codexRequestTrace.threadTag} turn=${codexRequestTrace.turnTag} provider=${provider} model=${resolved.model}`
    );
  }
  // Custom OpenAI-compatible node: a POST with an ambiguous outcome is never replayed
  // (see chat/customNodeReplayPolicy.ts); definite rejections keep normal fallback.
  const customProviderNoReplay = isCustomOpenAICompatibleProvider(provider);
  const resolvedModelGate = resolvedPolicy.createDispatchModelGate({
    apiKeyInfo,
    request,
    contextModel: runtimeOptions.authorizationContextModel,
    comboGrantsTargets: runtimeOptions.comboGrantsTargets,
    provider,
    model,
    modelStr,
    requireNativeVision: runtimeOptions.requireNativeVision,
  });
  const modelRejection = await resolvedModelGate.initial();
  if (modelRejection) return modelRejection;
  const forceLiveComboTest = runtimeOptions.forceLiveComboTest === true;
  // Agent guard (block mode), on the provider this target resolved to: after the key's own
  // model policy, before any breaker, cooldown or credential is touched.
  const agentRefusal = agentGuardRefusal({
    request,
    provider,
    modelStr,
    apiKeyInfo,
    sourceFormat,
    trustedLiveTest: hasAgentGuardLiveTestExemption(runtimeOptions),
    recordState: runtimeOptions.trafficType !== "shadow",
  });
  if (agentRefusal) return agentRefusal;
  // #14780: a probe must not leave a conversation on a signed-in account. Decided here,
  // once the target's provider is final, so every probe path and combo target is covered.
  const probeRefusal = runtimeOptions.automatedProbe
    ? await refuseUnisolatedChatProbe(provider)
    : null;
  if (probeRefusal) return probeRefusal;
  const budgetRejection = rejectIfMeteredBudgetExceeded(apiKeyInfo?.id, provider, modelStr);
  if (budgetRejection) return budgetRejection;
  const bypassProviderQuotaPolicy = hasProviderQuotaBypassScope(apiKeyInfo?.scopes);
  const forcedConnectionId =
    typeof runtimeOptions.forcedConnectionId === "string"
      ? runtimeOptions.forcedConnectionId.trim()
      : "";
  const hasForcedConnection = forcedConnectionId.length > 0;
  // Bounded cached-quota recovery: one upstream call, ordinary accounting, no in-request hop.
  const singleUpstreamAttempt = runtimeOptions.ignoreCachedQuotaExhaustion === true;
  const noInRequestFallback = hasForcedConnection || singleUpstreamAttempt;
  const pinTarget = { ...runtimeOptions, connectionId: forcedConnectionId };
  const restrictions = await resolveScopedConnectionRestrictions(
    resolveConnectionRestrictions(apiKeyInfo, pinTarget, isCombo),
    apiKeyInfo?.allowedQuotas,
    antigravityEffort?.connectionIds
  );
  const effectiveAllowedConnections = await narrowToStoreEnabledConnections(
    body,
    provider,
    restrictions.allowedConnections,
    runtimeOptions.managedLease?.context.leaseOwnerId
  );
  if (
    effectiveAllowedConnections !== restrictions.allowedConnections &&
    !effectiveAllowedConnections?.length
  ) {
    return previousResponseNotFoundRejection({
      path: new URL(request.url).pathname,
      model: modelStr,
      requestBody: body ?? null,
      apiKeyId: apiKeyInfo?.id ?? null,
      apiKeyName: apiKeyInfo?.name ?? null,
      correlationId: runtimeOptions.correlationId,
    });
  }

  const bypassReason = forceLiveComboTest
    ? "combo live test"
    : hasForcedConnection
      ? "fixed combo step connection"
      : undefined;

  // 2. Local pressure precedes availability/breaker gates and account selection.
  // Preserve the target's priority when dispatch rechecks pressure after account selection.
  const requestPriority = resolveRequestPriorityClass(request, {
    trafficType: runtimeOptions.trafficType,
  });
  const pressureGuard = checkResourcePressureBeforeProviderWork(request, requestPriority);
  if (pressureGuard) return pressureGuard.response;
  const providerProfile = await getRuntimeProviderProfile(provider);
  const gate = await checkPipelineGates(provider, model, {
    ignoreCircuitBreaker: forceLiveComboTest || hasForcedConnection,
    ignoreModelCooldown: forceLiveComboTest || hasForcedConnection,
    providerProfile,
    ...(bypassReason ? { bypassReason } : {}),
  });
  const rejectionScope = {
    body,
    modelStr,
    clientRawRequest,
    apiKeyInfo,
    runtimeOptions,
    telemetry,
    comboName,
    isCombo,
  };
  if (gate) {
    await recordGateRejection(gate.status, provider, model, rejectionScope);
    return gate;
  }

  // Issue #2100 follow-up: opt-in upstream 429 hint trust per provider.
  const useHints429 = resolveUseUpstream429BreakerHints(
    provider,
    (providerProfile as { useUpstream429BreakerHints?: boolean }).useUpstream429BreakerHints
  );
  const breaker = getCircuitBreaker(resolveProviderId(provider), {
    failureThreshold: providerProfile.failureThreshold,
    resetTimeout: providerProfile.resetTimeoutMs,
    // A local stream lifecycle error never reached the provider.
    isFailure: breakerCountsAsFailure,
    onStateChange: logBreakerStateChange,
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

  const userAgent = request?.headers?.get("user-agent") || "";
  const cachedRuntimeSettings =
    runtimeOptions.cachedSettings ?? (await getCachedSettings().catch(() => ({})));
  const baseRetrySettings = resolveCooldownAwareRetrySettings(cachedRuntimeSettings);
  // The read cache invalidates on settings writes (up to its 5s TTL).
  // No restart is needed for newly dispatched chat requests.
  const preferredFailoverSettings =
    resolveResilienceSettings(cachedRuntimeSettings).preferredAccountFailover;
  let retrySettings = disableCooldownAwareRetry(
    baseRetrySettings,
    provider === "claude-web" ||
      isCombo ||
      forceLiveComboTest ||
      runtimeOptions.emergencyFallbackTried === true ||
      runtimeOptions.providerFailoverPending === true
  );
  const requestSignal = clientRawRequest?.signal ?? request?.signal ?? null;
  // Cumulative cap across all waits for this request (#7360 follow-up) — mirrors
  // combo.ts's comboCooldownBudgetLeftMs. Declared outside requestAttemptLoop so
  // it persists (and only decreases) across `continue requestAttemptLoop` retries.
  let requestRetryBudgetLeftMs = retrySettings.budgetMs;

  if (Array.isArray(effectiveAllowedConnections) && effectiveAllowedConnections.length === 0) {
    log.debug("AUTH", `${provider}/${model} filtered out by connection-level routing constraints`);
    return errorResponse(
      HTTP_STATUS.SERVICE_UNAVAILABLE,
      "No eligible connections matched the requested routing constraints"
    );
  }

  // 3. Credential retry loop
  let requestRetryAttempt = 0;
  let requestRetryLastError = null;
  let requestRetryLastErrorCode: string | null = null; // see chat/retryErrorCode.ts
  let requestRetryLastStatus = null;
  let requestRetryLastCooldownMs = 0;
  // Bug #3758: per-request counter bounding the early-close (STREAM_EARLY_EOF)
  // re-attempt to exactly one for the whole request. Declared outside both retry
  // loops so it can never reset and loop.
  let streamEarlyEofRetries = 0;
  let streamReadinessTimeoutRetries = 0;
  // The Antigravity executor already spends a bounded 429 budget per request
  // (antigravity429Guard.ts); restarting the whole request on top of it multiplied one
  // refusal into dozens of upstream calls. Set once this request got such a 429.
  let antigravity429AlreadyRetried = false;
  // STREAM_EARLY_EOF_SIBLING_FAILOVER_ENABLED: at most ONE sibling hop per request. Keeps the
  // original early-EOF 502 so an exhausted sibling pool surfaces it verbatim (combo detection).
  let earlyEofOriginal: Response | null = null;
  // Preferred connection start timeout is a single-hop routing hint, never a cooldown.
  let preferredTimeoutOriginal: Response | null = null;
  const failoverOnly = createFailoverOnlyTracker(runtimeOptions.revokedCredentialFailoverGuard);
  let preferredFailoverUsed = false;
  const sameAccountTransportRetries = new Map<string, number>();
  // An obsolete Codex selection/response is not a fault of the current account. Reselect once
  // without cooling or excluding its connection ID; never replay a successful response.
  let staleCodexReselected = false;
  let accountFallbacks = 0;
  let selectedConnectionPlan: string | null = null;
  let sameAccountRetries = 0;
  let egressRetries = 0; // PROXY_REEGRESS_ON_QUOTA_429 (see sameAccountEgressRetry.ts)
  const egressTriedKeys = new Set<string>();
  let pendingEgress: reEgress.PendingEgress | null = null;
  let routingWaitMs = 0;
  const accountFallbackReasons: string[] = [];
  let pendingFallback: { reason: string; previousConnectionId: string } | null = null;
  let pendingStreamRetryConnectionId: string | null = null;
  // An intention to rotate is not yet a completed account switch.
  const noteAccountFallback = (reason: string, previousConnectionId: string): void => {
    pendingFallback = { reason, previousConnectionId };
  };
  const routingTelemetry = () => ({
    accountFallbacks,
    selectedConnectionPlan,
    accountFallbackReasons,
    sameAccountRetries,
    routingWaitMs,
  });
  const withRoutingTelemetry = (
    response: Response,
    connectionId: string | null | undefined
  ): Response => withSelectedConnectionHeader(response, connectionId, routingTelemetry());
  const markUpstreamNotFound = (response: Response): Response => {
    if (comboName === null && response.status === HTTP_STATUS.NOT_FOUND) {
      upstreamNotFoundContext.set(response, `(provider: ${provider}, model: ${model})`);
    }
    return response;
  };
  const occupancySessionKey =
    runtimeOptions.sessionAffinityKey ?? runtimeOptions.sessionId ?? `request:${randomUUID()}`;
  let initialPreselectedCredentials = runtimeOptions.preselectedCredentials;
  // revokedCredentialFailover (opt-in; absent or "any-account" changes nothing): a
  // revocation-class 401 earlier in this request closes that account and, by the provider's
  // mode, its workspace siblings or every other account of the provider.
  const revokedFailover = startRevokedCredentialFailover(
    cachedRuntimeSettings,
    provider,
    runtimeOptions.revokedCredentialFailoverGuard
  );
  const revokedFailoverRefusal = await revokedCredentialFailoverRefusal(revokedFailover, {
    model,
    forcedConnectionId: hasForcedConnection ? forcedConnectionId : null,
    log,
  });
  if (revokedFailoverRefusal) return withRoutingTelemetry(revokedFailoverRefusal, null);
  // ANTIGRAVITY_ACCOUNT_LEASE_ENABLED (#10011 re-land): off ⇒ every `agy.*` branch is inert
  // and selection/dispatch behave exactly as before. `attempted` survives a loop restart.
  const agy = agyLease.startAntigravityLeaseRequest(provider, runtimeOptions.correlationId);
  const museOwner = await muse.claimMuseOwner({
    provider,
    model,
    body: body as Record<string, unknown>,
    headers: request?.headers,
    apiKeyId: apiKeyInfo?.id ?? null,
    forcedConnectionId,
    preselectedConnectionId: initialPreselectedCredentials?.connectionId,
    allowedConnections: effectiveAllowedConnections,
    allowUnavailable: runtimeOptions.allowRateLimitedConnection === true || forceLiveComboTest,
  });
  if (museOwner instanceof Response) return museOwner;
  // An owned Muse session continues on its owner and cannot move: not a fresh session.
  const comboAdmissionOption = comboConnectionAdmissionOptions({
    connectionId: museOwner ? null : forcedConnectionId,
    expandedConnection: runtimeOptions.comboExpandedConnection,
    pinnedSessionAdmission: runtimeOptions.comboPinnedSessionAdmission,
    stickyConnection: runtimeOptions.comboStickyConnection,
    stickyPreferredConnectionId: runtimeOptions.stickyPreferredConnectionId,
  });

  requestAttemptLoop: while (true) {
    const excludedConnectionIds = new Set<string>(agy.on ? agy.attempted : []);
    // A failover-only connection is never replayed, not even by the restart below (#23766).
    for (const id of failoverOnly.connectionIds) excludedConnectionIds.add(id);
    // Empty unless revokedCredentialFailover closed accounts earlier in this request.
    const revokedBlockedIds = await excludeRevokedConnections(
      revokedFailover,
      excludedConnectionIds
    );
    let lastError = requestRetryLastError;
    let lastStatus = requestRetryLastStatus;
    let lastCooldownMs = requestRetryLastCooldownMs;
    let preselectedCredentials = initialPreselectedCredentials;
    initialPreselectedCredentials = null;

    // #16438 opt-in (EMPTY_STREAM_SIBLING_RECOVERY_ENABLED): read once per dispatch;
    // fail closed so any flag-resolution error keeps the release retry behavior.
    const emptyStreamSiblingRecovery = readEmptyStreamSiblingRecoveryFlag();
    // CLAUDE_EMPTY_STREAM_PREFLIGHT_ENABLED arms the same probe for Claude alone, so a
    // Claude `empty_content` turn reaches this handler while the sibling flag is off. It is
    // the same stochastic empty turn: take the bounded, no-cooldown retry below instead of
    // the generic 502 path, which cools the connection down and waits out its own cooldown
    // ladder (5 s, 10 s, 20 s) before answering. Scoped to Claude because that is the only
    // provider the new probe arms; the sibling *hop* still needs its own flag.
    const emptyTurnRecovery =
      emptyStreamSiblingRecovery ||
      (provider === "claude" && isClaudeEmptyStreamPreflightEnabled());
    while (true) {
      const emptyTurnExcluded = getChatCredentialExclusions(excludedConnectionIds, {
        provider,
        canUseSibling: !hasForcedConnection && !museOwner && !runtimeOptions.managedLease,
        emptyTurnConnectionId: emptyStreamSiblingRecovery
          ? runtimeOptions.emptyTurnConnectionId
          : null,
        stalled: runtimeOptions.comboStalledConnections,
      });
      const availabilityOptions = modelAvailabilitySelectionOptions(
        clientRawRequest?.endpoint,
        modelStr,
        runtimeOptions.automatedProbe === true
      );
      const selectCredentials = (excluded: Set<string>) =>
        selectChatCredentials({
          provider,
          model,
          excluded,
          forcedConnectionId: forcedConnectionId || null,
          allowedConnections: museOwner ? [museOwner.connectionId] : effectiveAllowedConnections,
          ownerConnectionId: museOwner?.connectionId,
          options: {
            ...availabilityOptions,
            ...astraCallerOptions(provider, model, clientRawRequest),
            connectionRestrictionSources: restrictions.sources,
            requireToolCalling: requiresQoderHttpTransport(body),
            sessionKey: museOwner ? null : occupancySessionKey,
            preferredConnectionIds: apiKeyInfo?.preferredConnections ?? null,
            reserveOAuthSession: true,
            ...(hasForcedConnection && !isCombo ? { explicitConnectionPin: true } : {}),
            ...comboAdmissionOption,
            ...(agy.on ? { reserveAntigravityLease: true, routingRequestId: agy.requestId } : {}),
            ...comboTargetSelectionAllowances(runtimeOptions),
            ignoreCachedQuotaExhaustion: singleUpstreamAttempt,
            ...(forceLiveComboTest
              ? { allowSuppressedConnections: true, bypassQuotaPolicy: true }
              : {}),
            ...(!forceLiveComboTest && bypassProviderQuotaPolicy
              ? { bypassQuotaPolicy: true }
              : {}),
            ...(runtimeOptions.managedLease
              ? { lease: credentialLease(runtimeOptions.managedLease) }
              : {}),
          },
        });
      let credentials =
        emptyTurnExcluded.size === 0 &&
        !agy.on &&
        !museOwner &&
        (await canReusePreselectedChatCredentials(
          preselectedCredentials,
          model,
          availabilityOptions
        ))
          ? preselectedCredentials
          : await selectCredentials(emptyTurnExcluded);
      if (
        emptyTurnExcluded.size > excludedConnectionIds.size &&
        (!credentials ||
          "allRateLimited" in credentials ||
          "allExpired" in credentials ||
          "modelUnavailable" in credentials)
      ) {
        // Empty turns and combo target timeouts are not account faults. Prefer an allowed
        // sibling, but a singleton still spends its existing retry on its original account.
        credentials = await selectCredentials(excludedConnectionIds);
      }
      preselectedCredentials = null;
      if (credentials?.pinnedSessionAdmissionBlocked)
        runtimeOptions.notePinnedSessionAdmissionBlocked?.();
      const museUnavailable = museOwner && muse.museOwnerUnavailable(museOwner, credentials);
      if (museUnavailable) return museUnavailable;

      if (credentials && "leaseUnavailable" in credentials && credentials.leaseUnavailable) {
        excludedConnectionIds.add(agyLease.trackAntigravityLeaseBusy(agy, credentials));
        if (!hasForcedConnection) continue;
        return agyLease.buildAntigravityPoolBusyResponse(
          agy.earliestRetryHintAtMs ?? Date.now(),
          agy.saturatedWidth ?? undefined
        );
      }

      if (runtimeOptions.managedLease && credentials) {
        const leaseError = buildManagedLeaseSelectionErrorResponse(credentials);
        if (leaseError) return leaseError;
      }

      // #9467: an allExpired pool must not fall through to a connectionless dispatch.
      if (
        !credentials ||
        "allRateLimited" in credentials ||
        "allExpired" in credentials ||
        !credentials.connectionId
      ) {
        if (preferredTimeoutOriginal) return preferredTimeoutOriginal;
        if (earlyEofOriginal) return withRoutingTelemetry(earlyEofOriginal, null);
        if (failoverOnly.response) return failoverOnly.response;
        if (!credentials?.allRateLimited && agy.earliestRetryHintAtMs !== null)
          return agyLease.buildAntigravityPoolBusyResponse(
            agy.earliestRetryHintAtMs,
            agy.saturatedWidth ?? undefined
          );
        if (credentials?.allRateLimited) {
          const retryDecision = getCooldownAwareRetryDecision({
            retryAfter: credentials.retryAfter,
            settings: retrySettings,
            attempt: requestRetryAttempt,
            budgetLeftMs: requestRetryBudgetLeftMs,
            lastErrorCode: credentials.lastErrorCode,
          });

          if (retryDecision.shouldRetry && antigravity429AlreadyRetried) {
            log.info(
              "COOLDOWN_RETRY",
              `${provider}/${model} not restarted: the Antigravity executor already retried this request's 429`
            );
          } else if (retryDecision.shouldRetry) {
            const waitSec = Math.max(Math.ceil(retryDecision.waitMs / 1000), 0);
            log.info(
              "COOLDOWN_RETRY",
              `${provider}/${model} all connections cooling down (${retryDecision.retryAfterHuman || `retry in ${waitSec}s`}) — waiting ${waitSec}s before retry ${requestRetryAttempt + 1}/${retrySettings.maxRetries}`
            );

            const completed = await waitForCooldownAwareRetry(
              retryDecision.waitMs,
              requestSignal,
              retryDecision.retryAfter
            );
            if (!completed) {
              log.info(
                "COOLDOWN_RETRY",
                `${provider}/${model} retry wait aborted by client disconnect`
              );
              return errorResponse(499, "Request aborted");
            }

            routingWaitMs += retryDecision.waitMs;
            requestRetryAttempt += 1;
            requestRetryBudgetLeftMs = Math.max(0, requestRetryBudgetLeftMs - retryDecision.waitMs);
            log.info(
              "COOLDOWN_RETRY",
              `${provider}/${model} cooldown elapsed — restarting request (retry ${requestRetryAttempt}/${retrySettings.maxRetries})`
            );
            continue requestAttemptLoop;
          } else {
            const declined = describeCooldownRetryDecline(retryDecision, retrySettings, {
              attempt: requestRetryAttempt,
              budgetLeftMs: requestRetryBudgetLeftMs,
              lastErrorCode: credentials.lastErrorCode,
            });
            if (declined) log.info("COOLDOWN_RETRY", `${provider}/${model} ${declined}`);
          }
        }

        // Nothing was sent by this handler (a later combo target) and every account left is
        // closed by revokedCredentialFailover: say so instead of a generic "no credentials".
        if (!credentials && !lastStatus && revokedBlockedIds.size > 0) {
          return withRoutingTelemetry(revokedCredentialFailoverBlockedResponse(provider), null);
        }

        const breakerFailureStatus = Number(lastStatus);
        // lastError is a string here — check for the proxy_unreachable tag embedded by
        // tagProxyUnreachable (proxyFetch.ts) and OmniRoute's own queue timeouts. Both mean
        // we never reached the provider, so they must not trip the provider breaker.
        const isNetworkError =
          typeof lastError === "string" &&
          (lastError.includes("proxy_unreachable") || lastError.includes("PROXY_UNREACHABLE"));
        const isQueueTimeout =
          typeof lastError === "string" &&
          (lastError.includes("RATE_LIMIT_QUEUE_TIMEOUT") ||
            lastError.includes("RATE_LIMIT_QUEUE_WEDGED"));
        if (
          !forceLiveComboTest &&
          credentials?.allRateLimited &&
          isProviderBreakerFailureStatus(breakerFailureStatus) &&
          !isNetworkError &&
          !isQueueTimeout &&
          // Probe-origin dispatches must not degrade the provider breaker —
          // routing state untouched (#9817).
          !(await shouldIsolateProbeFailures())
        ) {
          breaker._onFailure();
        }

        const candidateAliases =
          "candidateAliases" in resolved && Array.isArray(resolved.candidateAliases)
            ? resolved.candidateAliases.filter(
                (candidate): candidate is string => typeof candidate === "string"
              )
            : undefined;
        // #11943: only when no connection was ever tried — a built-in provider
        // whose id/alias is also a configured compatible-node prefix means the
        // operator's node was shadowed by the reserved-prefix guard, not broken.
        const shadowedNode =
          excludedConnectionIds.size === 0 ? await findShadowedCompatibleNode(provider) : null;
        const noCredentialTrace = projectCodexRequestTraceMetadata(
          body,
          clientRawRequest?.headers ?? request?.headers
        );
        if (noCredentialTrace) {
          const credentialState = credentials?.allExpired
            ? "expired"
            : credentials?.blockedByKeyPolicy
              ? "restricted"
              : credentials?.allRateLimited
                ? "rate_limited"
                : credentials?.connectionId
                  ? "connection_unavailable"
                  : "no_active_connection";
          log.warn(
            "CODEX_REQUEST_TRACE",
            `phase=credentials_unavailable request=${runtimeOptions?.correlationId ?? "none"} kind=${noCredentialTrace.requestKind} thread=${noCredentialTrace.threadTag} turn=${noCredentialTrace.turnTag} provider=${provider} model=${model} state=${credentialState}`
          );
        }
        const noCredsRes = handleNoCredentials(
          credentials,
          excludedConnectionIds.size > 0 ? Array.from(excludedConnectionIds)[0] : null,
          provider,
          model,
          lastError,
          lastStatus,
          candidateAliases,
          isCombo,
          shadowedNode,
          runtimeOptions?.correlationId ?? null,
          requestRetryLastErrorCode
        );
        // #14360, #24129: log synthesized pre-dispatch refusals (never for combo targets).
        const skip = { credentials, lastError, lastStatus, provider, model, response: noCredsRes };
        await recordNoCredentialsRejection(skip, rejectionScope, excludedConnectionIds.size > 0);
        const lastFailedConnectionId =
          excludedConnectionIds.size > 0
            ? Array.from(excludedConnectionIds)[excludedConnectionIds.size - 1]
            : null;
        // No account was selected for this response; don't report a previous attempt's plan.
        selectedConnectionPlan = null;
        const response = withRoutingTelemetry(noCredsRes, lastFailedConnectionId);
        // Cooldown responses already name the provider/model, and catalog 404s are local.
        return lastStatus === HTTP_STATUS.NOT_FOUND &&
          !credentials?.allRateLimited &&
          !credentials?.modelUnavailable
          ? markUpstreamNotFound(response)
          : response;
      }

      if (pendingFallback !== null) {
        const candidate = pendingFallback;
        pendingFallback = null;
        if (credentials.connectionId !== candidate.previousConnectionId) {
          accountFallbacks += 1;
          if (accountFallbackReasons.length < 8) accountFallbackReasons.push(candidate.reason);
        }
      }
      if (pendingStreamRetryConnectionId !== null) {
        if (credentials.connectionId === pendingStreamRetryConnectionId) {
          sameAccountRetries += 1;
        } else {
          accountFallbacks += 1;
          if (accountFallbackReasons.length < 8) {
            accountFallbackReasons.push("empty_content_sibling");
          }
        }
        pendingStreamRetryConnectionId = null;
      }
      // Refresh on every selected credential so fallback never reports a stale plan.
      selectedConnectionPlan =
        provider === "codex" ? getCodexPlanType(credentials.providerSpecificData) : null;
      const accountId = credentials.connectionId.slice(0, 8);
      const releaseOAuthSession = credentials.releaseOAuthSession ?? (() => {});
      // Undefined whenever the lease flag is off, which makes every release/hold below a no-op.
      const leaseId: string | undefined = credentials.routing?.leaseId;
      const releaseAttempt = () => {
        releaseOAuthSession();
        agyLease.release(leaseId);
      };
      if (agy.on) agy.attempted.add(credentials.connectionId);
      // #10348: redact the account prefix by default. Gated on the narrow
      // AUTH_LOG_INCLUDE_ACCOUNT_ID flag (default off) rather than the broad
      // `debugMode` setting — `debugMode` is a general dashboard-visibility
      // toggle unrelated to log privacy (its own default has changed
      // independently for unrelated reasons, see #10312/#10372), so deriving
      // redaction from it would make log leakage depend on an unrelated
      // setting. resolveFeatureFlag() reads straight from SQLite on every
      // call (no stale cache to invalidate) and fails safe (redacted) if the
      // lookup throws.
      let includeAccountId = false;
      try {
        includeAccountId = isFeatureFlagEnabled("AUTH_LOG_INCLUDE_ACCOUNT_ID");
      } catch {
        includeAccountId = false;
      }
      log.info("AUTH", `Using ${provider} account: ${includeAccountId ? accountId : "***"}...`);
      // #474: resolve bare placeholders to the connection's defaultModel.
      // The legacy override also replaces concrete bare model names.
      let effectiveModel =
        resolveBareModelToConnectionDefault(modelStr, model, credentials.defaultModel) ?? model;
      let requestBody =
        effectiveModel !== model ? { ...body, model: `${provider}/${effectiveModel}` } : body;
      // If the combo explicitly overrode the provider to a passthrough provider, we
      // must preserve the original unstripped modelStr so that proxy providers
      // (e.g., cline, kilocode) get the exact string they expect.
      if (provider !== resolvedProvider && getPassthroughProviders().has(provider)) {
        effectiveModel = modelStr;
        requestBody = { ...body, model: modelStr };
      }
      if (!runtimeOptions.reasoningDecision && runtimeOptions.reasoningIntent) {
        let connectionRouting;
        try {
          connectionRouting = await applyConnectionReasoningRule({
            requestBody,
            provider,
            effectiveModel,
            credentials,
            apiKeyInfo,
            reasoningIntent: runtimeOptions.reasoningIntent,
            reasoningDecision: runtimeOptions.reasoningDecision,
            requestRoutingTags: runtimeOptions.reasoningRequestTags,
          }).catch(agyLease.releasingRethrow(leaseId));
        } catch (error) {
          // The slot was taken above; a rule-store error must not keep the account occupied.
          releaseOAuthSession();
          throw error;
        }
        if (connectionRouting.response) {
          releaseAttempt();
          return connectionRouting.response;
        }
        requestBody = connectionRouting.body;
      }
      const effectiveRejection = await resolvedModelGate.effective(
        effectiveModel,
        requestBody.model,
        body?.model
      );
      if (effectiveRejection) {
        releaseAttempt();
        return effectiveRejection;
      }
      let injectedHandoff = null;
      const handoffSessionId = scopeHandoffSessionId(runtimeOptions.sessionId, apiKeyInfo?.id);
      if (
        comboStrategy === "context-relay" &&
        comboName &&
        handoffSessionId &&
        body?._omnirouteSkipContextRelay !== true
      ) {
        const handoff = getHandoff(handoffSessionId, comboName);
        if (handoff && handoff.fromAccount !== credentials.connectionId) {
          // Inject only after a real account switch. The combo loop itself cannot
          // reliably detect this because account selection happens inside auth.
          requestBody = injectHandoffIntoBody(requestBody, handoff, undefined, sourceFormat);
          injectedHandoff = handoff;
          log.info(
            "CONTEXT_RELAY",
            `Injecting handoff for session ${runtimeOptions.sessionId}: ${handoff.fromAccount.slice(
              0,
              8
            )} -> ${credentials.connectionId.slice(0, 8)}`
          );
        }
      }
      let refreshedCredentials;
      try {
        refreshedCredentials = await checkAndRefreshToken(provider, credentials).catch(
          agyLease.releasingRethrow(leaseId)
        );
      } catch (error) {
        releaseOAuthSession();
        if (!(error instanceof StaleCodexOperationError)) throw error;
        if (staleCodexReselected) return errorResponse(error.status, error.message);
        staleCodexReselected = true;
        continue;
      }
      const museBindFailure =
        museOwner &&
        muse.bindMuseOwner(museOwner, credentials, refreshedCredentials, releaseAttempt);
      if (museBindFailure) return museBindFailure;
      const storeEnabled = isOpenAIResponsesStoreEnabled(
        refreshedCredentials?.providerSpecificData ?? credentials?.providerSpecificData
      );
      if (provider === "codex" && storeEnabled && runtimeOptions.sessionId) {
        requestBody = ensureOpenAIStoreSessionFallback(requestBody, runtimeOptions.sessionId);
      }
      if (provider === "codex" && refreshedCredentials?.accessToken && credentials.connectionId) {
        const workspaceId =
          typeof refreshedCredentials?.providerSpecificData?.workspaceId === "string" &&
          refreshedCredentials.providerSpecificData.workspaceId.trim().length > 0
            ? refreshedCredentials.providerSpecificData.workspaceId
            : typeof credentials?.providerSpecificData?.workspaceId === "string" &&
                credentials.providerSpecificData.workspaceId.trim().length > 0
              ? credentials.providerSpecificData.workspaceId
              : undefined;
        registerCodexConnection(credentials.connectionId, {
          accessToken: refreshedCredentials.accessToken,
          ...(workspaceId ? { workspaceId } : {}),
        });
      }
      if (runtimeOptions.sessionId && body?._omnirouteInternalRequest !== "context-handoff") {
        touchSession(runtimeOptions.sessionId, credentials.connectionId);
        startQuotaMonitor(
          runtimeOptions.sessionId,
          provider,
          credentials.connectionId,
          refreshedCredentials
        );
      }
      let proxyInfo;
      const preResolvedEgress = reEgress.takePendingEgress(pendingEgress, credentials.connectionId);
      pendingEgress = null;
      try {
        proxyInfo = preResolvedEgress
          ? preResolvedEgress.proxyInfo
          : await safeResolveProxy(
              credentials.connectionId,
              apiKeyInfo?.id,
              provider,
              comboName,
              runtimeOptions.sessionAffinityKey ?? null
            ).catch(agyLease.releasingRethrow(leaseId));
      } catch (error) {
        releaseOAuthSession();
        throw error;
      }
      // #5217: sink for the proxy the executor pins internally (e.g. OpencodeExecutor
      // rotation) so the egress log below reflects the real egress, not "direct".
      // Also carries the masked rotation-account id (rotation attribution).
      const appliedProxySink: {
        proxy: unknown;
        upstreamStatus?: number;
        upstreamDispatchedAt?: number | null;
        rotationAccount?: string | null;
        reselectPoolMember?: () => Promise<unknown>;
      } = { proxy: null };
      // Capture the executor's real dispatch marker, even if its target times out before returning.
      runtimeOptions.trackComboDispatch?.(appliedProxySink);
      const proxyStartTime = Date.now();
      // A preferred API-key account can be given one shorter time-to-headers
      // deadline when a vetted sibling exists. Pins/leases/combo/Muse are excluded.
      const preferredDeadline = resolvePreferredConnectionUpstreamStartTimeoutMs(
        provider,
        credentials,
        requestUpstreamStartTimeoutMs,
        effectiveModel,
        preferredFailoverUsed ||
          hasForcedConnection ||
          runtimeOptions.managedLease ||
          museOwner ||
          customProviderNoReplay ||
          isCombo
          ? { ...preferredFailoverSettings, enabled: false }
          : preferredFailoverSettings
      );
      const transportRejection = await authorizeRequiredApiKeyStream(requestSignal, releaseAttempt);
      if (transportRejection) return transportRejection;
      const checkVisionUrls =
        runtimeOptions.requireNativeVision ||
        (runtimeOptions.isVirtualAutoCombo && isVisionCategoryAutoRoute(comboName));
      // 4. Execute chat via core after breaker gate checks (with optional TLS tracking)
      if (telemetry) telemetry.startPhase("connect");
      const accountFailoverAvailable = await agFailover.hasAlternateAntigravityAccount({
        provider,
        model: effectiveModel,
        connectionId: credentials.connectionId,
        excludedConnectionIds,
        allowedConnections: effectiveAllowedConnections,
        pinned: hasForcedConnection || Boolean(museOwner) || Boolean(runtimeOptions.managedLease),
      });
      let execution: Awaited<ReturnType<typeof dispatchChatWithAffinityEviction>>;
      try {
        execution = await dispatchChatWithAffinityEviction(
          {
            trustedComboLiveTest: forceLiveComboTest,
            bypassCircuitBreaker: forceLiveComboTest || hasForcedConnection,
            breaker,
            body: requestBody,
            provider,
            model: effectiveModel,
            refreshedCredentials,
            proxyInfo,
            appliedProxySink,
            log,
            clientRawRequest,
            request,
            requestPriority,
            credentials,
            apiKeyInfo,
            userAgent,
            comboName,
            comboStrategy,
            isCombo,
            isVirtualAutoCombo: runtimeOptions.isVirtualAutoCombo ?? false,
            comboNoLog: runtimeOptions.comboNoLog === true,
            comboStepId: runtimeOptions.comboStepId ?? null,
            comboExecutionKey:
              runtimeOptions.comboExecutionKey ?? runtimeOptions.comboStepId ?? null,
            extendedContext,
            modelApiFormat: apiFormat,
            resolvedThinkingEffort:
              effectiveModel === model && provider === resolvedProvider
                ? resolvedThinkingEffort
                : undefined,
            // Forward only the DB override, not the credential-blind format fallback.
            modelTargetFormat: customModelTargetFormat,
            runtimeModelInfo: resolved.modelInfo,
            providerProfile,
            cachedSettings: runtimeOptions.cachedSettings,
            skipUpstreamRetry: runtimeOptions.skipUpstreamRetry ?? false,
            accountFailoverAvailable,
            nonReplayableRequest: customProviderNoReplay,
            correlationId: runtimeOptions?.correlationId ?? null,
            conversationId: runtimeOptions?.conversationId ?? null,
            modelPinned: runtimeOptions?.modelPinned ?? false,
            routingComboId: runtimeOptions?.routingComboId ?? null,
            sessionAffinityKey: runtimeOptions.sessionAffinityKey ?? null,
            reasoningTransportFallback: runtimeOptions.reasoningTransportFallback ?? "drop",
            managedLease: runtimeOptions.managedLease ?? null,
            videoBridgeLog: runtimeOptions.videoBridgeLog,
            checkVisionUrls,
            previousResponseResumed: runtimeOptions.previousResponseResumed,
            fallbackAttempts: runtimeOptions.fallbackAttempts,
            requestUpstreamStartTimeoutMs: preferredDeadline.timeoutMs,
            beforeUpstreamAttempt:
              museOwner && muse.museBeforeUpstreamAttempt(museOwner, credentials),
            forcedConnectionId: hasForcedConnection ? forcedConnectionId : null, // #14116
            allowedConnections: effectiveAllowedConnections,
          },
          runtimeOptions
        );
      } catch (error) {
        releaseAttempt();
        throw error;
      }
      if (telemetry) telemetry.endPhase();
      if ("localResourcePressureResult" in execution) {
        agyLease.release(leaseId);
        return execution.localResourcePressureResult.response;
      }
      const { result, tlsFingerprintUsed, wasProviderProbe } = execution;
      // A streamed failure keeps its raw headers apart from `upstreamHeaders` (see ChatCoreErrorResult).
      const upstreamScopeHeaders =
        ("rawUpstreamHeaders" in result ? result.rawUpstreamHeaders : undefined) ??
        ("upstreamHeaders" in result ? result.upstreamHeaders : undefined);
      markCustomNodeResponsePolicies(provider, result, credentials?.providerSpecificData);
      if (!result.success) releaseOAuthSession();
      if (!result.success)
        retrySettings = noteFailedAnswer(retrySettings, result, upstreamScopeHeaders);
      if (result.success && agyLease.isStreamingAntigravityResponse(result.response))
        result.response = inheritProviderProbeResponse(
          result.response,
          agyLease.holdAntigravityLeaseThroughResponse(
            result.response,
            leaseId,
            clientRawRequest?.signal
          )
        );
      else agyLease.release(leaseId);
      const staleCodexFailure = !result.success && !isCodexResponseCurrent(result.response);
      if (
        staleCodexFailure &&
        isPassiveCodex(provider) &&
        (result.status === 401 || result.status === 403)
      ) {
        // Passive auth recovery already tried an eligible synchronized token below. Restarting
        // the whole request loses its rejection history and can replay an expired or rejected
        // token after an A -> B -> A rollback. Do not cool/exclude the replacement account.
        return result.response;
      }
      if (result.errorCode === STALE_CODEX_OPERATION_CODE || staleCodexFailure) {
        if (staleCodexReselected) {
          return staleCodexFailure
            ? withRoutingTelemetry(
                errorResponse(409, new StaleCodexOperationError().message),
                credentials?.connectionId
              )
            : result.response;
        }
        // A refresh the token endpoint rejected parks the account and leaves its plain 401
        // stale: revokedCredentialFailover still applies before reselecting.
        const revokedEnds = await recordRevokedBeforeReselect(revokedFailover, result, {
          ...servedRevokedAccount(credentials, refreshedCredentials),
          excluded: excludedConnectionIds,
          model,
          log,
        });
        if (revokedEnds) return withRoutingTelemetry(result.response, credentials.connectionId);
        staleCodexReselected = true;
        continue;
      }
      const proxyLatency = Date.now() - proxyStartTime;
      const providerAlias = PROVIDER_ID_TO_ALIAS[provider] || provider;
      const effectiveTargetFormat =
        getModelTargetFormat(providerAlias, model) ||
        getTargetFormat(provider, credentials.providerSpecificData) ||
        targetFormat;

      // Log the applied proxy and optional rotation attribution without blocking the response.
      const rotationAttributionOn = isRotationAttributionEnabled();
      void safeLogEvents({
        result,
        proxyInfo: mergeAppliedProxySink(proxyInfo, appliedProxySink),
        proxyLatency,
        provider,
        model,
        sourceFormat,
        targetFormat: effectiveTargetFormat,
        credentials,
        comboName,
        clientRawRequest,
        tlsFingerprintUsed,
        rotationAccount: rotationAttributionOn ? (appliedProxySink.rotationAccount ?? null) : null,
        correlationId: rotationAttributionOn ? (runtimeOptions?.correlationId ?? null) : null,
      });

      // An in-pipeline account rotation rewrites refreshedCredentials, not credentials.
      const servedConnectionId = refreshedCredentials?.connectionId || credentials.connectionId;
      if (result.success) {
        if (isCodexResponseCurrent(result.response, true)) {
          settleLockoutsAfterSuccess(provider, servedConnectionId, model, request?.headers);
          // The account just served the model it previously rejected: drop the exact-model
          // rejection (in memory and persisted, so a restart does not re-materialize it) for
          // what was actually dispatched — a bare request may have resolved to the connection
          // default — and for the effort-less base the lock writer also stored.
          if (provider === "codex" && model) {
            for (const served of codexServedModelVariants([model, effectiveModel])) {
              if (served !== model) clearModelLock(provider, servedConnectionId, served);
              clearCodexUnsupportedModel(servedConnectionId, served);
            }
          }
          if (provider === "codex" && forceLiveComboTest === true) {
            const owner = readCodexQuotaOwner(servedConnectionId);
            if (owner) armCodexQuotaRecovery(servedConnectionId, owner.epoch);
          }
        }
        // Acquired probes were settled inside execute(); other successes settle here or in combo.
        if (
          !wasProviderProbe &&
          classifyProviderBreakerResult(result, isCombo, forceLiveComboTest, provider) === "success"
        ) {
          breaker._onSuccess();
        }
        if (injectedHandoff && handoffSessionId && comboName) {
          deleteHandoff(handoffSessionId, comboName);
        }
        if (telemetry) telemetry.startPhase("finalize");
        if (telemetry) telemetry.endPhase();
        const successResponse = withRoutingTelemetry(
          museOwner ? muse.museRecordOutput(museOwner, result.response) : result.response,
          servedConnectionId
        );
        if (requestBody.stream === true) {
          return inheritResponsePolicies(
            successResponse,
            wrapResponseWithOAuthSessionRelease(successResponse, releaseOAuthSession)
          );
        }
        releaseOAuthSession();
        return successResponse;
      }
      // Custom JSON API node: the business call may already have taken effect. Surface
      // its failure as-is — no account cooldown, no replay on this or another connection.
      if (isNoReplayResponse(result.response)) {
        return withSelectedConnectionHeader(result.response, credentials.connectionId);
      }

      // Failover-only: another key or combo target may serve it; this connection is not replayed.
      failoverOnly.track(result.response, servedConnectionId, withRoutingTelemetry);
      // A trusted caller's deadline must not cool a shared connection.
      // A shorter *preferred* deadline may perform one in-request sibling hop,
      // without recording a connection failure or evicting session affinity.
      if (result.errorCode === REQUEST_SCOPED_UPSTREAM_TIMEOUT_CODE) {
        if (
          preferredDeadline.mayRotateOnRequestTimeout &&
          !(preferredFailoverUsed || singleUpstreamAttempt) &&
          requestSignal?.aborted !== true
        ) {
          preferredFailoverUsed = true;
          noteAccountFallback("pre_response_timeout", credentials.connectionId);
          preferredTimeoutOriginal = withRoutingTelemetry(
            result.response,
            credentials.connectionId
          );
          excludedConnectionIds.add(credentials.connectionId);
          log.info(
            "AUTH",
            "Preferred account response-start timed out; trying one eligible sibling"
          );
          continue;
        }
        return withRoutingTelemetry(result.response, credentials.connectionId);
      }
      // Never let generic account fallback or affinity eviction move a Muse caller.
      if (museOwner) {
        const museDelayMs = muse.museRetryDelay(
          museOwner,
          result,
          `${provider}/${model}`,
          requestSignal?.aborted === true || singleUpstreamAttempt
        );
        if (museDelayMs !== null) {
          await new Promise((resolve) => setTimeout(resolve, museDelayMs));
          sameAccountRetries += 1;
          routingWaitMs += Math.max(0, museDelayMs);
          continue;
        }
        if (muse.museFailureMarksAccount(result)) {
          await markAccountUnavailable(
            servedConnectionId,
            result.status,
            String(result.rawMessage ?? result.error ?? ""),
            provider,
            model,
            providerProfile,
            buildExhaustionOptions(runtimeOptions.correlationId ?? null, {
              isCombo,
              headers: result.response.headers,
            })
          );
          if (
            !(await shouldIsolateProbeFailures()) &&
            classifyProviderBreakerResult(result, isCombo, forceLiveComboTest) === "failure"
          ) {
            breaker._onFailure();
          }
        }
        return markUpstreamNotFound(muse.museFailureResponse(museOwner, result));
      }

      if (hasAccountQueue(provider)) {
        if (
          result.errorType === "account_queue_admission" &&
          result.errorCode === "QUEUED_ACCOUNT_UNAVAILABLE"
        ) {
          return withRoutingTelemetry(result.response, null);
        }
        if (result.errorType === "account_semaphore_capacity") {
          return withRoutingTelemetry(
            errorResponse(429, "The account request queue is full or its wait time expired.", {
              type: "rate_limit_error",
              code: "concurrency_limited",
              retryAfter: 1,
            }),
            null
          );
        }
      }

      // A hard-lease rejection must not mutate account state or retry.
      if (
        runtimeOptions.managedLease &&
        (result.errorType === "lease_error" || String(result.errorCode || "").startsWith("LEASE_"))
      ) {
        return result.response;
      }

      // #17132: a Quota Share absolute-cap block is a decision about THIS API key,
      // never about the shared connection. The pre-hook already finalized the
      // pending-request slot and built the clean 429 (operator reason + retry hint)
      // — return it untouched. Letting the 429 account-fallback machinery below run
      // on this result would cool down the shared connection (hurting the other
      // pool keys), poison the quota cache and trip the provider breaker over a
      // per-key policy decision — before the fix it even crashed on
      // `result.response.headers` (bare Response) and returned a 500/502.
      if (result.errorCode === "quota_share_blocked") {
        return withRoutingTelemetry(result.response, credentials.connectionId);
      }

      // Missing Cloud Code project assignment is configuration, not a transient failure.
      // Preserve the typed fail-closed 422; marking it unavailable would trigger cooldown
      // redispatch and repeat bootstrap within the same logical request.
      if (isAntigravityMissingProjectError(provider, result)) {
        markAntigravityMissingCloudCodeProject(credentials.connectionId);
        return withRoutingTelemetry(result.response, credentials.connectionId);
      }

      // Media incompatibility and request-shape errors belong to the input and target.
      // Cooling the connection down would reject later requests it could serve.
      if (
        (checkVisionUrls && result.errorCode === "unsupported_media_input") ||
        isRequestShapeError(result.status, result.error, provider)
      ) {
        return withRoutingTelemetry(result.response, credentials.connectionId);
      }

      const isAntigravityStreamReadinessFailure =
        provider === "antigravity" &&
        (result.errorCode === "STREAM_READINESS_TIMEOUT" ||
          result.errorCode === "STREAM_EARLY_EOF" ||
          result.errorType === "stream_timeout" ||
          result.errorType === "stream_early_eof");

      if (
        shouldRetryStreamReadinessTimeout(
          result.errorCode,
          streamReadinessTimeoutRetries,
          isCombo,
          requestSignal?.aborted === true
        ) &&
        !noInRequestFallback
      ) {
        streamReadinessTimeoutRetries += 1;
        log.warn(
          "STREAM",
          `${provider}/${model} produced no readiness event — retrying once on a fresh upstream request`
        );
        continue;
      }

      if (
        (result.errorType === "stream_timeout" ||
          result.errorType === "stream_early_eof" ||
          result.errorCode === "empty_response" ||
          (emptyTurnRecovery && result.errorCode === "empty_content")) &&
        !isAntigravityStreamReadinessFailure
      ) {
        // Bug #3758: flaky OpenAI-compatible upstreams (e.g. NVIDIA NIM) sometimes
        // send HTTP 200 then close the SSE early with zero useful frames
        // (STREAM_EARLY_EOF). That is a transient upstream glitch, not a bad key — so
        // allow exactly ONE bounded same-connection re-attempt before surfacing the
        // 502. The readiness-timeout retry is handled separately above. Do NOT mark
        // the account unavailable for the early close.
        if (
          shouldRetryStreamEarlyEof(result.errorCode, streamEarlyEofRetries) &&
          !noInRequestFallback &&
          // #16438 (flag-gated): never spend a retry on a client that already left, and
          // let the combo own empty_content recovery so the two layers never stack.
          !(emptyTurnRecovery && requestSignal?.aborted) &&
          !(isCombo && result.errorCode === "empty_content")
        ) {
          streamEarlyEofRetries += 1;
          pendingStreamRetryConnectionId = credentials.connectionId;
          if (result.errorCode === "empty_content") {
            runtimeOptions.emptyTurnConnectionId = credentials.connectionId;
          }
          log.warn(
            "STREAM",
            `${provider}/${model} closed the stream early before useful content — retrying once (attempt ${streamEarlyEofRetries})`
          );
          // Plain re-attempt of the same request: no markAccountUnavailable, no
          // excludedConnectionIds mutation (an early close is not a bad connection).
          continue;
        }

        // #8928: once the bounded same-connection retry is unavailable or exhausted,
        // remove only the affinity pin that still points at this failed connection. This lets
        // the next client retry select another eligible account without deleting a
        // pin that may already have moved to a healthy connection.
        const isTerminalStreamEarlyEof =
          result.errorCode === "STREAM_EARLY_EOF" || result.errorType === "stream_early_eof";

        if (isTerminalStreamEarlyEof && runtimeOptions.sessionAffinityKey) {
          try {
            const evicted = evictSessionAccountAffinityForConnection(
              runtimeOptions.sessionAffinityKey,
              provider,
              credentials.connectionId
            );
            if (evicted instanceof Promise) await evicted;
          } catch {
            // Best-effort: the current response still surfaces the original 502.
          }
        }

        // Stream readiness timeout is an upstream stall after an HTTP response was received,
        // not an account/quota failure. Do NOT mark the account unavailable here.
        if (
          isTerminalStreamEarlyEof &&
          !noInRequestFallback &&
          !earlyEofOriginal &&
          isEarlyEofSiblingFailoverOn()
        ) {
          // Retry spent and nothing emitted yet: one hop to a sibling (routing only, no mark).
          log.warn("STREAM", `${provider}/${model} early-EOF retry exhausted — trying one sibling`);
          noteAccountFallback("stream_early_eof", credentials.connectionId);
          earlyEofOriginal = withRoutingTelemetry(result.response, credentials.connectionId);
          excludedConnectionIds.add(credentials.connectionId);
          continue;
        }
        return withSelectedConnectionHeader(
          result.response,
          credentials?.connectionId,
          routingTelemetry()
        );
      }

      if (isAntigravityStreamReadinessFailure) {
        const classificationError = resolveStreamReadinessClassificationError(result);
        const { shouldFallback, cooldownMs } = await markAccountUnavailable(
          credentials.connectionId,
          result.status || HTTP_STATUS.BAD_GATEWAY,
          classificationError,
          provider,
          model,
          providerProfile,
          buildExhaustionOptions(runtimeOptions.correlationId ?? null, { isCombo })
        );

        if (shouldFallback && !noInRequestFallback) {
          log.warn(
            "AUTH",
            `Antigravity connection ${accountId}... produced no useful stream content, trying fallback connection`
          );
          if (Number.isFinite(cooldownMs) && cooldownMs > 0) {
            lastCooldownMs = cooldownMs;
            requestRetryLastCooldownMs = cooldownMs;
          }
          if (runtimeOptions.sessionAffinityKey) {
            try {
              const affinity = getSessionAccountAffinity(
                runtimeOptions.sessionAffinityKey,
                provider
              );
              if (affinity?.connectionId === credentials.connectionId) {
                deleteSessionAccountAffinity(runtimeOptions.sessionAffinityKey, provider);
              }
            } catch {
              // best-effort: selection also excludes this connection for the current retry.
            }
          }
          noteAccountFallback("stream_readiness", credentials.connectionId);
          excludedConnectionIds.add(credentials.connectionId);
          lastError = classificationError;
          lastStatus = result.status;
          requestRetryLastError = classificationError;
          requestRetryLastErrorCode = null;
          requestRetryLastStatus = result.status;
          continue;
        }
        return withRoutingTelemetry(result.response, credentials?.connectionId);
      }

      const isAntigravityPreResponseTimeout =
        provider === "antigravity" &&
        result.status === HTTP_STATUS.GATEWAY_TIMEOUT &&
        (result.errorType === "upstream_timeout" ||
          result.errorCode === ANTIGRAVITY_PRE_RESPONSE_TIMEOUT_CODE);

      if (isAntigravityPreResponseTimeout) {
        const { shouldFallback, cooldownMs } = await markAccountUnavailable(
          credentials.connectionId,
          result.status,
          result.error || ANTIGRAVITY_PRE_RESPONSE_TIMEOUT_CODE,
          provider,
          model,
          providerProfile,
          buildExhaustionOptions(runtimeOptions.correlationId ?? null, { isCombo })
        );

        if (shouldFallback && !noInRequestFallback) {
          log.warn(
            "AUTH",
            `Antigravity connection ${accountId}... timed out before response headers, trying fallback connection`
          );
          if (Number.isFinite(cooldownMs) && cooldownMs > 0) {
            lastCooldownMs = cooldownMs;
            requestRetryLastCooldownMs = cooldownMs;
          }
          if (runtimeOptions.sessionAffinityKey) {
            try {
              const affinity = getSessionAccountAffinity(
                runtimeOptions.sessionAffinityKey,
                provider
              );
              if (affinity?.connectionId === credentials.connectionId) {
                deleteSessionAccountAffinity(runtimeOptions.sessionAffinityKey, provider);
              }
            } catch {
              // best-effort: selection also excludes this connection for the current retry.
            }
          }
          noteAccountFallback("pre_response_timeout", credentials.connectionId);
          excludedConnectionIds.add(credentials.connectionId);
          lastError = result.error;
          lastStatus = result.status;
          requestRetryLastError = result.error;
          requestRetryLastErrorCode = null;
          requestRetryLastStatus = result.status;
          continue;
        }

        return withRoutingTelemetry(result.response, credentials?.connectionId);
      }

      if (result.errorType === "account_semaphore_capacity") {
        // Local concurrency pressure is not an upstream quota failure. Prefer another
        // account when possible; pinned combo steps fall through to combo orchestration.
        if (noInRequestFallback) {
          return withRoutingTelemetry(result.response, credentials?.connectionId);
        }

        log.warn(
          "AUTH",
          `Account ${accountId}... at local concurrency cap, trying fallback account`
        );
        noteAccountFallback("capacity", credentials.connectionId);
        excludedConnectionIds.add(credentials.connectionId);
        lastError = result.error;
        lastStatus = result.status;
        requestRetryLastError = result.error;
        requestRetryLastErrorCode = null;
        requestRetryLastStatus = result.status;
        continue;
      }

      // Per-IP 429 through a pool member: same account, untried member (sameAccountEgressRetry.ts).
      const reEgressTo = await reEgress.nextReEgress({
        status: result.status,
        upstreamStatus: appliedProxySink.upstreamStatus,
        provider,
        proxyInfo,
        appliedProxy: appliedProxySink.proxy,
        quotaText: String(result.rawMessage ?? result.error ?? ""),
        attempt: egressRetries,
        aborted: requestSignal?.aborted === true || singleUpstreamAttempt || retrySettings.refused,
        triedKeys: egressTriedKeys,
        resolveNext: () =>
          safeResolveProxy(credentials.connectionId, apiKeyInfo?.id, provider, comboName),
      });
      if (reEgressTo) {
        egressRetries += 1;
        sameAccountRetries += 1;
        log.info("PROXY", `${provider}/${model} per-IP 429, re-egress #${egressRetries}`);
        pendingEgress = { connectionId: credentials.connectionId, proxyInfo: reEgressTo.proxyInfo };
        preselectedCredentials = credentials;
        continue;
      }

      // Emergency fallback for budget exhaustion (402 / billing / quota keywords):
      // reroute to a free model (default provider/model: nvidia + nvidia/nemotron-3.5-super-vl-120b-a12b) exactly once.
      if (mayUseEmergencyModel(request, comboName, runtimeOptions)) {
        const fallbackDecision = await resolveEmergencyFallbackDecision(
          Number(result.status || 0),
          String(result.error || ""),
          Array.isArray(body?.tools) && body.tools.length > 0,
          runtimeOptions
        );

        if (isFallbackDecision(fallbackDecision)) {
          const fallbackModelStr = `${fallbackDecision.provider}/${fallbackDecision.model}`;
          const currentModelStr = `${provider}/${model}`;

          if (fallbackModelStr !== currentModelStr) {
            const fallbackBody = { ...body, model: fallbackModelStr };

            // Cap output on emergency fallback to avoid unexpected long responses.
            const maxTokens = Math.min(
              Number(
                fallbackBody.max_tokens ??
                  fallbackBody.max_completion_tokens ??
                  fallbackDecision.maxOutputTokens
              ) || fallbackDecision.maxOutputTokens,
              fallbackDecision.maxOutputTokens
            );
            fallbackBody.max_tokens = maxTokens;
            fallbackBody.max_completion_tokens = maxTokens;

            log.warn(
              "EMERGENCY_FALLBACK",
              `${currentModelStr} -> ${fallbackModelStr} | reason=${fallbackDecision.reason}`
            );

            const fallbackResponse = await handleSingleModelChat(
              fallbackBody,
              fallbackModelStr,
              clientRawRequest,
              request,
              comboName,
              apiKeyInfo,
              telemetry,
              {
                ...runtimeOptions,
                emergencyFallbackTried: true,
                forcedConnectionId: null,
                comboStepId: null,
                comboExecutionKey: null,
              },
              null, // no strategy for emergency fallback
              Boolean(comboName) // isCombo if comboName exists
            );

            if (fallbackResponse.ok)
              return markEmergencyFallback(fallbackResponse, currentModelStr, fallbackModelStr);

            log.warn(
              "EMERGENCY_FALLBACK",
              `Emergency fallback to ${fallbackModelStr} failed with status ${fallbackResponse.status}. Resuming original provider account fallback.`
            );
          }
        }
      }

      if (result.status === 429 && usesAntigravity429Budget(provider)) {
        antigravity429AlreadyRetried = true;
      }
      // A local answer to a re-send of a request Antigravity already refused is a verdict
      // on that request, not on the account: no cooldown, no exhaustion mark, no breaker.
      const isRefusalReplay = isAntigravityRefusalReplay(
        Number(result.status || 0),
        String(result.error || "")
      );

      // 6. Daily quota error check - must be executed before markAccountUnavailable
      // Check if it's a daily quota exhausted error (e.g., ModelScope/Kimi "today's quota for model")
      // Daily quota lockout overrides subsequent rate_limited lockout, ensuring lockout until tomorrow 0:00
      let dailyQuotaExhausted = false;
      // #7360: prefer the full un-sanitized upstream text over result.error
      // (truncated to its first line for the client response body) — Gemini's
      // TPM/RPD metric name and retry hint live on lines 2-3, after the
      // generic "quota exceeded" preamble on line 1.
      const errorStr = String(result.rawMessage ?? result.error ?? "");
      const failureKind =
        result.status === 429
          ? isSubscriptionQuotaText(errorStr.toLowerCase(), provider)
            ? "quota_exhausted"
            : classify429FromError({ status: result.status, message: errorStr })
          : undefined;
      if (result.status === 429 && isDailyQuotaExhausted(errorStr)) {
        // Parse which model is quota-limited
        const match = errorStr.match(/today's quota for model ([^,]+)/);
        const limitedModel = match ? match[1].trim() : model;

        // A direct single-model request carries no cachedSettings; use the settings this
        // handler already resolved for the request (#23005 follow-up).
        const mlSettings = resolveModelLockoutSettings(cachedRuntimeSettings);
        if (mlSettings.enabled && mlSettings.errorCodes.includes(result.status)) {
          // Lock until tomorrow 00:00. Antigravity meters per exact model (#8630).
          const lockScope = provider === "antigravity" ? "exact" : undefined;
          const lockResult = recordModelLockoutFailure(
            provider,
            servedConnectionId,
            limitedModel,
            "quota_exhausted",
            result.status,
            0,
            providerProfile,
            { maxCooldownMs: mlSettings.maxCooldownMs, scope: lockScope }
          );

          log.info(
            "MODEL_DAILY_QUOTA",
            JSON.stringify({
              connection: servedConnectionId.slice(0, 8),
              model: limitedModel,
              cooldownMs: lockResult.cooldownMs,
              failureCount: lockResult.failureCount,
            })
          );
        }

        dailyQuotaExhausted = true;
      }

      if (!dailyQuotaExhausted && !isRefusalReplay) {
        await maybeMarkChatAccountExhaustedFrom429({
          connectionId: servedConnectionId,
          provider,
          status: result.status,
          errorText: errorStr,
          model,
          passthroughModels: credentials.providerSpecificData?.passthroughModels,
          failureKind,
          headers: upstreamScopeHeaders,
        });
      }

      // #9708: retry a retryable pre-output transport failure once on the same
      // account (jittered 2-3s) before cooling the connection. A first 503/507
      // must not rotate away from a still-healthy Codex prompt-cache partition.
      // Skipped inside an emergency-fallback hop: that path guarantees exactly one
      // upstream call against the free fallback model (#1731) — an extra retry there
      // burns a second call against a provider we're already treating as a last resort.
      // Skipped for combo targets too: combo routing owns its own target-level
      // fallback/retry policy (per-target error handling in handleSingleModel,
      // then the next combo target) — a same-account retry here just delays that
      // policy and can surface the wrong terminal status when a later hop throws.
      const transportAttempts = sameAccountTransportRetries.get(credentials.connectionId) || 0;
      if (
        !failoverOnly.matches(result.response) &&
        !runtimeOptions.emergencyFallbackTried &&
        !runtimeOptions.providerFailoverPending &&
        !comboName &&
        !forceLiveComboTest &&
        !agFailover.isCapacityFailover503(accountFailoverAvailable, result) &&
        shouldRetrySameAccountTransport({
          provider,
          status: result.status,
          errorText: errorStr,
          errorCode: result.errorCode,
          errorType: result.errorType,
          attempt: transportAttempts,
          hasForcedConnection,
        })
      ) {
        sameAccountTransportRetries.set(credentials.connectionId, transportAttempts + 1);
        const waitMs = sameAccountTransportRetryDelayMs();
        log.warn(
          "RETRY",
          `${provider}/${model} retryable pre-output ${result.status} — retrying same account once after ${waitMs}ms`
        );
        const completed = await waitForCooldownAwareRetry(waitMs, requestSignal);
        if (!completed) {
          releaseOAuthSession();
          return errorResponse(499, "Request aborted");
        }
        sameAccountRetries += 1;
        routingWaitMs += waitMs;
        preselectedCredentials = credentials;
        continue;
      }

      // 8. Fallback to next account
      // A3 guard: if 401 and connection has extra keys, skip connection-level disable
      // (key-level failure already recorded in chatCore.ts via T07)
      // Check extra keys directly from credentials for reliability across restarts
      const hasExtraKeys =
        ((credentials.providerSpecificData?.extraApiKeys as string[] | undefined) ?? []).length >
          0 || connectionHasExtraKeys(credentials.connectionId);
      const is401 = result.status === 401;
      const spentClaudeAccount = readSpentClaudeAccount({
        provider,
        status: result.status,
        errorText: errorStr,
        connectionId: servedConnectionId,
        providerSpecificData: (refreshedCredentials ?? credentials).providerSpecificData,
      });
      const skipConnectionDisable =
        isRefusalReplay ||
        (!spentClaudeAccount && shouldSkipConnDisable(result, is401, hasExtraKeys, provider));

      // Anti-Avalanche Guard (opt-in): detect TPM / context-overflow rejections to suppress domino failover
      const avalancheRisk =
        (result.status === 429 || result.status === 400) && resolveAvalancheSettings().enabled
          ? evaluateAvalancheRisk({
              status: result.status,
              errorText: errorStr,
              provider,
              model: effectiveModel,
              promptTokens: estimateTokens(requestBody?.messages ?? requestBody),
            })
          : null;

      const { shouldFallback, cooldownMs } = skipConnectionDisable
        ? { shouldFallback: false, cooldownMs: 0 }
        : await runWithResponseFences(result.response, () =>
            markAccountUnavailable(
              servedConnectionId,
              result.status,
              errorStr,
              provider,
              model,
              providerProfile,
              buildExhaustionOptions(runtimeOptions.correlationId ?? null, {
                persistUnavailableState: !(
                  isCombo &&
                  result.status === 429 &&
                  (failureKind === "rate_limit" || failureKind === "transient")
                ),
                isCombo,
                headers: result.response.headers,
                quotaScopeHeaders: upstreamScopeHeaders,
                isAvalancheRisk: avalancheRisk?.isAvalancheRisk ?? false,
                avalancheCooldownMs: avalancheRisk?.suggestedCooldownMs,
                suppressFallback: avalancheRisk?.shouldSuppressFallback ?? false,
                structuredError: { code: result.errorCode, type: result.errorType },
                upstreamErrorBody: result.upstreamErrorBody,
                callerHeaders: clientRawRequest?.headers ?? null,
                spentClaudeAccount,
              })
            )
          );

      if (avalancheRisk?.shouldSuppressFallback) {
        log.warn(
          "ANTI_AVALANCHE",
          `${provider}/${model} cascading failover suppressed (${avalancheRisk.reason}, ~${avalancheRisk.promptTokens} tokens, attempt ${excludedConnectionIds.size + 1}) to prevent key exhaustion`
        );
        applyAvalancheSuppressionHeaders(result.response, avalancheRisk.reason);
      }

      // revokedCredentialFailover (opt-in): remember a revoked account for the rest of this
      // request. "any-account" (the default) records nothing (null) and changes nothing below.
      const revokedFailoverBlock = recordRevokedCredentialFailure(revokedFailover, result, {
        ...servedRevokedAccount(credentials, refreshedCredentials),
        model,
        log,
      });

      // An explicit pin (combo step `connectionId` / `x-omniroute-connection`) is an
      // operator instruction, not a suggestion: the account cooldown above is still
      // recorded, but selection must NOT silently rotate to a sibling account of the
      // same provider. Pinned steps fall through to combo orchestration, which moves
      // to the next target — with ITS own pin. Same rule the antigravity
      // stream-readiness / pre-response-timeout and account-semaphore paths above
      // already apply.
      // "none" keeps the revoked account's 401 as this request's answer (falls through below).
      if (shouldFallback && !noInRequestFallback && revokedFailoverBlock !== "none") {
        if (Number.isFinite(cooldownMs) && cooldownMs > 0) {
          lastCooldownMs = cooldownMs;
          requestRetryLastCooldownMs = cooldownMs;
        }
        log.warn("AUTH", `Account ${accountId}... unavailable (${result.status}), trying fallback`);
        // #6219: evict the sticky pin when its account fails over, so it is not reused.
        // Connection matching preserves pins for other healthy accounts.
        if (runtimeOptions.sessionAffinityKey) {
          try {
            const evicted = evictSessionAccountAffinityForConnection(
              runtimeOptions.sessionAffinityKey,
              provider,
              servedConnectionId
            );
            if (evicted instanceof Promise) await evicted;
          } catch {
            // best-effort: selection also excludes this connection for the current retry.
          }
        }
        noteAccountFallback(
          typeof result.status === "number" && result.status >= 100 && result.status <= 599
            ? "http_" + result.status
            : "upstream_error",
          credentials.connectionId
        );
        excludedConnectionIds.add(credentials.connectionId).add(servedConnectionId);
        // "other-workspace": the revoked account's workspace siblings are closed as well.
        if (revokedFailoverBlock)
          await excludeRevokedConnections(revokedFailover, excludedConnectionIds);
        lastError = result.error;
        lastStatus = result.status;
        requestRetryLastError = result.error;
        requestRetryLastErrorCode = upstreamErrorCodeOf(result);
        requestRetryLastStatus = result.status;
        continue;
      }

      // Isolate probe-origin failures from real-traffic breaker accounting (#9817).
      if (
        !isRefusalReplay &&
        !wasProviderProbe &&
        !(await shouldIsolateProbeFailures()) &&
        classifyProviderBreakerResult(result, isCombo, forceLiveComboTest, provider) === "failure"
      ) {
        breaker._onFailure();
      }

      return markUpstreamNotFound(withRoutingTelemetry(result.response, credentials?.connectionId));
    }
  }
}
