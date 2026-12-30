import { getErrorCode } from "@/shared/utils";
import { PLAN_NOT_ACCEPTED } from "@omniroute/open-sse/services/planHarnessRefusal.ts";
import { providerText, type ProviderMessageTranslator } from "./[id]/providerCredentialText";

interface ConnectionWithError {
  prefixShadowed?: { code?: string } | null;
  lastErrorType?: string | null;
  errorCode?: string | number | null;
  lastError?: string | null;
}

type TagText = readonly [key: string, fallback: string];

const RUNTIME: TagText = ["errorTypeRuntime", "Runtime"];
const AUTH: TagText = ["errorTypeUpstreamAuth", "Auth"];

// A Map, because in a plain object an unknown type named "constructor" would find a value.
const TAG_BY_ERROR_TYPE = new Map<string, TagText>([
  ["runtime_error", RUNTIME],
  [PLAN_NOT_ACCEPTED, ["errorTypePlanNotAccepted", "Plan not accepted here"]],
  ["upstream_auth_error", AUTH],
  ["auth_missing", AUTH],
  ["token_refresh_failed", AUTH],
  ["token_expired", AUTH],
  ["upstream_rate_limited", ["errorTypeRateLimited", "Rate limited"]],
  ["upstream_unavailable", ["errorTypeUpstreamUnavailable", "Server error"]],
  ["network_error", ["errorTypeNetworkError", "Network"]],
]);

const RUNTIME_WORDS = ["runtime", "not runnable", "not installed"];
const AUTH_WORDS = ["invalid api key", "token invalid", "revoked", "unauthorized"];

function tagFromMessage(lastError: string | null | undefined): TagText | string {
  const code = getErrorCode(lastError);
  if (code === "401" || code === "403") return AUTH;
  if (code && code !== "ERR") return code;

  const message = (lastError || "").toLowerCase();
  if (RUNTIME_WORDS.some((words) => message.includes(words))) return RUNTIME;
  if (AUTH_WORDS.some((words) => message.includes(words))) return AUTH;
  return "ERR";
}

/** The short error tag of a provider card, for the latest failed connection of the provider. */
export function getConnectionErrorTag(
  connection: ConnectionWithError | null | undefined,
  t: ProviderMessageTranslator
): string | null {
  if (!connection) return null;
  if (connection.prefixShadowed?.code === "prefix_shadowed") return "prefix_shadowed";

  const byType = TAG_BY_ERROR_TYPE.get(connection.lastErrorType ?? "");
  if (byType) return providerText(t, ...byType);

  const numericCode = Number(connection.errorCode);
  if (Number.isFinite(numericCode) && numericCode >= 400) return String(numericCode);

  const tag = tagFromMessage(connection.lastError);
  return typeof tag === "string" ? tag : providerText(t, ...tag);
}
