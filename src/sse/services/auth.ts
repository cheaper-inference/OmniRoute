import { shouldAbortFallbackOnCodeBuddyRestriction } from "@omniroute/open-sse/config/providerErrorRules.ts";
import {
  astraClientVersionRefusal,
  selectedAstraCatalog,
  refreshAstraCatalog,
} from "./astraInventory.ts";
import {
  MODEL_UNAVAILABLE_SELECTION,
  type CredentialSelectionOptions,
} from "./credentialSelectionOptions";
import { mayWriteCodexConnection, readCodexQuotaOwner } from "@/lib/db/codexConnectionFences";
import { isConnectionUnavailableToAuxiliaryActivity } from "@/lib/exclusiveLeaseIsolation";
import {
  recheckCodexQuotaRecovery,
  refreshCodexQuotaForRecovery,
  type CodexQuotaRecoveryBlocker,
} from "./codexQuotaRecoveryRecheck";
import { filterCodexQuotaWindows } from "@omniroute/open-sse/services/codexQuotaWindowPolicy.ts";
import { isMediaServiceEnabled, type ConnectionMediaKind } from "@/shared/constants/serviceKinds";
export type { CredentialSelectionOptions } from "./credentialSelectionOptions";
import {
  canUseQoderImageCredentials,
  qoderSupportsCallerTools,
} from "@omniroute/open-sse/services/qoderCapabilities";
import { isCodexFreePlan } from "@omniroute/open-sse/executors/codex/tools.ts";
import { randomUUID } from "crypto";
import { getProviderSearchPool } from "@omniroute/open-sse/services/providerConnectionPool.ts";
import { isMinimaxSpentWindow } from "@omniroute/open-sse/services/quotaTextCooldowns.ts";
import { getActiveAntigravityVerificationCooldown } from "@omniroute/open-sse/services/antigravityVerification.ts";
import { hydrateConnectionProviderSpecificData } from "./compatibleNodeBaseUrl.ts"; // #13452
import { extractGoogApiKeyHeader } from "./googApiKeyAuth.ts";
import {
  classifyGeminiProjectBlock,
  GEMINI_PROJECT_BLOCK_COOLDOWN_MS,
} from "./geminiProjectBlock.ts";
import {
  areAllProxiesStillDown,
  isCooldownRetrySkipRefusalsEnabled,
} from "./cooldownAwareRetry.ts";
import { isPerAccountCatalogProvider } from "./perAccountCatalogFilter.ts";
import { describeUpstreamFailure } from "@/shared/utils/upstreamError";
import {
  isOpenRouterGuardrailCode,
  isOpenRouterGuardrailRefusalBody,
  isRequestScopedMisalignmentRefusal,
} from "@omniroute/open-sse/utils/providerSafety.ts";
import { isMusePolicyRefusal } from "@omniroute/open-sse/services/musePolicyRefusal.ts";
import { usesMuseOAuthOwnership } from "./museSessionOwnership.ts";
import { isAntigravityRequestRefusal } from "@omniroute/open-sse/services/antigravity429Guard.ts";
import {
  buildAllExpiredCredentials,
  buildClosedQueuedAccountPool,
} from "./authExpiredCredentials.ts";
import { echoableModelLockStatus } from "./modelLockUpstreamStatus.ts";
import {
  isExpiryFirstDeadlineOrder,
  pickExpiryFirstConnection,
} from "./expiryFirstAccountSelection.ts";
import {
  isModelScopedFailure,
  isQuotaExhaustedSignal,
  isWorkspacePolicyBudget429,
} from "./modelScopedQuotaFailure.ts"; // #13548, #19314
import { isCIPayloadQuotaFailure } from "./ciPayloadQuotaFailure.ts";
import { applyRetiredModelLockout } from "./retiredModelLockout.ts";
import {
  getCachedRawProviderConnections,
  getCachedProviderNodes,
  getCachedSettings,
  getCachedProviderConnectionById,
} from "@/lib/db/readCache";
import {
  getProviderConnections,
  getProviderConnectionById,
  isCurrentApiKeyFailure,
  isCurrentModelRefusal,
  resetConnectionBackoff,
  touchConnectionLastUsed,
  clearConnectionErrorIfUnchanged,
} from "@/lib/db/providers";
import { mergeFencedAccountRoutingData } from "@/lib/db/providers/providerSpecificDataMerge";
import { getDbInstance } from "@/lib/db/core";
import { getRecentEgressIpForConnection, EGRESS_IP_LOOKUP_WINDOW_MS } from "@/lib/db/proxyLogs";
import { validateApiKey, type ApiKeyLookupOptions } from "@/lib/db/apiKeys";
import {
  getActiveExclusiveConnectionLease,
  hashLeaseOwnerId,
  type ExclusiveConnectionLease,
} from "@/lib/db/exclusiveConnectionLeases";
import {
  describePeakHourWindow,
  evaluatePeakHourProtection,
} from "@/lib/providers/peakHourProtection";
import { buildInferenceEnvCredentials } from "@/lib/providers/envApiKey";
import { isTerminalConnectionStatus } from "@/lib/providerAvailability";
import { isSystemApiKeySecret } from "@/lib/db/apiKeys/systemKey";
import { timingSafeCompare } from "@/shared/utils/timingSafeCompare";
import { toNumber } from "@/shared/utils/numeric";
import { isMicrosoftDesignerWebRetiredProviderId } from "@/shared/constants/designerWebRetirement";
import { isRuntimeRetiredProviderId } from "@/shared/constants/providerRetirement";
import { allowlistPermitsSyntheticNoAuth } from "./noAuthAllowlist";
import {
  createLazyConnectionView,
  toProviderConnection,
  type ProviderConnectionView,
} from "@/lib/db/providers/lazyConnectionView";
import { buildConnectionConcurrencyFields } from "./connectionConcurrencyFields.ts"; // #13700
import {
  filterFreshSessionAdmission,
  keepExpandedTargetWhenPinFull,
  needsFreshSessionAdmission,
} from "./freshSessionAdmission";
import { getConnectionErrorPenalty, getConnectionRecencyPenalty } from "./p2cScoreTerms.ts";
import {
  getFailureWindowSteps,
  isFailureWindowPenaltyEnabled,
  recordWindowedFailure,
  sortByFailureWindow,
} from "./failureWindowPenalty.ts";
import { isTierSpilloverEnabled, pickTierSpillover } from "./tierSpillover.ts";
import {
  hasNonQuotaCooldownSibling,
  isRestOfPoolOutOfQuota,
  markPoolWaitingOnQuota,
  withQuotaExhaustedMark,
} from "./quotaExhaustedPool.ts";
import { getP2CLatencyPenalties } from "@omniroute/open-sse/services/connectionLatencyTracker.ts";
import {
  getCachedClaudeQuotaScopeDecision as readClaudeScope,
  getQuotaCache,
  getQuotaWindowStatus,
  resolveQuotaWindow,
  hydrateCodexQuotaCacheForRequest,
  isQuotaExhaustedForRequest,
  isCodexSubscriptionExhaustedForRequest,
  getClaudeQuotaPreflightResetAt,
  getExhaustedQuotaWindowResetAt,
  resolveClaudeQuotaCooldownMs as resolveClaudeCooldown,
} from "@/domain/quotaCache";
import type { ClaudeQuotaScopeDecision } from "@/domain/quotaCacheClaudeScope";
import { resolveQuotaLimitPolicy, evaluateQuotaLimitPolicy } from "./quotaLimitPolicy";
import {
  shouldApplyQuotaCutoff,
  resolveMinRemainingPercent,
  isConfiguredCutoff,
} from "./quotaPreflightPolicy";
export { shouldApplyQuotaCutoff, resolveMinRemainingPercent } from "./quotaPreflightPolicy";
import { isCodexPaidCreditsEnabled } from "@/lib/providers/codexPaidCredits";
import {
  getQuotaScopeLabelForProvider,
  isAntigravityQuotaProvider,
} from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import {
  rehydrateAntigravityFamilyLocksForConnections,
  persistAntigravityFamilyCooldownIfQuota,
} from "@omniroute/open-sse/services/antigravityFamilyCooldown.ts";
import { markQuotaPreflightAccountUnavailable } from "./quotaPreflightUnavailable.ts";
import { buildSyntheticModelCooldown, pauseCooldownIfPaused } from "./noAuthModelCooldown.ts";
import { isRequestShapeError } from "./requestShape.ts";
import { getCreditsMode } from "@omniroute/open-sse/services/antigravityCredits.ts";
import { preferAntigravityConnectionsWithStoredProject } from "@omniroute/open-sse/services/antigravityProjectPersist.ts";
import { preferModalConnectionsWithBaseUrl } from "@omniroute/open-sse/config/modalBaseUrl.ts";
import {
  isAccountUnavailable,
  getUnavailableUntil,
  getEarliestRateLimitedUntil,
  cooldownUntilMs,
  formatRetryAfter,
  checkFallbackError,
  isModelLocked,
  getModelLockoutInfo,
  lockModel,
  lockExactModel,
  hasPerModelQuota,
  hasPerModelFailureScope,
  getRuntimeProviderProfile,
  recordModelLockoutFailure as recordModelLockoutFailureBase,
  isAuthoritativeRetryHintSource,
  upstreamResetDateIsAuthoritative,
  isProviderModelUnsupported400,
  isAccountSemaphoreFull,
} from "@omniroute/open-sse/services/accountFallback.ts";
import { copilotRejectionFlag, lockCopilotModelNotSupported } from "./copilotModelNotSupportedLock";
import {
  CODEX_CHATGPT_UNSUPPORTED_LOCK_MS,
  codexChatgptRejectionFlag,
  isCodexChatgptUnsupportedModelRejection,
  lockCodexChatgptModelNotSupported,
  rehydrateCodexChatgptModelLocks,
} from "@omniroute/open-sse/services/codexChatgptModelRejections.ts";
import { isCodexCallerVersionUntrustedForLock } from "@omniroute/open-sse/config/codexClient.ts";
import { persistCodexUnsupportedModel } from "@/lib/db/providers";
import { isSharedWalletCredits402 } from "@omniroute/open-sse/services/accountFallback/sharedWalletCredits.ts";
import {
  accountQueueTurnMatchesConnection,
  getActiveAccountQueueTurn,
} from "@omniroute/open-sse/services/combo/accountQueueTurn.ts";
import { resolveAvalancheCooldownMs } from "@omniroute/open-sse/services/accountFallback/antiAvalanche.ts";
import { recordCrossKeyModelFailure } from "@omniroute/open-sse/services/accountFallback/crossKeyModelCooldown.ts";
import { isModelScopedAccessDenial } from "@omniroute/open-sse/services/accountFallback/modelScopedAccessDenial.ts";
import { kimiRefusalScope } from "@omniroute/open-sse/services/kimiRefusal.ts";
import {
  isModelUnsupported401,
  isRequestLargerThanRateLimit,
} from "@omniroute/open-sse/services/accountFallback/perModelFailureScope.ts";
import { isChatGPTSubscriptionSharingQuota } from "@omniroute/open-sse/services/accountFallback/chatgptSubscriptionQuota.ts";
import { withDailyQuotaReset } from "@omniroute/open-sse/services/dailyQuotaResetHeader.ts";
import { postOutputFailureReachesLockout } from "@omniroute/open-sse/services/accountFallback/postOutputFailureStreak.ts";
import { isOpencodeFreeTierRefusalForProvider } from "@omniroute/open-sse/executors/opencodeGeoBlock.ts";
import { isOpencodeFreeTierSkipped } from "@omniroute/open-sse/services/opencodeFreeTierSkip.ts";
import { isLocalProvider } from "@omniroute/open-sse/config/providerRegistry.ts";
import {
  hasAccountQueue,
  configuredQueuedAccountCap,
} from "@omniroute/open-sse/services/accountQueuePolicy.ts";
import {
  adaptiveConnectionKey,
  resolveConnectionConcurrencyCap,
} from "@omniroute/open-sse/services/adaptiveConnectionConcurrency.ts";
import { isRateLimitEnabled } from "@omniroute/open-sse/services/rateLimitManager/protectionState.ts";
import { resolveAccountSemaphoreMaxConcurrency } from "@omniroute/open-sse/handlers/chatCore/executorHelpers.ts";
import {
  COOLDOWN_MS,
  PROVIDER_PROFILES,
  RateLimitReason,
} from "@omniroute/open-sse/config/constants.ts";
import * as oauthAuthBackoff from "./oauthAuthFailureBackoff.ts";
import { notifyRequestAuthFailure } from "@/lib/webhooks/connectionAuthFailed";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/errorSanitization.ts";
import {
  getProviderErrorRuleMatch,
  honorsRuleLockScope,
  isEgressBucketedLockScope,
  egressBucketedLockProviders,
} from "@omniroute/open-sse/config/providerErrorRules.ts";
import { preflightQuota } from "@omniroute/open-sse/services/quotaPreflight.ts";
import { resolveResilienceSettings } from "@/lib/resilience/settings";
import { resolveModelLockoutSettings } from "@/lib/resilience/modelLockoutSettings";
import {
  buildMixedAvailabilityError,
  isTransportCooldownErrorCode,
} from "../services/sameAccountTransportRetry";
import { syncHealthFromDB, type KeyHealth } from "@omniroute/open-sse/services/apiKeyRotator.ts";
import {
  classifyProviderError,
  isAntigravityAccountVerificationRequired,
  PROVIDER_ERROR_TYPES,
} from "@omniroute/open-sse/services/errorClassifier.ts";
import { resolveTerminalConnectionStatus, isPassiveCodex } from "./authTerminalStatus.ts";
import {
  ALIBABA_FREE_DRAINED_LOCK_MS,
  getAlibabaBillingMode,
  isAlibabaFreeQuotaExhaustedError,
  isAlibabaModelFreeDrained,
  isAlibabaModelStudioProvider,
  getAlibabaFreeDrainedModels,
  rehydrateAlibabaFreeDrainedModelLocks,
} from "@omniroute/open-sse/services/alibabaFreeTier.ts";
import { isTransientCodexCapacity429 } from "@omniroute/open-sse/services/codexAccount/capacity429.ts";
import {
  getCodexModelScope,
  getCodexQuotaWindowFilterForModel,
  toCodexScopedQuotaWindowName,
} from "@omniroute/open-sse/config/codexQuotaScopes.ts";
import {
  getCodexChildCooldown,
  isCodexChildUnavailable,
  isCodexTextQuotaPreflightCooldown,
} from "@omniroute/open-sse/services/codexAccount/index.ts";
import { skipDuringVacuum } from "@omniroute/open-sse/utils/activeVacuum.ts";
import {
  persistCodexChildCooldown,
  saveNowOrAfterVacuum,
  updateProviderConnection,
} from "./accountStateWrites";
import {
  getProviderById,
  resolveProviderId,
  NOAUTH_PROVIDERS,
  WEB_COOKIE_PROVIDERS,
} from "@/shared/constants/providers";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import {
  filterCodexPlanEligible,
  getCodexPlanType,
  isCodexPaidOnlyModel,
  isConnectionPlanEligible,
} from "@omniroute/open-sse/services/codexPlanEligibility.ts";
import {
  isRequestedModelAdvertised,
  loadAdvertisedModelsForConnections,
} from "./connectionModelInventory";
import { isCatalogFreeModel } from "@/shared/utils/freeModels";
import { isOpencodeGoPlanLimitExemptForModel } from "@omniroute/open-sse/config/opencodeGoFreeModels.ts";
import { handleFreeGoModelFailure } from "./opencodeGoFreeModelFailure";
import { getSessionAffinityStore } from "@/lib/db/sessionAccountAffinity";
import { applyStickyOnly } from "./quotaStickyOnly";
import { applyMaxActiveAccounts } from "./maxActiveAccounts";
import { applyOAuthSessionCap } from "./oauthSessionCap";
import {
  applySessionAffinityPin,
  formatSessionKeyForLog,
  isForcedConnectionMissingFromPool,
  isPauseBlocking,
  resolveForcedConnectionForCredentialPool,
  resolveSessionAffinityTtlMs,
  selectSessionAffinityConnection,
  planSessionAffinityConnection,
  syncSessionAffinityRuntimeFields,
  startsNewSessionsOnLru,
  compareLruConnections,
} from "./sessionAffinityPin";
import {
  EXPLICIT_INACTIVE_PROBE_INTERVAL_MS,
  lastExplicitProbeTime,
  noteExplicitProbe,
  selectExplicitInactiveProbe,
} from "./explicitInactiveProbe";
import {
  isAnonymousFallbackDisabledBySettings,
  isNoAuthProviderBlockedBySettings,
} from "./noAuthProviderSettings";
import { resolveAccountProxiesFromRegistry } from "./noAuthProxyResolution";
import { getNoAuthHydrationProviderIds } from "./noAuthProviderSiblings";
import { loadOptionalNoAuthApiKeyCredentials } from "./noAuthOptionalApiKey";
import { getResource404Bypass } from "./requestResourceHealth";
import { isVertexConnectionWidePermissionDenied } from "./vertexErrorClassifier";
import { isAliyunAccountStatePermissionDenied } from "./aliyunAccountStateClassifier";
import { isVertexSharedCapacity429 } from "@omniroute/open-sse/services/vertexSharedCapacity.ts";
import { maybeAutoDisableBannedAccount } from "./autoDisableBannedAccount";
import {
  buildAntigravityRoutingFields,
  releaseRoutingLeaseFromCredentials,
  reserveAntigravityLeaseForSelection,
  type AntigravityLease,
} from "./antigravityLeaseSelection";
import * as log from "../utils/logger";
import {
  fisherYatesShuffle,
  getNextFromDeckSync,
  planNextFromDeckSync,
} from "@/shared/utils/shuffleDeck";
import { readBanAutoDisablePolicy } from "@/shared/utils/banAutoDisablePolicy";
import { getProbeConnectionId, shouldIsolateProbeFailures } from "@/shared/utils/probeOrigin";
import {
  applyExclusiveConnectionLeasePolicy,
  invalidateManagedConnectionLease,
  mutateExclusiveConnectionLease,
} from "./exclusiveConnectionLeasePolicy";
import { readHeaderValue, type AuthRequestHeaders } from "./headerReader.ts";
import { readModelRateLimit } from "@omniroute/open-sse/services/accountFallback/commandCodeModelLimit.ts";
import { isRequestScopedServerFailure } from "./syntheticEmptyStream.ts";
import { getM365ReasoningCapSiblings } from "@omniroute/open-sse/services/m365ErrorPolicy.ts";
import {
  getOAuthSessionAvailability,
  reserveOAuthSession,
} from "@omniroute/open-sse/services/oauthSessionOccupancy.ts";
import {
  logCredentialPoolState,
  formatConnectionPrefixesForLog,
  buildConnectionRestrictionFailure,
  createNoAuthRefusalLogger,
  summarizeRejections,
  type ConnectionRestrictionSource,
} from "./credentialSelectionDiagnostics.ts";

import { pickPreferredConnection } from "./connectionPreference";
import { orderConnectionsForSelection } from "./connectionSelectionOrder.ts";
import { getConnectionQuotaHeadroomPercent } from "./connectionQuotaHeadroom.ts";
import { pickByLastUsed } from "./lastUsedOrder.ts";
import {
  SYNTHETIC_NOAUTH_CONNECTION_ID,
  buildSyntheticNoAuthCredentials,
  mergeNoAuthProviderSpecificData,
} from "./noAuthSyntheticCredentials.ts";

type JsonRecord = Record<string, unknown>;
interface RecoverableConnectionState {
  connectionId: string;
  testStatus?: string | null;
  lastError?: string | null;
  rateLimitedUntil?: string | null;
  errorCode?: string | number | null;
  lastErrorType?: string | null;
  lastErrorSource?: string | null;
}
export type ExclusiveLeaseSelectionResult = {
  exclusiveLease: ExclusiveConnectionLease;
  connectionId: string;
  provider: string;
};
interface CooldownInspectionState {
  connection: ProviderConnectionView;
  connectionCooldownMs: number | null;
  codexScopeCooldownMs: number | null;
  retryableModelCooldownMs: number | null;
}
const NON_RETRYABLE_MODEL_LOCKOUT_REASONS = new Set(["not_found", "not_found_local"]);
// Antigravity Gemini family 429 with no parseable upstream hint: seed the backoff at
// this base. Real upstream Retry-After hints still win — they flow through
// `exactCooldownMs` (usedUpstreamRetryHint), not this base. (#5222)
const ANTIGRAVITY_FAMILY_INFERRED_BASE_COOLDOWN_MS = 30_000;
function normalizeStatus(value: string | null): string {
  return (value || "").trim().toLowerCase();
}
// OpenRouter's paid balance and catalogued free-access models are billed
// separately — a paid-model 402 locks the connection as credits_exhausted,
// but that lock must not block catalogued free-access requests, or combo
// failover to free models never fires. Only catalogued free-access earns
// the exemption. Scoped to openrouter + credits_exhausted; all other
// statuses and providers stay excluded.
function isTerminalConnectionStatusForModel(
  connection: ProviderConnectionView,
  provider: string,
  requestedModel: string | null
): boolean {
  if (!isTerminalConnectionStatus(connection)) return false;
  if (
    provider === "openrouter" &&
    normalizeStatus(connection.testStatus) === "credits_exhausted" &&
    requestedModel &&
    isCatalogFreeModel("openrouter", requestedModel)
  ) {
    return false;
  }
  return true;
}

export { resolveQuotaLimitPolicy, evaluateQuotaLimitPolicy } from "./quotaLimitPolicy";
/**
 * Paid credits are the last resort: an account whose Codex subscription windows are spent
 * and that would be served only from paid credits waits while any candidate still has
 * subscription quota for this request.
 */
function holdBackCodexCreditOnlyAccounts<T extends ProviderConnectionView>(
  provider: string,
  connections: T[],
  requestedModel: string | null
): T[] {
  if (provider !== "codex") return connections;
  const creditOnly = connections.filter(
    (connection) =>
      isCodexPaidCreditsEnabled(provider, connection.providerSpecificData, requestedModel) &&
      isCodexSubscriptionExhaustedForRequest(connection.id, requestedModel)
  );
  if (creditOnly.length === 0 || creditOnly.length === connections.length) return connections;
  log.info(
    "AUTH",
    `${provider} | paid credits held back while ${connections.length - creditOnly.length} account(s) have subscription quota: ${creditOnly
      .map((connection) => connection.id.slice(0, 8))
      .join(", ")}`
  );
  return connections.filter((connection) => !creditOnly.includes(connection));
}
function parseFutureDateMs(value: string | null): number | null {
  if (!value) return null;
  // Tolerate numeric-epoch strings (e.g. "1781696905131.0") as well as ISO
  // strings — the rate_limited_until TEXT column can hold either (#3954).
  const ms = cooldownUntilMs(value);
  if (!Number.isFinite(ms) || ms <= Date.now()) return null;
  return ms;
}
function getEarliestFutureDate(candidates: Array<string | null>): string | null {
  return (
    candidates
      .map((candidate) => ({
        raw: candidate,
        ms: parseFutureDateMs(candidate),
      }))
      .filter((entry) => entry.ms !== null)
      .sort((a, b) => (a.ms as number) - (b.ms as number))[0]?.raw || null
  );
}
// #23838 — `retryAfter` is the park deadline (capped by #14359), i.e. when the account is
// rechecked. When every exhausted account's window resets later than that, name both the
// recheck and the reset instead of calling the recheck time a reset. An account with no known
// (or an already passed) window reset could come back at the recheck, so it keeps the plain
// wording rather than advertising a reset date that may be too late.
function describeCachedQuotaExhaustion(
  provider: string,
  retryAfter: string,
  windowResets: Array<string | null>
): { lastError: string; retryAfterHuman: string } {
  const prefix = `All ${provider} accounts have exhausted their quota (cached quota state, no upstream attempt;`;
  const retryAfterHuman = formatRetryAfter(retryAfter);
  const recheckMs = new Date(retryAfter).getTime();
  const resetMs = windowResets.map((reset) => parseFutureDateMs(reset));
  const allLater = resetMs.length > 0 && resetMs.every((ms) => ms !== null && ms > recheckMs);
  if (!allLater) {
    return { lastError: `${prefix} earliest ${retryAfterHuman})`, retryAfterHuman };
  }
  const windowResetMs = Math.min(...(resetMs as number[]));
  const recheckHuman = retryAfterHuman.replace(/^reset /, "recheck ");
  return {
    lastError: `${prefix} next ${recheckHuman}; quota window resets at ${new Date(windowResetMs).toISOString()})`,
    retryAfterHuman: recheckHuman,
  };
}
function getCachedQuotaResetAt(connectionId: string): string | null {
  const entry = getQuotaCache(connectionId);
  if (!entry?.quotas) return null;
  return getEarliestFutureDate(Object.values(entry.quotas).map((quota) => quota.resetAt));
}
/** Time until the 5-hour reset in the last MiniMax reading; null once that reset has passed. */
function getMinimaxWindowCooldownMs(connectionId: string): number | null {
  const resetAt = getQuotaCache(connectionId)?.quotas?.["session (5h)"]?.resetAt ?? null;
  const resetMs = parseFutureDateMs(resetAt);
  return resetMs ? resetMs - Date.now() : null;
}
function isRetryableModelLockoutReason(reason: unknown): boolean {
  return typeof reason === "string" && reason.length > 0
    ? !NON_RETRYABLE_MODEL_LOCKOUT_REASONS.has(reason)
    : false;
}
/**
 * #21889: null reads as "No active credentials", which is wrong when the accounts are fine and
 * the upstream does not have the model. Once this request tried an account, null stays: the
 * caller answers with the error that account got.
 */
function unavailableModelSelection(
  options: CredentialSelectionOptions,
  excludedConnectionIds: ReadonlySet<string>,
  lockReasons: Array<string | undefined>
) {
  const modelIsGone = lockReasons.some(
    (reason) => reason !== undefined && NON_RETRYABLE_MODEL_LOCKOUT_REASONS.has(reason)
  );
  return options.reportUnavailableModel && excludedConnectionIds.size === 0 && modelIsGone
    ? MODEL_UNAVAILABLE_SELECTION
    : null;
}
function getP2CConnectionScore(
  provider: string,
  connection: ProviderConnectionView,
  requestedModel: string | null = null,
  quotaResults?: Map<string, { blocked: boolean; exhausted: boolean }>
): { score: number; quotaHeadroomPercent: number | null } {
  let quotaBlocked: boolean;
  let quotaExhausted: boolean;

  if (connection.id && quotaResults?.has(connection.id)) {
    const cached = quotaResults.get(connection.id)!;
    quotaBlocked = cached.blocked;
    quotaExhausted = cached.exhausted;
  } else {
    quotaBlocked = evaluateQuotaLimitPolicy(provider, connection, requestedModel).blocked;
    quotaExhausted = isQuotaExhaustedForRequest(
      connection.id,
      provider,
      requestedModel,
      connection.providerSpecificData
    );
  }

  const quotaHeadroomPercent = getConnectionQuotaHeadroomPercent(
    provider,
    connection,
    requestedModel
  );

  let quotaPenalty = 0;
  if (quotaHeadroomPercent !== null) {
    quotaPenalty += Math.round((100 - quotaHeadroomPercent) / 8);
    if (quotaHeadroomPercent <= 10) quotaPenalty += 10;
    else if (quotaHeadroomPercent <= 25) quotaPenalty += 4;
  } else if (!quotaBlocked && !quotaExhausted) {
    quotaPenalty += 4;
  }

  const score =
    (quotaExhausted ? 200 : 0) +
    (quotaBlocked ? 80 : 0) +
    getConnectionErrorPenalty(connection) +
    Math.min(40, (connection.backoffLevel || 0) * 8) +
    quotaPenalty +
    Math.min(12, (connection.consecutiveUseCount || 0) * 2) +
    getConnectionRecencyPenalty(connection) +
    Math.min(6, Math.max(0, connection.priority || 0) - 1);

  return { score, quotaHeadroomPercent };
}
/**
 * Order two p2c candidates: negative when `a` should be picked, positive for `b`.
 *
 * @param provider - Provider id the candidates belong to.
 * @param a - First candidate.
 * @param b - Second candidate.
 * @param requestedModel - Model of the request, for quota and latency windows.
 * @param quotaResults - Pre-computed quota verdicts by connection id, when available.
 * @param latencyWeight - `p2cLatency.weight`; 0 leaves latency out of the comparison.
 * @param latencyOneSidedFloorMs - `p2cLatency.oneSidedFloorMs`; 0 keeps latency out while
 *   one candidate is unproven.
 * @returns Sort order for `[a, b]`.
 */
function compareP2CConnections(
  provider: string,
  a: ProviderConnectionView,
  b: ProviderConnectionView,
  requestedModel: string | null = null,
  quotaResults?: Map<string, { blocked: boolean; exhausted: boolean }>,
  latencyWeight = 0,
  latencyOneSidedFloorMs = 0
): number {
  const aScore = getP2CConnectionScore(provider, a, requestedModel, quotaResults);
  const bScore = getP2CConnectionScore(provider, b, requestedModel, quotaResults);
  const [aLatency, bLatency] = getP2CLatencyPenalties(
    a.id,
    b.id,
    requestedModel,
    latencyWeight,
    latencyOneSidedFloorMs
  );
  if (aScore.score + aLatency !== bScore.score + bLatency) {
    return aScore.score + aLatency - (bScore.score + bLatency);
  }

  const aHeadroom = aScore.quotaHeadroomPercent ?? -1;
  const bHeadroom = bScore.quotaHeadroomPercent ?? -1;
  if (aHeadroom !== bHeadroom) {
    return bHeadroom - aHeadroom;
  }

  if ((a.priority || 999) !== (b.priority || 999)) {
    return (a.priority || 999) - (b.priority || 999);
  }

  return a.id.localeCompare(b.id);
}
type AnonymousFallbackProviderDefinition = {
  anonymousFallback?: boolean;
  noAuth?: boolean;
};

/**
 * #4954 / #5217 (Gap 1) — no-auth providers persist a connection row whose
 * `providerSpecificData` carries `fingerprints` + `accountProxies`. Hydrate those
 * and resolve by-id Proxy Pool references to live records (./noAuthProxyResolution)
 * so the executor gets a resolved inline `proxy`. Best-effort: failures → empty.
 *
 * #7993: also checks sibling ids (see noAuthProviderSiblings.ts) so a
 * proxy/fingerprint row saved under a no-auth id is still found when
 * credentials are hydrated for an apikey-gateway id that shares its public
 * endpoint.
 */
async function loadNoAuthProviderSpecificData(
  providerId: string,
  serviceKind?: ConnectionMediaKind
): Promise<JsonRecord> {
  try {
    const providerIdsToQuery = getNoAuthHydrationProviderIds(providerId);
    const hydrated: JsonRecord = {};
    for (const pid of providerIdsToQuery) {
      const connectionsRaw = await getProviderConnections({ provider: pid });
      const connections = (Array.isArray(connectionsRaw) ? connectionsRaw : []).map(
        toProviderConnection
      );
      for (const conn of filterConnectionsForServiceKind(connections, serviceKind)) {
        mergeNoAuthProviderSpecificData(hydrated, conn);
      }
    }
    if (Array.isArray(hydrated.accountProxies)) {
      hydrated.accountProxies = await resolveAccountProxiesFromRegistry(hydrated.accountProxies);
    }
    return hydrated;
  } catch {
    return {};
  }
}
function providerCanUseSyntheticNoAuthFallback(providerId: string): boolean {
  const providerDef = getProviderById(providerId) as
    AnonymousFallbackProviderDefinition | undefined;
  const noAuthProviderDef = (
    NOAUTH_PROVIDERS as Record<string, AnonymousFallbackProviderDefinition | undefined>
  )[providerId];
  const webCookieProviderDef = (
    WEB_COOKIE_PROVIDERS as Record<string, AnonymousFallbackProviderDefinition | undefined>
  )[providerId];
  return (
    providerDef?.anonymousFallback === true ||
    noAuthProviderDef?.noAuth === true ||
    webCookieProviderDef?.noAuth === true
  );
}

/**
 * True only for API-key gateway providers whose synthetic anonymous fallback
 * eligibility comes from `anonymousFallback: true` on the static definition —
 * NOT for true no-auth providers (NOAUTH_PROVIDERS / WEB_COOKIE_PROVIDERS),
 * where the synthetic credential is the only credential path (blockedProviders
 * is the disable mechanism for those). `noAuthFallbackDisabledProviders` gates
 * exactly this subset.
 */
function isAnonymousFallbackOnlyProvider(providerId: string): boolean {
  const providerDef = getProviderById(providerId) as
    AnonymousFallbackProviderDefinition | undefined;
  const noAuthProviderDef = (
    NOAUTH_PROVIDERS as Record<string, AnonymousFallbackProviderDefinition | undefined>
  )[providerId];
  const webCookieProviderDef = (
    WEB_COOKIE_PROVIDERS as Record<string, AnonymousFallbackProviderDefinition | undefined>
  )[providerId];
  return (
    providerDef?.anonymousFallback === true &&
    noAuthProviderDef?.noAuth !== true &&
    webCookieProviderDef?.noAuth !== true
  );
}
async function maybeSyntheticNoAuthFallback(
  providerId: string,
  excludedConnectionIds: Set<string>,
  allowedConnections: string[] | null = null,
  pauseAsCooldown = false,
  requestedModelForPause?: string | null,
  restrictionSources?: readonly ConnectionRestrictionSource[],
  serviceKind?: ConnectionMediaKind
) {
  if (!providerCanUseSyntheticNoAuthFallback(providerId)) return null;
  const refuse = createNoAuthRefusalLogger(providerId, allowedConnections, restrictionSources);
  // Restricted callers must explicitly admit the synthetic connection.
  if (!allowlistPermitsSyntheticNoAuth(allowedConnections)) return refuse("allowlist");
  if (excludedConnectionIds.has(SYNTHETIC_NOAUTH_CONNECTION_ID)) return refuse("excluded");
  if (pauseAsCooldown) {
    const paused = pauseCooldownIfPaused(
      providerId,
      SYNTHETIC_NOAUTH_CONNECTION_ID,
      requestedModelForPause
    );
    if (paused) {
      refuse("paused");
      return paused;
    }
  } else if (isOpencodeFreeTierSkipped(providerId, Date.now(), requestedModelForPause)) {
    return refuse("paused");
  }
  if (
    isAnonymousFallbackOnlyProvider(providerId) &&
    (await isAnonymousFallbackDisabledBySettings(providerId))
  ) {
    return refuse("disabled");
  }
  // #4954: hydrate per-account proxy/rotation config off the connection row so
  // no-auth executors actually honor configured proxies.
  const providerSpecificData = await loadNoAuthProviderSpecificData(providerId, serviceKind);
  return buildSyntheticNoAuthCredentials(providerSpecificData);
}
function normalizeExcludedConnectionIds(
  excludeConnectionId: string | null,
  extraExcludedConnectionIds: string[] | null | undefined
): Set<string> {
  const normalized = new Set<string>();

  if (typeof excludeConnectionId === "string" && excludeConnectionId.trim().length > 0) {
    normalized.add(excludeConnectionId.trim());
  }

  if (Array.isArray(extraExcludedConnectionIds)) {
    for (const connectionId of extraExcludedConnectionIds) {
      if (typeof connectionId === "string" && connectionId.trim().length > 0) {
        normalized.add(connectionId.trim());
      }
    }
  }

  return normalized;
}
function buildPeakHourProtectionRateLimitedResult(
  provider: string,
  blockedByPeakHour: Array<{
    id: string;
    retryAfter: string;
    windowSummary: string;
  }>
) {
  const retryAfter =
    getEarliestFutureDate(blockedByPeakHour.map((entry) => entry.retryAfter)) ||
    new Date(Date.now() + 5 * 60 * 1000).toISOString();
  const blockedSummary = blockedByPeakHour
    .map((entry) => `${entry.id.slice(0, 8)}(${entry.windowSummary})`)
    .join("; ");

  log.info("AUTH", `${provider} | peak-hour protection filtered account(s): ${blockedSummary}`);

  return {
    allRateLimited: true,
    retryAfter,
    retryAfterHuman: formatRetryAfter(retryAfter),
    lastError: `All ${provider} accounts blocked by peak-hour protection`,
    lastErrorCode: 429,
  };
}

function buildQuotaPreflightRateLimitedResult(
  provider: string,
  blockedByPreflight: Array<{
    id: string;
    quotaPercent?: number;
    resetAt?: string | null;
    confirmedQuotaExhausted?: boolean;
  }>,
  markQuotaExhausted = false
) {
  const retryAfter =
    getEarliestFutureDate(blockedByPreflight.map((entry) => entry.resetAt ?? null)) ||
    new Date(Date.now() + 5 * 60 * 1000).toISOString();
  const blockedSummary = blockedByPreflight
    .map((entry) => {
      const percent = Number.isFinite(entry.quotaPercent)
        ? `${Math.round((entry.quotaPercent as number) * 100)}%`
        : "quota exhausted";
      return `${entry.id.slice(0, 8)}(${percent})`;
    })
    .join("; ");

  log.info("AUTH", `${provider} | quota preflight filtered account(s): ${blockedSummary}`);

  const result = {
    allRateLimited: true,
    retryAfter,
    retryAfterHuman: formatRetryAfter(retryAfter),
    lastError: `All ${provider} accounts blocked by quota preflight`,
    lastErrorCode: 429,
  };
  return markQuotaExhausted ? withQuotaExhaustedMark(result) : result;
}

// Provider-scoped mutexes prevent race conditions during account selection without
// serializing unrelated providers behind a single global lock.
const selectionMutexes = new Map<string, Promise<void>>();
function getSelectionMutexKey(provider: string, options: CredentialSelectionOptions): string {
  return [
    resolveProviderId(provider) || provider,
    options.forcedConnectionId ? `forced:${options.forcedConnectionId}` : "pool",
    options.lease ? `lease:${hashLeaseOwnerId(options.lease.context.leaseOwnerId)}` : "unmanaged",
  ].join(":");
}
function createSelectionLock(key: string) {
  const currentMutex = selectionMutexes.get(key) ?? Promise.resolve();
  let resolveMutex: (() => void) | undefined;
  const nextMutex = new Promise<void>((resolve) => {
    resolveMutex = resolve;
  });
  selectionMutexes.set(key, nextMutex);

  return {
    wait: currentMutex,
    release: () => {
      resolveMutex?.();
      if (selectionMutexes.get(key) === nextMutex) {
        selectionMutexes.delete(key);
      }
    },
  };
}

// ─── Anti-Thundering Herd: per-connection mutex for markAccountUnavailable ───
// Prevents multiple concurrent requests from marking the same connection
// unavailable in parallel, which was the root cause of cascading 502 lockouts.
const markMutexes = new Map<string, Promise<void>>();

// Requests in flight when a fault starts all fail with it. While the model is still locked for
// the same reason, a repeat hit is the same episode and must not climb the backoff ladder; a
// longer upstream hint than the cooldown already applied still extends the lock.
// shortcut: guards the markAccountUnavailable sites only, the combo and chat.ts callers of
// accountFallback.recordModelLockoutFailure still count every hit; move the guard there to cover them.
function recordModelLockoutFailure(...args: Parameters<typeof recordModelLockoutFailureBase>): {
  cooldownMs: number;
  failureCount: number;
} {
  const [provider, connectionId, model, reason, , , , options] = args;
  const lock = getModelLockoutInfo(provider, connectionId, model);
  if (lock && lock.reason === reason && lock.remainingMs > 0) {
    const appliedMs = lock.remainingMs + Date.now() - Date.parse(lock.lockedAt);
    // The applied cooldown is already clamped, so clamp a non-authoritative hint the same way
    // before comparing; an authoritative upstream reset keeps its full length.
    const cap = options?.maxCooldownMs;
    const rawHintMs = options?.exactCooldownMs;
    const hintMs =
      typeof rawHintMs === "number" &&
      typeof cap === "number" &&
      cap > 0 &&
      !options?.exactCooldownIsUpstreamReset
        ? Math.min(rawHintMs, cap)
        : rawHintMs;
    if (typeof hintMs !== "number" || hintMs <= appliedMs) {
      return { cooldownMs: lock.remainingMs, failureCount: lock.failureCount };
    }
  }
  return recordModelLockoutFailureBase(...args);
}

// Strict-Random shuffle deck moved to src/shared/utils/shuffleDeck.ts
// auth.ts plans the next card inside the provider-scoped selection mutex and commits it with the use.
// Re-export for backwards compat with existing test imports.
export { fisherYatesShuffle, getNextFromDeckSync as getNextFromDeck };
// Re-export readHeaderValue and AuthRequestHeaders from headerReader.ts for
// backwards compat with existing imports (e.g. googApiKeyAuth.ts).
export { readHeaderValue, type AuthRequestHeaders } from "./headerReader.ts";
export { extractSessionAffinityKey } from "./sessionAffinityPin";

function invalidateManagedLease(
  options: CredentialSelectionOptions,
  reason: Parameters<typeof invalidateManagedConnectionLease>[1]
) {
  invalidateManagedConnectionLease(options.lease, reason);
}

const QUOTA_REJECTION_META = Symbol("codexQuotaRejection");
type QuotaRejectionMeta = { kind: "policy" | "exhausted"; blockers: CodexQuotaRecoveryBlocker[] };

function quotaRecoveryBlocker(
  connection: ProviderConnectionView,
  requestedModel: string | null,
  kind: QuotaRejectionMeta["kind"]
): CodexQuotaRecoveryBlocker {
  const entry = getQuotaCache(connection.id);
  const policy = resolveQuotaLimitPolicy("codex", connection.providerSpecificData);
  const scope = getCodexQuotaWindowFilterForModel(requestedModel);
  const windowNames =
    kind === "policy"
      ? policy.windows
          .map((name) => toCodexScopedQuotaWindowName(name, requestedModel))
          .filter(
            (name) =>
              getQuotaWindowStatus(connection.id, name, policy.thresholdPercent)?.reachedThreshold
          )
      : Object.keys(
          filterCodexQuotaWindows(entry?.quotas ?? {}, connection.providerSpecificData)
        ).filter(
          (name) =>
            (!scope || scope(name)) &&
            getQuotaWindowStatus(connection.id, name, 100)?.reachedThreshold
        );
  return {
    connectionId: connection.id,
    windowNames,
    // Do not substitute fetchedAt: a Spark update cannot redate an old weekly denial.
    observedAts: windowNames
      .map((name) => resolveQuotaWindow(entry?.quotas ?? {}, name)?.observedAt ?? null)
      .concat(
        windowNames.length === 0 && entry && Object.keys(entry.quotas).length === 0
          ? [entry.fetchedAt]
          : []
      ),
  };
}
function quotaRejection<T extends object>(
  result: T,
  provider: string,
  options: CredentialSelectionOptions,
  meta: QuotaRejectionMeta,
  markQuotaExhausted = true
): T {
  if (provider === "codex" && options._deferQuotaLeaseInvalidation) {
    Object.defineProperty(result, QUOTA_REJECTION_META, { value: meta });
  } else {
    invalidateManagedLease(options, "QUOTA_UNAVAILABLE");
  }
  return markQuotaExhausted ? withQuotaExhaustedMark(result) : result;
}

type DeferredLeaseSelection = {
  commitSelectionSideEffects?: () => Promise<void> | void;
  selectNextLeaseCandidate?: (excludedConnectionId: string) => Promise<unknown>;
};

function planLastUsedCommit(
  connection: ProviderConnectionView,
  connections: ProviderConnectionView[],
  count: number
) {
  const now = new Date().toISOString();
  return async () => {
    await touchConnectionLastUsed(connection.id, count);
    connection.lastUsedAt = now;
    connection.consecutiveUseCount = count;
    syncSessionAffinityRuntimeFields(connections, connection);
  };
}

async function materializeConnection(
  connection: ProviderConnectionView,
  options: CredentialSelectionOptions,
  extra: DeferredLeaseSelection & {
    exclusiveLease?: ExclusiveConnectionLease;
    reactivatedFromInactive?: boolean;
    routingLease?: AntigravityLease;
    requestedModel?: string | null;
    selectedByApiKeyPreference?: boolean;
    preferredFallbackAvailable?: boolean;
    /** Chosen by an availability check: a dispatch must choose again to record the use. */
    useNotRecorded?: boolean;
  } = {}
) {
  const providerSpecificData = await hydrateConnectionProviderSpecificData(connection);
  const astra = await selectedAstraCatalog(
    connection,
    extra.requestedModel,
    options.codexClientVersion
  );
  const apiKeyHealth = providerSpecificData.apiKeyHealth as Record<string, KeyHealth> | undefined;
  if (apiKeyHealth) syncHealthFromDB(connection.id, apiKeyHealth);
  const releaseOAuthSession =
    options.reserveOAuthSession === true && connection.authType === "oauth" && options.sessionKey
      ? reserveOAuthSession(connection.id, options.sessionKey)
      : undefined;
  return {
    apiKey: connection.apiKey,
    accessToken: connection.accessToken,
    refreshToken: connection.refreshToken,
    expiresAt: connection.tokenExpiresAt || connection.expiresAt || null,
    projectId: connection.projectId,
    defaultModel: connection.defaultModel || null,
    copilotToken:
      typeof providerSpecificData.copilotToken === "string"
        ? providerSpecificData.copilotToken
        : null,
    providerSpecificData,
    id: connection.id,
    provider: connection.provider,
    authType: connection.authType,
    email: connection.email,
    connectionId: connection.id,
    testStatus: connection.testStatus,
    lastError: connection.lastError,
    lastErrorAt: connection.lastErrorAt,
    lastErrorType: connection.lastErrorType,
    lastErrorSource: connection.lastErrorSource,
    errorCode: connection.errorCode,
    rateLimitedUntil: connection.rateLimitedUntil,
    ...buildConnectionConcurrencyFields(connection),
    ...options.modelAvailability?.stampCredentials(connection),
    quotaWindowThresholds: connection.quotaWindowThresholds ?? null,
    ...(releaseOAuthSession ? { releaseOAuthSession } : {}),
    ...buildAntigravityRoutingFields(extra.routingLease, connection.id, extra.requestedModel),
    ...astra,
    ...extra,
  };
}

const PROVIDER_EXHAUSTED_DEDUPE_MS = 10 * 60 * 1000;
const lastProviderExhaustedAt = new Map<string, number>();

/** Webhook alert when every account of a provider cools down; one per provider per window. */
function notifyProviderExhausted(provider: string, connectionsCount: number, retryAfter: string) {
  const now = Date.now();
  const last = lastProviderExhaustedAt.get(provider);
  if (last !== undefined && now - last < PROVIDER_EXHAUSTED_DEDUPE_MS) return;
  lastProviderExhaustedAt.set(provider, now);
  void import("@/lib/webhookDispatcher")
    .then(({ notifyWebhookEvent }) =>
      notifyWebhookEvent("provider.exhausted", { provider, connectionsCount, retryAfter })
    )
    .catch(() => {
      /* webhook delivery is best-effort */
    });
}

/**
 * True when every account of the pool is cooling down at connection level. An account that the
 * selection filter never saw (a request-specific capability filter removed it) counts by its own
 * cooldown, so a usable account hidden from this request keeps the provider "up".
 */
function isWholeProviderRateLimited(
  pool: ProviderConnectionView[],
  filterStatus: Map<string, string>
): boolean {
  return pool.every((c) =>
    filterStatus.has(c.id)
      ? filterStatus.get(c.id) === "rateLimited"
      : isAccountUnavailable(c.rateLimitedUntil)
  );
}

/**
 * True when the active Codex pool (narrowed by an API key's `allowedConnections`) is
 * non-empty and every account is plan-ineligible for the paid-only `requestedModel`.
 * Lets a caller explain an empty credential result as "needs a paid plan" instead of
 * "no credentials".
 */
export async function isCodexPoolPlanIneligibleForModel(
  requestedModel: string | null | undefined,
  allowedConnections: string[] | null = null,
  serviceKind?: ConnectionMediaKind
): Promise<boolean> {
  if (!isCodexPaidOnlyModel(requestedModel)) return false;
  const rows = await getCachedRawProviderConnections({ provider: "codex", isActive: true });
  const active = filterConnectionsForServiceKind(
    (Array.isArray(rows) ? rows : []).map(createLazyConnectionView),
    serviceKind
  );
  const pool = allowedConnections?.length
    ? active.filter((connection) => allowedConnections.includes(connection.id))
    : active;
  return pool.length > 0 && filterCodexPlanEligible("codex", pool, requestedModel).length === 0;
}

/** The account whose concurrency slot this request already holds, when it is in `connections`. */
function findReservedAccount(
  provider: string,
  connections: ProviderConnectionView[]
): ProviderConnectionView | undefined {
  const activeTurn = getActiveAccountQueueTurn();
  if (!activeTurn?.isHeld()) return undefined;
  return connections.find((connection) =>
    accountQueueTurnMatchesConnection(activeTurn, provider, connection.id, connection.provider)
  );
}

/**
 * Move the slot this request holds to the account the strategy chose. False when another request
 * took that account's last slot meanwhile; the held account is then still there to choose.
 */
async function moveReservedSlotTo(
  provider: string,
  chosen: ProviderConnectionView,
  connections: ProviderConnectionView[]
): Promise<boolean> {
  const reserved = findReservedAccount(provider, connections);
  if (!reserved || reserved.id === chosen.id) return true;
  return (await getActiveAccountQueueTurn()?.moveTo(chosen.id)) ?? true;
}

/**
 * Skip accounts at their effective execution cap, including provider defaults and adaptive
 * limits. Keep the original order when every account is full (or there is no cap). A request that
 * holds a slot chooses among its own account and the ones that slot can move to.
 */
function skipFullAccounts(
  provider: string,
  connections: ProviderConnectionView[],
  providerDefault: number | null | undefined
): ProviderConnectionView[] {
  const reserved = findReservedAccount(provider, connections);
  const heldTurn = reserved && getActiveAccountQueueTurn();
  const open = connections.filter((connection) => {
    if (connection === reserved) return true;
    if (heldTurn && !heldTurn.canMoveTo(connection.id)) return false;
    const fields = buildConnectionConcurrencyFields(connection);
    if (hasAccountQueue(provider)) {
      fields.maxConcurrent = configuredQueuedAccountCap(
        provider,
        fields.maxConcurrent,
        providerDefault
      );
    }
    const cap = resolveConnectionConcurrencyCap(
      resolveAccountSemaphoreMaxConcurrency(fields, isRateLimitEnabled(connection.id), provider),
      providerDefault,
      adaptiveConnectionKey(provider, connection.id)
    );
    return !isAccountSemaphoreFull(provider, connection.id, cap);
  });
  return open.length > 0 ? open : connections;
}

function filterConnectionsForServiceKind(
  connections: ProviderConnectionView[],
  kind?: ConnectionMediaKind
): ProviderConnectionView[] {
  if (!kind) return connections;
  return connections.filter((conn) => isMediaServiceEnabled(conn.providerSpecificData, kind));
}

function filterQoderCredentialCapabilities(
  provider: string,
  connections: ProviderConnectionView[],
  options: CredentialSelectionOptions
): ProviderConnectionView[] {
  if (provider !== "qoder") return connections;
  if (options.requireQoderImagePat) return connections.filter(canUseQoderImageCredentials);
  if (options.requireToolCalling) return connections.filter(qoderSupportsCallerTools);
  return connections;
}

/** cost-optimized pick: the lowest priority value (lower = cheaper/preferred), on a copy. */
function pickLowestPriority<T extends { priority?: number | null }>(connections: T[]) {
  return [...connections].sort((a, b) => (a.priority || 999) - (b.priority || 999))[0];
}

/**
 * Get provider credentials from localDb
 * Filters out unavailable accounts and returns the selected account based on strategy
 * @param {string} provider - Provider name
 * @param {string|null} excludeConnectionId - Connection ID to exclude (for retry with next account)
 */
/**
 * Whether a model lock keeps this connection out of selection. A short lock (remaining
 * time within `bypassCeilingMs`) is passable when the caller allows it; 0 = never.
 */
function isModelLockBlocking(
  provider: string,
  connectionId: string,
  model: string,
  bypassCeilingMs: number
): boolean {
  if (!isModelLocked(provider, connectionId, model)) return false;
  if (bypassCeilingMs <= 0) return true;
  const remainingMs = getModelLockoutInfo(provider, connectionId, model)?.remainingMs ?? Infinity;
  return remainingMs > bypassCeilingMs;
}

export async function getProviderCredentials(
  provider: string,
  excludeConnectionId: string | null = null,
  allowedConnections: string[] | null = null,
  requestedModel: string | null = null,
  options: CredentialSelectionOptions = {}
) {
  // Keep the caller's scope for catalog evidence, even when selection is pinned.
  const inventoryAllowlist = allowedConnections;
  // The opt-in changes admission, not the configured step's account identity.
  // Even a broader explicit allowlist must not permit affinity or quota fallback
  // to retarget the step to a sibling. Managed leases retain their own policy.
  const admissionPin =
    options.comboPinnedSessionAdmission && !options.lease ? options.forcedConnectionId : null;
  if (admissionPin) {
    if (allowedConnections && !allowedConnections.includes(admissionPin)) {
      return buildConnectionRestrictionFailure(
        provider,
        1,
        allowedConnections,
        options.connectionRestrictionSources
      );
    }
    allowedConnections = [admissionPin];
  }
  if (isMicrosoftDesignerWebRetiredProviderId(provider)) {
    invalidateManagedLease(options, "AUTHORIZATION_CHANGED");
    log.warn("AUTH", "Retired provider credential selection denied");
    return null;
  }

  if (isRuntimeRetiredProviderId(provider)) {
    invalidateManagedLease(options, "CONNECTION_INELIGIBLE");
    log.warn("AUTH", "Retired provider rejected before credential selection");
    return null;
  }

  const probeConnectionId = getProbeConnectionId();
  if (probeConnectionId) {
    if (
      probeConnectionId === SYNTHETIC_NOAUTH_CONNECTION_ID ||
      (allowedConnections && !allowedConnections.includes(probeConnectionId))
    ) {
      return null;
    }
    allowedConnections = [probeConnectionId];
    // Ordinary forced pins can yield to affinity, cooldowns or quota. Keep the
    // probe inside the selected account's pool and leave conversation pins alone.
    options = { ...options, forcedConnectionId: probeConnectionId, sessionKey: null };
  }

  const selectionLock = options._leaseRetryWithLockHeld
    ? null
    : createSelectionLock(getSelectionMutexKey(provider, options));

  try {
    await selectionLock?.wait;

    // No-auth providers need no DB connection — return synthetic credentials
    // so the executor receives a valid credentials object without auth headers being added.
    const resolvedId = resolveProviderId(provider);
    const providerMaps: Record<string, { noAuth?: boolean } | undefined>[] = [
      NOAUTH_PROVIDERS as Record<string, { noAuth?: boolean } | undefined>,
      WEB_COOKIE_PROVIDERS as Record<string, { noAuth?: boolean } | undefined>,
    ];
    if (providerMaps.some((map) => map[resolvedId]?.noAuth)) {
      if (await isNoAuthProviderBlockedBySettings(resolvedId)) return null;
      // #3061: there is only one synthetic "noauth" connection for a no-auth
      // provider. If the caller already tried and excluded it (account-fallback
      // after a persistent upstream error), do NOT hand it back — that would let
      // the chat fallback loop re-select "noauth" forever (no real DB row → no
      // cooldown to brake it), writing logs every iteration until the disk fills.
      // Returning null here lets the handler stop after a single attempt.
      const excludedForNoAuth = normalizeExcludedConnectionIds(
        excludeConnectionId,
        options.excludeConnectionIds
      );
      const optionalKey = await loadOptionalNoAuthApiKeyCredentials(
        resolvedId,
        excludedForNoAuth,
        options.serviceKind
      );
      if (
        optionalKey &&
        (!allowedConnections ||
          allowedConnections.length === 0 ||
          allowedConnections.includes(optionalKey.connectionId))
      ) {
        return optionalKey;
      }
      // #9057: an allowlist that does not name "noauth" falls through to the normal
      // connection-selection path so the allowlist is respected.
      if (allowlistPermitsSyntheticNoAuth(allowedConnections)) {
        // #13483: check model-only lockout before handing back the synthetic
        // connection. Without this, a locked model (e.g. 400 model_capacity)
        // is retried on every request because the noauth path short-circuits
        // before the per-connection status pass that classifies modelLocked.
        const modelLockout = requestedModel
          ? getModelLockoutInfo(resolvedId, SYNTHETIC_NOAUTH_CONNECTION_ID, requestedModel)
          : null;
        if (modelLockout && modelLockout.remainingMs > 0) {
          // A not-found style lock means the model is gone; any other lock is a
          // temporary cooldown that the chat handler can wait out or answer with a 429.
          return isRetryableModelLockoutReason(modelLockout.reason)
            ? buildSyntheticModelCooldown(
                resolvedId,
                requestedModel!,
                modelLockout,
                SYNTHETIC_NOAUTH_CONNECTION_ID
              )
            : unavailableModelSelection(options, excludedForNoAuth, [modelLockout.reason]);
        }
        return await maybeSyntheticNoAuthFallback(
          resolvedId,
          excludedForNoAuth,
          allowedConnections,
          true,
          requestedModel,
          options.connectionRestrictionSources,
          options.serviceKind
        );
      }
    }

    const allowSuppressedConnections = options.allowSuppressedConnections === true;
    // A combo's same-model retry on its last target may pass only a SHORT model lock
    // (the one its own transient failure just created). A longer declared reset (e.g. a
    // 160h quota window) keeps blocking: the extra upstream call could not succeed.
    const modelLockBypassCeilingMs =
      options.allowModelLockedConnections === true
        ? ((await getRuntimeProviderProfile(provider))?.baseCooldownMs ?? 0)
        : 0;
    const allowRateLimitedConnections =
      allowSuppressedConnections || options.allowRateLimitedConnections === true;
    const bypassQuotaPolicy = options.bypassQuotaPolicy === true;
    const ignoreCachedQuotaExhaustion = options.ignoreCachedQuotaExhaustion === true;
    let forcedConnectionId =
      typeof options.forcedConnectionId === "string" && options.forcedConnectionId.trim().length > 0
        ? options.forcedConnectionId.trim()
        : null;
    const excludedConnectionIds = normalizeExcludedConnectionIds(
      excludeConnectionId,
      options.excludeConnectionIds
    );

    // Fetched early so the session-affinity-pin override (#5903) can consult
    // the TTL before forcedConnectionId narrows the connection pool.
    const settings = await getCachedSettings();
    const sessionAffinityTtlMs = resolveSessionAffinityTtlMs(provider, options, settings);

    // Fix #922: Check for aliases (nvidia/nvidia_nim) to ensure credentials are found
    const providersToSearch = await getProviderSearchPool(provider);
    const connectionResults = await Promise.all(
      providersToSearch.map((p) => getCachedRawProviderConnections({ provider: p, isActive: true }))
    );
    const connectionsRaw = connectionResults.filter(Array.isArray).flat();

    const activeInventoryConnections = (Array.isArray(connectionsRaw) ? connectionsRaw : [])
      .map(createLazyConnectionView)
      .filter((conn) => conn.id.length > 0);
    let connections = filterConnectionsForServiceKind(
      activeInventoryConnections,
      options.serviceKind
    );
    if (isAlibabaModelStudioProvider(provider)) {
      for (const conn of connections) {
        rehydrateAlibabaFreeDrainedModelLocks(
          provider,
          conn.id,
          conn.providerSpecificData as Record<string, unknown>
        );
      }
    }
    rehydrateAntigravityFamilyLocksForConnections(provider, connections);
    // Codex + ChatGPT-account model rejections survive a restart as exact-model locks on the
    // connection row; re-materialize them before any filtering reads isModelLocked().
    rehydrateCodexChatgptModelLocks(provider, connections);
    // allowedConnections: restrict to specific connection IDs (from API key policy, #363)
    if (inventoryAllowlist?.length) {
      connections = connections.filter((conn) => inventoryAllowlist.includes(conn.id));
    }
    // The active, key-scoped pool before any pin narrows it: per-account catalogs (antigravity/agy)
    // judge "does some account list the model" over the whole pool, not just the pinned account.
    // Codex entitlements and Azure deployment ownership are known across all active accounts,
    // even when a key's allowlist prevents selecting the account that advertises the model.
    const inventoryPoolConnections =
      provider === "codex" || resolvedId === "azure-openai"
        ? activeInventoryConnections
        : connections;
    if (admissionPin) {
      connections = connections.filter((conn) => conn.id === admissionPin);
    }
    connections = preferModalConnectionsWithBaseUrl(resolvedId, connections, forcedConnectionId);
    let explicitProbeKind: "probe" | "suppressed" | "skip" = "skip";
    if (
      !probeConnectionId &&
      forcedConnectionId &&
      !connections.some((c) => c.id === forcedConnectionId)
    ) {
      const pinnedRaw = await getCachedProviderConnectionById(forcedConnectionId);
      const candidate = pinnedRaw ? toProviderConnection(pinnedRaw) : null;
      const pinnedRow =
        !options.serviceKind ||
        isMediaServiceEnabled(candidate?.providerSpecificData, options.serviceKind)
          ? candidate
          : null;
      const nowMs = Date.now();
      const decision = selectExplicitInactiveProbe({
        forcedConnectionId,
        activeConnections: connections,
        pinnedRow,
        providersToSearch,
        allowedConnectionIds: allowedConnections ?? null,
        nowMs,
        lastProbeAtMs: lastExplicitProbeTime(forcedConnectionId),
        intervalMs: EXPLICIT_INACTIVE_PROBE_INTERVAL_MS,
      });
      explicitProbeKind = decision.kind;
      if (decision.kind === "probe" && pinnedRow) {
        // Opted-in preflight discards its credentials. Only dispatch spends the probe.
        if (!(admissionPin && options.affinityReadOnly)) {
          noteExplicitProbe(forcedConnectionId, nowMs);
        }
        connections = [pinnedRow];
      }
    }
    const probeStamp =
      explicitProbeKind === "probe" ? { reactivatedFromInactive: true as const } : {};
    const forcedConnectionEligible = connections.some((conn) => conn.id === forcedConnectionId);
    if (options.lease && forcedConnectionId && !forcedConnectionEligible) return null;
    if (options.lease?.mode === "request" && forcedConnectionId) {
      const activeLease = getActiveExclusiveConnectionLease(options.lease.context.leaseOwnerId);
      if (activeLease && activeLease.connectionId !== forcedConnectionId) {
        return { leaseConnectionMismatch: true };
      }
    }

    const isCodexScopeUnavailable = (
      connection: ProviderConnectionView,
      model: string | null
    ): boolean =>
      provider === "codex" &&
      isCodexChildUnavailable(connection, model) &&
      !(options.requirePaidCodexPlan && isCodexTextQuotaPreflightCooldown(connection, model));

    // Normal SQLite selection reads in place. Probes pass an explicit snapshot
    // (even on a miss) so neither forced-pin lookup nor lease planning cleans it up.
    const affinityStore = getSessionAffinityStore();
    const affinityRecord =
      (options.affinityReadOnly || affinityStore.driver === "redis") &&
      options.sessionKey &&
      sessionAffinityTtlMs > 0
        ? await affinityStore.get(options.sessionKey, provider, sessionAffinityTtlMs, undefined, {
            readOnly: options.affinityReadOnly,
          })
        : undefined;
    if (!options.lease) {
      const targetConnectionId = forcedConnectionId;
      forcedConnectionId =
        applySessionAffinityPin({
          affinityRecord,
          forcedConnectionId,
          options,
          sessionAffinityTtlMs,
          connections,
          provider,
          requestedModel,
          excludedConnectionIds,
          isTerminalConnectionStatus: (connection) =>
            isTerminalConnectionStatus(connection) ||
            (isAntigravityQuotaProvider(provider) &&
              Boolean(
                getActiveAntigravityVerificationCooldown({
                  provider,
                  providerSpecificData: connection.providerSpecificData,
                })
              )),
          isCodexScopeUnavailable,
          isQuotaPolicyBlocked: (c) =>
            !bypassQuotaPolicy &&
            evaluateQuotaLimitPolicy(provider, c as ProviderConnectionView, requestedModel).blocked,
        }) ?? forcedConnectionId;
      // #22553: a combo-expanded target keeps its own account when the pin is at its hard cap.
      forcedConnectionId = keepExpandedTargetWhenPinFull(
        forcedConnectionId,
        targetConnectionId,
        connections,
        provider,
        options
      );
    }

    // Forced ids absent from the pool fail; excluded/cooling/quota-blocked ids allow fallback.
    if (isForcedConnectionMissingFromPool(forcedConnectionId, excludedConnectionIds, connections)) {
      // Route through the existing "target has no eligible credentials" recoverable path
      // (the connections.length === 0 branch just below) instead of falling through to the
      // full active pool. That path already returns null/CONNECTION_INELIGIBLE, which the
      // chat handler turns into a 404 for combo requests so the combo loop advances to its
      // next target — the same mechanism a whole disabled provider already relies on.
      connections = [];
    } else {
      forcedConnectionId = resolveForcedConnectionForCredentialPool({
        forcedConnectionId,
        excludedConnectionIds,
        connections,
        allowRateLimitedConnections,
        allowSuppressedConnections,
        bypassQuotaPolicy,
        isQuotaExhausted: (connectionId) => {
          if (bypassQuotaPolicy || ignoreCachedQuotaExhaustion) return false;
          const conn = connections.find((candidate) => candidate.id === connectionId);
          return isQuotaExhaustedForRequest(
            connectionId,
            provider,
            requestedModel,
            conn?.providerSpecificData
          );
        },
        isQuotaPolicyBlocked: (connection) =>
          !bypassQuotaPolicy &&
          evaluateQuotaLimitPolicy(provider, connection as ProviderConnectionView, requestedModel)
            .blocked,
      });

      if (forcedConnectionId) {
        connections = connections.filter((conn) => conn.id === forcedConnectionId);
      }
    }
    // The provider's whole active pool, before a request-specific capability filter narrows it.
    const providerPool = options.serviceKind ? activeInventoryConnections : connections;
    connections = filterQoderCredentialCapabilities(resolvedId, connections, options);
    if (requestedModel && options.modelAvailability?.shouldFilter()) {
      const availability = await options.modelAvailability.filterConnections({
        connections,
        excludedIds: excludedConnectionIds,
        provider,
        model: requestedModel,
      });
      if (availability.exhausted) return MODEL_UNAVAILABLE_SELECTION;
      connections = availability.connections;
    }
    const activeConnectionsCount = connections.length;
    logCredentialPoolState(provider, {
      active: activeConnectionsCount,
      raw: connectionsRaw.length,
      forcedConnectionId,
      excludedConnectionIds,
      allowedConnections,
      sources: options.connectionRestrictionSources,
    });
    if (provider === "antigravity" && (forcedConnectionId || allowedConnections?.length)) {
      const reasons: string[] = [];
      if (forcedConnectionId) reasons.push(`forcedConnectionId kept ${connections.length}`);
      if (allowedConnections?.length) {
        reasons.push(`allowedConnections=${allowedConnections.length}`);
      }
      log.info("AUTH", `${provider} selection constrained: ${reasons.join(", ")}`);
    }

    if (connections.length === 0) {
      // Check all connections (including inactive) to see if rate limited
      // Fix #922: Also search aliases here
      const allConnectionsResults = await Promise.all(
        providersToSearch.map((p) => getProviderConnections({ provider: p }))
      );
      let allConnections = (allConnectionsResults.filter(Array.isArray).flat() as unknown[])
        .map(toProviderConnection)
        .filter((conn) => conn.id.length > 0);
      // #13832: remember how many connections the provider really has BEFORE the
      // key-policy filter, so an empty pool can say which gate emptied it. Without
      // this the caller only ever saw "No active credentials for provider: X",
      // identical to "never configured" — while /test and /sync-models kept working,
      // because they address a connection by id and never consult the key's scope.
      const connectionsBeforeKeyPolicy = allConnections.length;
      if (allowedConnections && allowedConnections.length > 0) {
        allConnections = allConnections.filter((conn) => allowedConnections.includes(conn.id));
      }
      const blockedByKeyPolicyCount = connectionsBeforeKeyPolicy - allConnections.length;
      // A scoped pool may contain an allowed but inactive account. Excluding
      // unrelated siblings does not turn that account's unavailability into a
      // permission failure. Preserve 403 for an explicitly forbidden pin.
      const keyPolicyDeniesTarget =
        allConnections.length === 0 ||
        Boolean(
          forcedConnectionId &&
          allowedConnections?.length &&
          !allowedConnections.includes(forcedConnectionId)
        );
      if (forcedConnectionId) {
        allConnections = allConnections.filter((conn) => conn.id === forcedConnectionId);
      }
      allConnections = filterConnectionsForServiceKind(allConnections, options.serviceKind);
      allConnections = filterQoderCredentialCapabilities(resolvedId, allConnections, options);
      // An ineligible Codex plan cannot make a paid-only model appear rate-limited.
      allConnections = filterCodexPlanEligible(provider, allConnections, requestedModel);
      log.debug("AUTH", `${provider} | all connections (incl inactive): ${allConnections.length}`);
      if (allConnections.length > 0) {
        const closed = buildClosedQueuedAccountPool(resolvedId, allConnections);
        if (closed) {
          invalidateManagedLease(options, "CONNECTION_INELIGIBLE");
          return closed;
        }
        const earliest = getEarliestRateLimitedUntil(allConnections);
        if (earliest) {
          log.warn(
            "AUTH",
            `${provider} | all ${allConnections.length} accounts rate limited (${formatRetryAfter(earliest)})`
          );
          invalidateManagedLease(options, "HEALTH_OR_COOLDOWN");
          return {
            allRateLimited: true,
            retryAfter: earliest,
            retryAfterHuman: formatRetryAfter(earliest),
          };
        }
        log.debug("AUTH", `${provider} | ${allConnections.length} accounts found but none active`);
        allConnections.forEach((c) => {
          log.debug(
            "AUTH",
            `  → ${c.id?.slice(0, 8)} | isActive=${c.isActive} | rateLimitedUntil=${c.rateLimitedUntil || "none"} | testStatus=${c.testStatus}`
          );
        });

        // Disabled terminal rows can still report expired credentials or exhausted credits.
        const terminalConnections = allConnections.filter(isTerminalConnectionStatus);
        if (terminalConnections.length === allConnections.length) {
          invalidateManagedLease(options, "AUTHORIZATION_CHANGED");
          const syntheticFallback = await maybeSyntheticNoAuthFallback(
            resolvedId,
            excludedConnectionIds,
            allowedConnections,
            false,
            requestedModel,
            options.connectionRestrictionSources,
            options.serviceKind
          );
          if (syntheticFallback) return syntheticFallback;
          return buildAllExpiredCredentials(terminalConnections);
        }
      }
      const syntheticFallback = await maybeSyntheticNoAuthFallback(
        resolvedId,
        excludedConnectionIds,
        allowedConnections,
        false,
        requestedModel,
        options.connectionRestrictionSources,
        options.serviceKind
      );
      if (syntheticFallback) return syntheticFallback;
      const envCredentials = buildInferenceEnvCredentials(resolvedId, {
        forcedConnectionId,
        allowedConnections,
        excludedConnectionIds,
      });
      if (envCredentials) {
        const modelLockout =
          requestedModel && !allowSuppressedConnections
            ? getModelLockoutInfo(resolvedId, envCredentials.connectionId, requestedModel)
            : null;
        if (requestedModel && modelLockout && modelLockout.remainingMs > 0) {
          invalidateManagedLease(options, "MODEL_INELIGIBLE");
          return isRetryableModelLockoutReason(modelLockout.reason)
            ? buildSyntheticModelCooldown(
                resolvedId,
                requestedModel,
                modelLockout,
                envCredentials.connectionId
              )
            : unavailableModelSelection(options, excludedConnectionIds, [modelLockout.reason]);
        }
        log.info("AUTH", `${provider} | using ${envCredentials.connectionId} env fallback`);
        return envCredentials;
      }
      invalidateManagedLease(options, "CONNECTION_INELIGIBLE");
      if (blockedByKeyPolicyCount > 0 && keyPolicyDeniesTarget) {
        return buildConnectionRestrictionFailure(
          provider,
          blockedByKeyPolicyCount,
          allowedConnections,
          options.connectionRestrictionSources
        );
      }
      log.debug("AUTH", `No credentials for ${provider}`);
      return null;
    }

    // Auto-decay backoffLevel for accounts whose rateLimitedUntil has passed.
    // Without this, high backoffLevel permanently deprioritizes accounts even
    // after the rate limit window expires, creating a deadlock where the account
    // needs a successful request to reset but never gets selected.
    for (const c of connections) {
      if (
        c.backoffLevel > 0 &&
        !isTerminalConnectionStatus(c) &&
        !isAccountUnavailable(c.rateLimitedUntil)
      ) {
        c.backoffLevel = 0;
        resetConnectionBackoff(c.id).catch(() => {});
      }
    }

    let modelLockedCount = 0;
    let familyLockedCount = 0;
    const connectionFilterStatus = new Map<string, string>();
    // #11089: multi-host self-hosted providers keep a per-connection synced
    // inventory. Without it, a request can be routed to a host that never had
    // the model, producing a spurious model-not-found instead of pinning to
    // the host that does. Empty map = no inventory known = no filtering.
    const advertisedModelsByConnection = await loadAdvertisedModelsForConnections(
      connections,
      requestedModel,
      inventoryPoolConnections,
      options.codexClientVersion
    );
    // An account the operator pinned for this request (dashboard test) is their call: the inferred
    // per-account inventory must not veto it, or an entitlement Google under-reports is untestable.
    if (
      forcedConnectionId &&
      options.explicitConnectionPin &&
      isPerAccountCatalogProvider(provider)
    ) {
      advertisedModelsByConnection.delete(forcedConnectionId);
    }
    // Filter out unavailable accounts and excluded connection
    let availableConnections = connections.filter((c) => {
      if (excludedConnectionIds.has(c.id)) {
        connectionFilterStatus.set(c.id, "excluded");
        return false;
      }
      if (
        provider === "codex" &&
        options.requirePaidCodexPlan &&
        isCodexFreePlan(c.providerSpecificData)
      ) {
        connectionFilterStatus.set(c.id, "freePlan");
        return false;
      }
      if (requestedModel && isModelExcludedByConnection(requestedModel, c.providerSpecificData)) {
        connectionFilterStatus.set(c.id, "modelExcluded");
        return false;
      }
      // Paid-only Codex models must never be sent to accounts with a recorded Free/Go plan.
      // Filter before routing modes so even an explicit probe cannot select one.
      if (!isConnectionPlanEligible(provider, c.providerSpecificData, requestedModel)) {
        connectionFilterStatus.set(c.id, "codexPlanIneligible");
        return false;
      }
      if (
        requestedModel &&
        (((c.provider === "codex" || c.provider === "chatgpt") &&
          advertisedModelsByConnection.get(c.id)?.size === 0) ||
          !isRequestedModelAdvertised(
            c.provider,
            requestedModel,
            advertisedModelsByConnection.get(c.id)
          ))
      ) {
        connectionFilterStatus.set(c.id, "modelNotAdvertised");
        return false;
      }
      if (!allowSuppressedConnections && explicitProbeKind !== "probe") {
        if (getActiveAntigravityVerificationCooldown(c)) {
          connectionFilterStatus.set(c.id, "verificationRequired");
          return false;
        }
        if (
          isPauseBlocking(c, allowRateLimitedConnections) &&
          !isOpencodeGoPlanLimitExemptForModel(c, provider, requestedModel)
        ) {
          connectionFilterStatus.set(c.id, "rateLimited");
          return false;
        }
        if (isTerminalConnectionStatusForModel(c, provider, requestedModel)) {
          connectionFilterStatus.set(c.id, "terminalStatus");
          return false;
        }
        if (isCodexScopeUnavailable(c, requestedModel)) {
          connectionFilterStatus.set(c.id, "codexScopeLimited");
          return false;
        }
        // Per-model lockout: if this specific model/family is locked on this connection, skip it
        if (
          requestedModel &&
          (isModelLockBlocking(provider, c.id, requestedModel, modelLockBypassCeilingMs) ||
            isAlibabaModelFreeDrained(
              provider,
              c.providerSpecificData as Record<string, unknown>,
              requestedModel
            ))
        ) {
          connectionFilterStatus.set(c.id, "modelLocked");
          if (
            provider === "antigravity" &&
            getQuotaScopeLabelForProvider(provider, requestedModel) === "family"
          ) {
            familyLockedCount += 1;
          } else {
            modelLockedCount += 1;
          }
          return false;
        }
      }
      connectionFilterStatus.set(c.id, "available");
      return true;
    });

    if (provider === "antigravity" || provider === "agy") {
      const projectAwareConnections =
        preferAntigravityConnectionsWithStoredProject(availableConnections);
      if (projectAwareConnections.length > 0) {
        availableConnections = projectAwareConnections;
      }
    }

    log.debug(
      "AUTH",
      `${provider} | available: ${availableConnections.length}/${connections.length}`
    );
    if (provider === "antigravity") {
      log.info(
        "AUTH",
        `${provider} selection candidates model=${requestedModel || "none"}: active=${activeConnectionsCount}, excluded=${excludedConnectionIds.size}, modelLocked=${modelLockedCount}, familyLocked=${familyLockedCount}, eligible=${availableConnections.length}`
      );
    }
    connections.forEach((c) => {
      const status = connectionFilterStatus.get(c.id);
      const excluded = status === "excluded";
      const rateLimited = status === "rateLimited";
      const terminalStatus = status === "terminalStatus";
      const codexScopeLimited = status === "codexScopeLimited";
      const modelLocked = status === "modelLocked";
      const modelExcluded = status === "modelExcluded";
      const modelNotAdvertised = status === "modelNotAdvertised";
      const planIneligible = status === "codexPlanIneligible" || status === "freePlan";
      if (excluded || rateLimited) {
        log.debug(
          "AUTH",
          `  → ${c.id?.slice(0, 8)} | ${excluded ? "excluded" : ""} ${rateLimited ? `rateLimited until ${c.rateLimitedUntil}` : ""}${allowSuppressedConnections && rateLimited ? " (retained for combo live test)" : ""}`
        );
      } else if (status === "verificationRequired") {
        log.debug("AUTH", `  → ${c.id?.slice(0, 8)} | account verification required`);
      } else if (modelExcluded) {
        log.debug(
          "AUTH",
          `  → ${c.id?.slice(0, 8)} | excluded by per-account model rule for ${requestedModel}`
        );
      } else if (modelNotAdvertised) {
        log.debug(
          "AUTH",
          `  → ${c.id?.slice(0, 8)} | connection inventory does not advertise ${requestedModel}`
        );
      } else if (planIneligible) {
        log.debug(
          "AUTH",
          `  → ${c.id?.slice(0, 8)} | recorded plan ${getCodexPlanType(c.providerSpecificData) ?? "none"} cannot serve ${requestedModel}`
        );
      } else if (terminalStatus) {
        log.debug(
          "AUTH",
          allowSuppressedConnections
            ? `  → ${c.id?.slice(0, 8)} | retained terminal status=${c.testStatus} for combo live test`
            : `  → ${c.id?.slice(0, 8)} | skipped terminal status=${c.testStatus}`
        );
      } else if (codexScopeLimited) {
        const scopeUntil = getCodexChildCooldown(c, requestedModel);
        log.debug(
          "AUTH",
          allowSuppressedConnections
            ? `  → ${c.id?.slice(0, 8)} | retained codex scope-limited account until ${scopeUntil} for combo live test`
            : `  → ${c.id?.slice(0, 8)} | codex scope-limited until ${scopeUntil}`
        );
      } else if (modelLocked) {
        const lockout = getModelLockoutInfo(provider, c.id, requestedModel);
        log.debug(
          "AUTH",
          allowSuppressedConnections
            ? `  → ${c.id?.slice(0, 8)} | retained model lockout for ${requestedModel} (${lockout?.remainingMs || 0}ms remaining) for combo live test`
            : `  → ${c.id?.slice(0, 8)} | model-locked for ${requestedModel} (${lockout?.remainingMs || 0}ms remaining)`
        );
      }
    });

    if (availableConnections.length === 0) {
      const { rejectReasons, rejectSummary } = summarizeRejections(connectionFilterStatus);
      // Before the cooldown hint: waiting does not help a client version that every account refuses.
      if (options.reportUnavailableModel && excludedConnectionIds.size === 0) {
        const clientVersionRefusal = await astraClientVersionRefusal(
          connections,
          inventoryPoolConnections,
          requestedModel,
          options.codexClientVersion
        );
        if (clientVersionRefusal) {
          invalidateManagedLease(options, "CONNECTION_INELIGIBLE");
          return { ...MODEL_UNAVAILABLE_SELECTION, clientVersionRefusal };
        }
      }
      // Only plan-eligible accounts may contribute to this model's retry/cooldown hint.
      const planEligible = filterCodexPlanEligible(provider, connections, requestedModel);
      const cooldownStates: CooldownInspectionState[] = planEligible.map((connection) => {
        const connectionCooldownMs =
          Math.max(
            parseFutureDateMs(connection.rateLimitedUntil) ?? 0,
            parseFutureDateMs(getActiveAntigravityVerificationCooldown(connection)) ?? 0
          ) || null;
        const codexScopeCooldownMs =
          provider === "codex" &&
          !(
            options.requirePaidCodexPlan &&
            isCodexTextQuotaPreflightCooldown(connection, requestedModel)
          )
            ? parseFutureDateMs(getCodexChildCooldown(connection, requestedModel))
            : null;
        const modelLockout = requestedModel
          ? getModelLockoutInfo(provider, connection.id, requestedModel)
          : null;
        // #22385: the filter keeps a lock until `now > until`, so a lock it saw can have no
        // time left here (or be cleaned up already). The account is usable again, so answer
        // with an immediate retry instead of falling through to "no active credentials".
        const modelLockEndedDuringSelection =
          connectionFilterStatus.get(connection.id) === "modelLocked" &&
          !(modelLockout && modelLockout.remainingMs > 0) &&
          !isAlibabaModelFreeDrained(
            provider,
            connection.providerSpecificData as Record<string, unknown>,
            requestedModel
          );
        const retryableModelCooldownMs =
          modelLockout &&
          modelLockout.remainingMs > 0 &&
          isRetryableModelLockoutReason(modelLockout.reason)
            ? Date.now() + modelLockout.remainingMs
            : modelLockEndedDuringSelection
              ? Date.now()
              : null;

        return { connection, connectionCooldownMs, codexScopeCooldownMs, retryableModelCooldownMs };
      });

      const cooldownCandidates = cooldownStates
        .flatMap((state) => {
          const candidates: Array<{ ms: number; connection: ProviderConnectionView }> = [];
          if (state.connectionCooldownMs !== null) {
            candidates.push({ ms: state.connectionCooldownMs, connection: state.connection });
          }
          if (state.codexScopeCooldownMs !== null) {
            candidates.push({ ms: state.codexScopeCooldownMs, connection: state.connection });
          }
          if (state.retryableModelCooldownMs !== null) {
            candidates.push({ ms: state.retryableModelCooldownMs, connection: state.connection });
          }
          return candidates;
        })
        .sort((a, b) => a.ms - b.ms);

      const allBlockedByModelCooldown =
        Boolean(requestedModel) &&
        cooldownStates.length > 0 &&
        cooldownStates.every((state) => {
          const hasModelSpecificCooldown =
            state.codexScopeCooldownMs !== null || state.retryableModelCooldownMs !== null;
          return hasModelSpecificCooldown && state.connectionCooldownMs === null;
        });

      const earliestCandidate = cooldownCandidates[0];
      const earliest =
        earliestCandidate?.ms && Number.isFinite(earliestCandidate.ms)
          ? new Date(earliestCandidate.ms).toISOString()
          : null;

      if (earliest) {
        const earliestConn = earliestCandidate?.connection;
        // #20969: a model-only lock leaves the connection active, so connection.lastError is
        // unset; the upstream message and status live on the lock entry. Only a billing-class
        // upstream (400 "credit balance is too low", 402) keeps its status so the client can
        // tell "add credit" from "wait". Any other lock (429, 401/403, 5xx, or one without
        // metadata) stays the local 429 — a 401/403 would read as a rejected OmniRoute key.
        const earliestModelLock =
          allBlockedByModelCooldown && earliestConn && requestedModel
            ? getModelLockoutInfo(provider, earliestConn.id, requestedModel)
            : null;
        const echoedLockStatus = echoableModelLockStatus(earliestModelLock?.errorCode);
        log.warn(
          "AUTH",
          allBlockedByModelCooldown
            ? `${provider} | all ${connections.length} active accounts cooling down for model ${requestedModel} (${formatRetryAfter(earliest)}) | rejected: ${rejectSummary} | lastErrorCode=${earliestConn?.errorCode}, lastError=${earliestConn?.lastError?.slice(0, 50)}`
            : `${provider} | all ${connections.length} active accounts rate limited (${formatRetryAfter(earliest)}) | rejected: ${rejectSummary} | lastErrorCode=${earliestConn?.errorCode}, lastError=${earliestConn?.lastError?.slice(0, 50)}`
        );
        invalidateManagedLease(
          options,
          allBlockedByModelCooldown ? "MODEL_INELIGIBLE" : "HEALTH_OR_COOLDOWN"
        );
        // Only the whole provider counts: a key policy, a pin, a capability filter or a
        // model-only cooldown narrows the view without taking the provider down. Excluded
        // accounts fail the check. The retry time is a connection cooldown, never a shorter
        // model lock that only affects one model.
        if (
          !allBlockedByModelCooldown &&
          !allowedConnections?.length &&
          !forcedConnectionId &&
          isWholeProviderRateLimited(providerPool, connectionFilterStatus)
        ) {
          notifyProviderExhausted(
            provider,
            providerPool.length,
            getEarliestRateLimitedUntil(providerPool) ?? earliest
          );
        }
        const waiting = {
          allRateLimited: true,
          retryAfter: earliest,
          retryAfterHuman: formatRetryAfter(earliest),
          lastError:
            (echoedLockStatus ? earliestModelLock?.lastError : null) ||
            earliestConn?.lastError ||
            null,
          lastErrorCode: allBlockedByModelCooldown
            ? (echoedLockStatus ?? 429)
            : earliestConn?.errorCode || null,
          cooldownScope: allBlockedByModelCooldown ? "model" : "connection",
          cooldownModel: allBlockedByModelCooldown ? requestedModel : null,
          proxyStillDown: areAllProxiesStillDown(cooldownStates, excludedConnectionIds),
          ...copilotRejectionFlag(provider, requestedModel, connections, connectionFilterStatus),
          ...codexChatgptRejectionFlag(
            provider,
            requestedModel,
            connections,
            connectionFilterStatus
          ),
          connectionsCount: connections.length,
          rejectReasons,
        };
        return markPoolWaitingOnQuota(
          waiting,
          connections,
          connectionFilterStatus,
          provider,
          requestedModel
        );
      }
      const syntheticFallback = await maybeSyntheticNoAuthFallback(
        resolvedId,
        excludedConnectionIds,
        allowedConnections,
        false,
        requestedModel,
        options.connectionRestrictionSources,
        options.serviceKind
      );
      if (syntheticFallback) return syntheticFallback;

      // #7611: isActive terminal rows never hit the inactive allExpired branch.
      const terminalConnections = connections.filter(isTerminalConnectionStatus);
      if (terminalConnections.length === connections.length) {
        return (
          buildClosedQueuedAccountPool(resolvedId, terminalConnections) ??
          buildAllExpiredCredentials(terminalConnections)
        );
      }
      invalidateManagedLease(options, "CONNECTION_INELIGIBLE");
      log.warn(
        "AUTH",
        `${provider} | all ${connections.length} accounts unavailable | rejected: ${rejectSummary}`
      );
      return unavailableModelSelection(
        options,
        excludedConnectionIds,
        connections
          .filter((c) => connectionFilterStatus.get(c.id) === "modelLocked")
          .map((c) => getModelLockoutInfo(provider, c.id, requestedModel)?.reason)
      );
    }

    let peakHourEligibleConnections = availableConnections;
    const blockedByPeakHour: Array<{ id: string; retryAfter: string; windowSummary: string }> = [];

    if (!allowSuppressedConnections) {
      peakHourEligibleConnections = availableConnections.filter((connection) => {
        const peakHour = evaluatePeakHourProtection(connection.providerSpecificData);
        if (!peakHour.active) return true;
        blockedByPeakHour.push({
          id: connection.id,
          retryAfter: peakHour.retryAfter,
          windowSummary: describePeakHourWindow(peakHour.window),
        });
        connectionFilterStatus.set(connection.id, "peakHourProtected");
        return false;
      });
    }

    if (blockedByPeakHour.length > 0) {
      log.info(
        "AUTH",
        `${provider} | peak-hour protection filtered ${blockedByPeakHour.length} account(s): ${blockedByPeakHour
          .map((entry) => `${entry.id.slice(0, 8)}(${entry.windowSummary})`)
          .join("; ")}`
      );
    }

    if (peakHourEligibleConnections.length === 0 && availableConnections.length > 0) {
      invalidateManagedLease(options, "QUOTA_UNAVAILABLE");
      return buildPeakHourProtectionRateLimitedResult(provider, blockedByPeakHour);
    }

    let policyEligibleConnections = peakHourEligibleConnections;
    const blockedByPolicy: Array<{
      id: string;
      reasons: string[];
      resetAt: string | null;
    }> = [];
    const quotaResults = new Map<string, { blocked: boolean; exhausted: boolean }>();

    if (provider === "codex") {
      for (const connection of peakHourEligibleConnections) {
        hydrateCodexQuotaCacheForRequest(connection, requestedModel);
      }
    }

    if (!bypassQuotaPolicy) {
      policyEligibleConnections = peakHourEligibleConnections.filter((connection) => {
        const evaluation = evaluateQuotaLimitPolicy(provider, connection, requestedModel);
        quotaResults.set(connection.id, { blocked: evaluation.blocked, exhausted: false });
        if (!evaluation.blocked) return true;

        blockedByPolicy.push({
          id: connection.id,
          reasons: evaluation.reasons,
          resetAt: evaluation.resetAt,
        });
        return false;
      });
    } else if (availableConnections.length > 0) {
      log.debug("AUTH", `${provider} | bypassing cached quota policy for this request`);
    }

    if (blockedByPolicy.length > 0) {
      // With no account left, also say why the others never reached the quota check.
      const preFiltered =
        policyEligibleConnections.length === 0
          ? summarizeRejections(connectionFilterStatus).rejectSummary
          : "";
      log.info(
        "AUTH",
        `${provider} | quota policy filtered ${blockedByPolicy.length} account(s): ${blockedByPolicy
          .map((entry) => `${entry.id.slice(0, 8)}(${entry.reasons.join(", ")})`)
          .join("; ")}${preFiltered && ` | pre-filtered: ${preFiltered}`}`
      );
    }

    if (policyEligibleConnections.length === 0 && availableConnections.length > 0) {
      const transportUnavailable = connections.filter(
        (connection) =>
          connectionFilterStatus.get(connection.id) === "rateLimited" &&
          isTransportCooldownErrorCode(connection.errorCode)
      );
      if (transportUnavailable.length > 0) {
        const mixed = buildMixedAvailabilityError({
          provider,
          quotaFilteredCount: blockedByPolicy.length,
          transportUnavailableCount: transportUnavailable.length,
          transportStatus: Number(transportUnavailable[0]?.errorCode) || 503,
        });
        const retryAfter =
          getEarliestFutureDate(
            transportUnavailable.map((connection) => connection.rateLimitedUntil || null)
          ) || new Date(Date.now() + 3000).toISOString();
        invalidateManagedLease(options, "HEALTH_OR_COOLDOWN");
        return {
          allRateLimited: true,
          retryAfter,
          retryAfterHuman: formatRetryAfter(retryAfter),
          lastError: mixed.lastError,
          lastErrorCode: mixed.lastErrorCode,
        };
      }

      const earliestResetAt = getEarliestFutureDate(blockedByPolicy.map((entry) => entry.resetAt));
      const earliestResetMs = parseFutureDateMs(earliestResetAt);

      const retryAfter = earliestResetMs
        ? new Date(earliestResetMs).toISOString()
        : new Date(Date.now() + 5 * 60 * 1000).toISOString();

      return quotaRejection(
        {
          allRateLimited: true,
          retryAfter,
          retryAfterHuman: formatRetryAfter(retryAfter),
          lastError: `All ${provider} accounts reached configured quota threshold`,
          lastErrorCode: 429,
        },
        provider,
        options,
        {
          kind: "policy",
          blockers: peakHourEligibleConnections.map((connection) =>
            quotaRecoveryBlocker(connection, requestedModel, "policy")
          ),
        },
        !hasNonQuotaCooldownSibling(connections, connectionFilterStatus, provider, requestedModel)
      );
    }

    // Quota-aware: partition accounts with and without quota for the requested scope.
    const withQuota: typeof policyEligibleConnections = [];
    const exhaustedQuota: typeof policyEligibleConnections = [];
    for (const c of policyEligibleConnections) {
      // Hosted image requests have independent eligibility; cached text quota
      // exhaustion cannot veto them or penalize their candidate ranking.
      const exhausted = bypassQuotaPolicy
        ? false
        : isQuotaExhaustedForRequest(c.id, provider, requestedModel, c.providerSpecificData);
      if (bypassQuotaPolicy) {
        quotaResults.set(c.id, { blocked: false, exhausted: false });
      }
      const existing = quotaResults.get(c.id);
      if (existing) existing.exhausted = exhausted;
      // Combo recovery may ignore only this cached verdict; policy above already applied.
      if (!exhausted || ignoreCachedQuotaExhaustion) {
        withQuota.push(c);
      } else {
        exhaustedQuota.push(c);
      }
    }

    if (exhaustedQuota.length > 0) {
      log.info(
        "AUTH",
        `${provider} | quota-aware: ${withQuota.length} with quota, skipping ${exhaustedQuota.length} exhausted`
      );
    }

    if (withQuota.length === 0 && exhaustedQuota.length > 0) {
      const earliestResetAt = getEarliestFutureDate(
        exhaustedQuota.map((c) => {
          if (resolveProviderId(provider) === "claude") {
            return (
              getClaudeQuotaPreflightResetAt(c.id, requestedModel, c.providerSpecificData) ||
              getQuotaCache(c.id)?.nextResetAt ||
              null
            );
          }
          return getQuotaCache(c.id)?.nextResetAt || null;
        })
      );
      const earliestResetMs = parseFutureDateMs(earliestResetAt);
      const retryAfter = earliestResetMs
        ? new Date(earliestResetMs).toISOString()
        : new Date(Date.now() + 5 * 60 * 1000).toISOString();

      // #18664: an account filtered out only by a short retryable model lockout still
      // has quota. When its lockout ends before the earliest quota reset, the request
      // is blocked by that lockout, not by quota exhaustion: report it as a model
      // cooldown with the lockout's retry time.
      // The same holds for an account excluded because it just failed in this request:
      // the fallback loop excludes it right after recording its short lockout, so it is
      // reported as "excluded", not "modelLocked", while that lockout is what blocks it.
      // Exclusion is decided before the account-cooldown and quota checks, so an excluded
      // account counts only when it is not in an account cooldown and its own quota still
      // allows the model once the lockout ends.
      const earliestModelLockout = requestedModel
        ? connections
            .filter((connection) => {
              const status = connectionFilterStatus.get(connection.id);
              return (
                status === "modelLocked" ||
                (status === "excluded" &&
                  !isAccountUnavailable(connection.rateLimitedUntil) &&
                  !isQuotaExhaustedForRequest(
                    connection.id,
                    provider,
                    requestedModel,
                    connection.providerSpecificData
                  ))
              );
            })
            .map((connection) => {
              const lockout = getModelLockoutInfo(provider, connection.id, requestedModel);
              return lockout &&
                lockout.remainingMs > 0 &&
                isRetryableModelLockoutReason(lockout.reason)
                ? { connection, untilMs: Date.now() + lockout.remainingMs }
                : null;
            })
            .filter((entry): entry is NonNullable<typeof entry> => entry !== null)
            .sort((a, b) => a.untilMs - b.untilMs)[0]
        : undefined;
      if (earliestModelLockout && earliestModelLockout.untilMs < new Date(retryAfter).getTime()) {
        const lockoutRetryAfter = new Date(earliestModelLockout.untilMs).toISOString();
        log.warn(
          "AUTH",
          `${provider} | remaining accounts quota-exhausted; account ${earliestModelLockout.connection.id?.slice(0, 8)} cooling down for model ${requestedModel} (${formatRetryAfter(lockoutRetryAfter)})`
        );
        invalidateManagedLease(options, "MODEL_INELIGIBLE");
        return {
          allRateLimited: true,
          retryAfter: lockoutRetryAfter,
          retryAfterHuman: formatRetryAfter(lockoutRetryAfter),
          lastError: earliestModelLockout.connection.lastError || null,
          lastErrorCode: 429,
          cooldownScope: "model",
          cooldownModel: requestedModel,
          connectionsCount: connections.length,
        };
      }

      const exhaustionMessage = describeCachedQuotaExhaustion(
        provider,
        retryAfter,
        exhaustedQuota.map((connection) =>
          getExhaustedQuotaWindowResetAt(
            connection.id,
            provider,
            requestedModel,
            connection.providerSpecificData
          )
        )
      );
      return quotaRejection(
        {
          allRateLimited: true,
          retryAfter,
          retryAfterHuman: exhaustionMessage.retryAfterHuman,
          lastError: exhaustionMessage.lastError,
          lastErrorCode: 429,
          cachedQuotaExhausted: true,
        },
        provider,
        options,
        {
          kind: "exhausted",
          blockers: [
            ...peakHourEligibleConnections
              .filter((connection) =>
                blockedByPolicy.some((blocked) => blocked.id === connection.id)
              )
              .map((connection) => quotaRecoveryBlocker(connection, requestedModel, "policy")),
            ...exhaustedQuota.map((connection) =>
              quotaRecoveryBlocker(connection, requestedModel, "exhausted")
            ),
          ],
        },
        !hasNonQuotaCooldownSibling(connections, connectionFilterStatus, provider, requestedModel)
      );
    }

    // Credit-only Codex accounts are held back before the active-account cap, so the cap never
    // keeps a paid-credit account while an account with subscription quota is a reserve.
    const subscriptionFirst = applyMaxActiveAccounts(
      holdBackCodexCreditOnlyAccounts(
        provider,
        applyStickyOnly(
          withQuota,
          provider,
          options.sessionKey,
          sessionAffinityTtlMs,
          affinityRecord,
          requestedModel
        ),
        requestedModel
      ),
      provider
    );
    const admissionPool = needsFreshSessionAdmission(subscriptionFirst, options)
      ? await filterFreshSessionAdmission(
          subscriptionFirst,
          provider,
          options,
          sessionAffinityTtlMs
        )
      : subscriptionFirst;
    if (admissionPool.length === 0 && subscriptionFirst.length > 0) {
      // Configured but busy: a retryable capacity result, not "no credentials".
      const retryAfter = new Date(Date.now() + 3000).toISOString();
      return {
        allRateLimited: true,
        retryAfter,
        retryAfterHuman: formatRetryAfter(retryAfter),
        lastError: `All ${provider} accounts are at their new-session routing threshold`,
        lastErrorCode: 503,
        ...(options.comboPinnedSessionAdmission ? { pinnedSessionAdmissionBlocked: true } : {}),
      };
    }
    const policyValidLeaseCandidates = options._leaseCandidateIds
      ? admissionPool.filter((candidate) => options._leaseCandidateIds!.includes(candidate.id))
      : admissionPool;
    if (policyValidLeaseCandidates.length === 0) return null;
    const leasePolicy = await applyExclusiveConnectionLeasePolicy(
      policyValidLeaseCandidates,
      options
    );
    if (leasePolicy.error) return { [leasePolicy.error]: true };
    if (leasePolicy.connections.length === 0) {
      if (options.lease?.mode === "request" && leasePolicy.activeLease) {
        invalidateManagedLease(options, "CONNECTION_INELIGIBLE");
      }
      return options.lease
        ? {
            waitingForCapacity: true,
            retryAfter: leasePolicy.retryAfter,
            eligibleCount: policyValidLeaseCandidates.length,
            freeCount: 0,
          }
        : null;
    }

    const sessionOrderedConnections = orderConnectionsForSelection(
      leasePolicy.connections,
      providersToSearch,
      options.sessionKey
    );
    // Opt-in: accounts with recent attributable failures sort behind healthy ones (no cooldown).
    const allOrderedConnections = isFailureWindowPenaltyEnabled()
      ? sortByFailureWindow(sessionOrderedConnections, requestedModel)
      : sessionOrderedConnections;

    const providerStrategyOverrides = (settings.providerStrategies || {}) as Record<
      string,
      {
        fallbackStrategy?: string;
        stickyRoundRobinLimit?: number;
        planWeights?: Record<string, number>;
        expiryFirstOrder?: "rate" | "deadline";
        expiryFirstDeadlineTieMinutes?: number;
      }
    >;
    const providerOverride = providerStrategyOverrides[resolvedId] || {};
    const strategy = providerOverride.fallbackStrategy || settings.fallbackStrategy || "fill-first";
    let commitSelectionSideEffects: (() => Promise<void> | void) | undefined;
    let connection = leasePolicy.activeLease
      ? allOrderedConnections.find(
          (candidate) => candidate.id === leasePolicy.activeLease?.connectionId
        )
      : undefined;
    let selectedByApiKeyPreference = false;
    let preferredFallbackAvailable = false;
    // Set when the opt-in tier spillover moved fill-first off a saturated top tier.
    let spilledToPriority: number | null = null;
    // A conversation's own account outranks the API key's preference list: the combo's session
    // stickiness already served this session on it. Eligibility gates have run above, so an
    // unavailable pin simply falls through to the preference list and the normal strategy.
    const stickyPreferredConnectionId = options.stickyPreferredConnectionId;
    if (!connection && stickyPreferredConnectionId) {
      // #22421: the combo reserves the pinned account's slot first. A reservation on a sibling
      // means the pinned account is full, so the request does not go back to wait for it.
      const reserved = findReservedAccount(provider, allOrderedConnections);
      connection = pickPreferredConnection(reserved ? [reserved] : allOrderedConnections, [
        stickyPreferredConnectionId,
      ]);
      if (connection) {
        log.debug("AUTH", `${provider} session pin selected ${connection.id.slice(0, 8)}...`);
      }
    }
    if (!connection && options.preferredConnectionIds?.length) {
      const preferred = pickPreferredConnection(
        allOrderedConnections,
        options.preferredConnectionIds
      );
      if (preferred) {
        connection = preferred;
        selectedByApiKeyPreference = true;
        // Full list: a sibling at its concurrency cap is still a failover target.
        preferredFallbackAvailable = allOrderedConnections.some(
          (candidate) => candidate.id !== preferred.id
        );
        log.debug("AUTH", `${provider} api-key preference selected ${preferred.id.slice(0, 8)}...`);
      }
    }
    const providerDefaultConcurrency =
      resolveResilienceSettings(settings).providerQuotaOverrides[resolvedId]
        ?.defaultConnectionConcurrency;
    // Provider overrides (e.g. `expiryFirstOrder`) win over the global settings.
    const expiryFirstSettings = { ...settings, ...providerOverride };
    const pickExpiryFirst = (pool: ProviderConnectionView[]) =>
      pickExpiryFirstConnection(pool, expiryFirstSettings, {
        provider: resolvedId,
        requestedModel,
        planWeights: providerOverride.planWeights,
      });
    // In deadline order the account to spend is chosen on purpose, and OAuth spreading below
    // leaves it alone, so a new session is pinned to that account too.
    const keepDeadlinePick =
      strategy === "expiry-first" && isExpiryFirstDeadlineOrder(expiryFirstSettings);
    // Spread concurrent OAuth sessions over peer accounts — except when expiry-first runs in
    // deadline order: there the account to spend is chosen on purpose, and spreading moved
    // every parallel conversation onto the account with the later deadline.
    // Only for an account the strategy chose: a live pin, lease or key preference is never spread.
    // `capOnly` is for a live pin: only the opt-in session cap may move it.
    const spreadOAuthSession = (
      selected: ProviderConnectionView,
      pool: ProviderConnectionView[],
      capOnly = false
    ) => {
      if (
        options.reserveOAuthSession !== true ||
        selected.authType !== "oauth" ||
        keepDeadlinePick
      ) {
        return selected;
      }
      const selectedPriority = selected.priority || 999;
      const selectedAvailability = getOAuthSessionAvailability(selected.id, options.sessionKey);
      const isPriorityStrategy =
        strategy === "fill-first" || strategy === "priority" || strategy === "cost-optimized";
      const maxAllowedPriority = isPriorityStrategy ? selectedPriority : selectedPriority + 1;
      // A tier spillover left the saturated tier on purpose: a peer must not pull it back.
      const minAllowedPriority = spilledToPriority ?? Number.NEGATIVE_INFINITY;
      const moreAvailablePeer = (capOnly ? [] : [...pool])
        .filter(
          (candidate) =>
            candidate.authType === "oauth" &&
            (candidate.priority || 999) <= maxAllowedPriority &&
            (candidate.priority || 999) >= minAllowedPriority
        )
        .sort(
          (a, b) =>
            getOAuthSessionAvailability(b.id, options.sessionKey) -
            getOAuthSessionAvailability(a.id, options.sessionKey)
        )
        .find(
          (candidate) =>
            getOAuthSessionAvailability(candidate.id, options.sessionKey) > selectedAvailability
        );
      const spread = applyOAuthSessionCap(moreAvailablePeer ?? selected, pool, options.sessionKey);
      if (spread.id !== selected.id) {
        log.info(
          "AUTH",
          `${provider} OAuth session spreading: ${selected.id.slice(0, 8)}... -> ${spread.id.slice(0, 8)}...`
        );
      }
      return spread;
    };
    // A session without a live pin starts where this strategy routes unpinned requests
    // (fill-first: the first eligible account by priority); spreading strategies keep LRU.
    const pickNewSessionAccount = (pool: ProviderConnectionView[]) => {
      const open = skipFullAccounts(provider, pool, providerDefaultConcurrency);
      if (keepDeadlinePick) return pickExpiryFirst(open);
      if (startsNewSessionsOnLru(strategy)) return [...open].sort(compareLruConnections)[0];
      return strategy === "cost-optimized" ? pickLowestPriority(open) : open[0];
    };
    let newSessionPin: ProviderConnectionView | undefined;
    const pickNewSessionPin = (pool: ProviderConnectionView[]) => {
      const picked = pickNewSessionAccount(pool);
      newSessionPin =
        picked &&
        spreadOAuthSession(picked, skipFullAccounts(provider, pool, providerDefaultConcurrency));
      return newSessionPin;
    };
    const heldAccount = connection;
    // Redis lease planning can use a pin evicted after prefetch (accepted synchronous window).
    // After claim, rejected CAS keeps the claimed account; it never overwrites the shared winner.
    const affinityPlan =
      (options.lease || options.affinityReadOnly) && !connection
        ? planSessionAffinityConnection(
            provider,
            options.sessionKey,
            allOrderedConnections,
            sessionAffinityTtlMs,
            affinityRecord,
            pickNewSessionPin
          )
        : null;
    const affinityConnection = connection
      ? connection
      : options.lease || options.affinityReadOnly
        ? affinityPlan?.connection
        : await selectSessionAffinityConnection(
            provider,
            options.sessionKey,
            allOrderedConnections,
            sessionAffinityTtlMs,
            undefined,
            pickNewSessionPin
          );
    if (affinityConnection) {
      connection = affinityConnection;
      if (!options.affinityReadOnly) {
        if (options.lease) commitSelectionSideEffects = affinityPlan?.commit;
        else syncSessionAffinityRuntimeFields(connectionsRaw, connection);
      }
    } else if (options.sessionKey) {
      // A miss gets a new pin, so null means affinity is off or no candidate is left.
      log.debug(
        "AUTH",
        `session_key=${formatSessionKeyForLog(options.sessionKey)} has no available affinity target`,
        {
          reason: sessionAffinityTtlMs <= 0 ? "affinity_disabled" : "no_connection",
          provider,
          candidates: leasePolicy.connections.length,
        }
      );
    }

    // A pin, lease or key preference above keeps its account whatever the load (prompt cache).
    // Global routing below skips accounts already at their concurrency cap.
    const orderedConnections = skipFullAccounts(
      provider,
      allOrderedConnections,
      providerDefaultConcurrency
    );

    // A use counts when the dispatch chooses the account and holds its slot, so an account that
    // loses its last slot to another request counts nothing. A lease records it on commit, and a
    // combo that only asks whether a target can run records nothing. In two cases the check
    // records the use too. One is Muse with OAuth accounts, where the session's owner is claimed
    // from the account the check chose. The other is the trial of a switched-off account, because
    // the dispatch sends with the credentials the check returned. With pinned-session admission
    // the dispatch chooses again, so that account still counts twice.
    const checkOnly =
      options.affinityReadOnly === true &&
      !options.lease &&
      explicitProbeKind !== "probe" &&
      !(provider === "muse-code" && usesMuseOAuthOwnership(activeInventoryConnections));
    let useNotRecorded = false;
    let commitUse: (() => Promise<void> | void) | undefined;
    const recordUse = (commit: () => Promise<void> | void) => {
      if (options.lease) commitSelectionSideEffects = commit;
      else if (checkOnly) useNotRecorded = true;
      else commitUse = commit;
    };

    const routedGlobally = !connection;
    const chosenByStrategy = routedGlobally || connection === newSessionPin;
    if (connection) {
      // Active lease, API-key preference, or session affinity selected before global routing.
    } else if (strategy === "round-robin") {
      const stickyLimit = toNumber(
        providerOverride.stickyRoundRobinLimit ??
          (settings as Record<string, unknown>).stickyRoundRobinLimit,
        3
      );

      // If excluding account(s) (fallback scenario), skip sticky logic and go straight to LRU.
      // This prevents same-model retries from getting stuck on a failed account.
      const isFallbackScenario = excludeConnectionId !== null || excludedConnectionIds.size > 0;

      if (!isFallbackScenario) {
        // Most recently used account is the sticky candidate
        const current = pickByLastUsed(orderedConnections, true);
        const currentCount = current?.consecutiveUseCount || 0;

        if (current && current.lastUsedAt && currentCount < stickyLimit) {
          // Stay with current account
          connection = current;
          log.debug(
            "AUTH",
            `${provider} round-robin: staying with ${current.id?.slice(0, 8)}... (count=${currentCount}/${stickyLimit})`
          );
          // Update lastUsedAt and increment count (await to ensure persistence)
          const nextCount = (connection.consecutiveUseCount || 0) + 1;
          recordUse(planLastUsedCommit(connection, connectionsRaw, nextCount));
        } else {
          // Pick the least recently used (excluding current if possible)
          // Also penalize accounts with high backoffLevel (previously rate-limited)
          // so they don't get immediately re-selected after cooldown (#340)
          connection = pickByLastUsed(orderedConnections);
          log.debug(
            "AUTH",
            `${provider} round-robin: switching to LRU ${connection.id?.slice(0, 8)}... (current count=${currentCount} >= limit=${stickyLimit} or no lastUsedAt)`
          );

          // Update lastUsedAt and reset count to 1 (await to ensure persistence)
          recordUse(planLastUsedCommit(connection, connectionsRaw, 1));
        }
      } else {
        // Fallback scenario: excluded an account due to failure
        // Always pick the least recently used to ensure proper cycling
        // Also penalize accounts with high backoffLevel (#340)
        connection = pickByLastUsed(orderedConnections);
        log.info(
          "AUTH",
          `${provider} round-robin: FALLBACK MODE - excluded_count=${excludedConnectionIds.size} excluded=${formatConnectionPrefixesForLog(excludedConnectionIds)} picked_lru=${connection.id?.slice(0, 8)}...`
        );

        // Update lastUsedAt and reset count to 1 (await to ensure persistence)
        recordUse(planLastUsedCommit(connection, connectionsRaw, 1));
      }
    } else if (strategy === "p2c") {
      const candidatePool = orderedConnections;
      // 0 = off for both; the floor only matters while one candidate is unproven (#20445).
      const { weight: latencyWeight, oneSidedFloorMs: latencyOneSidedFloorMs } =
        resolveResilienceSettings(settings).p2cLatency;
      // Power of Two Choices: sample from the quota-eligible pool and compare
      // health instead of defaulting to random-first selection.
      if (candidatePool.length <= 2) {
        connection = [...candidatePool].sort((a, b) =>
          compareP2CConnections(
            provider,
            a,
            b,
            requestedModel,
            quotaResults,
            latencyWeight,
            latencyOneSidedFloorMs
          )
        )[0];
      } else {
        const i =
          parseInt(randomUUID().replace(/-/g, "").substring(0, 8), 16) % candidatePool.length;
        let j =
          parseInt(randomUUID().replace(/-/g, "").substring(0, 8), 16) % (candidatePool.length - 1);
        if (j >= i) j++;
        const a = candidatePool[i];
        const b = candidatePool[j];
        connection =
          compareP2CConnections(
            provider,
            a,
            b,
            requestedModel,
            quotaResults,
            latencyWeight,
            latencyOneSidedFloorMs
          ) <= 0
            ? a
            : b;
      }
    } else if (strategy === "random") {
      // Random: Fisher-Yates-inspired random pick
      const idx =
        parseInt(randomUUID().replace(/-/g, "").substring(0, 8), 16) % orderedConnections.length;
      connection = orderedConnections[idx];
    } else if (strategy === "least-used" || strategy === "expiry-first") {
      // Least Used: pick the one with oldest lastUsedAt.
      // #12279: prefer accounts without backoff first, the same tie-break the
      // round-robin fallback branch applies. Without it the oldest lastUsedAt
      // could belong to an account that just 429'd, so a failover landed on it
      // for one request before the next call settled on a healthy account.
      connection = pickByLastUsed(orderedConnections);
      // expiry-first (#14533) ranks by the quota closest to being lost; see its leaf module.
      if (strategy === "expiry-first") connection = pickExpiryFirst(orderedConnections);
      // Record the use (#10945). This strategy sorts on the very field it was
      // not writing, so on a pool where every lastUsedAt is null the tie-break
      // fell through to `priority` and returned the SAME connection on every
      // call, forever — the opposite of the documented behaviour, and silent.
      // round-robin is the only other strategy that reads lastUsedAt and it has
      // always committed here; least-used now does the same.
      recordUse(planLastUsedCommit(connection, connectionsRaw, 1));
    } else if (strategy === "cost-optimized") {
      // Cost Optimized: sort by priority ascending (lower = cheaper/preferred)
      // Future: can be enhanced with actual cost data per provider
      connection = pickLowestPriority(orderedConnections);
    } else if (strategy === "strict-random") {
      // Strict Random: shuffle deck — uses each account once before reshuffling
      const ids = orderedConnections.map((c) => c.id);
      const plan = planNextFromDeckSync(`conn:${provider}`, ids);
      connection =
        orderedConnections.find((c) => c.id === plan.selectedId) || orderedConnections[0];
      recordUse(plan.commit);
    } else {
      // Default: fill-first (already sorted by priority in getProviderConnections)
      connection = orderedConnections[0];
      if (isTierSpilloverEnabled()) {
        const spill = pickTierSpillover(
          orderedConnections,
          (c) => getConnectionQuotaHeadroomPercent(provider, c, requestedModel),
          undefined,
          isFailureWindowPenaltyEnabled()
            ? (c) => getFailureWindowSteps(c.id, requestedModel)
            : undefined
        );
        if (spill) {
          connection = spill;
          spilledToPriority = spill.priority || 999;
        }
      }
    }

    // A new session pin went through this before it was written, so pin and account agree. A live
    // pin whose account is at the session cap is served elsewhere and kept for when it has room.
    const livePin = !routedGlobally && !heldAccount && connection !== newSessionPin;
    if (routedGlobally || livePin)
      connection = spreadOAuthSession(connection, orderedConnections, livePin);

    // Only the strategy's choice moves the slot. A lease, key preference or live session pin
    // keeps its account whatever the load, and waits for it.
    if (
      chosenByStrategy &&
      !(await moveReservedSlotTo(provider, connection, allOrderedConnections))
    ) {
      return await getProviderCredentials(provider, null, allowedConnections, requestedModel, {
        ...options,
        excludeConnectionIds: [...excludedConnectionIds, connection.id],
        _leaseRetryWithLockHeld: true,
      });
    }
    await commitUse?.();

    let exclusiveLease: ExclusiveConnectionLease | undefined;
    if (options.lease) {
      if (
        options.lease.mode === "request" &&
        options.reserveOAuthSession &&
        !options.affinityReadOnly
      ) {
        // The active lease chooses the account. Plan the binding for that final
        // account and persist it only after the lease fence accepts the dispatch.
        commitSelectionSideEffects =
          planSessionAffinityConnection(
            provider,
            options.sessionKey,
            [connection],
            sessionAffinityTtlMs,
            affinityRecord
          )?.commit ?? commitSelectionSideEffects;
      }
      const candidateIds = allOrderedConnections.map((candidate) => candidate.id);
      const selectNextLeaseCandidate = (excludedConnectionId: string) =>
        getProviderCredentials(provider, null, allowedConnections, requestedModel, {
          ...options,
          excludeConnectionIds: [...excludedConnectionIds, excludedConnectionId],
          deferLeaseClaim: true,
          _leaseCandidateIds: candidateIds,
        });
      if (options.deferLeaseClaim) {
        return materializeConnection(connection, options, {
          requestedModel,
          commitSelectionSideEffects,
          selectNextLeaseCandidate,
          selectedByApiKeyPreference,
          preferredFallbackAvailable,
          ...probeStamp,
        });
      }
      let claim = mutateExclusiveConnectionLease(
        connection,
        leasePolicy.activeLease,
        options.lease
      );
      if (claim.kind === "LOST") {
        return getProviderCredentials(provider, null, allowedConnections, requestedModel, {
          ...options,
          excludeConnectionIds: [...excludedConnectionIds, connection.id],
          _leaseCandidateIds: candidateIds,
          _leaseRetryWithLockHeld: true,
        });
      }
      if (claim.kind === "STALE") return { leaseFenceStale: true };
      exclusiveLease = claim.lease;
      await commitSelectionSideEffects?.();
      if (options.materializeCredentials === false) {
        return {
          exclusiveLease,
          connectionId: connection.id,
          provider: connection.provider,
          ...probeStamp,
        };
      }
    }

    const reserved = reserveAntigravityLeaseForSelection(
      provider,
      connection,
      requestedModel,
      options
    );
    if (reserved.busy) return reserved.busy;

    if (provider === "antigravity" && connection) {
      log.info(
        "AUTH",
        `${provider} selected account=${connection.id?.slice(0, 8)}... eligible=${orderedConnections.length} excluded=${excludedConnectionIds.size}`
      );
    }

    return materializeConnection(connection, options, {
      exclusiveLease,
      ...probeStamp,
      routingLease: reserved.lease,
      requestedModel,
      selectedByApiKeyPreference,
      preferredFallbackAvailable,
      ...(useNotRecorded ? { useNotRecorded } : {}),
    });
  } finally {
    selectionLock?.release();
  }
}
export async function getProviderCredentialsWithQuotaPreflight(
  provider: string,
  excludeConnectionId: string | null = null,
  allowedConnections: string[] | null = null,
  requestedModel: string | null = null,
  options: CredentialSelectionOptions = {}
) {
  // Credits-first requests intentionally skip both cached quota cutoffs and live
  // usage preflight. The user inference itself is the one credit-bearing request;
  // probing normal quota first would spend up to two extra credit calls.
  const bypassQuotaPolicy =
    options.bypassQuotaPolicy === true ||
    (provider === "antigravity" && getCreditsMode() === "always");
  if (bypassQuotaPolicy) {
    return getProviderCredentials(
      provider,
      excludeConnectionId,
      allowedConnections,
      requestedModel,
      {
        ...options,
        bypassQuotaPolicy: true,
      }
    );
  }

  const blockedByPreflight: Array<{
    id: string;
    quotaPercent?: number;
    resetAt?: string | null;
    confirmedQuotaExhausted?: boolean;
  }> = [];
  const excludedConnectionIds = normalizeExcludedConnectionIds(
    excludeConnectionId,
    options.excludeConnectionIds
  );

  const resilience = resolveResilienceSettings(await getCachedSettings());
  const { warnThresholdPercent } = resilience.quotaPreflight;
  let pendingCredentialSelection: Awaited<ReturnType<typeof getProviderCredentials>> | undefined;
  let recoveryAttempted = false;
  const finalQuotaRejection = () => {
    if (provider === "codex") invalidateManagedLease(options, "QUOTA_UNAVAILABLE");
  };

  while (true) {
    const credentials =
      pendingCredentialSelection ??
      (await getProviderCredentials(provider, null, allowedConnections, requestedModel, {
        ...options,
        excludeConnectionIds: Array.from(excludedConnectionIds),
        ...(provider === "codex" ? { _deferQuotaLeaseInvalidation: true } : {}),
        ...(options.lease ? { deferLeaseClaim: true } : {}),
      }));
    pendingCredentialSelection = undefined;

    if (!credentials) {
      if (blockedByPreflight.length > 0) {
        finalQuotaRejection();
        const allPreflightConfirmed = blockedByPreflight.every(
          (entry) => entry.confirmedQuotaExhausted !== false
        );
        return buildQuotaPreflightRateLimitedResult(
          provider,
          blockedByPreflight,
          allPreflightConfirmed
        );
      }
      return null;
    }

    if (
      ("allRateLimited" in credentials && credentials.allRateLimited) ||
      ("allExpired" in credentials && credentials.allExpired)
    ) {
      const meta = (credentials as { [QUOTA_REJECTION_META]?: QuotaRejectionMeta })[
        QUOTA_REJECTION_META
      ];
      if (provider === "codex" && meta && !recoveryAttempted) {
        recoveryAttempted = true;
        const attempted = await recheckCodexQuotaRecovery(
          meta.blockers.filter((blocker) => !excludedConnectionIds.has(blocker.connectionId)),
          {
            ownerEpoch: (id) => readCodexQuotaOwner(id)?.epoch ?? null,
            eligible: async (id) => {
              if (options._leaseCandidateIds && !options._leaseCandidateIds.includes(id))
                return false;
              if (!options.lease) return !(await isConnectionUnavailableToAuxiliaryActivity(id));
              const connection = await getCachedProviderConnectionById(id);
              if (!connection) return false;
              const policy = await applyExclusiveConnectionLeasePolicy(
                [toProviderConnection(connection)],
                options
              );
              return !policy.error && policy.connections.some((candidate) => candidate.id === id);
            },
            refresh: refreshCodexQuotaForRecovery,
          }
        );
        if (attempted) continue;
      }
      if (meta) finalQuotaRejection();
      if (
        "allRateLimited" in credentials &&
        credentials.allRateLimited &&
        blockedByPreflight.length > 0
      ) {
        const allPreflightConfirmed =
          isRestOfPoolOutOfQuota(credentials) &&
          blockedByPreflight.every((entry) => entry.confirmedQuotaExhausted !== false);
        return buildQuotaPreflightRateLimitedResult(
          provider,
          blockedByPreflight,
          allPreflightConfirmed
        );
      }
      return credentials;
    }

    const selectedCredentials = credentials as Omit<
      typeof credentials,
      "selectNextLeaseCandidate"
    > & {
      connectionId?: string;
      commitSelectionSideEffects?: () => Promise<void> | void;
      selectNextLeaseCandidate?: (excludedConnectionId: string) => Promise<typeof credentials>;
      releaseOAuthSession?: () => void;
    };
    const connectionId = selectedCredentials.connectionId;
    if (!connectionId) {
      return credentials;
    }
    const commitLease = async () => {
      if (!options.lease) return credentials;
      const activeLease = getActiveExclusiveConnectionLease(options.lease.context.leaseOwnerId);
      const claim = mutateExclusiveConnectionLease(
        selectedCredentials as unknown as ProviderConnectionView,
        activeLease,
        options.lease
      );
      if (claim.kind === "LOST") {
        selectedCredentials.releaseOAuthSession?.();
        releaseRoutingLeaseFromCredentials(credentials);
        excludedConnectionIds.add(connectionId);
        pendingCredentialSelection =
          await selectedCredentials.selectNextLeaseCandidate?.(connectionId);
        return null;
      }
      if (claim.kind === "STALE") {
        releaseRoutingLeaseFromCredentials(credentials);
        return { leaseFenceStale: true };
      }
      await selectedCredentials.commitSelectionSideEffects?.();
      if (options.materializeCredentials === false) {
        selectedCredentials.releaseOAuthSession?.();
        releaseRoutingLeaseFromCredentials(credentials);
        return { exclusiveLease: claim.lease, connectionId, provider };
      }
      return { ...credentials, exclusiveLease: claim.lease };
    };

    if (!shouldApplyQuotaCutoff(provider, credentials, resilience.quotaPreflight, requestedModel)) {
      const committed = await commitLease();
      if (committed === null) continue;
      return committed;
    }
    const resolveCutoff = (windowName: string | null) =>
      resolveMinRemainingPercent(provider, credentials, resilience.quotaPreflight, windowName);
    // #6842: openrouter also needs requestedModel, for the :free-window check.
    // agy/antigravity need it so Claude weekly cannot cool a Gemini request.
    const modelAwarePreflight =
      provider === "codex" || provider === "openrouter" || isAntigravityQuotaProvider(provider);
    const preflightCredentials =
      requestedModel && modelAwarePreflight ? { ...credentials, requestedModel } : credentials;
    let preflight;
    try {
      preflight = await preflightQuota(
        provider,
        connectionId,
        preflightCredentials as Record<string, unknown>,
        {
          resolveMinRemainingPercent: resolveCutoff,
          resolveWarnRemainingPercent: () => warnThresholdPercent,
          isConfiguredCutoff: (windowName) =>
            isConfiguredCutoff(provider, credentials, resilience.quotaPreflight, windowName),
        }
      );
      if (preflight.proceed) await refreshAstraCatalog(credentials, connectionId);
    } catch (error) {
      selectedCredentials.releaseOAuthSession?.();
      releaseRoutingLeaseFromCredentials(credentials);
      throw error;
    }
    if (preflight.proceed) {
      const committed = await commitLease();
      if (committed === null) continue;
      return committed;
    }

    selectedCredentials.releaseOAuthSession?.();
    releaseRoutingLeaseFromCredentials(credentials);

    const unavailableUntil = await markQuotaPreflightAccountUnavailable(
      provider,
      connectionId,
      preflight,
      requestedModel
    );
    blockedByPreflight.push({
      id: connectionId,
      quotaPercent: preflight.quotaPercent,
      resetAt: unavailableUntil,
      confirmedQuotaExhausted: preflight.reason !== "quota_unavailable",
    });
    excludedConnectionIds.add(connectionId);
    pendingCredentialSelection = await selectedCredentials.selectNextLeaseCandidate?.(connectionId);

    log.info(
      "AUTH",
      `${provider} | preflight blocked ${connectionId.slice(0, 8)}${
        Number.isFinite(preflight.quotaPercent)
          ? ` at ${Math.round((preflight.quotaPercent as number) * 100)}%`
          : ""
      }${unavailableUntil ? ` until ${unavailableUntil}` : " (no cooldown persisted)"}`
    );
  }
}

/**
 * #10334 — Guard for the "connection scope" quota cooldown branch in
 * markAccountUnavailable (agentrouter-exclusive in practice: no opencode-family
 * rule matches 403 today, so only agentrouter's "额度不足" rule reaches this
 * predicate via 403 — but opencode-family 429 header-quota hits also qualify
 * via the 429 path). The "never terminal" invariant of that branch is NOT
 * structurally guaranteed by `ruleScope === "connection"`
 * alone — it also depends on the provider rule table only ever pairing scope
 * "connection" with a genuinely transient reason. Today
 * (`buildAgentrouterRules()` in providerErrorRules.ts) that is true: the only
 * rule declaring scope "connection" is the quota-exhausted one. But a FUTURE
 * agentrouter rule for a permanent account state (e.g. "账号已封禁") — or a 402
 * added to `AGENTROUTER_ERROR_STATUSES` with scope "connection", a natural-
 * looking choice for an account ban — would otherwise be silently downgraded
 * to a transient cooldown here instead of going through
 * resolveTerminalConnectionStatus()/auto-disable below. Require the
 * reason/permanent/creditsExhausted signals checkFallbackError already
 * computes to explicitly confirm "this is quota, not a permanent state"
 * before taking the early return.
 *
 * Exported (not just inlined) so a synthetic permanent/credits-exhausted
 * `fallbackResult` can be tested directly — no rule in the table produces
 * that combination today, so this predicate is the only way to pin the guard
 * without editing the (production) rule table just for a test.
 */
export function isAgentrouterConnectionQuotaScope(
  provider: string | null | undefined,
  fallbackResult: {
    ruleScope?: "model" | "provider" | "connection";
    reason?: string;
    permanent?: boolean;
    creditsExhausted?: boolean;
  }
): boolean {
  return (
    honorsRuleLockScope(provider) &&
    fallbackResult.ruleScope === "connection" &&
    fallbackResult.reason === RateLimitReason.QUOTA_EXHAUSTED &&
    !fallbackResult.permanent &&
    !fallbackResult.creditsExhausted
  );
}

async function resolveDailyResetForProvider(
  provider: string | null
): Promise<{ timezone?: unknown; hour?: unknown } | null> {
  if (!provider) return null;
  try {
    const nodes = await getCachedProviderNodes();
    const node = nodes.find((candidate) => {
      if (!candidate) return false;
      return candidate.id === provider || candidate.prefix === provider;
    });
    if (!node) return null;
    return {
      timezone: node.dailyQuotaResetTimezone,
      hour: node.dailyQuotaResetHour,
    };
  } catch {
    return null;
  }
}

/**
 * #10880 — cools down every connection sharing the failing connection's last
 * known egress IP. Best-effort and side-effect-safe by design:
 * - The failing connection C is NOT written here: the branch marks it BEFORE
 *   calling this helper (mirror of the connection-scoped agentrouter branch)
 *   — the branch returns right after, so the generic path below is never
 *   reached and opencode (passthroughModels) would otherwise get a per-model
 *   lockModel instead of a connection cooldown.
 * - Any DB failure is caught and logged — markAccountUnavailable must never
 *   fail because of the egress lookup or the sibling writes.
 * - Siblings are re-read fresh and only written when NOT terminal (T06: a
 *   banned/credits_exhausted sibling is never downgraded by an IP-level
 *   signal) and not already in cooldown.
 * - No mutex per sibling (markMutexes is per-connection): concurrent 429s may
 *   double-write, idempotent via updateProviderConnection.
 */
async function applyEgressIpLockout(
  connectionId: string,
  provider: string,
  cooldownMs: number,
  reason: string
): Promise<void> {
  try {
    const since = new Date(Date.now() - EGRESS_IP_LOOKUP_WINDOW_MS).toISOString();
    const recent = getRecentEgressIpForConnection(connectionId, since);
    if (!recent) {
      log.info(
        "AUTH",
        `Egress lock: no known egress IP for ${provider}:${connectionId.slice(0, 8)} — skipped`
      );
      return;
    }
    const db = getDbInstance();
    // Siblings are scoped to the allowlisted provider family: the egress IP
    // budget is per provider (the opencode free tier is IP-bucketed, not
    // account-bucketed — see #9611), so a 429 from one provider must never
    // cool an unrelated provider sharing the same host IP (the default
    // no-proxy deployment egresses everything through one IP).
    //
    // The family is BOUND from the same allowlist the branch gate reads
    // (egressBucketedLockProviders() / isEgressBucketedLockScope) — never
    // re-spelled as a SQL literal: a duplicated list would not follow a
    // widening of the allowlist, leaving the opt-in half applied (the gate
    // would fire for the new provider while its siblings stayed invisible).
    const family = egressBucketedLockProviders();
    const familyPlaceholders = family.map(() => "?").join(",");
    const siblingIds = db
      .prepare(
        `SELECT DISTINCT connection_id FROM proxy_logs
         WHERE egress_ip = ? AND timestamp >= ? AND connection_id != ?
         AND provider IN (${familyPlaceholders})`
      )
      .all(recent.egressIp, since, connectionId, ...family)
      .map((row: { connection_id: string }) => row.connection_id);
    const now = Date.now();
    let cooledCount = 0;
    for (const id of siblingIds) {
      // Fresh camelCase re-read per sibling (never trust a stale snapshot) —
      // reuse the house getter so terminal/cooldown checks see the same shape
      // the rotation uses (pattern agentrouter test).
      const sibling = toProviderConnection(await getProviderConnectionById(id));
      if (!sibling.id) continue;
      if (isTerminalConnectionStatus(sibling)) continue; // T06
      // cooldownUntilMs (not a raw new Date()) because rate_limited_until can
      // hold a numeric-epoch string (e.g. the Antigravity full-quota path) —
      // see #3954; NaN (no/invalid value) never exceeds `now`.
      const existingUntil = cooldownUntilMs(sibling.rateLimitedUntil);
      if (existingUntil > now) continue; // already cooling — never shorten
      await updateProviderConnection(id, {
        lastErrorType: reason || RateLimitReason.QUOTA_EXHAUSTED,
        lastError: `Shared egress IP quota exhausted (${provider})`,
        lastErrorAt: new Date().toISOString(),
        errorCode: 429,
        rateLimitedUntil: getUnavailableUntil(cooldownMs),
        testStatus: "unavailable",
      });
      cooledCount += 1;
    }
    log.info(
      "AUTH",
      `Egress-bucketed cooldown: ${provider} ip=${recent.egressIp} connection=${connectionId.slice(0, 8)} cooled ${cooledCount} sibling(s) for ${Math.ceil(cooldownMs / 1000)}s`
    );
  } catch (err) {
    log.warn("AUTH", `Egress-bucketed lock skipped after DB error: ${(err as Error).message}`);
  }
}

type ExhaustionOptions = NonNullable<Parameters<typeof markAccountUnavailable>[6]>;

/** Build the options for markAccountUnavailable on the chat exhaustion path.
 * Single place that forwards the request id so no chat sender can forget it:
 * every chat caller passes its in-scope id through here. */
export function buildExhaustionOptions(
  correlationId: string | null,
  rest: Omit<ExhaustionOptions, "correlationId"> = {}
): ExhaustionOptions & { correlationId: string | null } {
  return { ...rest, correlationId };
}

/** Persist exponential-backoff state for an unavailable provider connection. */
/** The content-stall watchdog's error (open-sse/utils/streamHandler.ts). */
function isStreamContentStall(errorText: string): boolean {
  return /stream content stall/i.test(String(errorText || ""));
}

/** The reset an upstream announced for this failure, as opposed to a locally computed backoff. */
function resolveUpstreamResetMs(fallback: {
  usedUpstreamRetryHint?: boolean;
  cooldownMs?: number;
  quotaResetHintMs?: number | null;
}): number | null {
  if (fallback.usedUpstreamRetryHint === true) return fallback.cooldownMs ?? null;
  return fallback.quotaResetHintMs ?? null;
}

/** A stated model reset, unless a transport header asks for a longer wait. */
function longestStatedWaitMs(
  statedMs: number,
  fallback: Parameters<typeof resolveUpstreamResetMs>[0] & {
    retryHintSource?: Parameters<typeof upstreamResetDateIsAuthoritative>[0];
  },
  provider: string
): number {
  const trusted = upstreamResetDateIsAuthoritative(fallback.retryHintSource, provider);
  return trusted ? Math.max(statedMs, resolveUpstreamResetMs(fallback) ?? 0) : statedMs;
}

/** Record provider/account health failures while keeping upload-admission errors request-scoped. */
/**
 * #20266: whether another codex account can take a refused request over. The ChatGPT-account
 * model refusal is learned as an exact-model lock only then. With a single account, Codex can
 * return the refusal between successful calls on that same account, so a lock would answer every
 * later request locally instead of asking the upstream again.
 */
function hasAnotherCodexAccount(
  connections: ReadonlyArray<{ id: string; isActive: boolean; testStatus: string | null }>,
  connectionId: string
): boolean {
  return connections.some(
    (other) => other.id !== connectionId && other.isActive && !isTerminalConnectionStatus(other)
  );
}

export async function markAccountUnavailable(
  connectionId: string,
  status: number,
  errorText: string,
  provider: string | null = null,
  model: string | null = null,
  providerProfile = null,
  options: {
    persistUnavailableState?: boolean;
    /** Caller is the combo engine — it records its own model-level lockouts. */
    isCombo?: boolean;
    headers?: Headers | Record<string, string> | null;
    /** Raw upstream headers: Claude quota scope and the reset of a daily-quota 429, no other hint. */
    quotaScopeHeaders?: Headers | Record<string, string> | null;
    correlationId?: string | null;
    streamOutputEmitted?: boolean;
    isAvalancheRisk?: boolean;
    avalancheCooldownMs?: number;
    suppressFallback?: boolean;
    structuredError?: { code?: string | null; type?: string | null } | null;
    /** Parsed upstream error body; `errorText` is only the extracted message. */
    upstreamErrorBody?: unknown;
    /** The caller's request headers (clientRawRequest.headers), not the upstream response's. */
    callerHeaders?: Record<string, string> | null;
    /** A Claude refusal that a spent account window confirms: pauses the login until its reset. */
    spentClaudeAccount?: ClaudeQuotaScopeDecision | null;
  } = {}
) {
  if (provider === "muse-code" && isMusePolicyRefusal(status, errorText)) {
    return { shouldFallback: true, cooldownMs: 0 };
  }
  // Preserve the transport's original 429; cooling Opus would hide the cause and
  // prevent healthy small requests from using the same connection afterward.
  if (isCIPayloadQuotaFailure(provider, status, options.structuredError?.code))
    return { shouldFallback: false, cooldownMs: 0 };
  if (isAntigravityRequestRefusal(provider, status, options.structuredError?.code))
    return { shouldFallback: false, cooldownMs: 0 };
  // #21049: a request above the account's whole rate limit fails the same on every sibling.
  // The account is healthy: return the 413 as-is, with no rotation and no model lockout.
  if (isRequestLargerThanRateLimit(status, errorText))
    return { shouldFallback: false, cooldownMs: 0 };

  const currentMutex = markMutexes.get(connectionId) || Promise.resolve();
  let resolveMutex: (() => void) | undefined;
  markMutexes.set(
    connectionId,
    new Promise((resolve) => {
      resolveMutex = resolve;
    })
  );

  try {
    await currentMutex;
    if (provider === "codex" && !mayWriteCodexConnection(connectionId))
      return { shouldFallback: true, cooldownMs: 0 };

    // A concurrent cooldown or terminal-state write must not turn this refusal into rotation.
    if (
      isRequestScopedMisalignmentRefusal({ status, code: options.structuredError?.code }) ||
      isOpenRouterGuardrailCode(status, options.structuredError?.code) ||
      isOpenRouterGuardrailRefusalBody(status, options.upstreamErrorBody)
    ) {
      return { shouldFallback: false, cooldownMs: 0 };
    }
    if (!isCurrentModelRefusal(connectionId)) return { shouldFallback: true, cooldownMs: 0 };

    // STRICT_ZERO_COST: this connection just failed (whatever the reason) —
    // drop any cached "SAFE" free-allowance reading for it immediately rather
    // than waiting out the TTL, so the very next candidate-pool build reads a
    // clean cache miss (UNKNOWN → excluded) instead of a stale SAFE. Cheap,
    // idempotent, and correct to over-invalidate on non-quota failures too —
    // worst case is one extra background refresh.
    if (provider) {
      const { invalidateFreeAccessState } =
        await import("@omniroute/open-sse/services/autoCombo/freeAccessQuota.ts");
      invalidateFreeAccessState(provider, connectionId);
    }

    const resourceBypass = getResource404Bypass(status, errorText, connectionId, log);
    if (resourceBypass) return resourceBypass;

    // The upstream rejected the SHAPE of this request (schema / unsupported argument),
    // not the account. Cooling the connection down would fail every other client routed
    // to it (often the provider's only account) with this stale error. Let the caller
    // fall back, but keep the connection available.
    if (isRequestShapeError(status, errorText, provider)) {
      log.info(
        "AUTH",
        `${connectionId.slice(0, 8)} request-shape ${status} — no cooldown: ${String(errorText).slice(0, 120)}`
      );
      return { shouldFallback: true, cooldownMs: 0 };
    }

    // Read current connection to get backoffLevel
    const connectionsRaw = await getProviderConnections({ provider });
    const connections = (Array.isArray(connectionsRaw) ? connectionsRaw : [])
      .map(toProviderConnection)
      .filter((connection) => connection.id.length > 0);
    const conn = connections.find((connection) => connection.id === connectionId);
    if (provider === "codex" && !mayWriteCodexConnection(connectionId))
      return { shouldFallback: true, cooldownMs: 0 };
    const backoffLevel = conn?.backoffLevel || 0;
    // Command Code: a 429 that names its model rests that model only, for the stated time.
    const modelLimit = readModelRateLimit(provider, status, options.upstreamErrorBody);

    // #22504: explicit CodeBuddy/Tencent account restriction (11140) parks only this
    // failing connection (no timed auto-resume; switched off when the operator's setting
    // says so) and halts sibling/combo fallback immediately so unaffected sibling
    // accounts are never touched.
    if (
      shouldAbortFallbackOnCodeBuddyRestriction(
        provider,
        status,
        errorText,
        options.structuredError?.code
      ) ||
      (options.upstreamErrorBody !== undefined &&
        shouldAbortFallbackOnCodeBuddyRestriction(
          provider,
          status,
          options.upstreamErrorBody,
          options.structuredError?.code
        ))
    ) {
      if (!(await shouldIsolateProbeFailures()) && (!conn || !isTerminalConnectionStatus(conn))) {
        const { switchOff } = await readBanAutoDisablePolicy({
          provider,
          authType: conn?.authType,
        });
        await updateProviderConnection(
          connectionId,
          {
            testStatus: "banned",
            ...(switchOff ? { isActive: false } : {}),
            rateLimitedUntil: null,
            backoffLevel: 0,
            lastErrorType: "account_restricted",
            lastError: sanitizeErrorMessage(errorText) || "Provider account restricted (11140)",
            lastErrorAt: new Date().toISOString(),
            errorCode: status,
          },
          { permanentBan: !switchOff }
        );
      }
      log.warn(
        "AUTH",
        `${connectionId.slice(0, 8)} ${provider ?? ""} explicit account restriction (${status}) — halting fallback`
      );
      return { shouldFallback: false, cooldownMs: 0 };
    }

    // T06/T10/T36: terminal statuses should not be overwritten by transient cooldown state.
    if (conn && isTerminalConnectionStatus(conn)) {
      log.info(
        "AUTH",
        `${connectionId.slice(0, 8)} terminal status=${conn.testStatus}, skipping cooldown overwrite`
      );
      return { shouldFallback: true, cooldownMs: 0 };
    }

    if (
      status === 403 &&
      isAntigravityAccountVerificationRequired(provider, options.upstreamErrorBody, errorText)
    ) {
      const { handleProjectRouteFailure } =
        await import("@omniroute/open-sse/handlers/chatCore/projectRouteFailure.ts");
      await saveNowOrAfterVacuum(() =>
        handleProjectRouteFailure({
          provider,
          connectionId,
          statusCode: status,
          persistentMessage: "Antigravity account verification required",
          message: errorText,
          upstreamErrorBody: options.upstreamErrorBody,
          targetModel: model ?? "",
        })
      );
      return { shouldFallback: true, cooldownMs: 0 };
    }

    // Request-scoped refusal: nothing about it belongs on this account or this model.
    if (isOpencodeFreeTierRefusalForProvider(provider, status, errorText))
      return { shouldFallback: true, cooldownMs: 0 };

    // A stream content stall gave up on this one request (usually a long reasoning turn
    // with no output yet); cooling the account for it takes healthy capacity out of routing.
    if (
      isStreamContentStall(errorText) &&
      !resolveResilienceSettings(await getCachedSettings()).streamStallCooldown.enabled
    ) {
      updateProviderConnection(connectionId, {
        lastErrorType: "server_error",
        lastError: `Stream stalled on ${model ?? "request"} (no account cooldown)`,
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
      }).catch(() => {});
      log.info(
        "AUTH",
        `${connectionId.slice(0, 8)} stream content stall on ${provider}:${model ?? "n/a"} — no account cooldown`
      );
      return { shouldFallback: true, cooldownMs: 0 };
    }

    // A project-level billing refusal must extend an earlier, shorter cooldown.
    // Handle it before the concurrent-failure guard, which otherwise returns
    // without persisting the six-hour block. Probe-origin failures still leave
    // account routing state untouched, and #2997's disableCooling opt-out skips
    // this connection-level cooldown exactly like the connection-scope branch below.
    const geminiProjectBlock = classifyGeminiProjectBlock(provider, status, errorText);
    const coolingDisabled =
      (conn?.providerSpecificData as Record<string, unknown> | undefined)?.disableCooling === true;
    if (geminiProjectBlock && !coolingDisabled && !(await shouldIsolateProbeFailures())) {
      const priorUntilMs = conn?.rateLimitedUntil ? cooldownUntilMs(conn.rateLimitedUntil) : NaN;
      const cooldownMs = Math.max(
        GEMINI_PROJECT_BLOCK_COOLDOWN_MS,
        Number.isFinite(priorUntilMs) ? priorUntilMs - Date.now() : 0
      );
      await updateProviderConnection(connectionId, {
        lastErrorType: geminiProjectBlock,
        lastError: geminiProjectBlock,
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
        backoffLevel: 0,
        rateLimitedUntil: getUnavailableUntil(cooldownMs),
        testStatus: "unavailable",
      });
      log.info(
        "AUTH",
        `Project-level block for ${provider}:${connectionId.slice(0, 8)} — ${status} ${geminiProjectBlock} ${Math.ceil(cooldownMs / 1000)}s (connection cooldown, overrides per-model lockout)`
      );
      return { shouldFallback: true, cooldownMs };
    }

    const freeGoModelOutcome = await handleFreeGoModelFailure(
      conn,
      {
        connectionId,
        provider,
        model,
        status,
        errorText,
        headers: options.headers ?? null,
        structuredError: options.structuredError ?? null,
        profile: providerProfile,
      },
      recordModelLockoutFailure
    );
    if (freeGoModelOutcome) return freeGoModelOutcome;

    // ─── Anti-Thundering Herd Guard ─────────────────────────────────
    // If this connection was ALREADY marked unavailable by a prior concurrent
    // request (within the mutex window), skip re-marking to avoid resetting
    // the cooldown timer or double-incrementing the backoff level.
    // Uses cooldownUntilMs (not a raw `new Date()`) because `rate_limited_until`
    // can hold a numeric-epoch string (e.g. the Antigravity full-quota path) —
    // see #3954.
    const existingCooldownMs = conn?.rateLimitedUntil
      ? cooldownUntilMs(conn.rateLimitedUntil)
      : NaN;
    // A model limit is recorded on the model, so a running account cooldown must not drop it.
    if (!modelLimit && Number.isFinite(existingCooldownMs) && existingCooldownMs > Date.now()) {
      // A cooldown only grows: a real upstream reset longer than the stored one (a 5 h quota 429
      // racing a 5 s transient mark) moves the end out. Backoff level and error fields stay.
      const longer =
        !coolingDisabled &&
        provider !== "codex" &&
        options.persistUnavailableState !== false &&
        !hasPerModelFailureScope(
          provider,
          model,
          (conn?.providerSpecificData as Record<string, unknown> | undefined)?.passthroughModels as
            boolean | undefined,
          status,
          errorText,
          options.structuredError ?? null
        ) &&
        !(await shouldIsolateProbeFailures())
          ? checkFallbackError(
              status,
              errorText,
              backoffLevel,
              model,
              provider,
              options.headers ?? null,
              providerProfile || (provider ? await getRuntimeProviderProfile(provider) : null),
              options.structuredError ?? null,
              null,
              await resolveDailyResetForProvider(provider)
            )
          : null;
      // A model-scoped Claude quota 429 must not stretch the connection cooldown over sibling
      // models; a cached connection-wide Claude reset outranks the retry hint, as on the main path.
      const claudeScope = longer
        ? readClaudeScope({
            connectionId,
            provider,
            status,
            errorText,
            model,
            headers: options.quotaScopeHeaders ?? options.headers,
          })
        : null;
      const extendedMs = claudeScope?.cooldownMs ?? longer?.cooldownMs ?? 0;
      if (
        longer?.usedUpstreamRetryHint &&
        claudeScope?.scope !== "model" &&
        !longer.permanent &&
        longer.ruleScope !== "model" &&
        extendedMs > existingCooldownMs - Date.now()
      ) {
        await updateProviderConnection(connectionId, {
          rateLimitedUntil: getUnavailableUntil(extendedMs),
        });
        log.info(
          "AUTH",
          `${connectionId.slice(0, 8)} cooldown extended to ${Math.ceil(extendedMs / 1000)}s by a longer upstream reset`
        );
        return { shouldFallback: true, cooldownMs: extendedMs };
      }
      log.info(
        "AUTH",
        `${connectionId.slice(0, 8)} already marked unavailable (until ${conn?.rateLimitedUntil}), skipping duplicate mark`
      );
      return {
        shouldFallback: true,
        cooldownMs: existingCooldownMs - Date.now(),
      };
    }

    // Per-request refusal (#12859/#18574): chatCore already excluded this exact model with a
    // `request_rejected` lockout and recorded the refusal on the connection. Now that the
    // exclusion is model-scoped the connection carries no cooldown, so the guard above no
    // longer catches the duplicate — without this one the generic path below would overwrite
    // `lastErrorType` with `server_error` and stack a second 5s lockout on the same model.
    if (
      provider &&
      model &&
      getModelLockoutInfo(provider, connectionId, model)?.reason === "request_rejected"
    ) {
      log.info(
        "AUTH",
        `${connectionId.slice(0, 8)} ${provider}:${model} already excluded by a request_rejected lockout, skipping duplicate mark`
      );
      return { shouldFallback: true, cooldownMs: 0 };
    }

    // T09: Codex scope-aware lockout guard (codex vs spark independent pools).
    if (provider === "codex" && typeof model === "string" && model.trim().length > 0) {
      const scopeRateLimitedUntil = conn ? getCodexChildCooldown(conn, model) : null;
      if (scopeRateLimitedUntil && new Date(scopeRateLimitedUntil).getTime() > Date.now()) {
        log.info(
          "AUTH",
          `${connectionId.slice(0, 8)} already scope-limited for ${getCodexModelScope(model)} (until ${scopeRateLimitedUntil}), skipping duplicate mark`
        );
        return {
          shouldFallback: true,
          cooldownMs: new Date(scopeRateLimitedUntil).getTime() - Date.now(),
        };
      }
    }

    // Codex + ChatGPT account: "The '<model>' model is not supported when using Codex with a
    // ChatGPT account." is ACCOUNT-scoped (this plan/workspace does not serve the model), not
    // provider-wide. It must run BEFORE the #10460 branch below, whose
    // isProviderModelUnsupported400() matches the same sentence and would return
    // shouldFallback:false — stopping rotation to the very accounts that may still serve it.
    // The lock is exact-model only (never the T09 quota-family key) and bounded, so a sibling
    // model of the same account keeps routing and a later plan upgrade recovers by itself.
    // It is learned only when another codex account can take the request over. A lone account
    // keeps the #10460 answer below: no lock, and the next request still reaches the upstream.
    if (
      provider === "codex" &&
      isCodexChatgptUnsupportedModelRejection({ provider, status, model, errorText }) &&
      hasAnotherCodexAccount(connections, connectionId)
    ) {
      // Probe-origin failures (model test-all) must not learn a durable rejection — same rule
      // the T-PROBE block below applies to every other routing mutation (#9817).
      if (await shouldIsolateProbeFailures()) {
        return { shouldFallback: true, cooldownMs: 0 };
      }
      // The upstream answered the caller's own client version, and it is older than ours or
      // cannot be compared: the refusal can be about that client, so it teaches no lock.
      if (isCodexCallerVersionUntrustedForLock(options.callerHeaders)) {
        log.info(
          "AUTH",
          `${connectionId.slice(0, 8)} codex chatgpt-model-unsupported 400 (${model}) for the caller's client version, rotating without a lock`
        );
        return { shouldFallback: true, cooldownMs: 0 };
      }
      const lockedModels = lockCodexChatgptModelNotSupported(
        provider,
        connectionId,
        model,
        errorText
      );
      const until = new Date(Date.now() + CODEX_CHATGPT_UNSUPPORTED_LOCK_MS).toISOString();
      for (const locked of lockedModels) persistCodexUnsupportedModel(connectionId, locked, until);
      log.info(
        "AUTH",
        `${connectionId.slice(0, 8)} codex chatgpt-model-unsupported 400 (${model}) — exact-model lock, rotating to the next account`
      );
      return { shouldFallback: true, cooldownMs: 0 };
    }

    // #10460: model-unsupported 400 — the PROVIDER does not serve this model, not this
    // account; rotating accounts wastes an upstream call (shared catalog). Return
    // shouldFallback: false so the combo layer advances. #15634: Copilot gets a model lock.
    // Uses isProviderModelUnsupported400() — the SAME disambiguation (AUTH_CREDENTIAL_ERROR_PATTERNS
    // exclusion) checkFallbackError's 400 branch applies, narrowed further to exclude the
    // broader/ambiguous MODEL_ACCESS_DENIED_PATTERNS access-/permission-phrased matches (e.g.
    // "does not have permission to access this model"), which can be an ACCOUNT-scoped
    // entitlement gap (PRO vs free tier) rather than a provider-wide unsupported model — those
    // must keep rotating to other accounts normally.
    if (isProviderModelUnsupported400(status, errorText, provider, options.structuredError?.code)) {
      lockCopilotModelNotSupported(provider, connectionId, model, errorText);
      log.info(
        "AUTH",
        `${connectionId.slice(0, 8)} provider_model_unsupported 400 (${provider}/${model ?? "n/a"}) — skipping account cooldown, letting combo advance`
      );
      return { shouldFallback: false, cooldownMs: 0, reason: "provider_model_unsupported" };
    }

    const baseProviderProfile =
      providerProfile || (provider ? await getRuntimeProviderProfile(provider) : null);
    // A key on a loopback or private endpoint is benched for seconds at most (static
    // PROVIDER_PROFILES.local ceiling): no backoff ladder, no Retry-After. One slow local
    // generation must not park the key. The verdict follows the connection's own base URL.
    const effectiveProviderProfile =
      baseProviderProfile &&
      isLocalProvider((conn?.providerSpecificData as { baseUrl?: string } | undefined)?.baseUrl)
        ? {
            ...baseProviderProfile,
            useUpstreamRetryHints: false,
            maxBackoffSteps: 0,
            maxCooldownMs: Math.min(
              baseProviderProfile.maxCooldownMs,
              PROVIDER_PROFILES.local.rateLimitCooldown
            ),
          }
        : baseProviderProfile;
    // #4530 follow-up: the combo.ts lockout sites forward the admin-configured
    // maxCooldownMs cap to recordModelLockoutFailure, but the markAccountUnavailable
    // lockout sites (per-model quota, grok-web 403, local 404) never did, so the cap
    // fell back to BACKOFF_CONFIG.max here. Resolve it once and pass it at every site.
    const mlSettings = resolveModelLockoutSettings(await getCachedSettings());
    if (provider === "codex" && !mayWriteCodexConnection(connectionId))
      return { shouldFallback: true, cooldownMs: 0 };
    const fallbackResult = checkFallbackError(
      status,
      errorText,
      backoffLevel,
      model,
      provider,
      withDailyQuotaReset(options.headers, options.quotaScopeHeaders, { status, errorText }),
      effectiveProviderProfile,
      options.structuredError && {
        ...options.structuredError,
        upstreamBody: options.upstreamErrorBody,
      },
      null,
      await resolveDailyResetForProvider(provider)
    );

    // Shared Vertex capacity is not this account's fault: no model lock, no connection cooldown.
    if (isVertexSharedCapacity429(provider, status, errorText, options.upstreamErrorBody)) {
      log.info(
        "AUTH",
        `${connectionId.slice(0, 8)} ${provider} shared-capacity 429 — no cooldown, trying the next account`
      );
      return { shouldFallback: true, cooldownMs: 0 };
    }

    // T-PROBE: probe-origin failures (model test-all) must never remove the
    // connection from the pool. Record the failure for visibility but leave
    // ALL routing state untouched — cooldowns, terminal status, per-model
    // lockouts (T09 codex-scope, per-model quota, agentrouter #10334) and
    // auto-disable. Only a real request-path failure deactivates (#9817);
    // the opt-in setting probeCanDisable restores the historical behavior.
    if (await shouldIsolateProbeFailures()) {
      await updateProviderConnection(connectionId, {
        // Persist safe wording only after classification has consumed the raw provider text.
        // backoffLevel is deliberately NOT written: a positive backoff
        // triggers the selection-time auto-decay (resetConnectionBackoff,
        // auth.ts getProviderCredentials) which wipes lastError back to
        // NULL on the next attempt — silently destroying the probe record.
        // The backoff is also routing state a probe must not touch (#9817).
        lastError: sanitizeErrorMessage(errorText) || "Provider request failed",
        lastErrorType: fallbackResult.reason || null,
        errorCode: status,
        lastErrorAt: new Date().toISOString(),
      });
      log.warn(
        "AUTH",
        `[T-PROBE] ${connectionId.slice(0, 8)} ${provider ?? ""} failure ${status} recorded — connection stays in the pool`
      );
      return { shouldFallback: true, cooldownMs: 0 };
    }

    // Opt-in windowed failure penalty: count attributable server failures only. Quota, rate
    // limit, credential and capacity (503/529) outcomes have their own cooldown paths, and a
    // failure classified as ours or as request-scoped (shouldFallback: false) is not the account's.
    if (
      status >= 500 &&
      status !== 503 &&
      status !== 529 &&
      fallbackResult.shouldFallback !== false
    ) {
      recordWindowedFailure(connectionId, model);
    }
    // Opt-in cross-key model cooldown (off by default): count this connection's
    // qualifying transient server failure per (provider, model). Distinct
    // connection ids within the window cool the model across every key until
    // the short cooldown expires; sibling models stay routable.
    if (isCurrentApiKeyFailure(connectionId))
      recordCrossKeyModelFailure({ provider, connectionId, model, status });

    // Native M365 mixes model licences/budgets and per-account throttling. Honor
    // the classified scope before generic auth/ban and passthrough quota handling.
    if (provider === "copilot-m365-web" && fallbackResult.ruleScope) {
      const cooldownMs = fallbackResult.cooldownMs;
      if (fallbackResult.ruleScope === "model" && model) {
        if (!isCurrentModelRefusal(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
        for (const locked of [
          model,
          ...getM365ReasoningCapSiblings(
            provider,
            status,
            errorText,
            options.structuredError,
            model
          ),
        ])
          lockExactModel(
            provider,
            connectionId,
            locked,
            fallbackResult.reason || "forbidden",
            cooldownMs
          );
        await updateProviderConnection(connectionId, {
          lastErrorType: fallbackResult.reason,
          lastError:
            status === 403 ? "M365 model not licensed" : "M365 model priority budget exhausted",
          lastErrorAt: new Date().toISOString(),
          errorCode: status,
        });
        return { shouldFallback: true, cooldownMs };
      }
      if (fallbackResult.ruleScope === "connection") {
        await updateProviderConnection(connectionId, {
          lastErrorType: fallbackResult.reason,
          lastError: status === 403 ? "M365 account not licensed" : "M365 account throttled",
          lastErrorAt: new Date().toISOString(),
          errorCode: status,
          rateLimitedUntil: getUnavailableUntil(cooldownMs),
          backoffLevel: fallbackResult.newBackoffLevel ?? backoffLevel,
          testStatus: "unavailable",
        });
        return { shouldFallback: true, cooldownMs };
      }
    }

    // Kimi: the request asked for more context than the plan allows. The account and the model
    // serve a smaller one, so move to the next account and leave no lock behind.
    if (kimiRefusalScope(provider, status, errorText) === "context") {
      return { shouldFallback: true, cooldownMs: 0 };
    }

    // #16824: a verified ModelScope model-access refusal does not invalidate
    // the credential. Probe isolation above takes precedence; real requests
    // lock only the rejected model and leave sibling models routable.
    if (
      provider &&
      model &&
      isModelScopedAccessDenial(
        provider,
        status,
        errorText,
        options.structuredError,
        options.upstreamErrorBody
      )
    ) {
      if (!isCurrentModelRefusal(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
      lockModel(provider, connectionId, model, "model_not_found", COOLDOWN_MS.notFound);
      return { shouldFallback: true, cooldownMs: 0 };
    }
    const retired = await applyRetiredModelLockout({
      connectionId,
      provider,
      model,
      status,
      errorText,
      fallbackCooldownMs: fallbackResult.cooldownMs,
      suppressFallback: options.suppressFallback,
      logInfo: (tag, msg) => log.info(tag, msg),
    });
    if (retired) return retired;

    // Read passthroughModels from connection config (user-configured per-model quota)
    const connProviderSpecificData = (conn?.providerSpecificData as Record<string, unknown>) || {};
    if (provider && conn && isCurrentApiKeyFailure(connectionId)) {
      rehydrateAlibabaFreeDrainedModelLocks(provider, connectionId, connProviderSpecificData);
    }
    const connectionPassthroughModels = connProviderSpecificData.passthroughModels as
      boolean | undefined;
    // #2997: per-connection opt-out of the TRANSIENT connection cooldown. When set,
    // a recoverable failure records lastError/backoff but does NOT cool the
    // connection, so getProviderCredentials keeps selecting it. Terminal states
    // (banned/expired/credits_exhausted) are unaffected — they are resolved below
    // via resolveTerminalConnectionStatus() and still take the connection out.
    // The opt-out also covers model lockouts (accountFallback lockModel/lockExactModel/
    // recordModelLockoutFailure/isModelLocked read isConnectionCoolingDisabled), the
    // Codex child (codex/spark) cooldowns and the rate-limit manager's upstream pauses.
    const disableCooling = connProviderSpecificData.disableCooling === true;
    const claudeQuotaScope =
      options.spentClaudeAccount ??
      readClaudeScope({
        connectionId,
        provider,
        status,
        errorText,
        model,
        headers: options.quotaScopeHeaders ?? options.headers,
      });
    const isModelScopedClaudeQuota = claudeQuotaScope.scope === "model";
    // #18296: headroom-scoped decisions carry no cached reset, so they use the 429's own hint
    // under the operator's maxCooldownMs instead of an uncapped "upstream reset".
    const hasClaudeScopedReset = isModelScopedClaudeQuota && claudeQuotaScope.cooldownMs !== null;
    const isPerModelQuotaProvider =
      hasPerModelQuota(provider, model, connectionPassthroughModels) || isModelScopedClaudeQuota;
    // #10334 — connection-scope branch: the matched provider rule declared scope
    // "connection" for account-wide quota exhaustion (agentrouter "额度不足";
    // exclusive in practice — no opencode-family rule matches 403 today).
    // agentrouter is
    // a passthroughModels provider (isPerModelQuotaProvider === true), so without
    // this branch the next `if` would treat it like any other passthrough 429 and
    // lock a SINGLE model — leaving combo routing to burn one upstream call per
    // remaining model of the same exhausted account. Must run BEFORE that block.
    // Deliberately ignores persistUnavailableState/isCombo: for combo the caller
    // downgrades persistUnavailableState to false, and the generic path further
    // below would then lock per MODEL instead of cooling the connection — exactly
    // what this scope must override. NEVER sets a terminal status: this is a
    // renewing quota window, not "credits_exhausted"/"banned"/"expired".
    //
    // The "never terminal" invariant above is NOT structurally guaranteed by
    // ruleScope === "connection" alone — see isAgentrouterConnectionQuotaScope's
    // doc comment for why (a future permanent-state rule could pair scope
    // "connection" with a non-quota reason). That predicate is the actual guard.
    const digitalOceanConnectionFailure =
      provider === "digitalocean" && fallbackResult.ruleScope === "connection";
    const ruleScopeIsConnection = isAgentrouterConnectionQuotaScope(provider, fallbackResult);
    if (digitalOceanConnectionFailure && disableCooling) {
      return { shouldFallback: true, cooldownMs: 0 };
    }
    // #2997's disableCooling opt-out is respected here (`!disableCooling` below):
    // a connection with disableCooling=true skips this branch entirely and falls
    // into the per-model-quota block further down, which locks the model for up
    // to ~30min (mlSettings.maxCooldownMs) instead of cooling the connection for
    // the rule's shorter transient window. That is a deliberate, if counter-
    // intuitive, consequence of #2997's scope (opt-out was designed only for the
    // CONNECTION-level cooldown, never extended to model lockout) — "opting out
    // of cooldown" ends up producing a LONGER effective block for this one rule.
    // Not addressed here; flagged for a future #2997 follow-up if it proves to be
    // a real operator complaint.
    //
    // HONORS note: since the opencode family joined HONORS, an opencode-family
    // 429 carrying upstream quota headers (x-ratelimit-remaining-*) also lands
    // here with ruleScope "connection" — before the #10880 egress branch below,
    // so sibling cooling is skipped on that path. Latent today: the only
    // request-path caller forwarding headers is chat.ts:2383 (chat completions),
    // and opencode upstreams rarely send those headers on 429 (the observed
    // envelope is the headers-less "monthly usage limit" body, which keeps
    // flowing to the egress block with ruleScope undefined).
    if ((ruleScopeIsConnection || digitalOceanConnectionFailure) && provider && !disableCooling) {
      const connectionCooldownMs =
        fallbackResult.cooldownMs > 0 ? fallbackResult.cooldownMs : COOLDOWN_MS.rateLimit;
      await updateProviderConnection(connectionId, {
        lastErrorType: fallbackResult.reason || RateLimitReason.QUOTA_EXHAUSTED,
        lastError: digitalOceanConnectionFailure
          ? sanitizeErrorMessage(errorText)
          : `Account quota exhausted (${provider})`,
        lastErrorAt: new Date().toISOString(),
        // #16305 (opt-in, COOLDOWN_RETRY_SKIP_REFUSALS_ENABLED): this branch only runs for a
        // renewing connection-scoped quota (ruleScopeIsConnection), so persist it as 429 —
        // with the flag on a persisted 403 would make the cooldown-aware retry skip the wait.
        errorCode: ruleScopeIsConnection && isCooldownRetrySkipRefusalsEnabled() ? 429 : status,
        backoffLevel: fallbackResult.newBackoffLevel ?? backoffLevel,
        rateLimitedUntil: getUnavailableUntil(connectionCooldownMs),
        testStatus: "unavailable",
      });
      log.info(
        "AUTH",
        `Connection-scoped cooldown for ${provider}:${connectionId.slice(0, 8)} — ${status} ${fallbackResult.reason} ${Math.ceil(connectionCooldownMs / 1000)}s (rule scope=connection, overrides per-model lockout)`
      );
      return { shouldFallback: true, cooldownMs: connectionCooldownMs };
    }

    // #10880 — egress-bucketed providers: the upstream quota is per EGRESS IP,
    // not per account (the opencode free tier is IP-bucketed, not
    // account-bucketed — see #9611). When such a provider confirms a status
    // 429 classified quota_exhausted OR rate_limit_exceeded, every
    // allowlisted-family connection egressing through the same IP shares the
    // exhausted budget — cool them all down BEFORE they are tried, so the
    // rotation does not burn one guaranteed-failed upstream call per sibling
    // (same N-1 shape as #10460/#10525). Must run AFTER the agentrouter branch
    // (that one owns connection-scoped rules) and BEFORE the per-model block.
    // NEVER sets a terminal status: a renewing quota window, not
    // credits_exhausted/banned/expired. Best-effort: if the connection's last
    // known egress IP cannot be resolved (cold cache), behavior is unchanged.
    //
    // The status===429 gate keeps the documented "a 429 classified…" scope:
    // a 402/403 (status_402/status_403 → quota_exhausted) or a 400/500 with
    // quota/rate-limit text is an ACCOUNT-scoped signal and must not cool the
    // IP family.
    //
    // Deliberately ignores persistUnavailableState/isCombo, exactly like the
    // agentrouter branch above and for the same reason: for combo the caller
    // downgrades persistUnavailableState to false, and the generic path below
    // would then lock per MODEL instead of cooling the connection — which says
    // nothing about the exhausted IP, so the combo rotation would keep burning
    // one guaranteed-failed call per sibling. A per-model lockout is not a
    // weaker form of this scope, it is the wrong unit.
    //
    // RATE_LIMIT_EXCEEDED is deliberately included: markAccountUnavailable
    // never passes headers/structuredError to checkFallbackError and opencode
    // is not in FULL_TEXT_RULE_PROVIDERS, so the opencode-specific rules
    // (body reset hint / x-ratelimit-remaining-requests) never match on this
    // path — the real opencode 429 ("monthly usage limit reached") is
    // intercepted by the subscription-quota text fallback
    // (quotaTextCooldowns.ts, quota_exhausted 1h); allowlisted siblings with
    // quota-text-free envelopes (e.g. "rate limit reached") land on
    // status_429 -> rate_limit_exceeded. For an allowlisted provider an
    // IP-bucketed rate limit is the same signal as an exhausted quota.
    const egressBucketed = isEgressBucketedLockScope(provider);
    if (
      status === 429 &&
      egressBucketed &&
      !isWorkspacePolicyBudget429(errorText) &&
      (fallbackResult.reason === RateLimitReason.QUOTA_EXHAUSTED ||
        fallbackResult.reason === RateLimitReason.RATE_LIMIT_EXCEEDED) &&
      !fallbackResult.permanent &&
      !fallbackResult.creditsExhausted &&
      !disableCooling
    ) {
      const connectionCooldownMs =
        fallbackResult.cooldownMs > 0 ? fallbackResult.cooldownMs : COOLDOWN_MS.rateLimit;
      // CRITICAL: mark the failing connection C HERE, mirroring the
      // connection-scoped agentrouter branch just above. The branch returns
      // right after, so neither the per-model quota block below (opencode is
      // passthroughModels:true — it would call recordModelLockoutFailure
      // instead) nor the generic persistence path at the end of the function
      // is ever reached. Without this write, C stays "active" → retried next
      // episode (1 wasted call/episode) and backoffLevel/lastError never set.
      await updateProviderConnection(connectionId, {
        lastErrorType: fallbackResult.reason || RateLimitReason.QUOTA_EXHAUSTED,
        lastError: `Shared egress IP quota exhausted (${provider})`,
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
        backoffLevel: fallbackResult.newBackoffLevel ?? backoffLevel,
        rateLimitedUntil: getUnavailableUntil(connectionCooldownMs),
        testStatus: "unavailable",
      });
      await applyEgressIpLockout(
        connectionId,
        provider!,
        connectionCooldownMs,
        fallbackResult.reason
      );
      return { shouldFallback: true, cooldownMs: connectionCooldownMs };
    }

    const modelLockoutOptions = { maxCooldownMs: effectiveProviderProfile?.maxCooldownMs };

    // Alibaba ModelStudio free-tier 403 must drain before the generic model-only lockout so
    // the drained model list is persisted without losing it to generic quota classification.
    if (
      isAlibabaModelStudioProvider(provider) &&
      status === 403 &&
      model &&
      isAlibabaFreeQuotaExhaustedError(errorText) &&
      getAlibabaBillingMode(connProviderSpecificData) === "free"
    ) {
      const drain = skipDuringVacuum(() =>
        mergeFencedAccountRoutingData(connectionId, (current) => {
          if (getAlibabaBillingMode(current) !== "free") return null;
          return {
            alibabaFreeDrainedModels: [
              ...new Set([...getAlibabaFreeDrainedModels(current), model]),
            ],
          };
        })
      );
      if (drain !== "written") return { shouldFallback: true, cooldownMs: 0 };
      await updateProviderConnection(connectionId, {
        lastErrorType: "free_quota_exhausted",
        lastError: `Model ${model} free quota exhausted`,
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
      });
      if (!isCurrentApiKeyFailure(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
      rehydrateAlibabaFreeDrainedModelLocks(provider!, connectionId, {
        alibabaBillingMode: "free",
        alibabaFreeDrainedModels: [model],
      });
      recordModelLockoutFailure(
        provider!,
        connectionId,
        model!,
        "free_quota_exhausted",
        status,
        0,
        effectiveProviderProfile,
        {
          exactCooldownMs: ALIBABA_FREE_DRAINED_LOCK_MS,
          maxCooldownMs: ALIBABA_FREE_DRAINED_LOCK_MS,
        }
      );
      log.info(
        "AUTH",
        `Alibaba free-tier drain for ${provider}:${model} — model permanently removed from routing (billingMode=free)`
      );
      return { shouldFallback: !options.suppressFallback, cooldownMs: 0 };
    }
    // Same persisted reason the agentrouter 403 model-scope branch hard-codes
    // ("forbidden"): the lock key is the getModelLockKey tuple shared with the
    // combo path, and the declared 1h (same order as that combo lock) is
    // operator-clamped by recordModelLockoutFailure to mlSettings.maxCooldownMs
    // (~30min default) — the verbatim 1h never escapes operator control.
    // Narrow scope: status === 400 only (never a 403/429 rule), adjacent to
    // :2843's per-model-quota status set (which excludes 400) — malformed 400s
    // carry no ruleScope and fall through unchanged.
    if (model && provider && status === 400 && fallbackResult.ruleScope === "model") {
      // Single source of truth: the rule's own cooldownMs (surfaced on
      // fallbackResult by the 400 pre-check in checkFallbackError). The literal
      // is only the fallback for a rule that declares no cooldown — editing
      // the rule's cooldownMs takes effect without touching this call site.
      const ruleCooldownMs =
        typeof fallbackResult.cooldownMs === "number" && fallbackResult.cooldownMs > 0
          ? fallbackResult.cooldownMs
          : 3_600_000;
      if (!isCurrentApiKeyFailure(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
      const lockout = recordModelLockoutFailure(
        provider,
        connectionId,
        model,
        "model_capacity",
        400,
        ruleCooldownMs,
        effectiveProviderProfile,
        { exactCooldownMs: ruleCooldownMs, maxCooldownMs: mlSettings.maxCooldownMs }
      );
      updateProviderConnection(connectionId, {
        lastErrorType: "model_capacity",
        lastError: `Model ${model} model_capacity`,
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
      }).catch(() => {});
      log.info(
        "AUTH",
        `Model-only lockout for ${provider}:${model} — ${status} model_capacity ${Math.ceil(lockout.cooldownMs / 1000)}s (rule scope=model, connection stays active)`
      );
      return { shouldFallback: true, cooldownMs: lockout.cooldownMs };
    }
    if (
      !options.spentClaudeAccount &&
      (hasPerModelFailureScope(
        provider,
        model,
        connectionPassthroughModels,
        status,
        errorText,
        options.structuredError ?? null
      ) ||
        isModelScopedClaudeQuota ||
        modelLimit) &&
      provider &&
      provider !== "codex" &&
      model &&
      isModelScopedFailure(status, false, fallbackResult, errorText, model)
    ) {
      const reason =
        status === 404 || isModelUnsupported401(status, errorText)
          ? "not_found"
          : isQuotaExhaustedSignal(fallbackResult)
            ? "quota_exhausted"
            : status === 429
              ? "rate_limited"
              : "server_error";

      // #5976: a bare 500 is intermittent and NOT model-specific — skip
      // lockout/cooldown ONLY for the exact 500 (the contract its own tests pin:
      // combo-provider-cooldown-sibling.test.ts — "Gemini 503 should NOT skip
      // cooldown"). 502/503/504 keep the pre-#6216 model-lockout path: cooldownMs
      // 0 hot-loops the failing upstream (broke resilience-http-e2e on the PR).
      // The empty-stream 502 is synthesized by OmniRoute, not the provider: locking
      // the model benched healthy accounts and emptied the combo (incident 2026-09-21).
      const exemptAfterOutput =
        status >= 500 &&
        options.streamOutputEmitted === true &&
        !postOutputFailureReachesLockout(provider, connectionId, model);
      if (isRequestScopedServerFailure(status, errorText, exemptAfterOutput)) {
        updateProviderConnection(connectionId, {
          lastErrorType: reason,
          lastError: `Model ${model} ${reason}`,
          lastErrorAt: new Date().toISOString(),
          errorCode: status,
        }).catch(() => {});
        log.info(
          "AUTH",
          `Server error for ${provider}:${model} — ${status} ${reason}${options.streamOutputEmitted === true ? " after stream output" : ""} (no model lockout, connection stays active for sibling models)`,
          {
            ...(options.correlationId ? { correlationId: options.correlationId } : {}),
          }
        );
        return { shouldFallback: true, cooldownMs: 0 };
      }

      const usesExactAntigravityLock = provider === "antigravity";
      const quotaScope = usesExactAntigravityLock
        ? "model"
        : getQuotaScopeLabelForProvider(provider, model);
      const antigravityFamilyInferredBaseCooldownMs =
        !usesExactAntigravityLock &&
        provider === "antigravity" &&
        quotaScope === "family" &&
        status === 429
          ? ANTIGRAVITY_FAMILY_INFERRED_BASE_COOLDOWN_MS
          : null;
      // #18296: a headroom-scoped decision carries no cached reset, so it falls back to the
      // 429's own hint (operator-capped) instead of an uncapped "upstream reset".
      const fallbackCooldownMs = fallbackResult.cooldownMs ?? null;
      const upstreamCooldownMs = hasClaudeScopedReset
        ? claudeQuotaScope.cooldownMs
        : modelLimit?.resetMs
          ? longestStatedWaitMs(modelLimit.resetMs, fallbackResult, provider)
          : (resolveUpstreamResetMs(fallbackResult) ??
            (isModelScopedClaudeQuota ? fallbackCooldownMs : null) ??
            (isMinimaxSpentWindow(provider, errorText)
              ? (getMinimaxWindowCooldownMs(connectionId) ?? fallbackCooldownMs)
              : null));
      const exactCooldownMs = options.isAvalancheRisk
        ? resolveAvalancheCooldownMs(options.avalancheCooldownMs, upstreamCooldownMs)
        : upstreamCooldownMs;
      if (!isCurrentModelRefusal(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
      const lockout = recordModelLockoutFailure(
        provider,
        connectionId,
        model,
        reason,
        status,
        status === 404 || isModelUnsupported401(status, errorText)
          ? (effectiveProviderProfile?.baseCooldownMs ?? COOLDOWN_MS.notFoundLocal)
          : (claudeQuotaScope.cooldownMs ??
              antigravityFamilyInferredBaseCooldownMs ??
              fallbackResult.baseCooldownMs ??
              effectiveProviderProfile?.baseCooldownMs ??
              0),
        effectiveProviderProfile,
        {
          ...modelLockoutOptions,
          exactCooldownMs,
          maxCooldownMs: mlSettings.maxCooldownMs,
          scope: usesExactAntigravityLock ? "exact" : undefined,
          // Only a transport header, google.rpc.RetryInfo, a cached Claude reset, or a
          // provider that opted in with trustUpstreamResetDate can bypass maxCooldownMs.
          // Prose and generic JSON hints remain exact but operator-capped, and so does the
          // avalanche burst cooldown when it outlasts the upstream reset.
          exactCooldownIsUpstreamReset:
            exactCooldownMs === upstreamCooldownMs &&
            (upstreamResetDateIsAuthoritative(fallbackResult.retryHintSource, provider) ||
              hasClaudeScopedReset ||
              Boolean(modelLimit?.resetMs)),
        }
      );
      // Update last error for observability (without changing terminal status)
      updateProviderConnection(connectionId, {
        lastErrorType: reason,
        lastError: `Model ${model} ${reason}`,
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
      }).catch(() => {});
      log.info(
        "AUTH",
        `Model-only lockout for ${provider}:${model} — ${status} ${reason} ${Math.ceil(lockout.cooldownMs / 1000)}s (failureCount=${lockout.failureCount}, connection stays active)`
      );
      persistAntigravityFamilyCooldownIfQuota({
        provider,
        connectionId,
        model,
        cooldownMs: lockout.cooldownMs,
        reason,
      });
      return {
        shouldFallback: options.suppressFallback ? false : true,
        cooldownMs: lockout.cooldownMs,
      };
    }
    const result = fallbackResult;
    if (isSharedWalletCredits402(provider, status, errorText)) {
      result.creditsExhausted = true;
      result.reason = result.reason || RateLimitReason.QUOTA_EXHAUSTED;
      result.shouldFallback = true;
    }
    const { shouldFallback, cooldownMs: rawCooldownMs, newBackoffLevel, reason } = result;
    if (!shouldFallback) return { shouldFallback: false, cooldownMs: 0 };
    if (options.suppressFallback) {
      const suppressedCooldownMs =
        resolveAvalancheCooldownMs(options.avalancheCooldownMs, resolveUpstreamResetMs(result)) ??
        rawCooldownMs;
      // This path skips the connection cooldown below, so the lock is what keeps the key out.
      if (provider && suppressedCooldownMs > 0 && !disableCooling) {
        if (!isCurrentApiKeyFailure(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
        lockModel(provider, connectionId, model, reason || "unknown", suppressedCooldownMs);
      }
      return { shouldFallback: false, cooldownMs: suppressedCooldownMs };
    }
    const providerErrorType = classifyProviderError(status, errorText, provider, undefined, {
      ...options.structuredError,
      upstreamBody: options.upstreamErrorBody,
    });

    if (provider && resolveProviderId(provider) === "grok-web" && status === 403 && model) {
      if (!isCurrentModelRefusal(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
      const lockout = recordModelLockoutFailure(
        provider,
        connectionId,
        model,
        "forbidden",
        status,
        effectiveProviderProfile?.baseCooldownMs ?? COOLDOWN_MS.serviceUnavailable,
        effectiveProviderProfile,
        { maxCooldownMs: mlSettings.maxCooldownMs }
      );
      updateProviderConnection(connectionId, {
        lastErrorType: "forbidden",
        lastError: `Mode ${model} forbidden for this Grok account`,
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
      }).catch(() => {});
      log.info(
        "AUTH",
        `Mode-only lockout for ${provider}:${model} — 403 forbidden ${Math.ceil(lockout.cooldownMs / 1000)}s (connection stays active)`
      );
      return { shouldFallback: true, cooldownMs: lockout.cooldownMs };
    }

    // Cloudflare Workers AI 403 code 5035: model gated to Workers Paid. Lock only
    // the model — the connection keeps serving the free models of the account.
    const cloudflarePaidModelMatch =
      provider && resolveProviderId(provider) === "cloudflare-ai" && status === 403 && model
        ? getProviderErrorRuleMatch(provider, status, {}, options.upstreamErrorBody ?? errorText)
        : null;
    if (cloudflarePaidModelMatch?.scope === "model") {
      if (!isCurrentModelRefusal(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
      const lockout = recordModelLockoutFailure(
        provider!,
        connectionId,
        model!,
        "forbidden",
        status,
        cloudflarePaidModelMatch.cooldownMs ?? COOLDOWN_MS.serviceUnavailable,
        effectiveProviderProfile,
        { maxCooldownMs: mlSettings.maxCooldownMs }
      );
      updateProviderConnection(connectionId, {
        lastErrorType: "forbidden",
        lastError: `Model ${model} requires the Workers Paid plan`,
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
      }).catch(() => {});
      log.info(
        "AUTH",
        `Model-only lockout for ${provider}:${model} — 403 paid-plan model ${Math.ceil(lockout.cooldownMs / 1000)}s (connection stays active)`
      );
      return { shouldFallback: true, cooldownMs: lockout.cooldownMs };
    }

    let terminalStatus = resolveTerminalConnectionStatus(
      status,
      result as { permanent?: boolean; creditsExhausted?: boolean; ambiguousAuth?: boolean },
      providerErrorType,
      provider,
      isPerModelQuotaProvider,
      errorText,
      connectionId
    );
    // A still-valid access token after a successful refresh is not "expired".
    // A follow-up 401 (timeout, hop, race) must cooldown, not park the account.
    const tokenExpiryMs = Date.parse(String(conn?.tokenExpiresAt || conn?.expiresAt || ""));
    if (
      terminalStatus === "expired" &&
      (isPassiveCodex(provider) ||
        (Number.isFinite(tokenExpiryMs) && tokenExpiryMs > Date.now() + 60_000))
    ) {
      terminalStatus = null;
    }
    // A known 5xx is a server failure, not a quota verdict (e.g. Cursor's empty-turn
    // hint): never park it until a cached quota reset weeks away.
    const cachedQuotaResetAt =
      !(Number(status) >= 500) &&
      (providerErrorType === PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED ||
        reason === RateLimitReason.QUOTA_EXHAUSTED)
        ? getCachedQuotaResetAt(connectionId)
        : null;
    const cachedQuotaResetMs = parseFutureDateMs(cachedQuotaResetAt);
    const cachedQuotaCooldownMs = cachedQuotaResetMs ? cachedQuotaResetMs - Date.now() : null;
    const resolvedCooldownMs = terminalStatus
      ? 0
      : resolveClaudeCooldown(claudeQuotaScope, cachedQuotaCooldownMs, rawCooldownMs);
    const oauthAuthCooldownMs = oauthAuthBackoff.nextCooldownMs(connectionId, {
      status,
      authType: conn?.authType,
      providerErrorType,
      terminalStatus,
      disableCooling,
      resolvedCooldownMs,
      baseCooldownMs: effectiveProviderProfile?.baseCooldownMs,
    });
    const cooldownMs = oauthAuthCooldownMs ?? resolvedCooldownMs;

    // An explicit capacity failure is not evidence that this account's other
    // model endpoints are unavailable. Keep the existing transient duration,
    // but only suppress the failing tuple. Do not reuse the escalating quota
    // lockout policy or reset an existing connection/terminal/quota lock.
    if (
      provider === "codex" &&
      (status === 502 || status === 503) &&
      options.structuredError?.code === "server_is_overloaded" &&
      model?.trim() &&
      (reason === RateLimitReason.SERVER_ERROR || reason === RateLimitReason.MODEL_CAPACITY) &&
      !terminalStatus
    ) {
      const modelCooldownMs = disableCooling ? 0 : cooldownMs;
      if (modelCooldownMs > 0) {
        lockExactModel(provider, connectionId, model, "server_is_overloaded", modelCooldownMs);
      }
      await updateProviderConnection(connectionId, {
        lastErrorType: "server_error",
        lastError: "Upstream model temporarily overloaded",
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
      });
      return { shouldFallback: true, cooldownMs: modelCooldownMs };
    }

    // ── #3027 / #12242 (402 variant): per-model subscription (403) or
    // per-model billing (402) error on a passthrough/gateway provider →
    // model-only lockout, connection stays active. A 402 here is a specific
    // model needing credit, not a dead credential — sibling (e.g. free)
    // models on the same connection remain usable and must not be knocked
    // out. Deliberately excludes single-credential providers, where a 402
    // genuinely does mean the key is out of credit (see #5239 / #10616) —
    // isPerModelQuotaProvider is false there, so this branch never fires and
    // the connection-wide credits_exhausted path above still applies.
    if (
      isPerModelQuotaProvider &&
      (status === 403 || status === 402) &&
      provider &&
      model &&
      !terminalStatus &&
      !isSharedWalletCredits402(provider, status, errorText) &&
      !(provider === "vertex" && isVertexConnectionWidePermissionDenied(errorText)) &&
      // #22817: an Aliyun-family account-state 403 (real-name verification,
      // unbound Alibaba Cloud account) fails every model on the connection the
      // same way — connection-level path below, never a per-model lockout.
      !isAliyunAccountStatePermissionDenied(provider, errorText)
    ) {
      const lockoutReason = status === 402 ? "credits" : "forbidden";
      if (!isCurrentModelRefusal(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
      const lockout = recordModelLockoutFailure(
        provider,
        connectionId,
        model,
        lockoutReason,
        status,
        fallbackResult.baseCooldownMs ??
          effectiveProviderProfile?.baseCooldownMs ??
          COOLDOWN_MS.serviceUnavailable,
        effectiveProviderProfile,
        {
          ...modelLockoutOptions,
          exactCooldownMs:
            fallbackResult.usedUpstreamRetryHint === true ? fallbackResult.cooldownMs : null,
          maxCooldownMs: mlSettings.maxCooldownMs,
          // A structured upstream reset (reset_at/retry_after JSON or header) is the
          // provider's own clock: a new, shorter hint must shrink a stale longer
          // lock, otherwise the model stays parked after the provider recovered.
          // Only an ACTUALLY-APPLIED upstream hint qualifies — the same condition as
          // exactCooldownMs above. A locally scaled cooldown (usedUpstreamRetryHint
          // === false, e.g. hints disabled in the profile while the body still
          // carries a structured hint) must never shorten a longer lock (#CO-402).
          authoritativeBodyReset:
            fallbackResult.usedUpstreamRetryHint === true &&
            isAuthoritativeRetryHintSource(fallbackResult.retryHintSource),
        }
      );
      updateProviderConnection(connectionId, {
        lastErrorType: lockoutReason,
        lastError:
          status === 402
            ? `Model ${model} out of credits (per-model billing)`
            : `Model ${model} forbidden (per-model access/subscription)`,
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
      }).catch(() => {});
      log.info(
        "AUTH",
        `Model-only lockout for ${provider}:${model} — ${status} ${lockoutReason} ${Math.ceil(lockout.cooldownMs / 1000)}s (per-model quota provider, connection stays active)`
      );
      return { shouldFallback: true, cooldownMs: lockout.cooldownMs };
    }

    // ── 404 model-only lockout: connection stays active ──
    // For local providers (detected by URL), a 404 means the specific model
    // doesn't exist or isn't available for this account — it should NOT lock
    // out the entire connection.
    const connBaseUrl = (conn?.providerSpecificData as Record<string, unknown>)?.baseUrl as
      string | undefined;

    if (isLocalProvider(connBaseUrl) && status === 404 && provider && model) {
      if (!isCurrentApiKeyFailure(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
      const lockout = recordModelLockoutFailure(
        provider,
        connectionId,
        model,
        "not_found",
        status,
        status === 404
          ? (effectiveProviderProfile?.baseCooldownMs ?? COOLDOWN_MS.notFoundLocal)
          : COOLDOWN_MS.notFoundLocal,
        effectiveProviderProfile,
        { maxCooldownMs: mlSettings.maxCooldownMs }
      );
      updateProviderConnection(connectionId, {
        lastErrorType: "not_found",
        lastError: `Model ${model} not_found`,
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
      }).catch(() => {});
      log.info(
        "AUTH",
        `Model-only lockout for ${provider}:${model} — 404 not_found ${Math.ceil(lockout.cooldownMs / 1000)}s (failureCount=${lockout.failureCount}, connection stays active)`
      );
      return { shouldFallback: true, cooldownMs: lockout.cooldownMs };
    }
    const errorMsg =
      sanitizeErrorMessage(describeUpstreamFailure(errorText)) || "Provider request failed";

    // #18221: an explicit upstream Codex capacity 429 is not an exhausted
    // account-wide quota window. Do not persist a virtual-child scope cooldown
    // or lock sibling models; honor the operator's transient cooling opt-out.
    if (
      provider === "codex" &&
      typeof model === "string" &&
      model.trim().length > 0 &&
      conn &&
      isTransientCodexCapacity429(status, errorText, options.headers)
    ) {
      const modelCooldownMs = disableCooling ? 0 : Math.min(Math.max(cooldownMs, 5_000), 60_000);
      if (modelCooldownMs > 0) {
        lockExactModel(provider, connectionId, model, "model_capacity", modelCooldownMs);
      }
      await updateProviderConnection(connectionId, {
        lastErrorType: "server_error",
        lastError: "Codex model temporarily at capacity",
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
      });
      return { shouldFallback: true, cooldownMs: modelCooldownMs };
    }

    // #2997 follow-up: an opted-out Codex account records the 429 for the operator
    // but neither persists a child (codex/spark) cooldown nor locks the model.
    if (provider === "codex" && status === 429 && disableCooling && conn) {
      await updateProviderConnection(connectionId, {
        lastError: errorMsg,
        lastErrorType: providerErrorType,
        lastErrorAt: new Date().toISOString(),
        errorCode: status,
      });
      return { shouldFallback: true, cooldownMs: 0 };
    }

    // T09: Codex per-scope lockout (do not block the whole account globally).
    if (
      provider === "codex" &&
      status === 429 &&
      typeof model === "string" &&
      model.trim().length > 0 &&
      conn
    ) {
      const scope = getCodexModelScope(model);
      const scopeRateLimitedUntil =
        getCodexChildCooldown(conn, model) || getUnavailableUntil(cooldownMs);
      const scopeCooldownMs = Math.max(new Date(scopeRateLimitedUntil).getTime() - Date.now(), 0);

      await persistCodexChildCooldown({
        connectionId,
        model,
        rateLimitedUntil: scopeRateLimitedUntil,
      });

      if (scopeCooldownMs > 0) {
        if (!isCurrentApiKeyFailure(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
        lockModel(provider, connectionId, model, reason || "unknown", scopeCooldownMs);
      }

      if (status && errorMsg) {
        console.error(`❌ ${provider} [${status}] (${scope}): ${errorMsg}`);
      }

      return { shouldFallback: true, cooldownMs: scopeCooldownMs };
    }

    // A Codex quota response without a model cannot be assigned to either virtual child.
    // Preserve failover without inventing a third parent-level quota/cooldown state.
    if (provider === "codex" && status === 429) {
      return { shouldFallback: true, cooldownMs };
    }

    const baseUpdate = {
      lastError: errorMsg,
      lastErrorType: providerErrorType,
      errorCode: status,
      lastErrorAt: new Date().toISOString(),
      backoffLevel: newBackoffLevel ?? backoffLevel,
    };
    const persistUnavailableState =
      options.persistUnavailableState !== false ||
      // #23854: an account-wide ChatGPT Subscription Sharing quota refusal is
      // not a transient combo failure; persist the connection cooldown even
      // when the combo caller defers other 429s to its own model lockouts.
      isChatGPTSubscriptionSharingQuota(provider, status, errorText, {
        code: options.structuredError?.code,
        type: options.structuredError?.type,
        upstreamBody: options.upstreamErrorBody,
      });

    if (!persistUnavailableState && !terminalStatus) {
      // Terminal account failures must persist even when a combo owns transient cooldowns.
      // Combo-managed transient failure (e.g. 429): keep the connection clean in
      // the DB, but record an in-memory model lockout so credential selection
      // skips this exact provider+connection+model while it cools down — other
      // models on the same connection stay usable.
      if (
        provider &&
        model &&
        cooldownMs > 0 &&
        !isSharedWalletCredits402(provider, status, errorText)
      ) {
        if (!isCurrentApiKeyFailure(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
        lockModel(provider, connectionId, model, reason || "unknown", cooldownMs);
      }
      await updateProviderConnection(connectionId, {
        ...baseUpdate,
      });
    } else if (cooldownMs > 0 && !disableCooling) {
      await updateProviderConnection(connectionId, {
        ...baseUpdate,
        rateLimitedUntil:
          (oauthAuthCooldownMs === null ? claudeQuotaScope.resetAt : null) ??
          getUnavailableUntil(cooldownMs),
        ...(oauthAuthCooldownMs === null ? { testStatus: "unavailable" } : {}),
      });
    } else {
      await updateProviderConnection(
        connectionId,
        {
          ...baseUpdate,
          rateLimitedUntil: null,
          ...(terminalStatus ? { testStatus: terminalStatus } : {}),
        },
        { authFailure: { stage: "request", status, code: providerErrorType } }
      );
    }
    if (!isCurrentApiKeyFailure(connectionId)) return { shouldFallback: true, cooldownMs: 0 };
    notifyRequestAuthFailure({
      connection: conn,
      connectionId,
      provider,
      status,
      providerErrorType,
      terminalStatus,
      code: options.structuredError?.code,
    });

    // T-AUTODISABLE: permanent bans disable immediately when the setting allows it.
    await maybeAutoDisableBannedAccount({
      connectionId,
      provider,
      authType: conn?.authType,
      connectionProvider: conn?.provider,
      permanent: Boolean((result as { permanent?: boolean }).permanent),
    });

    if (provider && status && errorMsg) {
      console.error(`❌ ${provider} [${status}]: ${errorMsg}`);
    }

    return { shouldFallback: true, cooldownMs };
  } finally {
    if (resolveMutex) resolveMutex();
    // Cleanup stale mutex entries (avoid memory leak)
    markMutexes.delete(connectionId);
  }
}

/**
 * Clear account error status (only if currently has error)
 * Optimized to avoid unnecessary DB updates
 */
export async function clearAccountError(
  connectionId: string,
  currentConnection: Partial<RecoverableConnectionState>
) {
  if (!mayWriteCodexConnection(connectionId)) return;
  oauthAuthBackoff.resetStreak(connectionId);
  // Only update if currently has error status
  const hasError =
    (currentConnection.testStatus && currentConnection.testStatus !== "active") ||
    currentConnection.lastError ||
    currentConnection.rateLimitedUntil ||
    currentConnection.errorCode ||
    currentConnection.lastErrorType ||
    currentConnection.lastErrorSource;

  if (!hasError) return; // Skip if already clean

  const cleared = {
    testStatus: "active",
    lastError: null,
    lastErrorAt: null,
    lastErrorType: null,
    lastErrorSource: null,
    errorCode: null,
    rateLimitedUntil: null,
    backoffLevel: 0,
  };
  await updateProviderConnection(connectionId, cleared, { keepRefusal: true });
  log.info("AUTH", `Account ${connectionId.slice(0, 8)} error cleared`);
}

/**
 * Optional CAS token. When provided, clearConnectionErrorIfUnchanged atomically
 * aborts if another path modified the row after the caller's snapshot.
 * This closes the TOCTOU window; omission preserves unconditional clearing.
 */
export interface RecoveredStateExpectation {
  testStatus: string | null;
  lastErrorAt: string | null;
  rateLimitedUntil: string | null;
}
export async function clearRecoveredProviderState(
  credentials: unknown,
  expectedState?: RecoveredStateExpectation,
  options?: { preserveCodexScopes?: boolean }
): Promise<{ applied: boolean }> {
  const recoverable = credentials as Partial<RecoverableConnectionState> | null;
  if (typeof recoverable?.connectionId !== "string" || !recoverable.connectionId)
    return { applied: false };
  if (expectedState) {
    const applied = await clearConnectionErrorIfUnchanged(
      recoverable.connectionId,
      expectedState,
      options
    );
    if (!applied) {
      log.info(
        "AUTH",
        `Skipped recovery clear for ${recoverable.connectionId.slice(0, 8)} — state changed concurrently (CAS miss)`
      );
      return { applied: false };
    }
    log.info("AUTH", `Account ${recoverable.connectionId.slice(0, 8)} error cleared (CAS)`);
    return { applied: true };
  }
  await clearAccountError(recoverable.connectionId, recoverable);
  return { applied: true };
}
type AuthRequestLike = {
  headers?: AuthRequestHeaders | null;
  url?: string | null;
};
export function readNonEmptyUrlToken(request: AuthRequestLike): string | null {
  if (typeof request?.url !== "string" || request.url.trim().length === 0) return null;

  try {
    const url = new URL(request.url, "http://localhost");

    const segments = url.pathname
      .split("/")
      .map((segment) => segment.trim())
      .filter(Boolean);

    if (segments[0] === "vscode" && segments[1]) {
      const decodedSegment = decodeURIComponent(segments[1]).trim();
      if (decodedSegment.length > 0) return decodedSegment;
    }

    if (segments[0] === "api" && segments[1] === "v1" && segments[2] === "vscode") {
      if (segments[3] && segments[3] !== "raw" && segments[3] !== "combos") {
        const decodedSegment = decodeURIComponent(segments[3]).trim();
        if (decodedSegment.length > 0) return decodedSegment;
      }

      if ((segments[3] === "raw" || segments[3] === "combos") && segments[4]) {
        const decodedSegment = decodeURIComponent(segments[4]).trim();
        if (decodedSegment.length > 0) return decodedSegment;
      }
    }

    // NOTE: query-string token fallbacks (`?token=`/`?key=`/`?apiKey=`/`?api_key=`)
    // were intentionally REMOVED. They are a broad credential-in-URL surface that
    // leaks into access logs, Referer headers and proxy logs, and — because this
    // extractor also feeds management auth — would let `?token=<mgmt-key>`
    // authenticate management routes. The VS Code integration only needs the
    // path-scoped `/vscode/<token>/…` form above. (security review, #3300 follow-up)
  } catch {
    return null;
  }

  return null;
}

/**
 * Extract API key from request auth inputs.
 *
 * Honors explicit auth headers and (for client-facing routes only) a
 * path-scoped URL token:
 * - `Authorization: Bearer <key>` (OpenAI / OmniRoute / Codex CLI / Bearer clients)
 * - `x-api-key: <key>` (Anthropic Messages API contract — Claude Code,
 *   `@anthropic-ai/sdk`, any SDK that sets `anthropic-version`) / `x-goog-api-key` (#7034)
 * - `/vscode/<key>/...` (path-scoped tokenized aliases — only when `allowUrl`)
 *
 * When multiple inputs are present, explicit auth headers win.
 *
 * The `x-api-key` fallback only triggers when the request also carries an
 * `anthropic-version` header — the documented signal that the caller is
 * speaking the Anthropic Messages API contract. Without this scoping,
 * non-Anthropic SDKs that happen to set `x-api-key` (or local-mode tools
 * with placeholder keys) would be treated as authenticated attempts and
 * rejected by per-route gates that compare against OmniRoute keys.
 *
 * `opts.allowUrl` (default `true`) gates the path-scoped URL token. Management
 * auth MUST pass `allowUrl: false` — a credential in the URL must never
 * authenticate a management route (it leaks into logs/Referer and would widen
 * the management surface). See the #3300 security follow-up.
 */
export function extractApiKey(request: AuthRequestLike, opts?: { allowUrl?: boolean }) {
  const authHeader =
    readHeaderValue(request?.headers, "Authorization") ||
    readHeaderValue(request?.headers, "authorization");
  if (typeof authHeader === "string") {
    const trimmedHeader = authHeader.trim();
    if (trimmedHeader.toLowerCase().startsWith("bearer ")) {
      return trimmedHeader.slice(7).trim() || null;
    }
  }

  // Issue #2225: Anthropic Messages API clients authenticate via x-api-key.
  // Gate the fallback on anthropic-version OR a claude-code/anthropic user-agent so we
  // don't trip up local-mode requests from non-Anthropic clients that send placeholder
  // x-api-key values (which would otherwise be rejected as Invalid API key).
  const anthropicVersion =
    readHeaderValue(request?.headers, "anthropic-version") ||
    readHeaderValue(request?.headers, "Anthropic-Version");
  const userAgent =
    readHeaderValue(request?.headers, "user-agent") ||
    readHeaderValue(request?.headers, "User-Agent");
  if (anthropicVersion || (userAgent && /claude-code|claude-cli|anthropic/i.test(userAgent))) {
    const xApiKey =
      readHeaderValue(request?.headers, "x-api-key") ||
      readHeaderValue(request?.headers, "X-Api-Key");
    if (typeof xApiKey === "string") {
      const trimmed = xApiKey.trim();
      if (trimmed.length > 0) return trimmed;
    }
  }

  const xGoogApiKey = extractGoogApiKeyHeader(request?.headers); // Issue #7034
  if (xGoogApiKey) return xGoogApiKey;
  if (opts?.allowUrl === false) return null;
  return readNonEmptyUrlToken(request);
}

/**
 * Validate API key (optional - for local use can skip).
 * Feature #1350: Supports OMNIROUTE_API_KEY / ROUTER_API_KEY env vars as
 * persistent passthrough keys that always validate, surviving Docker
 * restarts and backup restores without DB dependency.
 */
export async function isValidApiKey(apiKey: string, options?: ApiKeyLookupOptions) {
  if (!apiKey || isSystemApiKeySecret(apiKey)) return false;

  // Persistent env-var key — always valid regardless of DB state (#1350)
  const envKey = process.env.OMNIROUTE_API_KEY || process.env.ROUTER_API_KEY;
  if (envKey && timingSafeCompare(apiKey, envKey)) return true;

  return await validateApiKey(apiKey, options);
}
