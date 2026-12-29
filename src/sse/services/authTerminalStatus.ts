export { isPassiveCodex } from "@omniroute/open-sse/services/tokenRefresh/passiveCodex.ts";
import { PROVIDER_ERROR_TYPES } from "@omniroute/open-sse/services/errorClassifier.ts";
import { isCreditsExhaustedForStatus } from "@omniroute/open-sse/services/accountFallback/creditsExhaustedForStatus.ts";
import { isFreeQuotaExhausted403 } from "@omniroute/open-sse/services/accountFallback/creditExhaustionSignals.ts";
import {
  isAnthropicCreditProvider,
  isAnthropicUsageLimitWithReset,
} from "@omniroute/open-sse/services/accountFallback/anthropicAccountCredit.ts";
import { parseIsoDateTimeResetMs } from "@omniroute/open-sse/services/quotaResetParsing.ts";
import { takeMistralAmbiguous401SoftStrike } from "@omniroute/open-sse/services/accountFallback/mistralAmbiguousAuth.ts";
import { resolveProviderId, WEB_COOKIE_PROVIDERS } from "@/shared/constants/providers";

// #8200: cookie-auth providers (perplexity-web, grok-web, ...) use a rotating browser
// session, not a static API key — a 401 means "session needs a refresh", not "dead".
export function isRecoverableCookieAuth401(
  provider: string | null,
  providerErrorType: string | null
): boolean {
  return (
    providerErrorType !== PROVIDER_ERROR_TYPES.ACCOUNT_DEACTIVATED &&
    provider != null &&
    resolveProviderId(provider) in WEB_COOKIE_PROVIDERS
  );
}
// #12242 (402 variant of #3027): a bare 402 on a passthrough/gateway
// provider that multiplexes many models behind one credential
// (kilo-gateway, ollama-cloud, etc.) is a PER-MODEL billing signal, not
// proof the credential itself is dead — free models on the same connection
// remain perfectly usable. Only terminalize the whole connection for a 402
// when the provider is NOT a per-model-quota provider; the caller lets it
// fall through to the per-model lockout branch instead.
// `result.creditsExhausted` is a provider's own explicit classification
// (independent of HTTP status) and stays unconditionally terminal — it is
// not scoped by this check.
export function isConnectionWideCreditsExhausted(
  status: number,
  result: { permanent?: boolean; creditsExhausted?: boolean },
  isPerModelQuotaProvider: boolean
): boolean {
  return result.creditsExhausted || (status === 402 && !isPerModelQuotaProvider);
}

const RECOVERABLE_RESET_CAP_MS = 30 * 24 * 60 * 60 * 1000;

function hasRecoverableUsageLimitCooldown(
  status: number,
  result: { retryHintSource?: string; quotaResetHintMs?: number },
  errorText: string,
  provider: string | null
): boolean {
  if (status !== 400 || !isAnthropicCreditProvider(provider)) return false;
  if (!isAnthropicUsageLimitWithReset(errorText)) return false;
  if (typeof result.quotaResetHintMs === "number" && result.quotaResetHintMs > 0) return true;
  return (
    parseIsoDateTimeResetMs(errorText, RECOVERABLE_RESET_CAP_MS, Date.now(), provider) !== null
  );
}

/** Credits-depleted bodies park; renewing billing-cycle quota does not. */
export function shouldParkCreditsExhausted(
  status: number,
  result: {
    permanent?: boolean;
    creditsExhausted?: boolean;
    retryHintSource?: string;
    quotaResetHintMs?: number;
  },
  isPerModelQuotaProvider: boolean,
  errorText: string,
  provider: string | null = null
): boolean {
  if (hasRecoverableUsageLimitCooldown(status, result, errorText, provider)) {
    return false;
  }
  // A free-quota 403 never parks the connection: the quota is not shown to be the account's.
  if (isFreeQuotaExhausted403(status, provider, errorText)) return false;
  return (
    isConnectionWideCreditsExhausted(status, result, isPerModelQuotaProvider) ||
    (!isPerModelQuotaProvider && isCreditsExhaustedForStatus(status, provider, errorText))
  );
}

function isNonTerminalProviderError(providerErrorType: string | null): boolean {
  return (
    providerErrorType === PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR ||
    providerErrorType === PROVIDER_ERROR_TYPES.GEO_BLOCKED ||
    providerErrorType === PROVIDER_ERROR_TYPES.OAUTH_INVALID_TOKEN ||
    // #1010: Cloudflare fingerprint rejection is the CDN refusing the CLIENT's
    // signature, not the account's credentials — never a terminal account state.
    providerErrorType === PROVIDER_ERROR_TYPES.FINGERPRINT_REJECTION ||
    // Anthropic OAuth 403 "Request not allowed" refuses ONE request; the token
    // keeps serving the next one — never a terminal account state.
    providerErrorType === PROVIDER_ERROR_TYPES.REQUEST_REJECTED ||
    // A provider safety stop refuses one request's content; the account is healthy.
    providerErrorType === PROVIDER_ERROR_TYPES.PROVIDER_SAFETY_REFUSAL ||
    // A model the account is not entitled to is a MODEL fact, never a credential
    // fact. Aggregator gateways answer 401 (not 404) for it — classifyProviderError
    // already detects that phrasing and yields MODEL_NOT_FOUND (#7268) — but the
    // bare `status === 401` in isExpiredAuthFailure() then parked the whole
    // connection as `expired`, taking every OTHER model on the same valid
    // credential down with it and pushing traffic onto an exhausted anonymous
    // lane (measured: OpenCode Go, "Model grok-4.6 is not supported for format
    // oa-compat", 401 → testStatus=expired while lastErrorType was already
    // model_not_found). The semantic class is the trusted signal; the raw status
    // is only fallback evidence.
    providerErrorType === PROVIDER_ERROR_TYPES.MODEL_NOT_FOUND
  );
}

function isExpiredAuthFailure(
  status: number,
  providerErrorType: string | null,
  provider: string | null
): boolean {
  return (
    (providerErrorType === PROVIDER_ERROR_TYPES.ACCOUNT_DEACTIVATED ||
      providerErrorType === PROVIDER_ERROR_TYPES.UNAUTHORIZED ||
      status === 401) &&
    !isRecoverableCookieAuth401(provider, providerErrorType)
  );
}

export function resolveTerminalConnectionStatus(
  status: number,
  result: {
    permanent?: boolean;
    creditsExhausted?: boolean;
    ambiguousAuth?: boolean;
    retryHintSource?: string;
    quotaResetHintMs?: number;
  },
  providerErrorType: string | null = null,
  provider: string | null = null,
  isPerModelQuotaProvider = false,
  errorText: string = "",
  connectionId: string | null = null
): string | null {
  if (shouldParkCreditsExhausted(status, result, isPerModelQuotaProvider, errorText, provider)) {
    return "credits_exhausted";
  }
  if (isNonTerminalProviderError(providerErrorType)) {
    return null;
  }
  if (result.permanent || providerErrorType === PROVIDER_ERROR_TYPES.FORBIDDEN) {
    return "banned";
  }
  if (isExpiredAuthFailure(status, providerErrorType, provider)) {
    // #13609: checkFallbackError only sets ambiguousAuth for a bare Mistral 401
    // with MISTRAL_AMBIGUOUS_401_SOFT_LOCKOUT on. Bounded per connection: past
    // the strike limit the connection parks as expired like any other 401.
    if (status === 401 && result.ambiguousAuth && connectionId) {
      if (takeMistralAmbiguous401SoftStrike(connectionId)) return null;
    }
    return "expired";
  }
  return null;
}
