export { isPassiveCodex } from "@omniroute/open-sse/services/tokenRefresh/passiveCodex.ts";
import { PROVIDER_ERROR_TYPES } from "@omniroute/open-sse/services/errorClassifier.ts";
import { isCreditsExhaustedForStatus } from "@omniroute/open-sse/services/accountFallback/creditsExhaustedForStatus.ts";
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

/** Credits-depleted bodies park; renewing billing-cycle quota does not. */
export function shouldParkCreditsExhausted(
  status: number,
  result: { permanent?: boolean; creditsExhausted?: boolean },
  isPerModelQuotaProvider: boolean,
  errorText: string,
  provider: string | null = null
): boolean {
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
    // #22095: an organization policy/billing block is not an account ban; the same
    // credential serves again once the organization clears it.
    providerErrorType === PROVIDER_ERROR_TYPES.ORGANIZATION_POLICY_BLOCK ||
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

/**
 * #22095: Anthropic OAuth answers a 403 with
 * "OAuth authentication is currently not allowed for this organization." for an
 * organization-level policy/billing block. The credential itself is valid — the reporter's
 * connection served again after the payment/plan issue cleared, with no re-login and no
 * credential change — so parking it as `banned` for a year hides the real cause and takes a
 * usable account out of rotation. Keep the connection recoverable; the row's `lastError`
 * still carries the upstream wording for the operator.
 */
function isOrganizationPolicyBlock(errorText: string): boolean {
  return /\bnot allowed for this organization\b/i.test(String(errorText || ""));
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
  result: { permanent?: boolean; creditsExhausted?: boolean; ambiguousAuth?: boolean },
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
  // #22095: an organization-policy 403 is not a ban; see isOrganizationPolicyBlock().
  if (status === 403 && isOrganizationPolicyBlock(errorText)) {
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
