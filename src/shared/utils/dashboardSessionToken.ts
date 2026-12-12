/**
 * Dashboard session token — the ONE verifier for the `auth_token` cookie.
 *
 * A dashboard session is a JWT that verifies against JWT_SECRET AND carries
 * `authenticated: true` — the claim every session minter emits
 * (`api/auth/login`, `api/auth/oidc/callback`, the authz pipeline refresh).
 * Other tokens signed with the same secret exist (the Cursor CLI passthrough
 * mints `iss "omniroute" / aud "cursor-cli"` tokens for any key holder) and
 * MUST NOT verify as a session: before #13298 any such token forged the
 * cookie and reached instance-wide operations. Every place that trusts the
 * cookie goes through `verifyDashboardSessionToken`; a bare `jwtVerify` on
 * `auth_token` is a regression (guarded by
 * tests/unit/dashboard-session-verifier-source-guard.test.ts).
 */
import { SignJWT, jwtVerify, type JWTPayload } from "jose";

export const DASHBOARD_SESSION_COOKIE = "auth_token";
export const DASHBOARD_SESSION_CLAIM = "authenticated";

/** Sessions issued before this second (unix seconds) are no longer valid. Set on a password change. */
export const SESSIONS_VALID_AFTER_SETTING = "sessionsValidAfter";
/** Ids (`jti`) of sessions that signed out before they expired, kept until their own expiry. */
export const REVOKED_SESSIONS_SETTING = "revokedDashboardSessions";
const MAX_REVOKED_SESSIONS = 500;

export type RevokedSession = { jti: string; exp: number };

/**
 * Mint a dashboard session token. Every minter goes through here so each session carries an
 * issue time and an id, which is what `verifyDashboardSessionToken` needs to honour a password
 * change or a sign-out before the 30 days are up.
 */
export async function mintDashboardSessionToken(
  secret: Uint8Array,
  options?: { passkeyId?: unknown; inboxScope?: unknown }
): Promise<string> {
  const id = crypto.randomUUID();
  // A fresh sign-in starts an inbox. Renewal rotates the revocable token ID
  // while retaining the signed scope of the original sign-in.
  const inboxScope =
    typeof options?.inboxScope === "string" && options.inboxScope ? options.inboxScope : id;
  const claims: JWTPayload = { [DASHBOARD_SESSION_CLAIM]: true, inboxScope };
  if (typeof options?.passkeyId === "string" && options.passkeyId.length > 0) {
    claims.passkeyId = options.passkeyId;
  }
  return new SignJWT(claims)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setJti(id)
    .setExpirationTime("30d")
    .sign(secret);
}

/** The revoked-session list with `jti` added and entries past their own expiry dropped. */
export function addRevokedSession(
  current: unknown,
  session: RevokedSession,
  nowSeconds: number
): RevokedSession[] {
  const kept = (Array.isArray(current) ? (current as RevokedSession[]) : []).filter(
    (entry) =>
      entry &&
      typeof entry.jti === "string" &&
      typeof entry.exp === "number" &&
      entry.exp > nowSeconds &&
      entry.jti !== session.jti
  );
  return [...kept, session].slice(-MAX_REVOKED_SESSIONS);
}

/**
 * True when a verified session was ended server-side: it predates the password change cutoff, or
 * its id was revoked at sign-out. Tokens minted before these existed have no `iat` or `jti` and
 * stay valid until the first password change. Fails closed: if the settings cannot be read the
 * session is not trusted.
 */
/**
 * A session or MFA-pending token that names a passkey dies with that passkey.
 * Password sessions carry no claim and do not touch the passkeys table.
 * A lookup error fails closed.
 */
async function passkeyClaimStillValid(payload: JWTPayload): Promise<boolean> {
  const passkeyId = payload.passkeyId;
  if (typeof passkeyId !== "string" || passkeyId.length === 0) return true;
  try {
    const { getPasskeyById } = await import("@/lib/db/passkeys");
    return getPasskeyById(passkeyId) !== null;
  } catch {
    return false;
  }
}

async function isDashboardSessionEnded(payload: JWTPayload): Promise<boolean> {
  try {
    const { getCachedSettings } = await import("@/lib/db/readCache");
    const settings = (await getCachedSettings()) as Record<string, unknown>;

    const validAfter = settings[SESSIONS_VALID_AFTER_SETTING];
    if (typeof validAfter === "number" && (payload.iat ?? 0) < validAfter) return true;

    const revoked = settings[REVOKED_SESSIONS_SETTING];
    if (
      typeof payload.jti === "string" &&
      Array.isArray(revoked) &&
      revoked.some((entry) => entry && (entry as RevokedSession).jti === payload.jti)
    ) {
      return true;
    }
    return false;
  } catch {
    return true;
  }
}

export function getDashboardJwtSecret(): Uint8Array | null {
  const secret = process.env.JWT_SECRET?.trim();
  return secret ? new TextEncoder().encode(secret) : null;
}

/**
 * Returns the verified payload when `token` is a dashboard session, else null.
 * Never throws: a malformed, expired, foreign-secret or claim-less token is
 * simply "not a session". Pass `secret` explicitly when the caller already
 * resolved it (the authz pipeline does); `null` means "no secret → no session".
 */
export async function verifyDashboardSessionToken(
  token: string | null | undefined,
  secret: Uint8Array | null = getDashboardJwtSecret()
): Promise<JWTPayload | null> {
  if (!token || typeof token !== "string" || !secret || secret.length === 0) return null;
  try {
    const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"] });
    if (payload[DASHBOARD_SESSION_CLAIM] === true) {
      if (await isDashboardSessionEnded(payload)) return null;
      if (!(await passkeyClaimStillValid(payload))) return null;
      return payload;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Two-factor login: the short-lived token issued between "password accepted" and "second
 * factor accepted". It carries `mfaPending` and its own audience but never the session
 * claim, so `verifyDashboardSessionToken` rejects it everywhere a session is expected —
 * reusing the intermediate cookie as `auth_token` cannot skip the second factor.
 */
export const MFA_PENDING_COOKIE = "omniroute_mfa_pending";
/** Scoped to the MFA routes so the browser never sends it anywhere else. */
export const MFA_PENDING_COOKIE_PATH = "/api/auth/mfa";
export const MFA_PENDING_MAX_AGE_SECONDS = 5 * 60;
const MFA_PENDING_CLAIM = "mfaPending";
const MFA_PENDING_AUDIENCE = "omniroute:dashboard-mfa-pending";

export async function mintMfaPendingToken(
  secret: Uint8Array,
  options?: { passkeyId?: unknown }
): Promise<string> {
  const claims: JWTPayload = { [MFA_PENDING_CLAIM]: true };
  if (typeof options?.passkeyId === "string" && options.passkeyId.length > 0) {
    claims.passkeyId = options.passkeyId;
  }
  return new SignJWT(claims)
    .setProtectedHeader({ alg: "HS256" })
    .setAudience(MFA_PENDING_AUDIENCE)
    .setIssuedAt()
    .setJti(crypto.randomUUID())
    .setExpirationTime(`${MFA_PENDING_MAX_AGE_SECONDS}s`)
    .sign(secret);
}

/** The verified payload when `token` is a live MFA-pending token, else null. Never throws. */
export async function verifyMfaPendingToken(
  token: string | null | undefined,
  secret: Uint8Array | null = getDashboardJwtSecret()
): Promise<JWTPayload | null> {
  if (!token || typeof token !== "string" || !secret || secret.length === 0) return null;
  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
      audience: MFA_PENDING_AUDIENCE,
    });
    if (payload[MFA_PENDING_CLAIM] !== true || payload[DASHBOARD_SESSION_CLAIM] === true) {
      return null;
    }
    // A password change since the first factor was accepted voids the pending login too.
    if (await isDashboardSessionEnded(payload)) return null;
    if (!(await passkeyClaimStillValid(payload))) return null;
    return payload;
  } catch {
    return null;
  }
}
