import {
  fetchHiggsfieldMcpBalance,
  parseHiggsfieldMcpCreditBalance,
} from "@/lib/providers/higgsfieldCreditCheck";
import { makeDiagnosis } from "./codexAppServerHealth";
import { toSafeMessage } from "./publicErrorBoundary";

/**
 * Retest / auth probe for Plan MCP (higgsfield-oauth).
 * Same credit-balance request as Test message: got a result → auth success.
 */
export async function testHiggsfieldOauthConnection(connection: { accessToken?: unknown }) {
  const accessToken =
    typeof connection.accessToken === "string" ? connection.accessToken.trim() : "";
  if (!accessToken) {
    const error = "Plan MCP OAuth token missing — Connect again";
    return {
      valid: false,
      error,
      refreshed: false,
      credits: null as number | null,
      diagnosis: makeDiagnosis("auth_missing", "local", error, "missing_access_token"),
    };
  }

  try {
    const balance = await fetchHiggsfieldMcpBalance(accessToken);
    const credits = parseHiggsfieldMcpCreditBalance(balance.text);
    return {
      valid: true,
      error: null,
      refreshed: false,
      credits,
      diagnosis: makeDiagnosis("ok", "oauth", null, null),
    };
  } catch (cause) {
    const error = toSafeMessage(cause, "Plan MCP credit check failed");
    return {
      valid: false,
      error,
      refreshed: false,
      credits: null as number | null,
      diagnosis: makeDiagnosis("provider_error", "oauth", error, "higgsfield_mcp_balance_failed"),
    };
  }
}
