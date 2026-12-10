/**
 * Wire-version data for the Mistral "Vibe" CLI identity.
 *
 * Keep this leaf dependency-free (no project imports, no node builtins) so the
 * server-side Vibe fingerprint (`open-sse/config/mistralVibeIdentity.ts`) and
 * the client-facing identity preset (`clientIdentityProfiles.ts`) share one
 * source of truth.
 *
 * `MISTRAL_VIBE_CLIENT_VERSION` is the captured pin. Runtime callers that put
 * the version on the wire must go through getMistralVibeClientVersion() so
 * operators can bump the pin without a rebuild (same shape as the Claude Code
 * version override in `claudeCodeClient.ts`).
 */

/** Captured wire pin of the official Mistral Vibe CLI. */
export const MISTRAL_VIBE_CLIENT_VERSION = "3.1.5";

/** Exact `User-Agent` prefix the Vibe CLI sends (mistral-client-python based). */
export const MISTRAL_VIBE_USER_AGENT_PREFIX = "mistral-client-python/Mistral-Vibe";

const MISTRAL_VIBE_VERSION_OVERRIDE_ENV = "MISTRAL_VIBE_CLIENT_VERSION";

/** Header-safe token: a version like `3.1.5` or a prerelease like `3.2.0-beta.1`. */
const SAFE_VERSION_TOKEN_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/;

/**
 * The advertised Vibe CLI version. `MISTRAL_VIBE_CLIENT_VERSION` env wins over
 * the captured pin; an empty or header-unsafe value keeps the pin.
 */
export function getMistralVibeClientVersion(): string {
  const raw =
    typeof process === "undefined" ? undefined : process.env?.[MISTRAL_VIBE_VERSION_OVERRIDE_ENV];
  const override = typeof raw === "string" ? raw.trim() : "";
  if (override && SAFE_VERSION_TOKEN_PATTERN.test(override)) return override;
  return MISTRAL_VIBE_CLIENT_VERSION;
}

/** The `User-Agent` the Vibe CLI puts on its chat-completions requests. */
export function getMistralVibeUserAgent(): string {
  return `${MISTRAL_VIBE_USER_AGENT_PREFIX}/${getMistralVibeClientVersion()}`;
}
