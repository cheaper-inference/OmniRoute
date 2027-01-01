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
import {
  OIDC_SESSION_CLAIM,
  OIDC_SESSIONS_VALID_AFTER_SETTING,
  oidcRevalidationIntervalMs,
  oidcSessionDeadlineAt,
} from "./oidcSession";

export { OIDC_SESSIONS_VALID_AFTER_SETTING };

export const DASHBOARD_SESSION_COOKIE = "auth_token";
export const DASHBOARD_SESSION_CLAIM = "authenticated";

/** Default dashboard session lifetime: 30 days, in seconds (Seg3 hardening bound). */
export const DASHBOARD_SESSION_DEFAULT_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
/** No env value may extend a session past the 30-day hardening bound. */
const DASHBOARD_SESSION_MAX_AGE_CEILING_HOURS = 24 * 30;

/**
 * Dashboard session lifetime in seconds. `DASHBOARD_SESSION_MAX_AGE_HOURS`
 * (integer hours) opts into a shorter session — 9router ships 24 h. Unset,
 * blank or invalid values keep the 30-day default; values above the ceiling
 * clamp to it, so the knob can only shorten a session. Both the JWT expiry
 * (mintDashboardSessionToken) and every `auth_token` cookie maxAge read this,
 * so the browser drops the cookie on the same schedule the token expires.
 */
export function dashboardSessionMaxAgeSeconds(): number {
  const raw = process.env.DASHBOARD_SESSION_MAX_AGE_HOURS;
  if (!raw) return DASHBOARD_SESSION_DEFAULT_MAX_AGE_SECONDS;
  const hours = Number.parseInt(raw, 10);
  if (!Number.isFinite(hours) || hours < 1) return DASHBOARD_SESSION_DEFAULT_MAX_AGE_SECONDS;
  return Math.min(hours, DASHBOARD_SESSION_MAX_AGE_CEILING_HOURS) * 3600;
}

/** Sessions issued before this second (unix seconds) are no longer valid. Set on a password change. */
export const SESSIONS_VALID_AFTER_SETTING = "sessionsValidAfter";
/** Ids (`jti`) of sessions that signed out before they expired, kept until their own expiry. */
export const REVOKED_SESSIONS_SETTING = "revokedDashboardSessions";
/** Bound on the legacy revoked list in settings; sign-outs are now one row each (dashboardSessions). */
const MAX_REVOKED_SESSIONS = 500;

export type RevokedSession = { jti: string; exp: number };

/**
 * Mint a dashboard session token. Every minter goes through here so each session carries an
 * issue time and an id, which is what `verifyDashboardSessionToken` needs to honour a password
 * change or a sign-out before the 30 days are up.
 */
export type DashboardSessionMintOptions = {
  /** A refresh keeps the verified cookie's session id and issue time (both or neither). */
  jti?: string;
  iat?: number;
  /** A session opened with a passkey names it, so deleting that passkey ends the session. */
  passkeyId?: unknown;
  /** True for a session opened through OIDC, so provider revalidation can apply to it. */
  oidc?: unknown;
  /** The signed activity inbox identity (legacy sessions can use their stable jti). */
  inboxScope?: unknown;
};

function sessionClaims({ passkeyId, oidc }: DashboardSessionMintOptions): JWTPayload {
  const claims: JWTPayload = { [DASHBOARD_SESSION_CLAIM]: true };
  if (typeof passkeyId === "string" && passkeyId.length > 0) claims.passkeyId = passkeyId;
  if (oidc === true) claims[OIDC_SESSION_CLAIM] = true;
  return claims;
}

export async function mintDashboardSessionToken(
  secret: Uint8Array,
  options: DashboardSessionMintOptions = {}
): Promise<string> {
  const refreshing = options.jti !== undefined || options.iat !== undefined;
  if (refreshing && (!options.jti || !Number.isFinite(options.iat))) {
    throw new Error("Invalid dashboard session refresh identity");
  }
  const now = Math.floor(Date.now() / 1000);
  const jti = options.jti || crypto.randomUUID();
  const exp = now + dashboardSessionMaxAgeSeconds();
  const { reserveDashboardSessionExpiry } = await import("@/lib/db/dashboardSessions");
  reserveDashboardSessionExpiry(jti, exp, { oidc: options.oidc === true });
  // A new login gets a new scope; refresh keeps the scope of the verified session.
  const inboxScope =
    typeof options.inboxScope === "string" && options.inboxScope ? options.inboxScope : jti;
  return new SignJWT({ ...sessionClaims(options), inboxScope })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt(refreshing ? options.iat : now)
    .setJti(jti)
    .setExpirationTime(exp)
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

/**
 * With provider revalidation on, an OIDC session is good only while its last successful check is
 * recent. The authz pipeline makes the checks; this only reads the outcome, so every place that
 * trusts the cookie sees it. No stored grant means nothing can be checked: sign in again.
 */
async function oidcSessionStillValid(payload: JWTPayload): Promise<boolean> {
  if (payload[OIDC_SESSION_CLAIM] !== true) return true;
  try {
    const { getCachedSettings } = await import("@/lib/db/readCache");
    const intervalMs = oidcRevalidationIntervalMs(
      (await getCachedSettings()) as Record<string, unknown>
    );
    if (intervalMs === 0) return true;
    const { readOidcSessionFreshness } = await import("@/lib/db/dashboardSessions");
    const freshness = payload.jti ? readOidcSessionFreshness(payload.jti) : null;
    return (
      freshness !== null &&
      Date.now() < oidcSessionDeadlineAt(freshness.checkedAt, intervalMs, freshness.deadlineAt)
    );
  } catch {
    return false;
  }
}

async function isDashboardSessionEnded(payload: JWTPayload, token: string): Promise<boolean> {
  try {
    // The per-session record is read directly so a sign-out is never delayed by a cache TTL.
    // The password cutoff and the legacy revoked list are written through updateSettings(),
    // which busts the settings read cache, so the cached read keeps this hot path cheap.
    const { isDashboardSessionRevoked } = await import("@/lib/db/dashboardSessions");
    if (isDashboardSessionRevoked(payload, token)) return true;
    const { getCachedSettings } = await import("@/lib/db/readCache");
    const settings = (await getCachedSettings()) as Record<string, unknown>;

    const validAfter = settings[SESSIONS_VALID_AFTER_SETTING];
    if (typeof validAfter === "number" && (payload.iat ?? 0) < validAfter) return true;

    const oidcValidAfter = settings[OIDC_SESSIONS_VALID_AFTER_SETTING];
    if (
      payload[OIDC_SESSION_CLAIM] === true &&
      typeof oidcValidAfter === "number" &&
      (payload.iat ?? 0) < oidcValidAfter
    ) {
      return true;
    }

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

/** Signature-only validation for logout: persistence failures must not look like
 * an absent session and accidentally acknowledge an unpersisted revocation. */
export async function readSignedDashboardSessionToken(
  token: string | null | undefined,
  secret: Uint8Array | null = getDashboardJwtSecret()
): Promise<JWTPayload | null> {
  if (!token || typeof token !== "string" || !secret || secret.length === 0) return null;
  try {
    const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"] });
    return payload[DASHBOARD_SESSION_CLAIM] === true && Number.isFinite(payload.exp)
      ? payload
      : null;
  } catch {
    return null;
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
    const payload = await readSignedDashboardSessionToken(token, secret);
    if (payload) {
      if (await isDashboardSessionEnded(payload, token)) return null;
      if (!(await passkeyClaimStillValid(payload))) return null;
      if (!(await oidcSessionStillValid(payload))) return null;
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
    if (await isDashboardSessionEnded(payload, token)) return null;
    if (!(await passkeyClaimStillValid(payload))) return null;
    return payload;
  } catch {
    return null;
  }
}
