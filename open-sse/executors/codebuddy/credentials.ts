import { decodeJwt } from "jose";

export const CODEBUDDY_GATEWAY_HOSTS = {
  "codebuddy-cn": "copilot.tencent.com",
  "codebuddy-intl": "www.codebuddy.ai",
} as const;

export type CodeBuddyGateway = keyof typeof CODEBUDDY_GATEWAY_HOSTS;

const WORKBUDDY_KEY_VERSION = "5.9.3";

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
    "User-Agent": `WorkBuddy/${WORKBUDDY_KEY_VERSION} ${product}/${WORKBUDDY_KEY_VERSION} CLI/2.165.0`,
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

export function buildCodeBuddyOAuthHeaders(
  provider: CodeBuddyGateway,
  token: string
): Record<string, string> {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${token}`,
    "X-Domain": CODEBUDDY_GATEWAY_HOSTS[provider],
  };
  try {
    // Attribution only. The gateway verifies the token and owns authorization.
    const claims = decodeJwt(token);
    const userId = attributionClaim(claims.sub);
    const enterpriseId = attributionClaim(claims.enterprise_id);
    if (userId) headers["X-User-Id"] = userId;
    if (enterpriseId) {
      headers["X-Enterprise-Id"] = enterpriseId;
      headers["X-Tenant-Id"] = enterpriseId;
    }
  } catch {
    // Existing connections can also carry opaque OAuth tokens.
  }
  return headers;
}
