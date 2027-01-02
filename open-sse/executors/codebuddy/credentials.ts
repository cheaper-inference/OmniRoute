import { WORKBUDDY_UA_VERSION } from "../../config/providerHeaderProfiles.ts";

export const CODEBUDDY_GATEWAY_HOSTS = {
  "codebuddy-cn": "copilot.tencent.com",
  "codebuddy-intl": "www.codebuddy.ai",
} as const;

export type CodeBuddyGateway = keyof typeof CODEBUDDY_GATEWAY_HOSTS;

// Same WorkBuddy version as the WorkBuddy gateway profile, so one product never reports two
// versions. The trailing `CLI/` token of the User-Agent is pinned separately.
const WORKBUDDY_KEY_VERSION = WORKBUDDY_UA_VERSION;
const WORKBUDDY_KEY_CLI_VERSION = "2.191.1";

export function getCodeBuddyApiKey(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const key = value.trim();
  return key.startsWith("ck_") && key.length > 3 ? key : null;
}

export function buildCodeBuddyApiKeyHeaders(provider: CodeBuddyGateway, key: string) {
  const product = provider === "codebuddy-intl" ? "workbuddy-ai" : "WorkBuddy";
  return {
    Authorization: `Bearer ${key}`,
    "X-API-Key": key,
    "X-User-Id": `anonymous_${key.slice(-8)}`,
    "User-Agent": `WorkBuddy/${WORKBUDDY_KEY_VERSION} ${product}/${WORKBUDDY_KEY_VERSION} CLI/${WORKBUDDY_KEY_CLI_VERSION}`,
    "X-IDE-Type": "WorkBuddy",
    "X-IDE-Name": "WorkBuddy",
    "X-IDE-Version": WORKBUDDY_KEY_VERSION,
    "X-Product": "SaaS",
    "X-Agent-Intent": "craft",
    "X-Agent-Purpose": "conversation",
    "X-Agent-Type": "main",
    "X-Agent-Runtime": "local-agent",
  };
}

function attributionClaim(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const claim = value.trim();
  return /^[\x21-\x7e]+$/.test(claim) ? claim : null;
}

/**
 * The unverified claims of a JWT (attribution only, like jose's decodeJwt), or null for an
 * opaque token. Kept local so the compression worker that bundles this executor does not
 * pull `jose` in (#15011 guard).
 */
function readUnverifiedJwtClaims(token: string): Record<string, unknown> | null {
  const payload = token.split(".")[1];
  if (!payload) return null;
  try {
    const claims: unknown = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return claims && typeof claims === "object" && !Array.isArray(claims)
      ? (claims as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

/**
 * Attribution-only headers decoded from an unverified JWT access token (`sub`, `enterprise_id`).
 * Returns an empty object for opaque tokens; the gateway verifies the token itself.
 */
export function buildJwtAttributionHeaders(token: string): Record<string, string> {
  const claims = readUnverifiedJwtClaims(token);
  if (!claims) return {};
  const headers: Record<string, string> = {};
  const userId = attributionClaim(claims.sub);
  const enterpriseId = attributionClaim(claims.enterprise_id);
  if (userId) headers["X-User-Id"] = userId;
  if (enterpriseId) {
    headers["X-Enterprise-Id"] = enterpriseId;
    headers["X-Tenant-Id"] = enterpriseId;
  }
  return headers;
}

export function buildCodeBuddyOAuthHeaders(
  provider: CodeBuddyGateway,
  token: string
): Record<string, string> {
  return {
    Authorization: `Bearer ${token}`,
    "X-Domain": CODEBUDDY_GATEWAY_HOSTS[provider],
    ...buildJwtAttributionHeaders(token),
  };
}
