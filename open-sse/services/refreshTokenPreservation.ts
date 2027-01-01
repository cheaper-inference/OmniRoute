import { ROTATION_LOCK_GROUP } from "./refreshSerializer.ts";

/**
 * Rotating-refresh providers whose refresh token must survive an "unrecoverable"
 * refresh error instead of being nulled on the first failure.
 *
 * #11414 keeps the connection active for EXPIRED_RETRY_MAX retries, but the same
 * update also nulled the refresh token for every rotating provider. The next sweep
 * then hits the `!conn.refreshToken` guard, whose self-heal branch only fires while
 * testStatus is empty or "active" — the row is already "expired", so the sweep
 * returns silently and the retry budget is never spent. The connection stays active,
 * expired and unrecoverable until a manual re-auth (#13183).
 *
 * Claude access tokens are short-lived (~8h) and an invalid_grant /
 * refresh_token_reused is frequently a dual-consumer race (the same Claude Max
 * account refreshed by another OAuth client), not a confirmed revoke — so the token
 * is worth keeping for the retries. Same reasoning as #3679 for non-rotating
 * providers: the stored refresh token is the user's only recovery artifact.
 */
// #16984: a Kimi Coding invalid_grant can be a provider-side misclassification;
// keep the stored credential available to the existing bounded retry path.
// Codex/OpenAI one-time-use refresh tokens are deliberately excluded.
// Google AI Ultra (Hermes): unauthorized_client and invalid_client can come from the
// server's own client id and secret, so a wrong pair in the environment must not cost
// every Ultra account its refresh token; the bounded retry path handles the rest.
const PRESERVE_REFRESH_TOKEN_PROVIDERS = new Set([
  "claude",
  "kimi-coding",
  "google-ai-ultra-hermes",
]);

export function preservesRefreshTokenOnUnrecoverable(provider: unknown): boolean {
  return PRESERVE_REFRESH_TOKEN_PROVIDERS.has(String(provider || "").toLowerCase());
}

/**
 * True when a failed refresh clears the stored refresh token: the provider gets a new
 * one on every refresh and is not in the list above. For every other provider an empty
 * refresh token can only come from a sign-in that has none.
 */
export function clearsRefreshTokenOnUnrecoverable(provider: unknown): boolean {
  const id = String(provider || "").toLowerCase();
  return Object.hasOwn(ROTATION_LOCK_GROUP, id) && !preservesRefreshTokenOnUnrecoverable(id);
}
