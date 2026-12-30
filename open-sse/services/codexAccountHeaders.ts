/**
 * Account headers and identity marker for a Codex personal access token.
 *
 * The `at-` prefix classifies a token only at import time. Runtime decisions
 * (skip refresh, FedRAMP header, replacement message) use the persisted
 * `providerSpecificData.authMethod` marker, because other suites store `at-`
 * strings as ordinary OAuth access tokens.
 */

export const CODEX_PAT_AUTH_METHOD = "personal_access_token";
export const CODEX_PAT_PREFIX = "at-";
export const CODEX_WHOAMI_URL =
  "https://auth.openai.com/api/accounts/v1/user-auth-credential/whoami";
export const CODEX_PAT_REPLACEMENT_MESSAGE =
  "This Codex personal access token is invalid or revoked. Replacement or re-import is required.";

type HeaderMap = Record<string, string>;

export function isCodexPersonalAccessToken(token: unknown): token is string {
  return typeof token === "string" && token.startsWith(CODEX_PAT_PREFIX);
}

export function isCodexPatCredentials(
  credentials: { providerSpecificData?: unknown } | null | undefined
): boolean {
  const data = asRecord(credentials?.providerSpecificData);
  return data?.authMethod === CODEX_PAT_AUTH_METHOD;
}

/** Prefer the workspace alias, then the account id stored at import. */
export function codexAccountId(providerSpecificData: unknown): string | null {
  const data = asRecord(providerSpecificData);
  if (!data) return null;
  return (
    readString(data.workspaceId) || readString(data.chatgptAccountId) || readString(data.accountId)
  );
}

/** The native Codex Live transport binds a subscription OAuth account. */
export function hasCodexLiveOAuthIdentity(
  connection:
    { provider?: unknown; authType?: unknown; providerSpecificData?: unknown } | null | undefined
): boolean {
  return (
    connection?.provider === "codex" &&
    connection.authType === "oauth" &&
    !isCodexPatCredentials(connection) &&
    codexAccountId(connection.providerSpecificData) !== null
  );
}

export function codexAccountIsFedramp(providerSpecificData: unknown): boolean {
  const data = asRecord(providerSpecificData);
  const value = data?.chatgptAccountIsFedramp;
  return value === true || value === "true";
}

/**
 * Fill `chatgpt-account-id` only when the caller has not set it, and send the
 * FedRAMP header only when the account flag is true.
 */
export function applyCodexAccountHeaders(headers: HeaderMap, providerSpecificData: unknown): void {
  if (!headers["chatgpt-account-id"]) {
    const accountId = codexAccountId(providerSpecificData);
    if (accountId) headers["chatgpt-account-id"] = accountId;
  }
  if (codexAccountIsFedramp(providerSpecificData)) {
    headers["X-OpenAI-Fedramp"] = "true";
  }
}

const CODEX_RESIDENCY_HEADER = "x-openai-internal-codex-residency";
const CODEX_AUTH_CLAIM = "https://api.openai.com/auth";
const CODEX_UNCONSTRAINED_RESIDENCY = "no_constraint";
const CODEX_RESIDENCY_VALUE = /^[A-Za-z0-9_.-]{1,32}$/;

/**
 * The workspace residency the access token declares. The first present claim of
 * `chatgpt_data_residency`, then `chatgpt_compute_residency` is authoritative (as Codex-compatible
 * clients read it); `no_constraint`, an unsafe value or a token that is not a JWT yield null.
 */
export function codexResidencyFromToken(accessToken: unknown): string | null {
  if (typeof accessToken !== "string") return null;
  const parts = accessToken.split(".");
  if (parts.length !== 3) return null;
  try {
    const payload = asRecord(JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8")));
    const auth = asRecord(payload?.[CODEX_AUTH_CLAIM]);
    for (const claim of [auth?.chatgpt_data_residency, auth?.chatgpt_compute_residency]) {
      const value = readString(claim);
      if (!value) continue;
      if (value.toLowerCase() === CODEX_UNCONSTRAINED_RESIDENCY) return null;
      return CODEX_RESIDENCY_VALUE.test(value) ? value : null;
    }
  } catch {
    // Not a decodable JWT: no residency to declare.
  }
  return null;
}

/**
 * Residency-enforced ChatGPT workspaces answer 401 `Workspace is not authorized in this region`
 * unless the request declares the residency its token carries. Never invents a value: a token
 * without the claim sends nothing, and a header the caller already set is kept.
 */
export function applyCodexResidencyHeader(headers: HeaderMap, accessToken: unknown): void {
  if (Object.keys(headers).some((name) => name.toLowerCase() === CODEX_RESIDENCY_HEADER)) return;
  const residency = codexResidencyFromToken(accessToken);
  if (residency) headers[CODEX_RESIDENCY_HEADER] = residency;
}

/** Remove a secret from a dynamic message. A fixed message needs no secret. */
export function redactSecret(text: string, secret: string): string {
  if (!secret) return text;
  return text.split(secret).join("[REDACTED]");
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function readString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}
