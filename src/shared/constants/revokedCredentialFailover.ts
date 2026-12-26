/**
 * `revokedCredentialFailover` setting: where a request may go after the account it was
 * sent on answers with a revocation-class 401 (token invalidated or revoked, refresh
 * token rejected, account deactivated).
 *
 * - `any-account` (default, the behaviour before this setting): fail over to any other
 *   eligible account of the provider.
 * - `other-workspace`: fail over only to accounts outside the failed account's workspace
 *   (`providerSpecificData.workspaceId`, the value Codex sends as `chatgpt-account-id`).
 * - `none`: do not fail over to another account of the provider; the client gets the 401.
 *
 * `providers` overrides `mode` for one provider id.
 */
export const REVOKED_CREDENTIAL_FAILOVER_MODES = [
  "any-account",
  "other-workspace",
  "none",
] as const;

export type RevokedCredentialFailoverMode = (typeof REVOKED_CREDENTIAL_FAILOVER_MODES)[number];

export const DEFAULT_REVOKED_CREDENTIAL_FAILOVER_MODE: RevokedCredentialFailoverMode =
  "any-account";

/** Upper bound for per-provider overrides, so a bad PATCH cannot store an unbounded map. */
export const REVOKED_CREDENTIAL_FAILOVER_MAX_PROVIDER_OVERRIDES = 200;

function asMode(value: unknown): RevokedCredentialFailoverMode | null {
  return typeof value === "string" &&
    (REVOKED_CREDENTIAL_FAILOVER_MODES as readonly string[]).includes(value)
    ? (value as RevokedCredentialFailoverMode)
    : null;
}

/**
 * Effective mode for `provider`: the provider override, then the global mode, then the
 * default. Unknown values (an older or hand-edited settings row) read as the default, so a
 * bad value can never make routing stricter than the operator chose.
 */
export function resolveRevokedCredentialFailoverMode(
  settings: unknown,
  provider: string | null | undefined
): RevokedCredentialFailoverMode {
  const root =
    settings && typeof settings === "object"
      ? (settings as Record<string, unknown>).revokedCredentialFailover
      : null;
  if (!root || typeof root !== "object") return DEFAULT_REVOKED_CREDENTIAL_FAILOVER_MODE;
  const config = root as { mode?: unknown; providers?: unknown };
  const overrides =
    config.providers && typeof config.providers === "object"
      ? (config.providers as Record<string, unknown>)
      : null;
  const override =
    provider && overrides && Object.hasOwn(overrides, provider)
      ? asMode(overrides[provider])
      : null;
  return override ?? asMode(config.mode) ?? DEFAULT_REVOKED_CREDENTIAL_FAILOVER_MODE;
}
