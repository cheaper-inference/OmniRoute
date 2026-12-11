import {
  isAnthropicCompatibleProvider,
  isOpenAICompatibleProvider,
  USAGE_SUPPORTED_PROVIDERS,
} from "@/shared/constants/providers";
import { hasUsableAgyAccountHome } from "@omniroute/open-sse/services/agyTransport.ts";
import { isMoonshotOpenPlatformConnection } from "@omniroute/open-sse/services/usage/moonshotOpenPlatform.ts";
import { isSensenovaQuotaConnection } from "@omniroute/open-sse/services/usage/sensenovaTokenPlan.ts";

export interface ProviderQuotaVisibilityConnection {
  quotaVisible?: boolean;
  provider?: string;
  providerSpecificData?: unknown;
}

export function isProviderQuotaVisible(connection: ProviderQuotaVisibilityConnection): boolean {
  return connection.quotaVisible !== false;
}

export function supportsProviderQuota(
  providerId: string,
  connection?: { provider?: string; providerSpecificData?: unknown }
): boolean {
  if (providerId === "agy-acp") {
    return hasUsableAgyAccountHome({
      provider: providerId,
      providerSpecificData: connection?.providerSpecificData,
    });
  }
  if (USAGE_SUPPORTED_PROVIDERS.includes(providerId)) return true;
  // `openai-compatible-*` ids are minted per connection, so they can never be
  // members of a static list. Such a connection supports quota exactly when it
  // declares where its quota lives (#13616) — the capability is a property of
  // the connection, not of the provider id.
  if (hasCompatibleQuotaEndpoint(providerId, connection?.providerSpecificData)) return true;
  // SenseNova's allowance is read from the console session, not from a
  // caller-declared endpoint, so it carries no quotaEndpoint to match above.
  if (
    isSensenovaQuotaConnection({
      provider: providerId,
      providerSpecificData: connection?.providerSpecificData,
    })
  ) {
    return true;
  }
  return isMoonshotOpenPlatformConnection({
    provider: providerId,
    providerSpecificData: connection?.providerSpecificData,
  });
}

/**
 * True for an `openai-compatible-*` or `anthropic-compatible-*` connection carrying a
 * usable `providerSpecificData.quotaEndpoint`: a non-empty `url` and at least one
 * entry in `quotas`. Both halves are required — an endpoint with no mapping
 * can be fetched but never produces a quota, so treating it as supported would
 * put a permanently empty card in Provider Limits.
 */
export function hasCompatibleQuotaEndpoint(
  providerId: string,
  providerSpecificData: unknown
): boolean {
  if (!isOpenAICompatibleProvider(providerId) && !isAnthropicCompatibleProvider(providerId)) {
    return false;
  }
  const psd = providerSpecificData as { quotaEndpoint?: unknown } | null | undefined;
  const endpoint = psd?.quotaEndpoint as
    { url?: unknown; quotas?: Record<string, unknown> } | null | undefined;
  if (!endpoint || typeof endpoint.url !== "string" || endpoint.url.length === 0) return false;
  return !!endpoint.quotas && Object.keys(endpoint.quotas).length > 0;
}
