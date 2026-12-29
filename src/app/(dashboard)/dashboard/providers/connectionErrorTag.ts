import { getErrorCode } from "@/shared/utils";
import { PLAN_NOT_ACCEPTED } from "@omniroute/open-sse/services/planHarnessRefusal.ts";
import { providerText, type ProviderMessageTranslator } from "./[id]/providerCredentialText";

interface ConnectionWithError {
  prefixShadowed?: { code?: string } | null;
  lastErrorType?: string | null;
  errorCode?: string | number | null;
  lastError?: string | null;
}

/** The short error tag of a provider card, for the latest failed connection of the provider. */
export function getConnectionErrorTag(
  connection: ConnectionWithError | null | undefined,
  t: ProviderMessageTranslator
): string | null {
  if (!connection) return null;
  if (connection.prefixShadowed?.code === "prefix_shadowed") return "prefix_shadowed";
  const explicitType = connection.lastErrorType;
  if (explicitType === "runtime_error") return providerText(t, "errorTypeRuntime", "Runtime");
  if (explicitType === PLAN_NOT_ACCEPTED) {
    return providerText(t, "errorTypePlanNotAccepted", "Plan not accepted here");
  }
  if (
    explicitType === "upstream_auth_error" ||
    explicitType === "auth_missing" ||
    explicitType === "token_refresh_failed" ||
    explicitType === "token_expired"
  ) {
    return providerText(t, "errorTypeUpstreamAuth", "Auth");
  }
  if (explicitType === "upstream_rate_limited") {
    return providerText(t, "errorTypeRateLimited", "Rate limited");
  }
  if (explicitType === "upstream_unavailable") {
    return providerText(t, "errorTypeUpstreamUnavailable", "Server error");
  }
  if (explicitType === "network_error") {
    return providerText(t, "errorTypeNetworkError", "Network");
  }

  const numericCode = Number(connection.errorCode);
  if (Number.isFinite(numericCode) && numericCode >= 400) {
    return String(numericCode);
  }

  const fromMessage = getErrorCode(connection.lastError);
  if (fromMessage === "401" || fromMessage === "403") {
    return providerText(t, "errorTypeUpstreamAuth", "Auth");
  }
  if (fromMessage && fromMessage !== "ERR") return fromMessage;

  const msg = (connection.lastError || "").toLowerCase();
  if (msg.includes("runtime") || msg.includes("not runnable") || msg.includes("not installed"))
    return providerText(t, "errorTypeRuntime", "Runtime");
  if (
    msg.includes("invalid api key") ||
    msg.includes("token invalid") ||
    msg.includes("revoked") ||
    msg.includes("unauthorized")
  )
    return providerText(t, "errorTypeUpstreamAuth", "Auth");

  return "ERR";
}
