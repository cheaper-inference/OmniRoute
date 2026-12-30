import { isDigitalOceanPausedKey } from "../utils/digitaloceanError.ts";
import { readDigitalOceanResetAt } from "./rateLimitManager/headers.ts";
import {
  BACKOFF_STEPS_MS,
  EXECUTOR_CONTRACT_VIOLATION_CODE,
  LOCAL_CONFIGURATION_ERROR_CODES,
  PROVIDER_PROFILES,
  RateLimitReason,
  HTTP_STATUS,
} from "../config/constants.ts";
import {
  BACKOFF_CONFIG,
  COOLDOWN_MS,
  calculateBackoffCooldown,
  findMatchingErrorRule,
  matchErrorRuleByText,
  matchErrorRuleByStatus,
  serviceSupervisorCooldown,
  isNimFunctionDegraded,
} from "../config/errorConfig.ts";
import {
  getCodeBuddyBadRequestMatch,
  getOpencodeGoPlanLimitMatch,
  shouldAbortFallbackOnCodeBuddyRestriction,
  getOpencodeModelUnavailableMatch,
  getOperatorErrorRuleMatch,
  getProviderErrorRuleMatch,
  resolveRuleMatchBody,
  honorsRuleLockScope,
  setProviderErrorRuleFlagReader,
  type ProviderErrorRuleMatch,
} from "../config/providerErrorRules.ts";
import * as rot from "./rotationConfig.ts";
import { getM365FailureScope } from "./m365ErrorPolicy.ts";
import { isContentPolicyRefusal } from "../utils/contentPolicyError.ts";
import { isAntigravityRequestRefusal } from "./antigravity429Guard.ts";
import { isRequestScopedMisalignmentRefusal } from "../utils/providerSafety.ts";
import { isRegistryPassthroughProvider } from "./passthroughRegistry.ts";
import { getProviderCategory, getRegistryEntry } from "../config/providerRegistry.ts";
import {
  DEFAULT_RESILIENCE_SETTINGS,
  resolveResilienceSettings,
} from "../../src/lib/resilience/settings";
import { resolveModelLockoutSettings } from "../../src/lib/resilience/modelLockoutSettings";
import {
  getAllCircuitBreakerStatuses,
  getCircuitBreaker,
} from "../../src/shared/utils/circuitBreaker";
import {
  MODEL_ACCESS_DENIED_PATTERNS,
  MODEL_UNSUPPORTED_PATTERNS,
  isModelScoped400,
} from "./modelAccessDenied.ts";
import { inOrder } from "../utils/orderedText.ts";
import { isAssistantPrefillUnsupportedError } from "./assistantPrefillError.ts";
import {
  connectionCircuitBreakerName,
  failureCircuitBreakerName,
} from "./connectionCircuitBreaker.ts";
import {
  classify429FromError,
  looksLikeQuotaExhausted,
  type FailureKind,
} from "../../src/shared/utils/classify429";
import { recordProviderSuccess as resetCooldownFailureCount } from "./providerCooldownTracker.ts";
import { resolveProviderId } from "../../src/shared/constants/providers";
import { resolveUseUpstream429BreakerHints } from "../../src/shared/utils/providerHints";
import { getCodexModelLockScope } from "../config/codexQuotaScopes.ts";
import {
  getQuotaScopedModelForProvider,
  isAntigravityQuotaProvider,
} from "./antigravityQuotaFamily.ts";
import { persistAntigravityFamilyCooldownIfQuota } from "./antigravityFamilyPsd.ts";
import {
  classifyGeminiQuotaMetricFromText,
  isRpdExhausted,
  isRpmExhausted,
  isTpmExhausted,
} from "./geminiRateLimitTracker.ts";
import { setConnectionRateLimitUntil } from "@/lib/db/providers";
import { isConnectionCoolingDisabled } from "./coolingOptOut.ts";
import {
  parseDetailedRetryHintFromJsonBody,
  parseDelayString,
  MAX_SHORT_RETRY_HINT_MS,
  hasGoogleDailyQuotaViolation,
  parseGoogleQuotaViolations,
} from "./retryAfterJson.ts";
import { googleDailyQuotaCooldownMs } from "./googleDailyQuota.ts";
import { noteQuotaMetadata } from "../utils/resilienceActionsContext.ts";
import { isMoonshotAccountBalanceExhausted } from "./usage/moonshotOpenPlatform.ts";
import {
  isAnthropicAccountCreditExhausted,
  isAnthropicCreditProvider,
  isAnthropicUsageLimitWithReset,
} from "./accountFallback/anthropicAccountCredit.ts";
import { isTpdRateLimit, resolveTpdCooldownMs, nextConfiguredResetMs } from "./dailyQuotaReset.ts";
import { resolveRetryAfterHeaderMaxMs, resolveRetryAfterResetAtMs } from "./upstreamRetryAfter.ts";
import {
  clearCrossKeyModelCooldown,
  getCrossKeyModelCooldownInfo,
  isCrossKeyModelCoolingDown,
  registerCrossKeyModelCooldownProviderResolver,
  resetCrossKeyModelCooldowns,
} from "./accountFallback/crossKeyModelCooldown.ts";

registerCrossKeyModelCooldownProviderResolver(resolveProviderId);

// Pre-compiled regex constants for hot-path retry parsing (avoid per-call compilation)
const RETRY_AFTER_RE = /retry\s+after\s+(\d+)\s*s/i;
const PLEASE_RETRY_RE = /please retry in\s+([\d.]+\s*s)/i;
const RESETS_AFTER_RE = /resets? after (\d+h)?(\d+m)?(\d+s)?/i;
const WILL_RESET_AFTER_RE = /will reset after (\d+h)?(\d+m)?(\d+s)?/i;
const RESETS_IN_RE = /resets? in (\d+h)?(\d+m)?(\d+s)?/i;
const RETRY_IN_SEC_RE = /please retry in (\d+(?:\.\d+)?)\s*s/i;
const COOLDOWN_NUMERIC_RE = /^\d+(\.\d+)?$/;

export type RetryHintProvenance =
  "header" | "google_rpc_retry_info" | "body" | "body_structured" | "body_iso_reset";

export function retryHintBypassesMaxCooldownMs(
  provenance: RetryHintProvenance | undefined
): boolean {
  return (
    provenance === "header" ||
    provenance === "google_rpc_retry_info" ||
    provenance === "body_iso_reset"
  );
}

/**
 * A provider that opted in with `RegistryEntry.trustUpstreamResetDate` states its
 * own unlock instant, so its date is authoritative even when it arrives as prose
 * in the body (`provenance === "body"`). Without this the operator's
 * `maxCooldownMs` (30 min by default) would truncate a 9-hour reset, and the
 * account would be retried while still limited.
 */
export function upstreamResetDateIsAuthoritative(
  provenance: RetryHintProvenance | undefined,
  provider: string | null | undefined
): boolean {
  if (retryHintBypassesMaxCooldownMs(provenance)) return true;
  return providerTrustsUpstreamResetDate(provider);
}

function providerTrustsUpstreamResetDate(provider: string | null | undefined): boolean {
  return Boolean(provider && getRegistryEntry(provider)?.trustUpstreamResetDate);
}

/** Structured provenances reflect the provider's own reset clock and may shorten an existing model lock (#CO-402). */
export function isAuthoritativeRetryHintSource(
  provenance: RetryHintProvenance | undefined
): boolean {
  return (
    provenance === "header" ||
    provenance === "google_rpc_retry_info" ||
    provenance === "body_structured" ||
    provenance === "body_iso_reset"
  );
}
import {
  isSubscriptionQuotaText,
  isTypedAccountCap,
  buildSubscriptionQuotaFallback,
  buildWeeklyQuotaFallback,
  buildSessionQuotaFallback,
  buildRolling24hQuotaFallback,
  SUBSCRIPTION_QUOTA_COOLDOWN_MS,
} from "./quotaTextCooldowns.ts";
import {
  parseDayGranularityResetMs,
  parseIsoDateTimeResetMs,
  shouldPreserveQuotaSignals,
} from "./quotaResetParsing.ts";
import { isTransientComboCooldownReason } from "./combo/comboCooldownRetry.ts";
import { evictLockoutOverflow } from "./accountFallback/lockoutEviction.ts";
export { MODEL_LOCKOUT_EVICTION_CAP } from "./accountFallback/lockoutEviction.ts";
export {
  hasPerModelFailureScope,
  hasPerModelQuota,
} from "./accountFallback/perModelFailureScope.ts";
import { hasPerModelQuota, isCompatibleProvider } from "./accountFallback/perModelFailureScope.ts";

// hasPerModelQuota is defined in ./accountFallback/perModelFailureScope.ts
// (shared with perModelQuota callers without an import cycle). Re-exported
// here so existing importers of this barrel keep working.
import {
  hasKimiAuthDenial,
  isKimiCoding,
  isKimiConcurrencyEnvelope,
  isTypedKimiConcurrency,
} from "./kimiConcurrency.ts";
import { buildConcurrencyLimitFallback } from "./accountFallback/concurrencyLimit429.ts";
import { codeBuddyFrequencyLimitCooldownMs } from "./accountFallback/codebuddyFrequencyLimit.ts";
import { CONCURRENCY_LIMITED_REASON } from "./accountFallback/concurrencyLimit429.ts";
import {
  resolveRateLimitSubcode,
  type RateLimitRetryPolicy,
  type RateLimitSubcodeClass,
} from "./accountFallback/rateLimitSubcode.ts";
export { CONCURRENCY_LIMIT_COOLDOWN_MS } from "./accountFallback/concurrencyLimit429.ts";
import { capScaledCooldownMs } from "./accountFallback/cooldownCap.ts";
import { resolveApiKeyForbiddenFallback } from "./accountFallback/nonRetryableUpstream.ts";
import { isBadKey400 } from "./accountFallback/badKey400.ts";
import * as exactModelLock from "./accountFallback/exactModelLock.ts";
import {
  isLockProviderIndexEnabled,
  ProviderIndexedMap,
} from "./accountFallback/lockProviderIndex.ts";
import {
  declaredUpstreamResetAt,
  mergeUpstreamResetAt,
  upstreamResetAtField,
} from "./accountFallback/upstreamResetStamp.ts";
import { isCreditsExhaustedWithSharedWallet } from "./accountFallback/sharedWalletCredits.ts";
import {
  CREDITS_EXHAUSTED_SIGNALS,
  isFreeQuotaExhausted403,
} from "./accountFallback/creditExhaustionSignals.ts";
import {
  isCreditQuotaTextForStatus,
  isCreditsExhaustedForStatus,
  quotaTextSignalCountsForStatus,
} from "./accountFallback/creditsExhaustedForStatus.ts";
export { CREDITS_EXHAUSTED_SIGNALS } from "./accountFallback/creditExhaustionSignals.ts";
import { isMistralAmbiguous401 } from "./accountFallback/mistralAmbiguousAuth.ts";
import { parseClineTryAgainInMs } from "./accountFallback/clineTryAgainIn.ts";
import { parseTryAgainInMs } from "../utils/proseRetryDelay.ts";
import { isRegisteredFeatureFlagEnabled } from "../utils/registeredFeatureFlag.ts";
import { boundedMap } from "@/lib/quota/boundedMap";
// #16797: providerErrorRules.ts stays free of src/ imports; its opt-in flags
// (OpenCode Zen egress-IP lock, full-text rule bodies) read the flag store through
// this injected reader. Not registered = flags off (release default).
setProviderErrorRuleFlagReader(isRegisteredFeatureFlagEnabled);

export type ProviderProfile = {
  baseCooldownMs: number;
  useUpstreamRetryHints: boolean;
  useUpstream429BreakerHints?: boolean;
  maxCooldownMs: number;
  maxBackoffSteps: number;
  failureThreshold: number;
  resetTimeoutMs: number;
  transientCooldown: number;
  rateLimitCooldown: number;
  maxBackoffLevel: number;
  circuitBreakerThreshold: number;
  circuitBreakerReset: number;
  // Adaptive circuit breaker fields
  degradationThreshold?: number;
  // Provider-level cooldown fields
  providerFailureThreshold: number;
  providerFailureWindowMs: number;
  providerCooldownMs: number;
  maxBackoffMultiplier?: number;
  backoffEscalationCount?: number;
  /** B12: internal ceiling on a NEW wait taken from the upstream Retry-After header. */
  retryAfterHeaderMaxMs?: number;
};
type JsonRecord = Record<string, unknown>;
type RateLimitReasonValue = (typeof RateLimitReason)[keyof typeof RateLimitReason];
export type ModelLockoutEntry = {
  reason: string;
  until: number;
  lockedAt: number;
  failureCount: number;
  lastFailureAt: number;
  resetAfterMs: number;
  /**
   * #20969: upstream message and status that caused the lock. A model-only lock keeps the
   * connection active, so `connection.lastError` is never written for it — without these the
   * all-cooling-down 429 cannot tell the client "add credit" from "wait".
   */
  lastError?: string;
  errorCode?: number;
  /**
   * Epoch-ms instant the upstream DECLARED for this lock (Retry-After /
   * X-RateLimit-Reset headers, google.rpc.RetryInfo — whatever
   * recordModelLockoutFailure accepted under exactCooldownIsUpstreamReset and
   * honored without clamping), not exponential backoff, a clamped prose hint, or
   * a synthetic estimate. A later success must not clear such a lock before this
   * instant — one 200 does not reopen a window the upstream says stands for N
   * more hours; a backoff that later extends the lock keeps the stamp without
   * extending it. Always ≤ `until`. See upstreamResetStamp.ts and
   * clearModelLockExemptingUpstreamResets.
   */
  upstreamResetAt?: number;
};
export type ModelFailureState = {
  failureCount: number;
  lastFailureAt: number;
  resetAfterMs: number;
  /** Cooldown applied on the last failure — extends the escalation window so a
   *  model that fails again right after its lockout expires keeps escalating. */
  lastCooldownMs?: number;
};
type AccountState = JsonRecord & {
  id?: string | null;
  rateLimitedUntil?: string | null;
  backoffLevel?: number | null;
  lastError?: unknown;
  status?: string;
};

function toJsonRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

// Per-connection failure deduplication: prevents rapid-fire failures from the
// same connection from counting multiple times toward the provider breaker.
const CONNECTION_FAILURE_DEDUP_MS = 5000;
const MAX_CONNECTION_FAILURE_DEDUP_ENTRIES = 10_000;
let connectionFailureDedupLimit = MAX_CONNECTION_FAILURE_DEDUP_ENTRIES;
const lastConnectionFailure = new Map<string, number>();

/**
 * Test-only: lower the per-connection dedupe cap so a test can exercise pruning with a
 * few hundred failures instead of 10k (each failure creates a connection breaker, so the
 * full cap cost minutes of CI time). Pass null to restore the production cap.
 */
export function __setConnectionFailureDedupLimitForTests(limit: number | null): void {
  connectionFailureDedupLimit = limit ?? MAX_CONNECTION_FAILURE_DEDUP_ENTRIES;
}

// Per-provider network-error dedup: several combo targets on the SAME provider can
// fail the same single network event (a VPN blip) in the same request. Without this,
// each target counts once and one transient blip opens the whole-provider breaker
// while the provider is healthy. A genuinely dead proxy persists ACROSS requests
// (past the window) and still accumulates to its threshold.
const NETWORK_ERROR_DEDUP_MS = 10_000;
const MAX_NETWORK_ERROR_DEDUP_ENTRIES = 1000;
const lastNetworkErrorByProvider = new Map<string, number>();

function pruneConnectionFailureDedupeEntries(): void {
  while (lastConnectionFailure.size > connectionFailureDedupLimit) {
    const oldestKey = lastConnectionFailure.keys().next().value;
    if (typeof oldestKey !== "string") return;
    lastConnectionFailure.delete(oldestKey);
  }
}

const _connectionFailureSweep = setInterval(() => {
  const now = Date.now();
  for (const [key, ts] of lastConnectionFailure) {
    if (now - ts > CONNECTION_FAILURE_DEDUP_MS) lastConnectionFailure.delete(key);
  }
}, 60_000);
if (typeof _connectionFailureSweep === "object" && "unref" in _connectionFailureSweep) {
  (_connectionFailureSweep as { unref?: () => void }).unref?.();
}

// T06 (sub2api PR #1037): Signals that indicate permanent account deactivation.
// When a 401 body contains these strings, the account is permanently dead
// and should NOT be retried after token refresh.
export const ACCOUNT_DEACTIVATED_SIGNALS = [
  "account_deactivated",
  "user account is not active",
  "user_inactive",
  "account has been deactivated",
  "account has been disabled",
  "your account has been suspended",
  "this account is deactivated",
  // AG (Antigravity/Google Cloud Code) permanent ban signals. "verify your account to continue" is NOT
  // a ban (operator-actionable) — see ACCOUNT_VERIFICATION_REQUIRED_SIGNALS in errorClassifier.ts.
  "this service has been disabled in this account for violation",
  "this service has been disabled in this account",
];

// Custom banned signals — loaded from DB settings at runtime.
// Combined with ACCOUNT_DEACTIVATED_SIGNALS in isAccountDeactivated().
let _customBannedSignals: string[] = [];

export function setCustomBannedSignals(signals: string[]): void {
  _customBannedSignals = signals;
}

export function getMergedBannedSignals(): string[] {
  if (_customBannedSignals.length === 0) return ACCOUNT_DEACTIVATED_SIGNALS;
  return [...ACCOUNT_DEACTIVATED_SIGNALS, ..._customBannedSignals];
}

// T11: Signals that indicate OAuth token is invalid/expired (not permanent deactivation)
export const OAUTH_INVALID_TOKEN_SIGNALS = [
  "invalid authentication credentials",
  "oauth 2",
  "login cookie",
  "valid authentication credential",
  "invalid credentials",
  "re-authenticate your cline account",
];

// A model that upstream has permanently retired — Gemini's deprecated-model 404
// ("This model models/gemini-2.5-flash is no longer available to new users...")
// and Fireworks/OpenAI-compatible "end of life" 410s ("has reached its end of
// life ... and is no longer available") — will 404/410 on EVERY future request;
// no cooldown short enough to retry soon is ever correct. Without this check
// these fall through to the generic "all other errors" branch at the bottom of
// checkFallbackError, which only applies a short (seconds-to-minutes) transient
// cooldown, so combo/auto-routing keeps re-selecting the dead model roughly
// every cooldown window, forever — wasted upstream calls that, at volume, look
// like abusive traffic to the provider (observed: a Gemini free-tier key
// retried `gemini-2.5-flash`/`gemini-2.5-flash-lite` every ~15-45 minutes for a
// full day). Matched independent of MODEL_ACCESS_DENIED_PATTERNS below because
// those only fire for status 400; this needs to catch the far more common
// 404/410 status a retired model actually returns.
export const MODEL_PERMANENTLY_UNAVAILABLE_PATTERNS = [
  /\bno longer available\b/i,
  /\bno longer supported\b/i,
  /\bhas reached (?:its |the )?end.?of.?life\b/i,
  /\bmodel[\s\S]{0,40}?\b(?:deprecated|retired|discontinued|decommissioned)\b/i,
  /\b(?:deprecated|retired|discontinued|decommissioned)[\s\S]{0,40}?\bmodel\b/i,
];

// A provider that has permanently retired its API base_url — the old endpoint
// keeps returning 410/404 on EVERY future request until the connection's
// base_url is updated by an operator; no cooldown short enough to retry soon
// is ever correct. Without this check these fall through to the generic
// "all other errors" branch, which only applies a short (seconds-to-minutes)
// transient cooldown, so combo/auto-routing keeps re-selecting the dead
// endpoint roughly every cooldown window, forever — wasted upstream calls
// that, at volume, look like abusive traffic (observed: freeaiapikey's moved
// endpoint retried every ~1 minute for a full day: "This API endpoint has
// moved. Please update your base_url to https://api.freeaiapikey.com/v1 —
// the old endpoint on freeaiapikey.com no longer works.").
export const ENDPOINT_PERMANENTLY_MOVED_PATTERNS = [
  /\bendpoint has moved\b/i,
  /\bno longer works\b/i,
  /\bupdate your base.?url\b/i,
];

// A billing/account suspension that requires manual operator action (unpaid
// invoice, spending limit) — text varies per provider/account name, e.g.
// Fireworks: "Account hummern is suspended, possibly due to reaching the
// monthly spending limit or failure to pay past invoices." This does not
// match ACCOUNT_DEACTIVATED_SIGNALS' fixed "your account has been suspended"
// substring, and several providers surface it on a status (412) that
// checkFallbackError does not otherwise classify — so it fell through to the
// generic transient-error branch and got retried every few minutes, all day,
// against an account that cannot succeed until billing is fixed.
export const ACCOUNT_SUSPENDED_BILLING_PATTERNS = [
  /\bsuspended\b[\s\S]{0,120}?\b(?:spending limit|billing|invoice|payment)\b/i,
  /\b(?:spending limit|billing|invoice|payment)\b[\s\S]{0,120}?\bsuspended\b/i,
];

// A capability gap (HTTP 501, or gRPC Unimplemented behind a 5xx) says this target cannot serve
// this kind of request, such as a rerank call to a server with no reranker. Skip it, no penalty.
const CAPABILITY_GAP_RE = /\bcode\s{0,3}=\s{0,3}Unimplemented\b/i;
// Request-size errors behind a 5xx: the same input fails on every account of this model.
const REQUEST_SIZE_ERROR_RE =
  /exceeds the available context size|received message larger than max|grpc message limit exceeded/i;
// Several patterns below use an unbounded `.*` between two literals, which is quadratic on long
// text. Keep the head and the tail of long text. JSON-looking text gets a larger cap, above any
// real provider error body, so its structure (Google QuotaFailure details, retry hints) parses.
const ERROR_TEXT_CAP = 2000;
const ERROR_JSON_CAP = 16_000;
export function capErrorText(text: string): string {
  const cap = /^\s*[{[]/.test(text) ? ERROR_JSON_CAP : ERROR_TEXT_CAP;
  if (text.length <= cap) return text;
  return `${text.slice(0, cap / 2)}\n${text.slice(-cap / 2)}`;
}
// DashScope (Alibaba Model Studio) reports an unpaid account as 400/403 with code `Arrearage`
// or `AccessDenied.Unpurchased`. Both stay true until the owner pays, so the key must park.
// Anchored on the vendor code or its exact sentence, and only on 400/403: a 429 that quotes
// "good standing" is a throttle, and generic AccessDenied / model_not_found never match.
export const DASHSCOPE_DEAD_ACCOUNT_RE =
  /\barrearage\b|please make sure your account is in good standing|accessdenied\.unpurchased|please make sure you are eligible for using the model/i;

// Context overflow patterns — the prompt exceeds the model's maximum context length,
// or the request body exceeds an upstream list cap (Pydantic
// "List should have at most N items after validation").
// Different providers phrase this differently. Used to decide whether a 400 error
// should trigger combo fallback (a different model may have a larger context window).
// Exported so combo.ts's isContextOverflow400() guard (open-sse/services/combo.ts)
// can reuse this single source of truth instead of maintaining its own,
// independently-drifting pattern list (see issue #6637).
// Upstream Pydantic validators reject oversized request bodies with
// "List should have at most N items after validation".
export const MESSAGE_COUNT_LIMIT_RE = /\blist should have at most\b/i;
export const CONTEXT_OVERFLOW_PATTERNS = [
  /\binput is too long\b/i,
  /\binput too long\b/i,
  /\bcontext.*(too long|exceeded|overflow|limit)/i,
  /\btoo many tokens\b/i,
  /\bprompt is too long\b/i,
  /\bcontext window/i,
  /\bmaximum context/i,
  // "The prompt is longer than the model's context length" (Kimi/Moonshot and gateways in front of
  // it) and "exceeds the context length". Not a bare `context length`: a validation echo such as
  // "context length must be an integer" is not an overflow.
  /\blonger than\b[^.]*\bcontext[ _-]?length\b/i,
  /\bexceed(?:s|ed|ing)?\b[^.]*\bcontext[ _-]?length\b/i,
  // Safe: every consumer routes through isContextOverflowText(), which excludes TPM/RPM wording first.
  /\bmax.*token/i,
  /\btoken limit/i,
  /\brequest too large\b/i,
  // Upstream Pydantic validators reject oversized request bodies with
  // "List should have at most N items after validation". Combo routing has a
  // much larger default messages budget than upstream gateways (e.g. aethercomputee
  // caps the `messages` list at 500 items for glm-5.4 / mimo-2.6-flash), so a combo
  // target reaching that upstream cap must fall over to a target with a higher
  // limit instead of being treated as a malformed request and abandoned.
  MESSAGE_COUNT_LIMIT_RE,
];

/** Rate-limit TPM/RPM wording must never be treated as context overflow. */
export function isTokenRateLimitWording(errorText: string | null | undefined): boolean {
  const text = String(errorText || "");
  if (!text) return false;
  return (
    /maximum input tokens?\s+per\s+(?:minute|second|hour|day)\b/i.test(text) ||
    /\btokens?\s+per\s+(?:minute|second|hour|day)\b/i.test(text) ||
    /\btpm\b/i.test(text) ||
    /\brpm\b/i.test(text)
  );
}

// Phrases that only a real context overflow uses; they outrank the validation exclusion below.
// Pydantic's "List should have at most N items after validation" means the request body is too
// large for this target, not a malformed parameter, so it must not be suppressed by the
// invalid_value / parameter-validation exclusion.
const STRONG_CONTEXT_OVERFLOW_RE =
  /\b(?:maximum context|context (?:length|window))\b|context_length_exceeded|\b(?:prompt is |input (?:is )?)too long\b|\blist should have at most\b/i;

/** Shared context-overflow text match with TPM/RPM and parameter-validation exclusions. */
export function isContextOverflowText(errorText: string | null | undefined): boolean {
  const text = String(errorText || "");
  if (!text) return false;
  if (isTokenRateLimitWording(text)) return false;
  if (!STRONG_CONTEXT_OVERFLOW_RE.test(text)) {
    if (/\b(?:invalid_value|invalid_type)\b/i.test(text)) return false;
    if (
      /\b(?:max_tokens|max_completion_tokens|max_output_tokens)\b/i.test(text) &&
      /\b(?:invalid|illegal|param(?:eter)?|expected|must be|range)\b/i.test(text)
    ) {
      return false;
    }
  }
  return CONTEXT_OVERFLOW_PATTERNS.some((p) => p.test(text));
}

/**
 * Whether the error text reports a Pydantic "List should have at most N
 * items after validation" cap — an upstream cap on the request body
 * (e.g. the `messages` list).
 */
export function isMessageCountLimitText(errorText: string | null | undefined): boolean {
  if (!errorText) return false;
  return MESSAGE_COUNT_LIMIT_RE.test(errorText);
}

/**
 * Whether the text is a context overflow that is message-count-only:
 * it matches the message-count wording and carries no estimated
 * input token count.
 */
export function isMessageCountOnlyOverflowText(errorText: string | null | undefined): boolean {
  return (
    isContextOverflowText(errorText) &&
    isMessageCountLimitText(errorText) &&
    extractEstimatedInputTokensFromOverflowText(errorText) === null
  );
}

/**
 * Extract estimated/observed input token count from a context-overflow error
 * message when present (OmniRoute, Claude, OpenAI, and Gemini formats),
 * supporting optional comma separators.
 */
export function extractEstimatedInputTokensFromOverflowText(
  errorText: string | null | undefined
): number | null {
  if (!errorText) return null;
  const match =
    errorText.match(/estimated\s+([\d,]+)\s+input\s+tokens/i) ||
    errorText.match(/prompt\s+is\s+too\s+long:\s*([\d,]+)\s+tokens/i) ||
    errorText.match(/your\s+messages\s+resulted\s+in\s+([\d,]+)\s+tokens/i) ||
    errorText.match(/input\s+token\s+count\s*\(\s*([\d,]+)\s*\)\s+exceeds/i);
  if (!match) return null;
  const parsed = Number.parseInt(match[1].replace(/,/g, ""), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

// Structured error codes that reliably indicate model access denied
// (more reliable than regex on human-readable messages).
// OpenAI:  { error: { code: "model_not_found", ... } }
// Anthropic: { error: { type: "not_found_error", ... } }
const MODEL_ACCESS_DENIED_CODES = new Set([
  "model_not_found", // OpenAI, OpenAI-compatible (Kiro, Together, Fireworks, etc.)
  "deployment_not_found", // Azure OpenAI
]);

const MODEL_ACCESS_DENIED_TYPES = new Set([
  "not_found_error", // Anthropic: model doesn't exist — reliably model-scoped
]);

// Anthropic's permission_error is NOT exclusively model-access related: it also
// covers API-key scope, organization restrictions and feature gating. Treating it
// as model-access-denied unconditionally would make a genuinely auth-restricted key
// silently exhaust every combo target and hide the real error from the caller.
// So it only counts when the message text confirms it refers to the model.
const MODEL_ACCESS_AMBIGUOUS_TYPES = new Set([
  "permission_error", // Anthropic: could be model access OR key/org/feature scope
]);

// KooshaPari (#8251): the pattern list lives in modelAccessDenied.ts.
// Re-exported so existing accountFallback imports keep working.
export { MODEL_ACCESS_DENIED_PATTERNS, isModelScoped400 };

// Pure credential/authentication failures — the key or token itself is bad, which
// is NOT a model-availability problem. Some providers phrase these as a 400 that
// also mentions the model (e.g. "invalid api key for model X"), which would
// otherwise trip MODEL_ACCESS_DENIED_PATTERNS above and trigger combo fallback
// across every target, masking the real "fix your credential" error. When the
// text clearly indicates a bad credential, the regex-based model-access detection
// is suppressed (structured codes/types like model_not_found are unaffected).
export const AUTH_CREDENTIAL_ERROR_PATTERNS = [
  /\b(?:invalid|incorrect|expired|missing|revoked)\s+api[\s_-]?key\b/i,
  /\bapi[\s_-]?key\s+(?:is\s+)?(?:invalid|incorrect|expired|missing|revoked|not\s+valid)\b/i,
  /\bauthentication\s+(?:failed|error|required)\b/i,
  /\b(?:invalid|expired|missing|revoked)\s+(?:token|credentials?|bearer)\b/i,
  /\bunauthorized\b/i,
  /\bnot\s+authenticated\b/i,
];

// #10460: MODEL_UNSUPPORTED_PATTERNS is the subset of MODEL_ACCESS_DENIED_PATTERNS that is unambiguously
// PROVIDER-wide — the model does not exist / is not served by this provider at all, so
// no account of that provider could serve it (e.g. "The requested model is not
// supported", "model not found"). Deliberately EXCLUDES the "access"/"permission"
// patterns from MODEL_ACCESS_DENIED_PATTERNS (e.g. "does not have permission to access
// this model", "access denied ... model"): those commonly indicate an ACCOUNT-scoped
// entitlement gap (e.g. PRO vs free tier) where a *different* account of the same
// provider may still have access, so they must keep rotating through the normal
// account-cooldown path — not be treated as provider-wide unsupported.

/**
 * #10460: is this 400 an unambiguous, PROVIDER-wide "model not supported" response —
 * i.e. would retrying a *different account* of the same provider also fail for the
 * same reason? Reuses AUTH_CREDENTIAL_ERROR_PATTERNS (the same bad-credential
 * exclusion `checkFallbackError`'s 400 branch applies) so a message like "invalid api
 * key for model X" is never misclassified as model-wide. Also excludes the broader,
 * ambiguous MODEL_ACCESS_DENIED_PATTERNS access/permission phrasing — those can be
 * account-scoped entitlement gaps, not a provider-wide unsupported model — so account
 * rotation for those keeps working normally via the regular cooldown path.
 *
 * Callers that want "should combo keep trying other targets" (not "should this
 * specific account keep rotating") should use MODEL_ACCESS_DENIED_PATTERNS /
 * isModelScoped400() instead — this helper is deliberately narrower.
 */
export function isProviderModelUnsupported400(
  status: number,
  errorText: string,
  provider?: string | null,
  errorCode?: string | null
): boolean {
  if (status !== HTTP_STATUS.BAD_REQUEST) return false;
  if (AUTH_CREDENTIAL_ERROR_PATTERNS.some((p) => p.test(errorText))) return false;
  // Prefill rejection ("model does not support assistant message prefill") is request-shape.
  if (isAssistantPrefillUnsupportedError(errorText)) return false;
  return (
    MODEL_UNSUPPORTED_PATTERNS.some((p) => p.test(errorText)) &&
    !getCodeBuddyBadRequestMatch(provider, status, null, errorText, errorCode)
  );
}

export const MALFORMED_REQUEST_PATTERNS = [
  /\bimproperly formed request\b/i,
  inOrder(/\binvalid/i, /message/i, /format/i),
  /\bmessages must alternate\b/i,
  /\bempty (message|content)\b/i,
  // Assistant prefill / trailing model turn rejected: body must end with a user turn (request shape).
  /\bdoes\s+not\s+support\s+assistant\s+message\s+prefill\b/i,
  /\bconversation\s+must\s+end\s+with\s+a\s+user\s+message\b/i,
  /\brequests\s+ending\s+with\s+a\s+model\s+turn\s+are\s+not\s+supported\b/i,
  // Tool call function name errors
  /\bfunction'?s? name (?:can't|can not|is|has) (?:blank|empty|missing)/i,
  inOrder(/function/i, /name/i, /(?:blank|empty|missing)/i),
  inOrder(/tool_call/i, /name/i, /(?:blank|empty|missing)/i),
];

// Rate-limit text on a 400 — some providers (e.g. MiMoCode) signal throttling with a
// non-standard 400 status whose body carries rate-limit semantics instead of a 429
// (#4976). When detected, the request is fallback-worthy at connection-cooldown scope
// (NOT a whole-provider breaker) so combo routing can fail over to another free target.
// Exported: mimocode.ts's executor reuses this list directly (single source of truth).
export const RATE_LIMIT_TEXT_PATTERNS = [
  /high.?frequency/i,
  /non-compliant/i,
  /too many requests/i,
  /rate.?limit/i,
  /频繁/, // "frequent" (zh) — high-frequency request throttling
  /频率/, // "frequency" (zh) — request-frequency throttling
];

// Parameter validation errors — model-specific constraints (different models = different limits)
// #13757: include extra inputs and unrecognized field rejections from upstream schema validators
export const PARAM_VALIDATION_PATTERNS = [
  /max_tokens.*illegal/i,
  /max_tokens.*must be/i,
  /max_tokens.*range/i,
  /parameter is illegal/i,
  /is illegal.*range/i,
  /\b(?:extra|additional)\s+(?:input|inputs|propert(?:y|ies)|field|fields)\b.*(?:not permitted|not allowed)/i,
  /\b(?:unknown|unrecognized|unexpected)\s+(?:field|fields|property|properties|parameter|parameters|input|inputs)\b/i,
  /\binvalid\s+(?:field|fields|property|properties|parameter|parameters|input|inputs)\b/i,
];

/**
 * Google Cloud Code's `TOS_VIOLATION` ErrorInfo, recognized by its reason plus its
 * `cloudcode-pa` domain. The reason alone is not enough: isAccountDeactivated() has no
 * provider or status input, so another provider's per-request refusal (or a prompt
 * echoed into an error) could otherwise park a healthy connection for a year.
 */
function isGoogleCloudCodeTosViolation(lowerText: string): boolean {
  return lowerText.includes("tos_violation") && lowerText.includes("cloudcode-pa");
}

/**
 * T06: Returns true if response body indicates the account is permanently deactivated.
 */
export function isAccountDeactivated(errorText: string): boolean {
  const lower = String(errorText || "").toLowerCase();
  if (isGoogleCloudCodeTosViolation(lower)) {
    return true;
  }
  return getMergedBannedSignals().some((sig) => lower.includes(sig));
}

/**
 * T10: Returns true if response body indicates credits/quota are permanently exhausted.
 */
export function isCreditsExhausted(errorText: string): boolean {
  return isCreditsExhaustedWithSharedWallet(errorText, CREDITS_EXHAUSTED_SIGNALS);
}

/**
 * Returns true if the response body indicates the requested model has been
 * permanently retired by the provider (see MODEL_PERMANENTLY_UNAVAILABLE_PATTERNS).
 */
export function isModelPermanentlyUnavailable(errorText: string): boolean {
  const text = String(errorText || "");
  return MODEL_PERMANENTLY_UNAVAILABLE_PATTERNS.some((p) => p.test(text));
}

/**
 * Returns true if response body indicates the provider's API endpoint/base_url
 * has permanently moved (see ENDPOINT_PERMANENTLY_MOVED_PATTERNS).
 */
export function isEndpointPermanentlyMoved(errorText: string): boolean {
  const text = String(errorText || "");
  return ENDPOINT_PERMANENTLY_MOVED_PATTERNS.some((p) => p.test(text));
}

/**
 * Returns true if response body indicates the account is suspended for a
 * billing reason (unpaid invoice, spending limit) — see
 * ACCOUNT_SUSPENDED_BILLING_PATTERNS.
 */
export function isAccountSuspendedForBilling(errorText: string): boolean {
  const text = String(errorText || "");
  return ACCOUNT_SUSPENDED_BILLING_PATTERNS.some((p) => p.test(text));
}

/**
 * T11: Returns true if response body indicates OAuth token is invalid/expired.
 * This is different from permanent account deactivation - token refresh can recover.
 */
export function isOAuthInvalidToken(errorText: string): boolean {
  const lower = String(errorText || "").toLowerCase();
  return OAUTH_INVALID_TOKEN_SIGNALS.some((sig) => lower.includes(sig));
}

// ─── Resilience Profile Helper ──────────────────────────────────────────────

function buildProviderProfile(
  category: "oauth" | "apikey",
  settings?: Record<string, unknown> | null,
  providerId?: string | null
) {
  const resilience = settings ? resolveResilienceSettings(settings) : DEFAULT_RESILIENCE_SETTINGS;
  const connectionCooldown = resilience.connectionCooldown[category];
  const providerBreaker = resilience.providerBreaker[category];

  // A provider can opt in to trusting its own 429 reset date (see
  // RegistryEntry.trustUpstreamResetDate). The connection-cooldown setting is
  // per CATEGORY, so without this a single provider could not opt in without
  // flipping the policy for every OAuth/API-key provider at once.
  const trustsUpstreamResetDate = providerTrustsUpstreamResetDate(providerId);

  return {
    baseCooldownMs: connectionCooldown.baseCooldownMs,
    useUpstreamRetryHints: connectionCooldown.useUpstreamRetryHints || trustsUpstreamResetDate,
    useUpstream429BreakerHints: connectionCooldown.useUpstream429BreakerHints,
    maxCooldownMs: resolveModelLockoutSettings(settings).maxCooldownMs,
    maxBackoffSteps: connectionCooldown.maxBackoffSteps,
    failureThreshold: providerBreaker.failureThreshold,
    resetTimeoutMs: providerBreaker.resetTimeoutMs,
    transientCooldown: connectionCooldown.baseCooldownMs,
    rateLimitCooldown:
      connectionCooldown.useUpstreamRetryHints || trustsUpstreamResetDate
        ? 0
        : connectionCooldown.baseCooldownMs,
    maxBackoffLevel: connectionCooldown.maxBackoffSteps,
    circuitBreakerThreshold: providerBreaker.failureThreshold,
    circuitBreakerReset: providerBreaker.resetTimeoutMs,
    degradationThreshold: providerBreaker.degradationThreshold,
    // Provider-level cooldown fields are not exposed in resilience settings yet.
    providerFailureThreshold: PROVIDER_PROFILES[category].providerFailureThreshold,
    providerFailureWindowMs: PROVIDER_PROFILES[category].providerFailureWindowMs,
    maxBackoffMultiplier: PROVIDER_PROFILES[category].maxBackoffMultiplier,
    backoffEscalationCount: PROVIDER_PROFILES[category].backoffEscalationCount,
    providerCooldownMs: PROVIDER_PROFILES[category].providerCooldownMs,
    retryAfterHeaderMaxMs: resolveRetryAfterHeaderMaxMs(
      providerId ? getCanonicalLockProvider(providerId) : null,
      resilience
    ),
  } satisfies ProviderProfile;
}

/**
 * Get the resilience profile for a provider (oauth or apikey).
 * @param {string} provider - Provider ID or alias
 */
export function getProviderProfile(provider: string): ProviderProfile {
  const category = getProviderCategory(provider);
  return buildProviderProfile(category, null, provider);
}

export async function getRuntimeProviderProfile(provider: string | null | undefined) {
  try {
    const { getCachedSettings } = await import("@/lib/db/readCache");
    const settings = await getCachedSettings();
    const category = getProviderCategory(provider || "");
    return buildProviderProfile(category, settings, provider);
  } catch {
    return getProviderProfile(provider || "");
  }
}

// ─── Per-Model Lockout Tracking ─────────────────────────────────────────────
// In-memory map: "provider:connectionId:model" → { reason, until, lockedAt }
// Share across duplicated Next.js standalone bundles via Symbol.for on globalThis
// (without importing src/shared/utils/processSingleton to keep open-sse → src edges flat).
const MODEL_LOCKOUTS_KEY = Symbol.for("omniroute.modelLockouts");
const MODEL_FAILURE_STATE_KEY = Symbol.for("omniroute.modelFailureState");
const globalLockoutStore = globalThis as unknown as Record<symbol, unknown>;
// The shared map is a ProviderIndexedMap (opt-in provider index, #20374). Every bundle copy runs
// the same source, so the instance one copy stores has the index methods for the others.
const modelLockouts =
  (globalLockoutStore[MODEL_LOCKOUTS_KEY] as ProviderIndexedMap<ModelLockoutEntry> | undefined) ??
  ((globalLockoutStore[MODEL_LOCKOUTS_KEY] =
    new ProviderIndexedMap<ModelLockoutEntry>()) as ProviderIndexedMap<ModelLockoutEntry>);
const modelFailureState =
  (globalLockoutStore[MODEL_FAILURE_STATE_KEY] as Map<string, ModelFailureState> | undefined) ??
  ((globalLockoutStore[MODEL_FAILURE_STATE_KEY] = new Map<string, ModelFailureState>()) as Map<
    string,
    ModelFailureState
  >);

// Aliases (e.g. "cx" → "codex") must share lockout state with their canonical
// provider, otherwise a model locked via one spelling stays routable via the other.
// Bounded LRU: resolveProviderId is a pure catalog lookup, so evicting an entry
// and recomputing it returns the same id. Exported so the cap is testable.
export const CANONICAL_PROVIDER_CACHE_LIMIT = 512;
export const canonicalProviderCache = boundedMap<string>(
  "canonical-provider-cache",
  CANONICAL_PROVIDER_CACHE_LIMIT,
  "lru"
);
export function getCanonicalLockProvider(provider: string): string {
  const cached = canonicalProviderCache.get(provider);
  if (cached !== undefined) return cached;
  const canonical = resolveProviderId(provider);
  canonicalProviderCache.set(provider, canonical);
  return canonical;
}

export function shouldDeferAntigravityQuotaStateToCaller(
  provider: string,
  hasCallerOwner: boolean
): boolean {
  const canonicalProvider = getCanonicalLockProvider(provider);
  return hasCallerOwner && (canonicalProvider === "antigravity" || canonicalProvider === "agy");
}

export async function recordCoreOwnedAntigravityQuotaState({
  provider,
  connectionId,
  model,
  status,
  errorText,
  headers,
  profileOverride = null,
}: {
  provider: string;
  connectionId: string;
  model: string;
  status: number;
  errorText: string;
  headers: Headers | Record<string, string> | null;
  profileOverride?: ProviderProfile | null;
}) {
  const profile = profileOverride ?? (await getRuntimeProviderProfile(provider));
  const fallback = checkFallbackError(status, errorText, 0, model, provider, headers, profile);
  const lockout = recordModelLockoutFailure(
    provider,
    connectionId,
    model,
    "quota_exhausted",
    status,
    fallback.baseCooldownMs ?? profile.baseCooldownMs ?? COOLDOWN_MS.rateLimit,
    profile,
    {
      exactCooldownMs:
        fallback.usedUpstreamRetryHint === true
          ? fallback.cooldownMs
          : (fallback.quotaResetHintMs ?? null),
      maxCooldownMs: profile.maxCooldownMs,
      scope: "exact",
      exactCooldownIsUpstreamReset: upstreamResetDateIsAuthoritative(
        fallback.retryHintSource,
        provider
      ),
    }
  );
  if (lockout.cooldownMs > 0 && isProviderExhaustedReason(fallback)) {
    persistAntigravityFamilyCooldownIfQuota({
      provider,
      connectionId,
      model,
      cooldownMs: lockout.cooldownMs,
      reason: "quota_exhausted",
    });
  }
  return { cooldownMs: lockout.cooldownMs, failureCount: lockout.failureCount };
}

function getModelLockKey(
  provider: string,
  connectionId: string,
  model: string,
  reason?: string | null,
  status?: number | null
) {
  const canonicalProvider = getCanonicalLockProvider(provider);
  // model_not_found locks the missing model only, in the exact namespace so a model
  // named like a quota scope (`codex`, `spark`) cannot collide with a family key (#20622).
  if (reason === "model_not_found") {
    return exactModelLock.buildExactModelLockKey(canonicalProvider, connectionId, model);
  }
  const lockModel =
    reason === "not_found" || status === 404
      ? model
      : canonicalProvider === "codex"
        ? getCodexModelLockScope(model)
        : getQuotaScopedModelForProvider(canonicalProvider, model) || model;
  return `${canonicalProvider}:${connectionId}:${lockModel}`;
}

const buildExactKey = exactModelLock.buildExactModelLockKey; // see exactModelLock.ts
const getModelLockKeys = exactModelLock.createGetModelLockKeys(
  getModelLockKey,
  getCanonicalLockProvider
);

function getFailureWindowMs(profile: ProviderProfile | null = null, fallbackMs = 30 * 60 * 1000) {
  const configured = profile?.resetTimeoutMs;
  return typeof configured === "number" && configured > 0 ? configured : fallbackMs;
}

function cleanupModelLockKey(key: string, now = Date.now()) {
  const entry = modelLockouts.get(key);
  if (entry && now > entry.until) {
    modelLockouts.delete(key);
  }

  const failure = modelFailureState.get(key);
  if (!failure) return;
  // The escalation window extends past the applied cooldown: a model that fails
  // again right after its lockout expires must keep escalating, not reset to 1.
  if (now - failure.lastFailureAt <= failure.resetAfterMs + (failure.lastCooldownMs ?? 0)) return;
  if (modelLockouts.has(key)) return;
  modelFailureState.delete(key);
}

function getModelLockBaseCooldown(
  status: number,
  fallbackCooldownMs: number,
  profile: ProviderProfile | null = null
) {
  if (Number.isFinite(fallbackCooldownMs) && fallbackCooldownMs > 0) {
    return fallbackCooldownMs;
  }
  if (typeof profile?.baseCooldownMs === "number" && profile.baseCooldownMs >= 0) {
    return profile.baseCooldownMs;
  }
  return status === HTTP_STATUS.RATE_LIMITED ? getQuotaCooldown(0) : COOLDOWN_MS.transientInitial;
}

function getScaledCooldown(
  baseCooldownMs: number,
  failureCount: number,
  maxBackoffLevel = BACKOFF_CONFIG.maxLevel
) {
  const safeBase = Number.isFinite(baseCooldownMs) && baseCooldownMs > 0 ? baseCooldownMs : 1000;
  const exponent = Math.min(Math.max(0, failureCount - 1), Math.max(0, maxBackoffLevel));
  return safeBase * Math.pow(2, exponent);
}

// Auto-cleanup expired lockouts every 15 seconds (lazy init for Cloudflare Workers compatibility)
let _cleanupTimer: ReturnType<typeof setInterval> | null = null;

function ensureCleanupTimer() {
  if (_cleanupTimer) return;
  try {
    _cleanupTimer = setInterval(() => {
      const now = Date.now();
      for (const key of modelLockouts.keys()) cleanupModelLockKey(key, now);
      for (const key of modelFailureState.keys()) cleanupModelLockKey(key, now);
      evictModelLockoutOverflow();
    }, 15_000);
    if (typeof _cleanupTimer === "object" && "unref" in _cleanupTimer) {
      (_cleanupTimer as { unref?: () => void }).unref?.(); // Don't prevent process exit (Node.js only)
    }
  } catch {
    // Cloudflare Workers may not support setInterval outside handlers — skip cleanup timer
  }
}

/** @internal exported for testing only (both accessors below). */
export function evictModelLockoutOverflow(): void {
  evictLockoutOverflow(modelLockouts, modelFailureState);
}
export function getModelLockoutSize(): number {
  return modelLockouts.size;
}

/**
 * Lock a specific model on a specific account
 * @param {string} provider
 * @param {string} connectionId
 * @param {string} model
 * @param {string} reason - from RateLimitReason
 * @param {number} cooldownMs
 */
export function lockModel(
  provider: string,
  connectionId: string,
  model: string | null | undefined,
  reason: string,
  cooldownMs: number,
  metadata: Partial<ModelLockoutEntry> = {},
  options: { authoritativeReset?: boolean; status?: number } = {}
): void {
  if (!model) return; // No model → skip model-level locking
  // #2997 follow-up: an operator who opted this connection out of cooling gets no
  // model lockout either; terminal account states are handled elsewhere.
  if (isConnectionCoolingDisabled(connectionId)) return;
  ensureCleanupTimer();
  // Pass the status through: getModelLockKey narrows a 404 to the bare model, and
  // without it a 404 recorded with reason "unknown" locked the whole quota family.
  const key = getModelLockKey(provider, connectionId, model, reason, options.status);
  cleanupModelLockKey(key);
  const now = Date.now();
  const newUntil = now + cooldownMs;
  // Safe without a mutex: no await between get/set, so this runs atomically
  // within Node.js's single-threaded event loop.
  const existing = modelLockouts.get(key);
  if (existing && existing.until > newUntil) {
    // Shorter than the live lock: an authoritative upstream reset shortens it (the
    // provider's own clock wins, #CO-402), anything else only extends failure state
    // and the declared-reset stamp — same merge as the exact-model lock.
    const merged = exactModelLock.mergeIntoLongerLock(
      existing,
      reason,
      newUntil,
      metadata,
      now,
      options
    );
    if (merged) modelLockouts.set(key, merged);
    return;
  }
  modelLockouts.set(key, {
    reason,
    until: newUntil,
    lockedAt: now,
    failureCount: metadata.failureCount ?? existing?.failureCount ?? 1,
    lastFailureAt: metadata.lastFailureAt ?? now,
    resetAfterMs: metadata.resetAfterMs ?? existing?.resetAfterMs ?? 0,
    ...(typeof metadata.lastError === "string" && metadata.lastError.length > 0
      ? { lastError: metadata.lastError }
      : {}),
    ...(typeof metadata.errorCode === "number" ? { errorCode: metadata.errorCode } : {}),
    // The declared instant this lock carries: the current declaration, else the one the
    // replaced lock already had (ordinary backoff never drops a wall).
    ...upstreamResetAtField(
      mergeUpstreamResetAt(metadata.upstreamResetAt, existing?.upstreamResetAt, newUntil)
    ),
  });
}

// Lock only this exact provider/account/model tuple, never a quota family — see exactModelLock.ts.
const lockExactModelTuple = exactModelLock.createLockExactModel(
  modelLockouts,
  ensureCleanupTimer,
  cleanupModelLockKey,
  getCanonicalLockProvider
);
export const lockExactModel: typeof lockExactModelTuple = (provider, connectionId, ...rest) => {
  if (isConnectionCoolingDisabled(connectionId)) return;
  lockExactModelTuple(provider, connectionId, ...rest);
};

/**
 * Pick the `exactCooldownMs` to apply to a model lockout (#1308).
 *
 * Prefer a parsed reset longer than the base cooldown so a precise body hint
 * still beats exponential backoff. Whether it may bypass maxCooldownMs is a
 * separate provenance decision made by retryHintBypassesMaxCooldownMs.
 */
export function selectLockoutCooldownMs(
  parsedCooldownMs: number,
  settings: { baseCooldownMs: number; useExponentialBackoff: boolean }
): number {
  if (typeof parsedCooldownMs === "number" && parsedCooldownMs > settings.baseCooldownMs) {
    return parsedCooldownMs;
  }
  return settings.useExponentialBackoff ? 0 : settings.baseCooldownMs;
}

function noModelLockoutResult() {
  return { cooldownMs: 0, failureCount: 0, resetAfterMs: 0 };
}

export function recordModelLockoutFailure(
  provider: string,
  connectionId: string,
  model: string,
  reason: string,
  status: number,
  fallbackCooldownMs: number,
  profile: ProviderProfile | null = null,
  options: {
    exactCooldownMs?: number | null;
    maxCooldownMs?: number;
    /** Explicit override; otherwise resolveLockoutScope(status) — 5xx lock the exact tuple. */
    scope?: "exact" | "quota_family";
    /**
     * #6863 vs #7940 / #20281: set true only when `exactCooldownMs` came from an actual
     * authoritative upstream signal: Retry-After/X-RateLimit-Reset headers,
     * google.rpc.RetryInfo, or verified ISO-8601 calendar reset timestamps. Generic JSON
     * and relative prose-derived reset text are useful exact hints but remain bounded
     * by maxCooldownMs. Leave false/omitted for those body hints and for synthetic
     * estimates (the quota_exhausted until-midnight default below, plain exponential backoff).
     */
    exactCooldownIsUpstreamReset?: boolean;
    /**
     * A structured body hint (reset_at / retry_after seconds parsed from JSON) is
     * the provider's own reset clock: a NEW such hint may SHORTEN an existing
     * model lock instead of only extending it. Header/RetryInfo hints already
     * carry this via exactCooldownIsUpstreamReset; body hints got it separately
     * so routerai-style 402s unstick after the provider's reset passes (#CO-402).
     */
    authoritativeBodyReset?: boolean;
  } = {}
) {
  // #2997 follow-up: no lockout and no escalation state for an opted-out connection.
  if (isConnectionCoolingDisabled(connectionId)) return noModelLockoutResult();
  ensureCleanupTimer();
  const scope = exactModelLock.resolveLockoutScope(status, options.scope);
  const key =
    scope === "exact"
      ? buildExactKey(getCanonicalLockProvider(provider), connectionId, model)
      : getModelLockKey(provider, connectionId, model, reason, status);
  const now = Date.now();
  cleanupModelLockKey(key, now);

  // For daily quota exhaustion (quota_exhausted), set cooldown until tomorrow 00:00
  // Use exactCooldownMs to bypass exponential backoff, ensuring precise lock until midnight
  if (reason === "quota_exhausted" && typeof options.exactCooldownMs !== "number") {
    options = { ...options, exactCooldownMs: getMsUntilTomorrow() };
  }

  const resetAfterMs = getFailureWindowMs(profile);
  const previous = modelFailureState.get(key);
  // Escalation window extends past the previously applied cooldown so a model
  // that fails again right after its lockout expires keeps escalating.
  const withinWindow =
    previous &&
    now - previous.lastFailureAt <= previous.resetAfterMs + (previous.lastCooldownMs ?? 0);
  const failureCount = withinWindow ? previous.failureCount + 1 : 1;

  const baseCooldownMs = getModelLockBaseCooldown(status, fallbackCooldownMs, profile);
  // Cap both exponential backoff and computed exact cooldowns (e.g. daily-quota
  // until-midnight, #7940/#7980) against maxCooldownMs so user-configured caps are
  // honored — EXCEPT an authoritative parsed upstream reset (#6863, e.g. Antigravity
  // "Resets in 92h27m28s"), which the upstream told us to wait and must be honored
  // exactly, never clamped down to maxCooldownMs.
  const maxCooldownMs =
    typeof options.maxCooldownMs === "number" && options.maxCooldownMs > 0
      ? options.maxCooldownMs
      : null;
  const cooldownMs =
    typeof options.exactCooldownMs === "number" && options.exactCooldownMs > 0
      ? maxCooldownMs !== null && !options.exactCooldownIsUpstreamReset
        ? Math.min(options.exactCooldownMs, maxCooldownMs)
        : options.exactCooldownMs
      : Math.min(
          getScaledCooldown(
            baseCooldownMs,
            failureCount,
            profile?.maxBackoffSteps ?? BACKOFF_CONFIG.maxLevel
          ),
          maxCooldownMs ?? BACKOFF_CONFIG.max
        );

  modelFailureState.set(key, {
    failureCount,
    lastFailureAt: now,
    resetAfterMs,
    lastCooldownMs: cooldownMs,
  });

  // The declared instant stamps the lock when the applied cooldown IS the declaration —
  // a later success keeps it armed until then (upstreamResetStamp.ts).
  const lockFn = scope === "exact" ? lockExactModel : lockModel;
  lockFn(
    provider,
    connectionId,
    model,
    reason,
    cooldownMs,
    {
      failureCount,
      lastFailureAt: now,
      resetAfterMs,
      upstreamResetAt: declaredUpstreamResetAt(cooldownMs, options, now),
    },
    { authoritativeReset: options.authoritativeBodyReset === true, status }
  );

  return {
    cooldownMs,
    failureCount,
    resetAfterMs,
  };
}

export function clearModelLock(
  provider: string,
  connectionId: string,
  model: string | null | undefined,
  { crossKey = true }: { crossKey?: boolean } = {}
): boolean {
  if (!model) return false;
  const clearedKeys = exactModelLock.clearMultiKeyLock(
    modelLockouts,
    modelFailureState,
    getModelLockKeys(provider, connectionId, model)
  );
  const clearedCrossKey = crossKey && clearCrossKeyModelCooldown(provider, model);
  return clearedKeys || clearedCrossKey;
}

/**
 * Success-path variant of clearModelLock that keeps a declared-reset lockout
 * armed: a request succeeding does not prove the rate/quota window reopened —
 * walls routinely let small or test-shaped requests through while still
 * rejecting real traffic — so entries stamped `upstreamResetAt` (Retry-After /
 * X-RateLimit-Reset / RetryInfo declarations honored without clamping) stay
 * until the declared instant. Unstamped entries and stamps already past their
 * instant clear exactly as before. Same spirit as the connection-test
 * routes' rule that a poller may not overrule a 429 handler's forward
 * statement about the future.
 */
export function clearModelLockExemptingUpstreamResets(
  provider: string,
  connectionId: string,
  model: string | null | undefined
): boolean {
  if (!model) return false;
  return exactModelLock.clearMultiKeyLockExemptingUpstreamResets(
    modelLockouts,
    modelFailureState,
    getModelLockKeys(provider, connectionId, model)
  );
}

/** Release only a previously observed quota-family lock without touching other model locks. */
export function clearObservedQuotaFamilyLock(lock: ModelLockoutInfo): boolean {
  if (lock.scope !== "quota_family") return false;
  const key = getModelLockKey(lock.provider, lock.connectionId, lock.model);
  const current = modelLockouts.get(key);
  if (
    !current ||
    current.reason !== lock.reason ||
    current.until !== lock.until ||
    current.lockedAt !== Date.parse(lock.lockedAt) ||
    current.failureCount !== lock.failureCount
  ) {
    return false;
  }
  return exactModelLock.clearMultiKeyLock(modelLockouts, modelFailureState, [key]);
}

function isPassthroughCreditScope(provider: string | null | undefined): boolean {
  const canonicalId = resolveProviderId(provider ?? "");
  return isCompatibleProvider(canonicalId) || isRegistryPassthroughProvider(canonicalId);
}

/**
 * Lock a model (not connection) for a provider with per-model quotas.
 * No-ops for providers that don't use per-model lockouts.
 */
export function lockModelIfPerModelQuota(
  provider: string,
  connectionId: string,
  model: string | null,
  reason: string,
  cooldownMs: number,
  connectionPassthroughModels?: boolean,
  metadata: Partial<ModelLockoutEntry> = {}
): boolean {
  if (!hasPerModelQuota(provider, model, connectionPassthroughModels) || !model) return false;
  // Skip model-level lock if the entire provider is in circuit-breaker cooldown.
  // The provider cooldown already prevents all requests, so a model lock is redundant.
  if (isProviderInCooldown(provider)) return false;
  // #2997: lockModel/lockExactModel skip an opted-out connection, so report no lock.
  if (isConnectionCoolingDisabled(connectionId)) return false;
  const lockFn = getCanonicalLockProvider(provider) === "antigravity" ? lockExactModel : lockModel;
  lockFn(provider, connectionId, model, reason, cooldownMs, metadata);
  return true;
}

export function shouldMarkAccountExhaustedFrom429(
  provider: string | null | undefined,
  model: string | null | undefined = null,
  connectionPassthroughModels?: boolean,
  failureKind?: FailureKind,
  errorText?: string | null
): boolean {
  // A plain 429 means transient rate limiting / high traffic for many OAuth providers.
  // Only connection-poison the quota cache when the upstream body explicitly says
  // the long-window quota is exhausted; otherwise fallback should try another account
  // without making this one look quota-depleted for 5 minutes.
  if (failureKind === "rate_limit" || failureKind === "transient") return false;
  // `errorText` is what lets an apikey-category provider opt back in: without the
  // upstream body, `shouldPreserveQuotaSignals` has nothing to match against
  // `looksLikeQuotaExhausted`, so every apikey 429 reads as plain rate limiting —
  // including one whose body explicitly says a daily/weekly/monthly cap was hit.
  // Mirrors the two-argument call in `checkFallbackError` below.
  return (
    shouldPreserveQuotaSignals(provider, errorText) &&
    !hasPerModelQuota(provider, model, connectionPassthroughModels)
  );
}

export function classifyLockoutReason(status: number, errorText?: string): string {
  if (status === 429) return "rate_limit";
  if (status === 403) {
    // Check if errorText contains quota exhaustion signal
    if (errorText && looksLikeQuotaExhausted(errorText)) {
      return "quota_exhausted";
    }
    return "auth_error";
  }
  return "unknown";
}

/**
 * Lockout SCOPE override for a 403 that carries no quota proof.
 *
 * `resolveLockoutScope(status)` maps every 403 to the quota-family key, which
 * parks every sibling model of the connection for the cooldown. That is the
 * right scope when the body proves the account's quota is exhausted, but a 403
 * without that proof (restricted key, forbidden route, unauthorized model) is
 * about one model endpoint, not the account's quota — it should lock the exact
 * provider/connection/model tuple only. This returns `"exact"` in that case and
 * `undefined` otherwise, leaving the default status-based scope untouched.
 *
 * Mirrors `classifyLockoutReason`: the same quota-proof signal (`looksLikeQuotaExhausted`)
 * that decides between `quota_exhausted` and `auth_error` decides the scope.
 */
export function classifyLockoutScope(
  status: number,
  errorText?: string
): exactModelLock.LockoutScope | undefined {
  if (status !== 403) return undefined;
  if (errorText && looksLikeQuotaExhausted(errorText)) return undefined;
  return "exact";
}

export type DecayResult = { cleared: boolean; newFailureCount: number };

export function decayModelFailureCount(
  provider: string,
  connectionId: string,
  model: string
): DecayResult {
  if (!model) return { cleared: false, newFailureCount: 0 };
  // Every key shape: a 5xx lock lives under the exact key, a quota lock under the
  // family key — a healthy response must walk back whichever one is escalating.
  const decay = exactModelLock.decayFailureCounts(
    modelFailureState,
    getModelLockKeys(provider, connectionId, model)
  );
  const clearedCrossKey = clearCrossKeyModelCooldown(provider, model);
  return { cleared: decay.cleared || clearedCrossKey, newFailureCount: decay.newFailureCount };
}

/**
 * Clear all in-memory model lockouts and failure state (for tests / full reset).
 */
export function clearAllModelLockouts(): void {
  modelLockouts.clear();
  modelFailureState.clear();
  resetCrossKeyModelCooldowns();
}

/**
 * Restart-persistence accessors (DB I/O lives in src/lib/db/modelLockoutState.ts,
 * orchestration in src/sse/services/modelLockoutPersistence.ts): expose the
 * module-private maps' contents for snapshot/restore without leaking the maps
 * themselves. Keys are opaque composite strings and are passed through verbatim.
 */
export function exportModelLockoutStateForPersistence(): {
  lockouts: Array<[string, ModelLockoutEntry]>;
  failures: Array<[string, ModelFailureState]>;
} {
  return {
    lockouts: [...modelLockouts.entries()],
    failures: [...modelFailureState.entries()],
  };
}

/**
 * Re-arm lockouts after a restart (entries come from a snapshot taken before
 * the process exited). Already-expired lockouts are dropped — they are dead
 * weight the 15s cleanup timer would delete anyway. Failure state is kept
 * only while still inside its escalation window (`resetAfterMs` plus the
 * last cooldown since `lastFailureAt`), mirroring the `withinWindow` check in
 * recordModelLockoutFailure, so escalation continues instead of resetting
 * to 1 while stale counts from long-closed windows are not resurrected.
 *
 * @returns number of still-active lockouts re-armed
 */
export function restoreModelLockoutStateForPersistence(
  lockouts: Array<[string, ModelLockoutEntry]>,
  failures: Array<[string, ModelFailureState]>,
  now: number = Date.now()
): number {
  if (lockouts.length === 0 && failures.length === 0) return 0;
  ensureCleanupTimer();
  let restored = 0;
  for (const [key, entry] of lockouts) {
    if (entry.until <= now) continue; // expired — nothing to re-arm
    modelLockouts.set(key, entry);
    restored++;
  }
  for (const [key, state] of failures) {
    if (now - state.lastFailureAt > state.resetAfterMs + (state.lastCooldownMs ?? 0)) continue;
    modelFailureState.set(key, state);
  }
  return restored;
}

/**
 * Check if a specific model on a specific account is locked
 * @returns {boolean}
 */
export function isModelLocked(
  provider: string,
  connectionId: string,
  model: string | null | undefined
): boolean {
  if (!model) return false;
  if (isCrossKeyModelCoolingDown(provider, model)) return true;
  if (modelLockouts.size === 0 || isConnectionCoolingDisabled(connectionId)) return false;
  return exactModelLock.isAnyKeyLocked(
    modelLockouts,
    cleanupModelLockKey,
    getModelLockKeys(provider, connectionId, model)
  );
}

/**
 * Get model lockout info (for debugging/dashboard)
 */
export function getModelLockoutInfo(
  provider: string,
  connectionId: string,
  model: string | null | undefined
) {
  if (!model) return null;
  const crossKeyInfo = getCrossKeyModelCooldownInfo(provider, model);
  const entry =
    modelLockouts.size === 0 || isConnectionCoolingDisabled(connectionId)
      ? undefined
      : exactModelLock.findLatestLockEntry(
          modelLockouts,
          cleanupModelLockKey,
          getModelLockKeys(provider, connectionId, model)
        );
  if (!entry) return crossKeyInfo;
  const lockInfo = {
    reason: entry.reason,
    remainingMs: entry.until - Date.now(),
    lockedAt: new Date(entry.lockedAt).toISOString(),
    failureCount: entry.failureCount,
    ...(typeof entry.lastError === "string" ? { lastError: entry.lastError } : {}),
    ...(typeof entry.errorCode === "number" ? { errorCode: entry.errorCode } : {}),
  };
  return crossKeyInfo && crossKeyInfo.remainingMs > lockInfo.remainingMs ? crossKeyInfo : lockInfo;
}

export function scanTransientModelLock(provider: string, model: string | null | undefined) {
  if (!model) return null;
  const now = Date.now();
  // A cross-key cooldown blocks this model on every key, so no key is usable before
  // it expires: report its expiry, not an earlier per-key lock, or the combo's
  // Retry-After runs out while every key is still blocked.
  const crossKey = getCrossKeyModelCooldownInfo(provider, model, now);
  if (crossKey) {
    return {
      reason: crossKey.reason,
      remainingMs: crossKey.remainingMs,
      lockedAt: crossKey.lockedAt,
      failureCount: crossKey.failureCount,
    };
  }
  const marker = "__omniroute_connection_probe__";
  const templates = getModelLockKeys(provider, marker, model)
    .map((key) => {
      const markerIndex = key.indexOf(`:${marker}:`);
      if (markerIndex < 0) return null;
      return {
        prefix: key.slice(0, markerIndex + 1),
        suffix: key.slice(markerIndex + marker.length + 1),
      };
    })
    .filter((template): template is { prefix: string; suffix: string } => template !== null);
  if (templates.length === 0) return null;

  let earliest: ModelLockoutEntry | null = null;
  // Every template key starts with the canonical provider, so the opt-in index may narrow the
  // scan to that provider's locks. The full scan stays the reference (and the default).
  const canonical = getCanonicalLockProvider(provider);
  const candidates =
    isLockProviderIndexEnabled() && !canonical.includes(":")
      ? modelLockouts.entriesOfProvider(canonical)
      : modelLockouts;
  for (const [key, entry] of candidates) {
    cleanupModelLockKey(key, now);
    if (entry.until <= now) continue;
    if (!isTransientComboCooldownReason(entry.reason)) continue;
    if (!templates.some(({ prefix, suffix }) => key.startsWith(prefix) && key.endsWith(suffix)))
      continue;
    if (!earliest || entry.until < earliest.until) earliest = entry;
  }
  if (!earliest) return null;
  return {
    reason: earliest.reason,
    remainingMs: earliest.until - now,
    lockedAt: new Date(earliest.lockedAt).toISOString(),
    failureCount: earliest.failureCount,
  };
}

/** @internal exported for testing only. */
export function getLockProviderIndexStateForTests(): "off" | "built" {
  return modelLockouts.indexBuilt ? "built" : "off";
}

export type ModelLockoutInfo = {
  provider: string;
  connectionId: string;
  model: string;
  reason: string;
  remainingMs: number;
  failureCount: number;
  lockedAt: string;
  until: number;
  /**
   * Which key namespace this lock lives in. `quota_family` locks cover a whole quota
   * bucket, so `model` is the bucket name (`codex`/`spark`, `family:gemini`) and not a
   * callable model id — a probe has to resolve a concrete model first.
   */
  scope: exactModelLock.LockoutScope;
};

/**
 * Get all active model lockouts (for dashboard)
 */
export function getAllModelLockouts(): ModelLockoutInfo[] {
  const now = Date.now();
  const active: ModelLockoutInfo[] = [];
  for (const key of modelLockouts.keys()) {
    cleanupModelLockKey(key, now);
  }
  for (const [key, entry] of modelLockouts) {
    const { provider, connectionId, model, scope } = exactModelLock.parseModelLockKey(key);
    active.push({
      provider,
      connectionId,
      model,
      reason: entry.reason,
      remainingMs: entry.until - now,
      failureCount: entry.failureCount,
      lockedAt: new Date(entry.lockedAt).toISOString(),
      until: entry.until,
      scope,
    });
  }
  return active;
}

// ─── Provider Breaker Compatibility Wrappers ────────────────────────────────
// Legacy helpers now delegate to the shared provider circuit breaker.

type ProviderBreakerProfile = {
  failureThreshold?: number;
  degradationThreshold?: number;
  resetTimeoutMs?: number;
  circuitBreakerThreshold?: number;
  circuitBreakerReset?: number;
};

function getProviderBreaker(provider: string | null | undefined) {
  return provider ? getCircuitBreaker(resolveProviderId(provider)) : null;
}

function configureProviderBreaker(
  provider: string | null | undefined,
  profile?: ProviderBreakerProfile | null,
  breakerName?: string
) {
  if (!provider) return null;

  const resolvedProfile = { ...getProviderProfile(provider), ...profile };
  // Issue #2100 follow-up: resolve useUpstream429BreakerHints from the
  // provider profile (stored override) or fall back to per-provider default.
  // Stored value type is `boolean | undefined` — never `null` after PATCH.
  const userValue = resolvedProfile.useUpstream429BreakerHints;
  const useHints = resolveUseUpstream429BreakerHints(provider, userValue);
  return getCircuitBreaker(breakerName || resolveProviderId(provider), {
    failureThreshold: resolvedProfile.failureThreshold ?? resolvedProfile.circuitBreakerThreshold,
    resetTimeout: resolvedProfile.resetTimeoutMs ?? resolvedProfile.circuitBreakerReset,
    ...(useHints
      ? {
          cooldownByKind: {
            rate_limit: 60_000,
            quota_exhausted: 3_600_000,
          } satisfies Partial<Record<FailureKind, number>>,
          classifyError: classify429FromError,
        }
      : {}),
    degradationThreshold: resolvedProfile.degradationThreshold,
    maxBackoffMultiplier: resolvedProfile.maxBackoffMultiplier,
    backoffEscalationCount: resolvedProfile.backoffEscalationCount,
  });
}

/**
 * Check if a provider is currently blocked by the shared circuit breaker.
 */
export function isProviderInCooldown(
  provider: string | null | undefined,
  connectionId?: string | null
): boolean {
  if (!provider) return false;
  const providerBreaker = getProviderBreaker(provider);
  if (providerBreaker && !providerBreaker.canExecute()) return true;
  // #2997: the connection-scoped breaker never parks an opted-out connection.
  if (!connectionId || isConnectionCoolingDisabled(connectionId)) return false;
  return !getCircuitBreaker(connectionCircuitBreakerName(provider, connectionId)).canExecute();
}

/**
 * Get remaining retry-after time for a provider breaker.
 */
export function getProviderCooldownRemainingMs(provider: string | null | undefined): number | null {
  const breaker = getProviderBreaker(provider);
  if (!breaker || breaker.canExecute()) return null;
  const remaining = breaker.getRetryAfterMs();
  return remaining > 0 ? remaining : null;
}

export function getProviderBreakerState(provider: string | null | undefined) {
  const breaker = getProviderBreaker(provider);
  return breaker?.getStatus?.() ?? null;
}

/**
 * Record a provider failure against the shared circuit breaker.
 * Delegates to the existing CircuitBreaker utility which handles
 * failure counting, threshold detection, and state transitions.
 *
 * Provider OPEN cooldown and unleased HALF_OPEN attempts are not counted;
 * only an acquired execute() probe may settle the provider's HALF_OPEN state.
 * Connection breakers retain their own failure accounting and scope.
 */
export function recordProviderFailure(
  provider: string | null | undefined,
  log?: { warn?: (...args: unknown[]) => void },
  connectionId?: string | null,
  profile?: ProviderBreakerProfile | null,
  opts?: { isQueueTimeout?: boolean; isNetworkError?: boolean; providerProbeSettled?: boolean }
): void {
  if (!provider) return;
  provider = resolveProviderId(provider);
  if (opts?.providerProbeSettled && !connectionId) return;
  // OmniRoute's own rate-limit queue timeout is backpressure we applied, not a
  // provider failure — the provider never saw the request, so it must not count
  // toward the provider breaker.
  if (opts?.isQueueTimeout) return;

  // Network-layer errors (proxy_unreachable) get a separate SAME-PROVIDER dedup, so a
  // single transient network event is not counted once per combo target (see the
  // declaration). A dead proxy persists across requests and still accumulates.
  if (opts?.isNetworkError) {
    const now = Date.now();
    const last = lastNetworkErrorByProvider.get(provider);
    if (last && now - last < NETWORK_ERROR_DEDUP_MS) return;
    lastNetworkErrorByProvider.delete(provider);
    lastNetworkErrorByProvider.set(provider, now);
    while (lastNetworkErrorByProvider.size > MAX_NETWORK_ERROR_DEDUP_ENTRIES) {
      const oldestKey = lastNetworkErrorByProvider.keys().next().value;
      if (typeof oldestKey !== "string") break;
      lastNetworkErrorByProvider.delete(oldestKey);
    }
  }

  // Deduplicate rapid-fire failures from the same connection
  if (connectionId) {
    const dedupKey = `${provider}:${connectionId}`;
    const now = Date.now();
    const lastFailure = lastConnectionFailure.get(dedupKey);
    if (lastFailure && now - lastFailure < CONNECTION_FAILURE_DEDUP_MS) return;
    lastConnectionFailure.delete(dedupKey);
    lastConnectionFailure.set(dedupKey, now);
    pruneConnectionFailureDedupeEntries();
  }

  const breakerName = failureCircuitBreakerName(provider, connectionId, opts?.isNetworkError);
  // #2997: an opted-out connection does not feed its own breaker (provider-wide
  // network failures still count toward the provider breaker).
  if (connectionId && breakerName !== provider && isConnectionCoolingDisabled(connectionId)) return;
  const breaker = configureProviderBreaker(provider, profile, breakerName);
  if (!breaker) return;
  if (breaker.name === provider && breaker.getStatus().state === "HALF_OPEN") return;
  if (!breaker.canExecute()) return;

  breaker._onFailure();

  if (!breaker.canExecute()) {
    log?.warn?.(`[ProviderFailure] ${provider}: circuit breaker opened after repeated failures`);
  }
}

/**
 * Reset a healthy connection's cooldown and decay CLOSED/DEGRADED breaker counts.
 * An acquired execute() probe alone may close provider HALF_OPEN; OPEN stays intact.
 */
export function recordProviderSuccess(
  provider: string | null | undefined,
  connectionId?: string | null,
  opts?: { providerProbeSettled?: boolean },
  log?: { info?: (...args: unknown[]) => void }
): void {
  if (!provider || provider === "unknown") return;
  provider = resolveProviderId(provider);
  const breaker = connectionId
    ? getCircuitBreaker(connectionCircuitBreakerName(provider, connectionId))
    : getProviderBreaker(provider);
  if (!breaker) return;
  const breakerState = breaker.getStatus().state;

  // A success from an older dispatch must not bypass the OPEN cooldown.
  if (breakerState === "OPEN" || (!connectionId && breakerState === "HALF_OPEN")) return;

  // Reset the connection's exponential cooldown after a real success.
  resetCooldownFailureCount(provider, connectionId ?? undefined);
  if (opts?.providerProbeSettled && !connectionId) return;

  if (connectionId) {
    lastConnectionFailure.delete(`${provider}:${connectionId}`);
    const providerBreaker = getProviderBreaker(provider);
    if (
      !opts?.providerProbeSettled &&
      providerBreaker &&
      providerBreaker !== breaker &&
      ["CLOSED", "DEGRADED"].includes(providerBreaker.getStatus().state)
    ) {
      providerBreaker._onSuccess();
    }
  }
  breaker._onSuccess();
  // Only a connection-scoped breaker can close here: OPEN (either scope) and a provider-level
  // HALF_OPEN return early above. A provider-level breaker closes inside its own execute()
  // probe or the chat handler's success settle, and its close is still recorded in the
  // breaker's transitionHistory, which the resilience views read.
  if (breakerState === "HALF_OPEN" && breaker.getStatus().state === "CLOSED") {
    log?.info?.(
      `[ProviderSuccess] ${provider}/${connectionId}: connection circuit breaker closed (HALF_OPEN -> CLOSED)`
    );
  }
}

/**
 * Reset the shared provider breaker.
 */
export function clearProviderFailure(provider: string | null | undefined): void {
  // recordProviderFailure stores its dedupe keys under the canonical id, so resolve an alias first.
  if (provider) provider = resolveProviderId(provider);
  if (provider) lastNetworkErrorByProvider.delete(provider); // #13887: fresh blip after reset counts
  for (const key of lastConnectionFailure.keys())
    if (provider && key.startsWith(`${provider}:`)) lastConnectionFailure.delete(key);
  getProviderBreaker(provider)?.reset();
}

/**
 * Get all providers currently blocked by the shared breaker.
 */
export function getProvidersInCooldown(): Array<{
  provider: string;
  failureCount: number;
  cooldownRemainingMs: number | null;
  lastFailureAt: number | null;
}> {
  return getAllCircuitBreakerStatuses()
    .filter((status) => {
      const breaker = getProviderBreaker(status.name);
      return Boolean(breaker && !breaker.canExecute());
    })
    .map((status) => ({
      provider: status.name,
      failureCount: status.failureCount,
      cooldownRemainingMs: status.retryAfterMs || null,
      lastFailureAt: status.lastFailureTime,
    }));
}

/**
 * Returns true when a checkFallbackError result signals that the entire provider
 * quota is exhausted for this request, so the combo router can skip remaining
 * targets from the same provider (#1731).
 *
 * Covers:
 *  - reason === "quota_exhausted"  (subscription, daily, credits)
 *  - creditsExhausted flag
 *  - dailyQuotaExhausted flag
 */
export function isProviderExhaustedReason(result: {
  reason?: string;
  creditsExhausted?: boolean;
  dailyQuotaExhausted?: boolean;
}): boolean {
  if (result.creditsExhausted || result.dailyQuotaExhausted) return true;
  return result.reason === RateLimitReason.QUOTA_EXHAUSTED;
}

// ─── Retry-After Parsing ────────────────────────────────────────────────────

/**
 * Parse retry-after information from JSON error response bodies.
 * Providers embed retry info in different formats.
 *
 * @param {string|object} responseBody - Raw response body or parsed JSON
 * @returns {{ retryAfterMs: number|null, reason: string }}
 */
export function parseRetryAfterFromBody(responseBody: unknown): {
  retryAfterMs: number | null;
  reason: RateLimitReasonValue;
} {
  let body: JsonRecord;
  try {
    body = toJsonRecord(typeof responseBody === "string" ? JSON.parse(responseBody) : responseBody);
  } catch {
    return { retryAfterMs: null, reason: RateLimitReason.UNKNOWN };
  }

  if (Object.keys(body).length === 0) {
    return { retryAfterMs: null, reason: RateLimitReason.UNKNOWN };
  }

  // Gemini: { error: { details: [{ retryDelay: "33s" }] } }
  const error = toJsonRecord(body.error);
  const details = error.details || body.details || [];
  for (const detail of Array.isArray(details) ? details : []) {
    const detailRecord = toJsonRecord(detail);
    if (detailRecord.retryDelay) {
      const delayMs = parseDelayString(detailRecord.retryDelay);
      return {
        retryAfterMs: delayMs === null ? null : Math.min(delayMs, MAX_PROVIDER_COOLDOWN_MS),
        reason: RateLimitReason.RATE_LIMIT_EXCEEDED,
      };
    }
  }

  // OpenAI: "Please retry after 20s" in message
  const msg = String(error.message || body.message || "");
  const retryMatch = RETRY_AFTER_RE.exec(msg);
  if (retryMatch) {
    return {
      retryAfterMs: Number.parseInt(retryMatch[1], 10) * 1000,
      reason: RateLimitReason.RATE_LIMIT_EXCEEDED,
    };
  }

  // Anthropic: error type classification
  const errorType = String(error.type || body.type || "");
  if (errorType === "rate_limit_error") {
    return { retryAfterMs: null, reason: RateLimitReason.RATE_LIMIT_EXCEEDED };
  }

  // Classify by error message keywords
  const reason = classifyErrorText(msg || errorType);
  return { retryAfterMs: null, reason };
}

// parseDelayString now lives in ./retryAfterJson.ts (shared with parseRetryHintFromJsonBody's
// Gemini RetryInfo.retryDelay parsing, #7940) — see the import at the top of this file.

type DetailedRetryHint = { retryAfterMs: number; provenance: RetryHintProvenance };

/**
 * Relative "XhYmZs" countdown prose ("reset after 1h2m", "will reset after 30m",
 * Antigravity / Cloud Code "Resets in 164h27m24s"). Returns `undefined` when no phrase
 * matched, so the caller keeps looking; a matched phrase returns its duration (or null).
 */
function parseRelativeCountdownProseMs(msg: string): number | null | undefined {
  for (const re of [RESETS_AFTER_RE, WILL_RESET_AFTER_RE, RESETS_IN_RE]) {
    const match = re.exec(msg);
    if (match?.[1] || match?.[2] || match?.[3]) return computeDurationMs(match);
  }
  return undefined;
}

/** Gemini phrasing: "Please retry in 54.472178091s" (fractional seconds). */
function parseRetryInSecondsMs(msg: string): number | null {
  const retryInSecMatch = RETRY_IN_SEC_RE.exec(msg);
  if (!retryInSecMatch?.[1]) return null;
  const sec = Number.parseFloat(retryInSecMatch[1]);
  if (!Number.isFinite(sec) || sec <= 0) return null;
  return Math.min(Math.round(sec * 1000), MAX_PROVIDER_COOLDOWN_MS);
}

function bodyHint(retryAfterMs: number | null): DetailedRetryHint | null {
  return retryAfterMs !== null ? { retryAfterMs, provenance: "body" } : null;
}

/**
 * #21831: record the quota metadata a 429 body reports (quotaId, its per-minute/per-day window,
 * the RetryInfo delay and the reset ETA) on the attempt store, so the call-log row can tell a
 * throttle apart from a daily exhaustion after the fact. Best-effort: the note is a no-op
 * outside a request attempt, and any other status or body shape records nothing.
 */
export function noteQuotaMetadataFromError(
  status: number,
  body: unknown,
  dailyReset?: { timezone?: unknown; hour?: unknown; nowMs?: number } | null,
  nowMs: number = Date.now()
): void {
  if (status !== HTTP_STATUS.RATE_LIMITED) return;
  const violations = parseGoogleQuotaViolations(body);
  if (violations.length === 0) return;
  // A PerDay window outlives its RetryInfo, and it is the one that parks a key until reset.
  const primary = violations.find((violation) => violation.window === "per_day") ?? violations[0];
  const hint = parseDetailedRetryHintFromJsonBody(body, MAX_PROVIDER_COOLDOWN_MS);
  // Only google.rpc.RetryInfo is a literal retry delay; body-level hints (retry_after_ms, an
  // ISO reset, ErrorInfo metadata) still give a usable ETA but must not be labelled as one.
  const retryDelayMs = hint?.provenance === "google_rpc_retry_info" ? hint.retryAfterMs : null;
  const clockMs = dailyReset?.nowMs ?? nowMs;
  const resetAtMs =
    primary.window === "per_day"
      ? // The same reset configuration the cooldown uses, so the stored ETA and the park
        // deadline cannot disagree.
        clockMs + googleDailyQuotaCooldownMs({ ...(dailyReset ?? {}), nowMs: clockMs })
      : hint !== null
        ? clockMs + hint.retryAfterMs
        : null;
  noteQuotaMetadata({
    quotaId: primary.quotaId,
    quotaWindow: primary.window,
    ...(retryDelayMs !== null ? { retryDelayMs } : {}),
    ...(resetAtMs !== null ? { resetAtMs } : {}),
  });
}

export function parseDetailedRetryFromErrorText(
  errorText: unknown,
  provider?: string | null,
  nowMs: number = Date.now()
): DetailedRetryHint | null {
  if (!errorText || typeof errorText !== "string") return null;
  const msg: string = String(errorText);
  // A Google PerDay quota violation outlives its seconds-scale RetryInfo.
  if (hasGoogleDailyQuotaViolation(msg)) {
    return bodyHint(googleDailyQuotaCooldownMs({ nowMs }));
  }

  const detailedJsonHint = parseDetailedRetryHintFromJsonBody(msg, MAX_PROVIDER_COOLDOWN_MS);
  if (detailedJsonHint !== null) {
    return {
      retryAfterMs: detailedJsonHint.retryAfterMs,
      provenance:
        detailedJsonHint.provenance === "body"
          ? ("body_structured" as const)
          : detailedJsonHint.provenance,
    };
  }

  // Gemini free-tier text fallback (no parseable JSON details present):
  // "Please retry in 26.660853464s." Short throttle hint — capped independently of
  // MAX_PROVIDER_COOLDOWN_MS, mirroring the JSON RetryInfo.retryDelay cap (#7940).
  const pleaseRetryMs = parseDelayString(PLEASE_RETRY_RE.exec(msg)?.[1]);
  if (pleaseRetryMs !== null && pleaseRetryMs > 0) {
    return bodyHint(Math.min(pleaseRetryMs, MAX_SHORT_RETRY_HINT_MS));
  }

  // Issue #2321 / #14479 / #20281: parse embedded absolute ISO retry timestamps.
  // Explicit calendar reset instant (e.g. Z.ai "Your limit will reset at <ISO 8601>").
  const isoMs = parseIsoDateTimeResetMs(msg, MAX_PROVIDER_COOLDOWN_MS, nowMs, provider);
  if (isoMs !== null) {
    return { retryAfterMs: isoMs, provenance: "body_iso_reset" };
  }

  // Cline free tier: "Try again in 19h 39m" — `body` provenance, so the operator cap applies.
  const clineMs = parseClineTryAgainInMs(msg, provider, MAX_PROVIDER_COOLDOWN_MS);
  if (clineMs !== null) return bodyHint(clineMs);

  // #20533: any provider's "Try again in 42 seconds" (SAP, OpenAI-style 429s). A number is
  // required, so a vague "try again in a moment" never matches; capped like "Please retry in Ns".
  const tryAgainMs = parseTryAgainInMs(msg);
  if (tryAgainMs !== null) return bodyHint(Math.min(tryAgainMs, MAX_SHORT_RETRY_HINT_MS));

  const countdownMs = parseRelativeCountdownProseMs(msg);
  if (countdownMs !== undefined) return bodyHint(countdownMs);

  const retryInSecMs = parseRetryInSecondsMs(msg);
  if (retryInSecMs !== null) return bodyHint(retryInSecMs);

  // The ISO branch above already returned for any absolute timestamp, so a day-granularity
  // hint here is a relative countdown or a year-less date: capped `body` provenance.
  return bodyHint(parseDayGranularityResetMs(msg, MAX_PROVIDER_COOLDOWN_MS, nowMs, provider));
}

// T07: parse retry time from error text body with combined "XhYmZs" format.
export function parseRetryFromErrorText(
  errorText: unknown,
  provider?: string | null,
  nowMs: number = Date.now()
): number | null {
  return parseDetailedRetryFromErrorText(errorText, provider, nowMs)?.retryAfterMs ?? null;
}

/**
 * Compute total milliseconds from regex match groups (Xh)(Ym)(Zs)
 * Capped at 30 days to prevent adversarial/buggy upstream from locking indefinitely.
 */
export const MAX_PROVIDER_COOLDOWN_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

function computeDurationMs(match: RegExpMatchArray): number | null {
  let totalMs = 0;
  if (match[1]) totalMs += Number.parseInt(match[1], 10) * 3600 * 1000; // hours
  if (match[2]) totalMs += Number.parseInt(match[2], 10) * 60 * 1000; // minutes
  if (match[3]) totalMs += Number.parseInt(match[3], 10) * 1000; // seconds
  return totalMs > 0 ? Math.min(totalMs, MAX_PROVIDER_COOLDOWN_MS) : null;
}

// ─── Error Classification ───────────────────────────────────────────────────

/**
 * Classify error text into RateLimitReason
 */
export function classifyErrorText(errorText: unknown): RateLimitReasonValue {
  if (!errorText) return RateLimitReason.UNKNOWN;
  const lower = String(errorText).toLowerCase();

  if (
    lower.includes("quota exceeded") ||
    lower.includes("quota depleted") ||
    lower.includes("quota will reset") ||
    lower.includes("your quota will reset") ||
    lower.includes("quota has been exceeded") ||
    lower.includes("hour quota") ||
    lower.includes("billing") ||
    looksLikeQuotaExhausted(lower) ||
    // Issue #2321: Anthropic OAuth (Claude Code Pro/Team) 429 bodies surface
    // the subscription quota with phrases that contain neither "quota" nor
    // "billing". Without these patterns the error was classified as a
    // transient RATE_LIMIT_EXCEEDED (~5s base cooldown), which cascades all
    // Pro accounts into a tight retry loop until the 5h window resets.
    isSubscriptionQuotaText(lower)
  ) {
    return RateLimitReason.QUOTA_EXHAUSTED;
  }
  // T10: credits_exhausted signals
  if (isCreditsExhausted(lower)) {
    return RateLimitReason.QUOTA_EXHAUSTED;
  }
  // T06: account_deactivated signals
  if (isAccountDeactivated(lower)) {
    return RateLimitReason.AUTH_ERROR;
  }
  const configuredRule = matchErrorRuleByText(errorText);
  if (configuredRule?.reason) return configuredRule.reason;
  if (lower.includes("rate_limit")) return RateLimitReason.RATE_LIMIT_EXCEEDED;
  if (lower.includes("resource exhausted") || lower.includes("high demand"))
    return RateLimitReason.MODEL_CAPACITY;
  if (
    lower.includes("unauthorized") ||
    lower.includes("invalid api key") ||
    lower.includes("authentication")
  ) {
    return RateLimitReason.AUTH_ERROR;
  }
  if (lower.includes("server error") || lower.includes("internal error")) {
    return RateLimitReason.SERVER_ERROR;
  }
  return RateLimitReason.UNKNOWN;
}

/**
 * Classify HTTP status + error text into RateLimitReason
 *
 * If context (provider, headers, body) is supplied, provider-specific rules
 * are evaluated FIRST. A provider like Opencode can signal account-wide quota
 * exhaustion via `x-ratelimit-remaining-requests: 0` even when the body says
 * "rate limit" — without context, classifyError falls through to the global
 * text rules and misclassifies as RATE_LIMIT_EXCEEDED. With context, the
 * provider rule takes precedence.
 */
export function classifyError(
  status: number,
  errorText: unknown,
  context?: { provider?: string | null; headers?: Record<string, string> | null; body?: unknown }
): RateLimitReasonValue {
  // Provider-specific rules take priority — they have the most accurate signal
  // (e.g. `x-ratelimit-remaining-requests: 0` is irrefutable account exhaustion).
  if (context?.provider) {
    const match = getProviderErrorRuleMatch(
      context.provider,
      status,
      context.headers ?? null,
      context.body
    );
    // A catch-all default without an explicit reason only knows the status; the text
    // classification below is more specific (e.g. a quota 429 stays quota_exhausted).
    if (match && !match.reasonFromStatus) return match.reason;
  }

  // Text classification takes priority (more specific)
  const textReason = classifyErrorText(errorText);
  if (textReason !== RateLimitReason.UNKNOWN) return textReason;

  // Fall back to status code
  if (status === HTTP_STATUS.UNAUTHORIZED || status === HTTP_STATUS.FORBIDDEN) {
    return RateLimitReason.AUTH_ERROR;
  }
  if (status === HTTP_STATUS.PAYMENT_REQUIRED || status === HTTP_STATUS.PLAN_LIMIT_EXCEEDED) {
    return RateLimitReason.QUOTA_EXHAUSTED;
  }
  if (status === HTTP_STATUS.RATE_LIMITED) {
    return RateLimitReason.RATE_LIMIT_EXCEEDED;
  }
  if (status === HTTP_STATUS.SERVICE_UNAVAILABLE || status === 529) {
    return RateLimitReason.MODEL_CAPACITY;
  }
  if (status >= 500) {
    return RateLimitReason.SERVER_ERROR;
  }
  return RateLimitReason.UNKNOWN;
}

// ─── Daily Quota Helpers ────────────────────────────────────────────────────

/**
 * Calculate milliseconds from now until tomorrow at midnight (00:00:00).
 * Used to lock a model until the next day when daily quota is exhausted.
 * @returns {number} Milliseconds until tomorrow
 */
export function getMsUntilTomorrow(): number {
  const nowMs = Date.now();
  const tomorrow = new Date(nowMs);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  const ms = tomorrow.getTime() - nowMs;
  // Guard against DST edge cases: if ms is negative (shouldn't happen) or
  // unreasonably large (>25h due to spring-forward), cap at 24 hours.
  return ms > 0 && ms <= 25 * 60 * 60 * 1000 ? ms : 24 * 60 * 60 * 1000;
}

/**
 * Check if error text indicates daily quota exhaustion (as opposed to rate limiting).
 * Daily quota errors typically mention "today's quota" or "try again tomorrow".
 * @param {string} errorText - Error message text
 * @returns {boolean} True if daily quota is exhausted
 */
export function isDailyQuotaExhausted(errorText: string): boolean {
  if (!errorText) return false;
  const lower = errorText.toLowerCase();
  return (
    lower.includes("today's quota") ||
    lower.includes("daily quota") ||
    lower.includes("try again tomorrow") ||
    lower.includes("tpd rate limit")
  );
}

// ─── Configurable Backoff ───────────────────────────────────────────────────

/**
 * Get backoff duration from configurable steps.
 * @param {number} failureCount - Number of consecutive failures
 * @returns {number} Duration in ms
 */
export function getBackoffDuration(failureCount: number): number {
  const idx = Math.min(failureCount, BACKOFF_STEPS_MS.length - 1);
  return BACKOFF_STEPS_MS[idx];
}

// ─── Original API (Backward Compatible) ────────────────────────────────────

/**
 * Calculate exponential backoff cooldown for rate limits (429)
 * Level 0: 1s, Level 1: 2s, Level 2: 4s... → max 2 min
 * @param {number} backoffLevel - Current backoff level
 * @returns {number} Cooldown in milliseconds
 */
export function getQuotaCooldown(backoffLevel = 0) {
  return calculateBackoffCooldown(backoffLevel);
}

/**
 * Check if error should trigger account fallback (switch to next account)
 * @param {number} status - HTTP status code
 * @param {string} errorText - Error message text
 * @param {number} backoffLevel - Current backoff level for exponential backoff
 * @param {string} [model] - Optional model name for model-level lockout
 * @param {string} [provider] - Provider ID for profile-aware cooldowns
 * @returns {{ shouldFallback: boolean, cooldownMs: number, newBackoffLevel?: number, reason?: string }}
 */
export function checkFallbackError(
  status: number,
  errorText: string | null,
  backoffLevel: number = 0,
  _model: string | null = null,
  provider: string | null = null,
  headers: Headers | Record<string, string> | null = null,
  profileOverride: ProviderProfile | null = null,
  structuredError?: { code?: string | null; type?: string | null; upstreamBody?: unknown } | null,
  rotation?: { account?: unknown } | null,
  dailyReset?: {
    timezone?: unknown;
    hour?: unknown;
    nowMs?: number;
  } | null
): {
  shouldFallback: boolean;
  cooldownMs: number;
  baseCooldownMs?: number;
  newBackoffLevel?: number;
  usedUpstreamRetryHint?: boolean;
  retryHintSource?: RetryHintProvenance;
  reason?: string;
  permanent?: boolean;
  creditsExhausted?: boolean;
  dailyQuotaExhausted?: boolean;
  /** #13609: bare Mistral 401 softened to a cooldown (MISTRAL_AMBIGUOUS_401_SOFT_LOCKOUT). */
  ambiguousAuth?: boolean;
  /** G-02: true when the error originates from an embedded service supervisor (not the upstream AI
   * provider itself). Callers should apply connection cooldown only — do NOT record a provider
   * circuit-breaker failure when this flag is set. */
  skipProviderBreaker?: boolean;
  quotaResetHintMs?: number;
  /** #6061: the provider-configured cooldown (ms) before backoff scaling, surfaced so the
   * caller can persist an explicit reset window instead of the engine's scaled cooldown. */
  configuredCooldownMs?: number;
  /** #10334 — the matched ProviderErrorRule's declared lock scope, surfaced so the
   * persistence layer can honor it instead of re-deriving scope from
   * hasPerModelQuota(). Populated ONLY when honorsRuleLockScope(provider) is true;
   * always undefined for every other provider, so existing consumers are unaffected. */
  ruleScope?: "model" | "provider" | "connection";
  /** Provider rate-limit subcode class (iid 271) — set only when the provider is opted in
   * into RATE_LIMIT_SUBCODE_TABLE and the 429 body carried a known `error.code`. */
  rateLimitClass?: RateLimitSubcodeClass;
  rateLimitPolicy?: RateLimitRetryPolicy;
  /** Set for a spend-cap refusal: callers must not retry this connection in-request and should alert. */
  haltRetry?: boolean;
  /** Suggested transient scale on the connection's effective concurrency cap (1 = unchanged). */
  concurrencyScale?: number;
} {
  // #10360: an executor-result contract violation is OUR bug, not the provider's.
  // Retrying reproduces it verbatim, and cooling the connection down (or tripping
  // the provider breaker) punishes a healthy account for an internal defect. Must
  // run before every other classification — the surfaced status is a plain 500,
  // which the retryable set below would otherwise treat as a transient upstream
  // failure and hand a backoff cooldown.
  if (structuredError?.code === EXECUTOR_CONTRACT_VIOLATION_CODE) {
    return {
      shouldFallback: false,
      cooldownMs: 0,
      reason: EXECUTOR_CONTRACT_VIOLATION_CODE,
      skipProviderBreaker: true,
    };
  }
  // #18019: a missing/unsafe local executor config repeats until the operator fixes it;
  // a cooldown would only delay the combo's next target (fallback wait on a 503).
  const localConfigCode = structuredError?.code;
  if (localConfigCode && LOCAL_CONFIGURATION_ERROR_CODES.has(localConfigCode)) {
    return {
      shouldFallback: false,
      cooldownMs: 0,
      reason: localConfigCode,
      skipProviderBreaker: true,
    };
  }
  // A policy refusal (OpenRouter's guardrail too, via matchProviderSafetyStop) belongs to
  // this input, even when relayed with a 403/5xx; rotating or cooling accounts cannot repair it.
  if (
    isContentPolicyRefusal(structuredError) ||
    isRequestScopedMisalignmentRefusal({ status, code: structuredError?.code })
  ) {
    return {
      shouldFallback: false,
      cooldownMs: 0,
      reason: "content_policy_refusal",
      skipProviderBreaker: true,
    };
  }

  if (isAntigravityRequestRefusal(provider, status, structuredError?.code)) {
    return { shouldFallback: false, cooldownMs: 0, skipProviderBreaker: true };
  }

  const previousResponseBindingMiss =
    structuredError?.code === "invalid_previous_response_binding" ||
    (status === 409 && /previous_response_id does not belong/i.test(String(errorText || "")));
  if (previousResponseBindingMiss) {
    return {
      shouldFallback: false,
      cooldownMs: 0,
      reason: "invalid_previous_response_binding",
      skipProviderBreaker: true,
    };
  }

  const svc = serviceSupervisorCooldown(status, headers);
  if (svc) return svc;
  const rg = rot.gateFor(status, rotation?.account);
  if (rg) return rg;
  const errorStr = capErrorText((errorText || "").toString());
  // 501 / Unimplemented: skip to the next target, no cooldown, no breaker, no failure count.
  if (status === 501 || (status >= HTTP_STATUS.SERVER_ERROR && CAPABILITY_GAP_RE.test(errorStr))) {
    return {
      shouldFallback: true,
      cooldownMs: 0,
      reason: RateLimitReason.UNKNOWN,
      skipProviderBreaker: true,
    };
  }
  // A request-size error behind a 5xx is a request fact, not an account fact: no retry.
  if (status >= HTTP_STATUS.SERVER_ERROR && REQUEST_SIZE_ERROR_RE.test(errorStr)) {
    return {
      shouldFallback: false,
      cooldownMs: 0,
      reason: RateLimitReason.UNKNOWN,
      skipProviderBreaker: true,
    };
  }
  const profile = profileOverride ?? (provider ? getProviderProfile(provider) : null);
  const maxBackoffSteps = profile?.maxBackoffSteps ?? BACKOFF_CONFIG.maxLevel;
  const retryableStatuses = new Set([
    HTTP_STATUS.REQUEST_TIMEOUT,
    HTTP_STATUS.RATE_LIMITED,
    HTTP_STATUS.PAYLOAD_TOO_LARGE,
    HTTP_STATUS.SERVER_ERROR,
    HTTP_STATUS.BAD_GATEWAY,
    HTTP_STATUS.SERVICE_UNAVAILABLE,
    HTTP_STATUS.GATEWAY_TIMEOUT,
  ]);

  function parseResetFromHeaders(
    headers: Headers | Record<string, string> | null,
    nowMs: number = Date.now(),
    retryAfterMaxMs?: number
  ): number | null {
    if (!headers) return null;
    const recordHeaders = headers as Record<string, string>;

    // Retry-After header (strict and capped when the provider has a B12 ceiling; an invalid
    // or expired value is discarded so the independent X-RateLimit-Reset below still applies).
    const retryAfterAt = resolveRetryAfterResetAtMs(headers, nowMs, retryAfterMaxMs);
    if (retryAfterAt !== null) return retryAfterAt;

    // X-RateLimit-Reset
    const rlReset =
      typeof (headers as Headers).get === "function"
        ? (headers as Headers).get("x-ratelimit-reset")
        : recordHeaders["x-ratelimit-reset"] || recordHeaders["X-RateLimit-Reset"];

    if (rlReset) {
      const ts = Number.parseInt(rlReset, 10);
      if (!Number.isNaN(ts)) {
        return ts > 10000000000 ? ts : ts * 1000;
      }
    }
    return null;
  }

  function detectRetryHint(): {
    retryAfterMs: number;
    provenance: RetryHintProvenance;
  } | null {
    const nowMs = Date.now();
    const resetTime =
      parseResetFromHeaders(headers, nowMs, profile?.retryAfterHeaderMaxMs) ??
      (provider === "digitalocean" && status === 429 ? readDigitalOceanResetAt(headers) : null);
    if (resetTime) {
      const waitMs = Math.max(resetTime - nowMs, 0);
      // Header hints bypass maxCooldownMs downstream, so clamp them here: an
      // epoch-like Retry-After must not lock the connection for decades.
      if (waitMs > 0)
        return { retryAfterMs: Math.min(waitMs, MAX_PROVIDER_COOLDOWN_MS), provenance: "header" };
    }

    const detailedJsonHint = parseDetailedRetryHintFromJsonBody(
      errorStr,
      MAX_PROVIDER_COOLDOWN_MS,
      {
        readDataEnvelope: providerTrustsUpstreamResetDate(provider),
      }
    );
    if (detailedJsonHint) {
      return {
        retryAfterMs: detailedJsonHint.retryAfterMs,
        provenance:
          detailedJsonHint.provenance === "body"
            ? ("body_structured" as const)
            : detailedJsonHint.provenance,
      };
    }

    const detailedTextHint = parseDetailedRetryFromErrorText(errorStr, provider);
    if (detailedTextHint && detailedTextHint.retryAfterMs > 0) {
      return detailedTextHint;
    }

    return null;
  }

  function getUpstreamRetryHint() {
    return profile?.useUpstreamRetryHints ? detectRetryHint() : null;
  }
  if (
    isTypedKimiConcurrency(
      provider,
      status,
      errorStr,
      structuredError?.code,
      structuredError?.type
    ) &&
    !hasKimiAuthDenial(headers) &&
    (structuredError?.upstreamBody === undefined ||
      isKimiConcurrencyEnvelope(provider, structuredError.upstreamBody))
  ) {
    const busy = buildConcurrencyLimitFallback(
      429,
      "too many concurrent requests",
      detectRetryHint
    );
    if (busy) return busy;
  }

  // Owner decision (2026-10-27): an operator catch-all default yields to a LONGER
  // upstream retry hint (the same hint buildRetryableFallback would honor), so it can
  // lengthen a short Retry-After but never cut a real provider reset short. Explicit
  // operator/catalog rules keep their exact cooldown.
  function ruleCooldownMs(match: ProviderErrorRuleMatch | null): number | undefined {
    const configured = match?.cooldownMs;
    if (configured === undefined || !match?.fromOperatorDefault) return configured;
    const hintMs = getUpstreamRetryHint()?.retryAfterMs ?? 0;
    return hintMs > configured ? hintMs : configured;
  }

  function ruleScopedResult(match: ProviderErrorRuleMatch) {
    const scaled = getScaledBaseCooldown(match.reason as RateLimitReasonValue, backoffLevel);
    const cooldownMs = ruleCooldownMs(match);
    return {
      shouldFallback: true,
      cooldownMs: cooldownMs ?? scaled.cooldownMs,
      baseCooldownMs: cooldownMs ?? scaled.baseCooldownMs,
      configuredCooldownMs: cooldownMs,
      newBackoffLevel: cooldownMs !== undefined ? 0 : scaled.newBackoffLevel,
      reason: match.reason,
      ruleScope: match.scope,
    };
  }
  function getScaledBaseCooldown(reason: RateLimitReasonValue, level = backoffLevel) {
    void reason;
    const baseCooldownMs =
      typeof profile?.baseCooldownMs === "number" && profile.baseCooldownMs >= 0
        ? profile.baseCooldownMs
        : COOLDOWN_MS.transientInitial;
    // #8396: cap against profile.maxCooldownMs, mirroring the model-lockout path.
    return {
      baseCooldownMs,
      cooldownMs: capScaledCooldownMs(
        getScaledCooldown(baseCooldownMs, level + 1, maxBackoffSteps),
        profile?.maxCooldownMs,
        BACKOFF_CONFIG.max
      ),
      newBackoffLevel: Math.min(level + 1, maxBackoffSteps),
    };
  }

  function buildRetryableFallback(reason: RateLimitReasonValue) {
    const upstreamRetryHint = getUpstreamRetryHint();
    if (upstreamRetryHint && upstreamRetryHint.retryAfterMs > 0) {
      return {
        shouldFallback: true,
        cooldownMs: upstreamRetryHint.retryAfterMs,
        baseCooldownMs: upstreamRetryHint.retryAfterMs,
        newBackoffLevel: 0,
        usedUpstreamRetryHint: true,
        retryHintSource: upstreamRetryHint.provenance,
        reason,
      };
    }

    const ro = rot.overrideFor(reason, rotation?.account, provider);
    if (ro) return ro;
    const scaled = getScaledBaseCooldown(reason, backoffLevel);
    return {
      shouldFallback: true,
      cooldownMs: scaled.cooldownMs,
      baseCooldownMs: scaled.baseCooldownMs,
      newBackoffLevel: scaled.newBackoffLevel,
      usedUpstreamRetryHint: false,
      reason,
    };
  }

  // CodeBuddy CN code 6004 is a frequency limit on any status but 429; its stamp is the unlock time.
  const cbFrequencyMs = codeBuddyFrequencyLimitCooldownMs(
    provider,
    status,
    errorStr,
    structuredError?.code,
    MAX_PROVIDER_COOLDOWN_MS
  );
  if (cbFrequencyMs !== null) {
    const stamped = cbFrequencyMs > 0;
    return {
      ...(stamped
        ? {
            shouldFallback: true,
            cooldownMs: cbFrequencyMs,
            baseCooldownMs: cbFrequencyMs,
            newBackoffLevel: 0,
            usedUpstreamRetryHint: true,
            retryHintSource: "body_iso_reset" as const,
            reason: RateLimitReason.RATE_LIMIT_EXCEEDED,
          }
        : buildRetryableFallback(RateLimitReason.RATE_LIMIT_EXCEEDED)),
    };
  }

  if (provider === "digitalocean") {
    if (status === 424) return buildRetryableFallback(RateLimitReason.SERVER_ERROR);
    const paused = isDigitalOceanPausedKey(provider, status, errorStr);
    if (paused || status === 429) {
      return {
        ...buildRetryableFallback(
          paused ? RateLimitReason.AUTH_ERROR : RateLimitReason.RATE_LIMIT_EXCEEDED
        ),
        ruleScope: "connection",
        skipProviderBreaker: true,
      };
    }
  }

  const m365Scope = getM365FailureScope(provider, status, errorText, structuredError);
  if (m365Scope) {
    const reason = status === 403 ? "forbidden" : RateLimitReason.RATE_LIMIT_EXCEEDED;
    // Native throttles announce their reset even when generic retry hints are disabled.
    const hint = detectRetryHint();
    const fallback = buildRetryableFallback(reason);
    return {
      ...fallback,
      ...(hint
        ? {
            cooldownMs: hint.retryAfterMs,
            baseCooldownMs: hint.retryAfterMs,
            usedUpstreamRetryHint: true,
            retryHintSource: hint.provenance,
            newBackoffLevel: 0,
          }
        : {}),
      ruleScope: m365Scope,
      skipProviderBreaker: true,
    };
  }
  const goPlanLimit = getOpencodeGoPlanLimitMatch(provider, status, headers, errorStr);
  if (goPlanLimit) return ruleScopedResult(goPlanLimit);
  // A typed account-cap 429 (OpenCode Zen / Go, Z.ai codes 1308/1310) is a spent cap, not a throttle. Order: an
  // operator rule for the error, the upstream's own retry hint, the weekly reset the body announces, then the
  // subscription-quota window. The Go plan-limit text is answered above: this branch knows neither its reset nor its scope.
  function typedAccountCapResult() {
    const operatorMatch = getOperatorErrorRuleMatch(
      provider,
      status,
      resolveRuleMatchBody(provider, structuredError ?? null, errorStr)
    );
    if (operatorMatch) return ruleScopedResult(operatorMatch);
    const hint = getUpstreamRetryHint();
    const weekly = hint ? null : buildWeeklyQuotaFallback(errorStr, undefined, provider);
    if (weekly) return weekly;
    const cooldownMs = hint?.retryAfterMs ?? SUBSCRIPTION_QUOTA_COOLDOWN_MS;
    return {
      shouldFallback: true,
      cooldownMs,
      baseCooldownMs: cooldownMs,
      newBackoffLevel: 0,
      usedUpstreamRetryHint: Boolean(hint),
      retryHintSource: hint?.provenance,
      reason: RateLimitReason.QUOTA_EXHAUSTED,
    };
  }
  if (status === HTTP_STATUS.RATE_LIMITED && isTypedAccountCap(structuredError, provider, errorStr))
    return typedAccountCapResult();
  const isRateLimitStatus = status === HTTP_STATUS.RATE_LIMITED;
  const preserveQuota429 = shouldPreserveQuotaSignals(provider, errorText);
  const shouldUseQuotaSignal = !isRateLimitStatus || preserveQuota429;

  // Check error message FIRST - specific patterns take priority over status codes
  // A retired model will fail identically on every future request — lock it for
  // a long, fixed window instead of the generic transient-error branch's short
  // backoff, which would otherwise keep re-selecting a permanently dead model
  // roughly every cooldown window, all day, hammering the provider with
  // guaranteed-to-fail requests. A 404 needs a known wording (see
  // MODEL_PERMANENTLY_UNAVAILABLE_PATTERNS); a 410 locks on status alone — any
  // wording, empty or missing text included (e.g. Ollama `was retired`).
  // `quotaResetHintMs` flows into combo.ts's per-request model-lockout as an
  // upstream-verified reset, honored in full, not clamped to the ~20min ceiling.
  if (
    status === HTTP_STATUS.GONE ||
    (status === HTTP_STATUS.NOT_FOUND && isModelPermanentlyUnavailable(errorStr))
  ) {
    const cooldownMs = 24 * 60 * 60 * 1000; // 24h
    return {
      shouldFallback: true,
      cooldownMs,
      reason: "not_found",
      quotaResetHintMs: cooldownMs,
    };
  }

  if (errorText) {
    // T06 (sub2api #1037): Permanent account deactivation — do NOT retry, mark as permanent failure.
    // A 408/429/5xx body that merely quotes a ban phrase is a transient failure, not a ban.
    if (
      status !== HTTP_STATUS.REQUEST_TIMEOUT &&
      status !== HTTP_STATUS.RATE_LIMITED &&
      status < HTTP_STATUS.SERVER_ERROR &&
      isAccountDeactivated(errorStr)
    ) {
      return {
        shouldFallback: true,
        cooldownMs: 365 * 24 * 60 * 60 * 1000, // 1 year = effectively permanent
        reason: RateLimitReason.AUTH_ERROR,
        permanent: true,
      };
    }

    // The provider's API endpoint/base_url has permanently moved — every future
    // request against the stale base_url fails identically, so lock it for a
    // long, fixed window instead of the generic transient-error branch's short
    // backoff (see ENDPOINT_PERMANENTLY_MOVED_PATTERNS).
    if (isEndpointPermanentlyMoved(errorStr)) {
      const cooldownMs = 24 * 60 * 60 * 1000; // 24h
      return {
        shouldFallback: true,
        cooldownMs,
        reason: "not_found",
        quotaResetHintMs: cooldownMs,
      };
    }

    // The account is suspended for a billing reason (unpaid invoice, spending
    // limit) that varies per provider/account name and can arrive on a status
    // checkFallbackError does not otherwise classify (e.g. Fireworks 412) —
    // treat it like a credits-exhausted account so it stops being retried
    // every few minutes until billing is fixed (see ACCOUNT_SUSPENDED_BILLING_PATTERNS).
    if (isAccountSuspendedForBilling(errorStr)) {
      return {
        shouldFallback: true,
        cooldownMs: COOLDOWN_MS.paymentRequired ?? 3600 * 1000, // 1h cooldown
        reason: RateLimitReason.QUOTA_EXHAUSTED,
        creditsExhausted: true,
      };
    }

    // #22504: explicit CodeBuddy/Tencent account restriction (11140) must halt
    // retries, sibling account rotation, and combo fallback immediately.
    if (
      shouldAbortFallbackOnCodeBuddyRestriction(provider, status, errorStr, structuredError?.code)
    ) {
      return {
        shouldFallback: false,
        cooldownMs: 0,
        reason: RateLimitReason.AUTH_ERROR,
        permanent: true,
      };
    }

    // DashScope unpaid account (400 Arrearage / 403 AccessDenied.Unpurchased): park the key as
    // credits_exhausted instead of retrying a dead key every few seconds.
    if (
      (status === HTTP_STATUS.BAD_REQUEST || status === HTTP_STATUS.FORBIDDEN) &&
      (DASHSCOPE_DEAD_ACCOUNT_RE.test(errorStr) ||
        DASHSCOPE_DEAD_ACCOUNT_RE.test(
          `${structuredError?.code ?? ""} ${structuredError?.type ?? ""}`
        ))
    ) {
      return {
        shouldFallback: true,
        cooldownMs: COOLDOWN_MS.paymentRequired ?? 3600 * 1000, // 1h cooldown
        reason: RateLimitReason.QUOTA_EXHAUSTED,
        creditsExhausted: true,
      };
    }

    // Google QuotaFailure naming a PerDay quotaId: daily exhaustion, not a throttle. Its
    // RetryInfo (~20s) would re-burn the key every rotation until the daily reset, so park
    // until then. Body-shaped (gemini/vertex/AI Studio alike); per-model providers turn
    // quotaResetHintMs into a model lockout, still bounded by the operator's cap.
    if (status === HTTP_STATUS.RATE_LIMITED && hasGoogleDailyQuotaViolation(errorStr)) {
      const cooldownMs = googleDailyQuotaCooldownMs(dailyReset);
      return {
        shouldFallback: true,
        cooldownMs,
        reason: RateLimitReason.QUOTA_EXHAUSTED,
        dailyQuotaExhausted: true,
        quotaResetHintMs: cooldownMs,
      };
    }

    // Gemini-specific check — MUST run before isCreditsExhausted/
    // isDailyQuotaExhausted/the generic text classifier below: Gemini's free-
    // tier 429 boilerplate literally says "You exceeded your current quota,
    // please check your plan and billing details" for EVERY limit type
    // (RPM/TPM/RPD alike), which collides with CREDITS_EXHAUSTED_SIGNALS'
    // `"exceeded your current quota"` entry (added for OpenAI-style terminal
    // billing errors) — that generic check would otherwise short-circuit
    // straight to QUOTA_EXHAUSTED before this Gemini-specific block ever runs
    // (#7360). Gated on provider === "gemini" so it cannot affect any other
    // provider's genuine credits-exhausted classification.
    //
    // Preference order:
    //  1. The upstream error text's own metric name (authoritative — it is
    //     Google's own signal, e.g. "...free_tier_input_token_count..." = TPM).
    //     Required because the local per-model counters below only increment
    //     on a SUCCESSFUL response; a request that gets rejected — especially
    //     the first of several concurrent requests racing to trip the same
    //     per-minute limit — never contributes to the counter, so it can read
    //     0 at the exact moment it needs to report exhaustion.
    //  2. Local per-model counters, when the text names no metric.
    if (provider === "gemini" && status === HTTP_STATUS.RATE_LIMITED && _model) {
      const metricClass = classifyGeminiQuotaMetricFromText(errorStr);
      if (metricClass === "rpd") {
        return buildRetryableFallback(RateLimitReason.QUOTA_EXHAUSTED);
      }
      if (metricClass === "rpm" || metricClass === "tpm") {
        return buildRetryableFallback(RateLimitReason.RATE_LIMIT_EXCEEDED);
      }
      if (isRpdExhausted(_model)) {
        return buildRetryableFallback(RateLimitReason.QUOTA_EXHAUSTED);
      }
      if (isRpmExhausted(_model)) {
        return buildRetryableFallback(RateLimitReason.RATE_LIMIT_EXCEEDED);
      }
      if (isTpmExhausted(_model)) {
        return buildRetryableFallback(RateLimitReason.RATE_LIMIT_EXCEEDED);
      }
    }

    // T10 (sub2api #1169) + #8247: credits/quota exhausted; per-model-quota providers stay model-scoped
    // unless the body is an account-level Open Platform empty wallet.
    if (
      shouldUseQuotaSignal &&
      isCreditQuotaTextForStatus(status, provider, errorStr, structuredError)
    ) {
      // The reset date in the body only sets the cooldown for Anthropic accounts; every other
      // provider keeps the fixed credit cooldown below (COOLDOWN_MS.paymentRequired).
      const resetHintMs = isAnthropicCreditProvider(provider)
        ? parseIsoDateTimeResetMs(errorStr, MAX_PROVIDER_COOLDOWN_MS, Date.now(), provider)
        : null;
      const recoverableUsageLimit =
        status === 400 &&
        resetHintMs !== null &&
        isAnthropicCreditProvider(provider) &&
        isAnthropicUsageLimitWithReset(errorStr);
      // A free-quota 403 locks only the model: nothing shows the quota belongs to the account.
      // Unanchored credit text stays this quota cooldown: parking needs the anchor.
      const connectionCreditExhausted =
        !recoverableUsageLimit &&
        !isFreeQuotaExhausted403(status, provider, errorStr) &&
        isCreditsExhaustedForStatus(status, provider, errorStr, structuredError) &&
        (!isPassthroughCreditScope(provider) ||
          isMoonshotAccountBalanceExhausted(errorStr) ||
          (isAnthropicCreditProvider(provider) && isAnthropicAccountCreditExhausted(errorStr)));
      return {
        shouldFallback: true,
        cooldownMs: resetHintMs ?? COOLDOWN_MS.paymentRequired ?? 3600 * 1000, // 1h cooldown unless reset date supplied
        reason: RateLimitReason.QUOTA_EXHAUSTED,
        ...(resetHintMs
          ? {
              usedUpstreamRetryHint: true,
              retryHintSource: "body_iso_reset" as const,
              quotaResetHintMs: resetHintMs,
            }
          : {}),
        // Only passthrough/aggregator + *-compatible-* keys stay model-scoped; per-model-lock
        // providers (codex, gemini, github, antigravity) keep account-level credits_exhausted,
        // except self-recovering usage limits that advertise a reset date.
        ...(connectionCreditExhausted ? { creditsExhausted: true } : {}),
      };
    }

    // Daily quota exhausted. TPD uses the node clock / header; other daily
    // quota text still uses getMsUntilTomorrow. TPD without either is not a
    // host-midnight lock — fall through to short 429.
    if (shouldUseQuotaSignal && isDailyQuotaExhausted(errorStr)) {
      if (isTpdRateLimit(errorStr)) {
        const headerResetAtMs = parseResetFromHeaders(headers);
        const tpdMs = resolveTpdCooldownMs(errorStr, {
          timezone: dailyReset?.timezone,
          hour: dailyReset?.hour,
          nowMs: dailyReset?.nowMs,
          headerResetAtMs,
        });
        if (tpdMs == null) {
          // no clock, no header — short 429, do not guess midnight
          console.warn(
            "[accountFallback] TPD 429 without node daily-reset clock or Reset header; using short cooldown",
            { provider }
          );
        } else {
          return {
            shouldFallback: true,
            // A Retry-After header wins over the node clock; clamp it like detectRetryHint does.
            cooldownMs: Math.min(tpdMs, MAX_PROVIDER_COOLDOWN_MS),
            reason: RateLimitReason.QUOTA_EXHAUSTED,
            dailyQuotaExhausted: true,
          };
        }
      } else {
        // Operator node clock first; host-midnight estimate when unconfigured.
        const tzMs = nextConfiguredResetMs(
          dailyReset?.timezone,
          dailyReset?.hour,
          dailyReset?.nowMs ?? Date.now()
        );
        const msUntilTomorrow = tzMs ?? getMsUntilTomorrow();
        // Cap at 24 hours to handle timezone edge cases
        const cooldownMs = Math.min(msUntilTomorrow, 24 * 60 * 60 * 1000);
        return {
          shouldFallback: true,
          cooldownMs,
          reason: RateLimitReason.QUOTA_EXHAUSTED,
          dailyQuotaExhausted: true,
        };
      }
    }

    // Issue #2321 (5h subscription quota) + Issue #3709 (ollama-cloud weekly
    // cap): both classifiers live in quotaTextCooldowns.ts (this file is
    // frozen at its file-size-baseline cap). The weekly check runs
    // UNCONDITIONALLY (not gated by shouldUseQuotaSignal) because it targets
    // apikey-category providers like ollama-cloud, which the oauth-only
    // shouldUseQuotaSignal gate deliberately excludes from the subscription
    // check above. On 400 none of these quota TEXT signals counts without a structured
    // code or an allow-listed provider: the message may quote the caller's own input.
    const quotaTextCounts = quotaTextSignalCountsForStatus(
      status,
      provider,
      errorStr,
      structuredError
    );
    if (
      quotaTextCounts &&
      shouldUseQuotaSignal &&
      !isCreditsExhausted(errorStr) &&
      !isDailyQuotaExhausted(errorStr)
    ) {
      const subResult = buildSubscriptionQuotaFallback(
        errorStr,
        getUpstreamRetryHint,
        parseRetryFromErrorText,
        provider,
        detectRetryHint
      );
      if (subResult) return subResult;
    }
    const weeklyResult = quotaTextCounts
      ? buildWeeklyQuotaFallback(errorStr, undefined, provider)
      : null;
    if (weeklyResult) return weeklyResult;
    // Issue #7071 (session usage cap) is the same sibling gap as #3709 above —
    // runs UNCONDITIONALLY for the same reason: apikey-category providers
    // like ollama-cloud are excluded from the oauth-only shouldUseQuotaSignal
    // gate.
    const sessionResult = quotaTextCounts
      ? (buildSessionQuotaFallback(errorStr) ?? buildRolling24hQuotaFallback(errorStr))
      : null;
    if (sessionResult) return sessionResult;

    const detectedRetryHint = detectRetryHint();
    const quotaResetHintMs =
      detectedRetryHint?.retryAfterMs ?? parseRetryFromErrorText(errorStr, provider);
    const quotaResetHintSource: RetryHintProvenance | undefined = detectedRetryHint
      ? detectedRetryHint.provenance
      : quotaResetHintMs
        ? "body"
        : undefined;
    if (
      quotaTextCounts &&
      shouldUseQuotaSignal &&
      quotaResetHintMs &&
      classifyErrorText(errorStr) === RateLimitReason.QUOTA_EXHAUSTED
    ) {
      const fallbackResult = buildRetryableFallback(RateLimitReason.QUOTA_EXHAUSTED);
      return {
        ...fallbackResult,
        quotaResetHintMs,
        retryHintSource: fallbackResult.retryHintSource ?? quotaResetHintSource,
      };
    }

    // #2929: A route-restriction 403 (e.g. Fireworks Fire Pass keys returning
    // "Fire Pass API keys are not authorized for this route." on the /models
    // endpoint) means the key is valid but lacks access to THIS route — it still
    // serves chat. It must NOT cool down the connection or be classified as an
    // auth error, otherwise a single model-listing 403 marks the key unavailable.
    if (
      status === HTTP_STATUS.FORBIDDEN &&
      errorStr.toLowerCase().includes("not authorized for this route")
    ) {
      return { shouldFallback: false, cooldownMs: 0, reason: RateLimitReason.UNKNOWN };
    }

    // #10334 — agentrouter EXCLUSIVE: consult the provider rules BEFORE the
    // apikey-FORBIDDEN early-return below, so a recognized 403 body (e.g.
    // "无权访问模型") carries the rule's declared reason/cooldown/scope instead of
    // the generic short auth cooldown. Gated on honorsRuleLockScope — for any
    // other provider this block is a no-op and the early-return stays identical.
    if (status === HTTP_STATUS.FORBIDDEN && provider && honorsRuleLockScope(provider)) {
      const forbiddenMatch = getProviderErrorRuleMatch(
        provider,
        status,
        headers,
        resolveRuleMatchBody(provider, structuredError ?? null, errorStr)
      );
      if (forbiddenMatch) return ruleScopedResult(forbiddenMatch);
    }
    // 429 reading "endpoint is unavailable" fails over to the rule-owned model cooldown.
    if (status === HTTP_STATUS.RATE_LIMITED && provider) {
      const unavailable = getOpencodeModelUnavailableMatch(provider, status, headers, errorStr);
      if (unavailable) return ruleScopedResult(unavailable);
    }

    if (
      status === HTTP_STATUS.FORBIDDEN &&
      provider &&
      getProviderCategory(provider) === "apikey" &&
      !errorStr.toLowerCase().includes("has not been used in project") &&
      !errorStr.toLowerCase().includes("hour quota") &&
      !errorStr.toLowerCase().includes("quota has been exceeded")
    ) {
      return resolveApiKeyForbiddenFallback(
        errorStr,
        buildRetryableFallback,
        RateLimitReason.AUTH_ERROR
      );
    }
  }

  // Provider rate-limit SUBCODE (iid 271, upstream PR candidate): a structured `error.code`
  // on a 429 names the KIND of limit, which the status alone cannot. Opt-in per provider
  // (RATE_LIMIT_SUBCODE_TABLE); an unregistered provider or unknown code falls through to
  // the text-based branches below untouched.
  if (isRateLimitStatus && structuredError?.code) {
    const subcode = resolveRateLimitSubcode(provider, structuredError.code);
    if (subcode) {
      const policyParams = subcode.params;
      if (subcode.policy === "concurrency-hold") {
        // Same verdict as the text-based concurrency-limit branch below, keyed on the code:
        // healthy-but-busy account → fail over now, short fixed cooldown (or the upstream's
        // own hint), backoff level untouched, no provider-breaker failure — no retry storm.
        const hint = getUpstreamRetryHint();
        const usedHint = !!hint && hint.retryAfterMs > 0;
        const cooldownMs = usedHint ? hint.retryAfterMs : policyParams.cooldownMs;
        return {
          shouldFallback: true,
          cooldownMs,
          baseCooldownMs: cooldownMs,
          ...(usedHint ? { usedUpstreamRetryHint: true, retryHintSource: hint.provenance } : {}),
          reason: CONCURRENCY_LIMITED_REASON,
          skipProviderBreaker: true,
          rateLimitClass: subcode.class,
          rateLimitPolicy: subcode.policy,
          concurrencyScale: policyParams.concurrencyScale,
        };
      }
      if (subcode.policy === "halt-alert") {
        // Spend cap reached: the account will keep refusing until the operator acts, so park
        // it as credits-exhausted (no in-request retries, no re-selection for a day) and flag
        // the caller to alert.
        return {
          shouldFallback: true,
          cooldownMs: policyParams.cooldownMs,
          baseCooldownMs: policyParams.cooldownMs,
          usedUpstreamRetryHint: false,
          reason: RateLimitReason.QUOTA_EXHAUSTED,
          creditsExhausted: true,
          skipProviderBreaker: true,
          haltRetry: true,
          rateLimitClass: subcode.class,
          rateLimitPolicy: subcode.policy,
        };
      }
      // backoff-slow / backoff-long: the generic retryable fallback (upstream hint stays
      // authoritative, rotation override honoured), with a slower ladder when no hint exists.
      const retryable = buildRetryableFallback(RateLimitReason.RATE_LIMIT_EXCEEDED);
      if (retryable.usedUpstreamRetryHint) {
        return {
          ...retryable,
          rateLimitClass: subcode.class,
          rateLimitPolicy: subcode.policy,
        };
      }
      return {
        ...retryable,
        cooldownMs: retryable.cooldownMs * policyParams.cooldownMultiplier,
        baseCooldownMs:
          (retryable.baseCooldownMs ?? retryable.cooldownMs) * policyParams.cooldownMultiplier,
        skipProviderBreaker: policyParams.skipProviderBreaker,
        rateLimitClass: subcode.class,
        rateLimitPolicy: subcode.policy,
        concurrencyScale: policyParams.concurrencyScale,
      };
    }
  }

  // Concurrency-limit 429: healthy-but-busy account — fail over without backoff.
  const concurrencyFallback = buildConcurrencyLimitFallback(
    status,
    errorStr,
    isKimiCoding(provider) ? detectRetryHint : getUpstreamRetryHint
  );
  if (concurrencyFallback) return concurrencyFallback;

  const configuredRule =
    isRateLimitStatus && !preserveQuota429
      ? matchErrorRuleByStatus(status)
      : findMatchingErrorRule(status, errorStr);
  if (configuredRule) {
    if (configuredRule.backoff) {
      // Provider-specific rules in `providerRuleRegistry` are MORE SPECIFIC
      // than the configured (global) rule, so we check them first. If a
      // provider rule matches, it overrides the configured rule's reason
      // (e.g. Opencode's `x-ratelimit-remaining-requests: 0` overrides
      // 429 → RATE_LIMIT_EXCEEDED). We do NOT call the full `classifyError`
      // here because its global status fallback would otherwise override
      // specific configured reasons (e.g. 503 → SERVER_ERROR would be
      // shadowed by 503 → MODEL_CAPACITY).
      const providerMatch = provider
        ? getProviderErrorRuleMatch(
            provider,
            status,
            headers,
            resolveRuleMatchBody(provider, structuredError ?? null, errorStr)
          )
        : null;
      const reason = providerMatch
        ? providerMatch.reason
        : (configuredRule.reason ?? RateLimitReason.UNKNOWN);
      // Fix C: thread `providerMatch.cooldownMs` through so a configured rule
      // like the "Monthly usage limit reached. Resets in N days." matcher can
      // declare an explicit cooldown (e.g. 13 days) and have it win over the
      // scaled backoff default returned by `buildRetryableFallback`. Without
      // this, the rule's reason is used but its cooldownMs is silently
      // dropped — which is exactly the user-visible bug where a 13-day
      // upstream quota reset was being treated as ~60s.
      const matchCooldownMs = ruleCooldownMs(providerMatch);
      const providerCooldownMs =
        matchCooldownMs !== undefined && matchCooldownMs > 0 ? matchCooldownMs : undefined;
      const ruleScope =
        providerMatch && honorsRuleLockScope(provider) ? providerMatch.scope : undefined;
      const fallback = buildRetryableFallback(reason);
      if (providerCooldownMs !== undefined) {
        return {
          ...fallback,
          cooldownMs: providerCooldownMs,
          baseCooldownMs: providerCooldownMs,
          configuredCooldownMs: providerCooldownMs,
          ruleScope,
        };
      }
      return { ...fallback, ruleScope };
    }
    // #6842: non-backoff configured rules (e.g. status_402) previously never
    // consulted providerRuleRegistry, so a provider-specific rule (like
    // OpenRouter's credit-exhausted 402 lock) could never override the
    // generic zero-cooldown default. Mirror the backoff branch above so
    // provider rules win on cooldown/reason regardless of `backoff`.
    const providerMatch = provider
      ? getProviderErrorRuleMatch(
          provider,
          status,
          headers,
          resolveRuleMatchBody(provider, structuredError ?? null, errorStr)
        )
      : null;
    // #13609 (opt-in): a bare Mistral 401 is not proof of a dead key — back off
    // instead; resolveTerminalConnectionStatus bounds how often (ambiguousAuth).
    if (
      status === HTTP_STATUS.UNAUTHORIZED &&
      !providerMatch &&
      isMistralAmbiguous401(provider, errorStr) &&
      isRegisteredFeatureFlagEnabled("MISTRAL_AMBIGUOUS_401_SOFT_LOCKOUT")
    ) {
      return { ...buildRetryableFallback(RateLimitReason.UNKNOWN), ambiguousAuth: true };
    }
    const cooldownMs = ruleCooldownMs(providerMatch) ?? configuredRule.cooldownMs ?? 0;
    const ruleScope =
      providerMatch && honorsRuleLockScope(provider) ? providerMatch.scope : undefined;
    return {
      shouldFallback: true,
      cooldownMs,
      baseCooldownMs: cooldownMs,
      configuredCooldownMs: cooldownMs,
      reason: providerMatch?.reason ?? configuredRule.reason ?? RateLimitReason.UNKNOWN,
      ruleScope,
    };
  }

  if (status === HTTP_STATUS.NOT_ACCEPTABLE || retryableStatuses.has(status)) {
    // 413 PAYLOAD_TOO_LARGE (TPM rate limits) should trigger fallback
    if (status === HTTP_STATUS.PAYLOAD_TOO_LARGE) {
      return buildRetryableFallback(RateLimitReason.MODEL_CAPACITY);
    }
    return buildRetryableFallback(RateLimitReason.SERVER_ERROR);
  }

  // 432 -- plan limit reached (e.g. Tavily, Context7, and search upstreams)
  if (status === HTTP_STATUS.PLAN_LIMIT_EXCEEDED) {
    const subResult = buildSubscriptionQuotaFallback(
      errorStr,
      getUpstreamRetryHint,
      parseRetryFromErrorText,
      provider,
      detectRetryHint
    );
    if (subResult) return subResult;
    const cooldownMs = getUpstreamRetryHint()?.retryAfterMs ?? SUBSCRIPTION_QUOTA_COOLDOWN_MS;
    return {
      shouldFallback: true,
      cooldownMs,
      baseCooldownMs: cooldownMs,
      reason: RateLimitReason.QUOTA_EXHAUSTED,
    };
  }

  // 400/422 — context overflow / malformed or rejected request shape / model access denied
  if (status === HTTP_STATUS.BAD_REQUEST || status === HTTP_STATUS.UNPROCESSABLE_ENTITY) {
    // xAI / Gemini bad key: the 400 is an auth failure, handled like a 401 (rotate, no cooldown).
    // It is read from the upstream error's fields; errorStr counts only when it is that body as JSON.
    if (isBadKey400(provider, status, structuredError?.upstreamBody, errorStr)) {
      return { shouldFallback: true, cooldownMs: 0, reason: RateLimitReason.AUTH_ERROR };
    }
    const modelUnavailable = getOpencodeModelUnavailableMatch(provider, status, headers, errorStr);
    if (modelUnavailable) return ruleScopedResult(modelUnavailable);
    const codebuddyBlocked = getCodeBuddyBadRequestMatch(
      provider,
      status,
      headers,
      errorStr,
      structuredError?.code
    );
    if (codebuddyBlocked) return ruleScopedResult(codebuddyBlocked);
    // Check structured error codes first (more reliable, no false positives)
    // OpenAI:  error.code === "model_not_found"
    // Anthropic: error.type === "not_found_error" / "permission_error"
    const structuredCode =
      typeof structuredError?.code === "string" ? structuredError.code.toLowerCase() : "";
    const structuredType =
      typeof structuredError?.type === "string" ? structuredError.type.toLowerCase() : "";
    // A clear bad-credential error must never be reclassified as model-access
    // (which would silently exhaust every combo target). Structured detection
    // below still catches genuine model_not_found / not_found_error codes.
    const looksLikeAuthCredentialError = AUTH_CREDENTIAL_ERROR_PATTERNS.some((p) =>
      p.test(errorStr)
    );
    const matchesModelAccessPattern =
      !looksLikeAuthCredentialError &&
      !isAssistantPrefillUnsupportedError(errorStr) &&
      MODEL_ACCESS_DENIED_PATTERNS.some((p) => p.test(errorStr));

    const isModelAccessDeniedStructured =
      !!structuredError &&
      (MODEL_ACCESS_DENIED_CODES.has(structuredCode) ||
        MODEL_ACCESS_DENIED_TYPES.has(structuredType) ||
        // Ambiguous types (e.g. Anthropic permission_error) only count as a model
        // access denial when the message text confirms it is about the model.
        (MODEL_ACCESS_AMBIGUOUS_TYPES.has(structuredType) && matchesModelAccessPattern));

    const isOverflow = isContextOverflowText(errorStr);
    const isMalformed = MALFORMED_REQUEST_PATTERNS.some((p) => p.test(errorStr));
    const isParamValidation = PARAM_VALIDATION_PATTERNS.some((p) => p.test(errorStr));
    const isModelAccessDenied = isModelAccessDeniedStructured || matchesModelAccessPattern;
    const isNimDegraded = isNimFunctionDegraded(errorStr);
    if (isOverflow || isMalformed || isParamValidation || isModelAccessDenied || isNimDegraded) {
      return {
        shouldFallback: true,
        cooldownMs: 0,
        reason: RateLimitReason.MODEL_CAPACITY,
      };
    }

    // Some providers (e.g. MiMoCode) signal throttling with a non-standard 400 whose
    // body carries rate-limit semantics ("Detected high-frequency non-compliant
    // requests from you.") instead of a 429. Detected here (AFTER malformed/overflow
    // detection above, so a genuinely malformed 400 still wins and keeps its #2101
    // zero-cooldown MODEL_CAPACITY classification), it is fallback-worthy at
    // connection-cooldown scope so combo can fail over to another target (#4976).
    if (RATE_LIMIT_TEXT_PATTERNS.some((p) => p.test(errorStr))) {
      return buildRetryableFallback(RateLimitReason.RATE_LIMIT_EXCEEDED);
    }

    // Generic 400 is not account-fallback-worthy. Combo routing may still try a
    // different provider/model because combo fallback is target-level orchestration.
    return { shouldFallback: false, cooldownMs: 0, reason: RateLimitReason.UNKNOWN };
  }

  // All other errors - fallback with transient cooldown
  return {
    shouldFallback: true,
    cooldownMs: profile?.baseCooldownMs ?? COOLDOWN_MS.transient,
    baseCooldownMs: profile?.baseCooldownMs ?? COOLDOWN_MS.transient,
    reason: RateLimitReason.UNKNOWN,
  };
}

// ─── Account State Management ───────────────────────────────────────────────

/**
 * Normalize a stored cooldown timestamp to epoch milliseconds.
 *
 * `rate_limited_until` is a TEXT column, but some write paths persist a raw
 * epoch NUMBER (e.g. `setConnectionRateLimitUntil` on the Antigravity full-quota
 * path). SQLite TEXT affinity coerces it to a numeric string like
 * "1781696905131.0", which `new Date(...)` cannot parse (→ NaN). Accept numeric
 * epoch strings/numbers as well as ISO strings and Date objects (#3954).
 */
export function cooldownUntilMs(value: string | number | Date | null | undefined): number {
  if (value === null || value === undefined || value === "") return NaN;
  if (value instanceof Date) return value.getTime();
  if (typeof value === "number") return value;
  const raw = value.trim();
  if (COOLDOWN_NUMERIC_RE.test(raw)) return Number(raw);
  return new Date(raw).getTime();
}

/**
 * Check if account is currently unavailable (cooldown not expired)
 */
export function isAccountUnavailable(unavailableUntil: string | Date | null | undefined): boolean {
  if (!unavailableUntil) return false;
  const ms = cooldownUntilMs(unavailableUntil);
  return Number.isFinite(ms) && ms > Date.now();
}

/**
 * Calculate unavailable until timestamp
 */
export function getUnavailableUntil(cooldownMs: number): string {
  return new Date(Date.now() + cooldownMs).toISOString();
}

/**
 * Get the earliest rateLimitedUntil from a list of accounts
 */
export function getEarliestRateLimitedUntil(
  accounts: Array<{ rateLimitedUntil?: string | null }>
): string | null {
  let earliest: number | null = null;
  const now = Date.now();
  for (const acc of accounts) {
    if (!acc.rateLimitedUntil) continue;
    const until = cooldownUntilMs(acc.rateLimitedUntil);
    if (!Number.isFinite(until) || until <= now) continue;
    if (!earliest || until < earliest) earliest = until;
  }
  if (!earliest) return null;
  return new Date(earliest).toISOString();
}

/**
 * Format rateLimitedUntil to human-readable "reset after Xm Ys"
 */
export function formatRetryAfter(
  rateLimitedUntil: string | number | Date | null | undefined
): string {
  if (!rateLimitedUntil) return "";
  const diffMs = cooldownUntilMs(rateLimitedUntil) - Date.now();
  if (!Number.isFinite(diffMs)) return "";
  if (diffMs <= 0) return "reset after 0s";
  const totalSec = Math.ceil(diffMs / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const parts: string[] = [];
  if (h > 0) parts.push(`${h}h`);
  if (m > 0) parts.push(`${m}m`);
  if (s > 0 || parts.length === 0) parts.push(`${s}s`);
  return `reset after ${parts.join(" ")}`;
}

/**
 * Filter available accounts (not in cooldown)
 */
export function filterAvailableAccounts<T extends AccountState>(
  accounts: T[],
  excludeId: string | null = null
): T[] {
  const now = Date.now();
  return accounts.filter((acc) => {
    if (excludeId && acc.id === excludeId) return false;
    if (acc.status === "banned" || acc.status === "expired" || acc.status === "credits_exhausted") {
      return false;
    }
    if (acc.rateLimitedUntil) {
      const until = cooldownUntilMs(acc.rateLimitedUntil);
      if (Number.isFinite(until) && until > now) return false;
    }
    return true;
  });
}

/**
 * Reset account state when request succeeds
 */
export function resetAccountState<T extends AccountState | null | undefined>(
  account: T
): T | AccountState {
  if (!account) return account;
  // Persist the cooldown clear so a successfully-retried connection is no longer
  // marked as rate-limited in `provider_connections.rate_limited_until`. Mirrors
  // Fix A: the in-memory AccountState and the DB row must agree so the cascade
  // survives the request boundary and `clearStaleCrashCooldowns` doesn't have
  // to rediscover what we already know is healthy.
  // Best-effort: a DB write failure must not crash the request path.
  const connId = (account as AccountState | null | undefined)?.id;
  if (typeof connId === "string" && connId.length > 0) {
    try {
      setConnectionRateLimitUntil(connId, null);
    } catch {
      // ignore — best effort
    }
  }
  return {
    ...account,
    rateLimitedUntil: null,
    backoffLevel: 0,
    lastError: null,
    status: "active",
  };
}

/**
 * Apply error state to account
 */
export function applyErrorState<T extends AccountState | null | undefined>(
  account: T,
  status: number,
  errText: string | null,
  prov: string | null = null
): T | AccountState {
  if (!account) return account;

  const lvl = account.backoffLevel || 0;
  const fallbackDecision = checkFallbackError(status, errText, lvl, null, prov, null, null, null, {
    account,
  });
  const { cooldownMs, reason } = fallbackDecision;
  const newBackoffLevel =
    "newBackoffLevel" in fallbackDecision ? fallbackDecision.newBackoffLevel : undefined;

  // Cooldown may be overridden by a configured provider rule (see
  // `accountFallback.ts:1511-1540` provider-match branch + the
  // `providerMatch.cooldownMs` thread-through added by Fix C). When the
  // configured rule sets an explicit cooldownMs, it wins over the scaled
  // backoff default that `checkFallbackError` returned.
  const configuredCooldownMs =
    "configuredCooldownMs" in fallbackDecision
      ? (fallbackDecision as { configuredCooldownMs?: number }).configuredCooldownMs
      : undefined;
  const effectiveCooldownMs =
    typeof configuredCooldownMs === "number" && configuredCooldownMs > 0
      ? configuredCooldownMs
      : cooldownMs;

  const nextState: T | AccountState = {
    ...account,
    rateLimitedUntil: effectiveCooldownMs > 0 ? getUnavailableUntil(effectiveCooldownMs) : null,
    backoffLevel: newBackoffLevel ?? lvl,
    lastError: { status, message: errText, timestamp: new Date().toISOString(), reason },
    status: "error",
  };

  // Persist the cooldown to `provider_connections.rate_limited_until` so the
  // cascade survives the request boundary. Before Fix A the cooldown only
  // lived in the in-memory AccountState object returned here, which was
  // discarded the moment the request ended — the same exhausted key was
  // re-picked on the very next request.
  // Best-effort try/catch mirrors `open-sse/executors/antigravity.ts:343`
  // (`markConnectionQuotaExhausted`) so a DB failure can never crash the
  // chat path. See issue #1 (per-account 429 cascade not persisting).
  const connId = (account as AccountState | null | undefined)?.id;
  if (
    typeof connId === "string" &&
    connId.length > 0 &&
    effectiveCooldownMs > 0 &&
    nextState.rateLimitedUntil &&
    !isAntigravityQuotaProvider(prov)
  ) {
    try {
      const untilMs = cooldownUntilMs(nextState.rateLimitedUntil);
      if (Number.isFinite(untilMs) && untilMs > Date.now()) {
        setConnectionRateLimitUntil(connId, untilMs);
      }
    } catch {
      // ignore — best effort
    }
  }

  return nextState;
}

export { isAccountSemaphoreFull } from "./accountSemaphore.ts";

/**
 * Get account health score (0-100) for P2C selection (Phase 9)
 * @param {object} account
 * @returns {number} score 0 = unhealthy, 100 = perfectly healthy
 */
export function getAccountHealth(
  account: AccountState | null | undefined,
  model?: unknown
): number {
  if (!account) return 0;
  let score = 100;
  score -= (account.backoffLevel || 0) * 10;
  if (account.lastError) score -= 20;
  if (account.rateLimitedUntil && isAccountUnavailable(account.rateLimitedUntil)) score -= 30;
  return Math.max(0, score);
}
