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
