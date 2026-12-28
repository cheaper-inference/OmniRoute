/**
 * usage/codex.ts — Codex (OpenAI / ChatGPT backend) usage fetcher.
 *
 * Extracted from services/usage.ts (god-file decomposition): the Codex family — the ChatGPT
 * backend usage-API config and the getCodexUsage fetcher that reads the persisted workspace
 * binding and shapes quotas via buildCodexUsageQuotas. Depends only on the scalar leaf +
 * codexUsageQuotas — no host coupling — so it lives as a co-located provider leaf. usage.ts
 * imports getCodexUsage (dispatcher). Behavior-preserving move.
 */

import {
  buildCodexUsageQuotas,
  codexUsageWindowsComplete,
  findCodexSparkRateLimit,
} from "../codexUsageQuotas.ts";
import { isCodexLimitReached } from "../codexQuotaSignals.ts";
import { fetchWithConnectionProxy } from "../connectionProxyFetch.ts";
import { throttleQuotaFetch } from "../quotaFetchThrottle.ts";
import { getCodexBackendIdentityHeaders } from "../../config/codexClient.ts";
import { getFieldValue } from "./scalars.ts";
import { codexCredentialBindingMismatch } from "./codexCredentialBinding.ts";
import {
  applyCodexAccountHeaders,
  CODEX_PAT_REPLACEMENT_MESSAGE,
  isCodexPatCredentials,
} from "../codexAccountHeaders.ts";

// Codex (OpenAI) API config
const CODEX_CONFIG = {
  usageUrl: "https://chatgpt.com/backend-api/wham/usage",
};

type CodexUsageFetch = (input: string, init: RequestInit) => Promise<Response>;
let codexUsageFetch: CodexUsageFetch = (input, init) => fetch(input, init);

/** Test-only: replace the usage request. Pass null to restore global fetch. */
export function setCodexUsageFetchForTests(fetchImpl: CodexUsageFetch | null): void {
  codexUsageFetch = fetchImpl ?? ((input, init) => fetch(input, init));
}

/**
 * Codex (OpenAI) Usage - Fetch from ChatGPT backend API
 * IMPORTANT: Uses persisted workspaceId from OAuth to ensure correct workspace binding.
 * No fallback to other workspaces - strict binding to user's selected workspace.
 */
/**
 * Marks the reading complete when the payload lists every window the plan has. The adapter
 * alone knows the wire format: see isCompleteUsageReading.
 */
function completenessAttestation(data: unknown): { quotasComplete?: true } {
  return codexUsageWindowsComplete(data) ? { quotasComplete: true } : {};
}

/** 401/403 from the usage API: a personal access token must be replaced, OAuth re-authenticated. */
function codexAuthFailureMessage(
  providerSpecificData: Record<string, unknown> | undefined
): string {
  return isCodexPatCredentials({ providerSpecificData })
    ? CODEX_PAT_REPLACEMENT_MESSAGE
    : "Codex token expired or access denied. Please re-authenticate the connection.";
}

export async function getCodexUsage(
  accessToken?: string,
  providerSpecificData: Record<string, unknown> = {},
  connectionId?: string
) {
  // Keep credential preflight outside the quota fetcher: existing quota
  // handling has a strict complexity ratchet and must not grow a new branch.
  const mismatch = codexCredentialBindingMismatch(accessToken, providerSpecificData);
  if (mismatch) {
    return {
      message: "Codex OAuth token identity does not match this connection; re-authenticate it.",
    };
  }
  return fetchCodexUsageUnchecked(accessToken, providerSpecificData, connectionId);
}

async function fetchCodexUsageUnchecked(
  accessToken?: string,
  providerSpecificData: Record<string, unknown> = {},
  connectionId?: string
) {
  try {
    // Use persisted workspace ID from OAuth - NO FALLBACK
    const accountId =
      typeof providerSpecificData.workspaceId === "string"
        ? providerSpecificData.workspaceId
        : null;

    const headers: Record<string, string> = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      // Same UA/version identity chain as Codex inference (sub2api v0.1.178
      // unified-outbound-identity): usage probes must not show up upstream as
      // an anonymous half-identity next to the converged inference traffic.
      ...getCodexBackendIdentityHeaders(),
    };
    if (accountId) {
      headers["chatgpt-account-id"] = accountId;
    }
    applyCodexAccountHeaders(headers, providerSpecificData);

    // The 20 s bound starts when the request is dispatched, after the quota throttle
    // gate, so a queued read is not aborted before it is sent.
    const fetchUsage: CodexUsageFetch = (input, init) =>
      codexUsageFetch(input, { ...init, signal: AbortSignal.timeout(20_000) });
    let response: Response | null;
    if (connectionId) {
      // Keep the gate immediately adjacent to the network boundary, after proxy
      // resolution. The helper also invalidates a gated task when proxy
      // fast-fail settles first, so a reported failure cannot dispatch later.
      response = await fetchWithConnectionProxy(
        connectionId,
        CODEX_CONFIG.usageUrl,
        {
          method: "GET",
          headers,
        },
        { fetchFn: fetchUsage, beforeFetch: throttleQuotaFetch }
      );
    } else {
      await throttleQuotaFetch();
      response = await fetchUsage(CODEX_CONFIG.usageUrl, {
        method: "GET",
        headers,
      });
    }
    if (!response) {
      throw new Error("Codex API error: proxied request failed");
    }

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        return { message: codexAuthFailureMessage(providerSpecificData) };
      }
      throw new Error(`Codex API error: ${response.status}`);
    }

    const data = await response.json();

    const { rateLimit, quotas, bankedResetCredits, rateLimitReachedType, paidCredits } =
      buildCodexUsageQuotas(data);
    const sparkLimitReached = getFieldValue(
      findCodexSparkRateLimit(data).rateLimit,
      "limit_reached",
      "limitReached"
    );

    return {
      ...(typeof sparkLimitReached === "boolean" ? { sparkLimitReached } : {}),
      plan: String(getFieldValue(data, "plan_type", "planType") || "unknown"),
      limitReached: isCodexLimitReached(rateLimit),
      quotas,
      ...completenessAttestation(data),
      // Banked reset credits (display-only, eligibility-gated — issue #5199).
      // Absent for most accounts; never throws when the upstream omits it.
      ...(bankedResetCredits !== undefined ? { bankedResetCredits } : {}),
      ...(paidCredits ? { paidCredits } : {}),
      ...(rateLimitReachedType !== undefined ? { rateLimitReachedType } : {}),
    };
  } catch (error) {
    return { message: `Failed to fetch Codex usage: ${(error as Error).message}` };
  }
}
