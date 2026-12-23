import type { JWTPayload } from "jose";
import { opaqueTokenFingerprint } from "@omniroute/open-sse/utils/opaqueTokenFingerprint.ts";
import { getDbInstance } from "./core";
import {
  OIDC_REVALIDATION_GRACE_MS,
  OIDC_REVALIDATION_SETTING,
  oidcRevalidationIntervalMs,
} from "@/shared/utils/oidcSession";
import { decrypt, encrypt, looksEncrypted } from "./encryption";
import type { SqliteAdapter } from "./adapters/types";

export const DASHBOARD_SESSION_NAMESPACE = "dashboardSessionLifetimes";
const NAMESPACE = DASHBOARD_SESSION_NAMESPACE;

/** What is needed to ask the identity provider whether an OIDC session may continue. */
export type OidcSessionGrant = {
  /** Encrypted at rest; null when the stored value cannot be decrypted. */
  refreshToken: string | null;
  /** Identity in the first ID token; a refreshed one must carry the same values. */
  iss: string;
  sub: string;
  /** Verified email from the first ID token, lower-cased; used if refresh omits an ID token. */
  email: string;
  nonce: string;
  /** The configuration that issued the token, so it is never sent to another provider. */
  issuer: string;
  clientId: string;
  /** Last successful check, and the earliest retry after a failed one (unix milliseconds). */
  checkedAt: number;
  retryAt?: number;
  /** Failure reason recorded on retry so the end-of-grace audit keeps distinct causes. */
  retryReason?: string;
};

// The grant lives inside the session row on purpose: ending the session rewrites the row without
// it, so the token cannot outlive a sign-out, and pruning removes both together.
type Lifetime = { exp: number; revoked: boolean; oidc?: OidcSessionGrant };

function sessionKey(payload: JWTPayload, token: string): string {
  return typeof payload.jti === "string" && payload.jti.length > 0
    ? `jti:${payload.jti}`
    : `sha256:${opaqueTokenFingerprint(token)}`;
}

function read(db: SqliteAdapter, key: string): Lifetime | null {
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
    .get(NAMESPACE, key) as { value: string } | undefined;
  if (!row) return null;
  const value = JSON.parse(row.value) as Lifetime;
  if (!Number.isFinite(value.exp) || typeof value.revoked !== "boolean") {
    throw new Error("Invalid dashboard session lifetime record");
  }
  return value;
}

function write(db: SqliteAdapter, key: string, value: Lifetime): void {
  db.prepare(
    "INSERT INTO key_value (namespace, key, value) VALUES (?, ?, ?) ON CONFLICT(namespace, key) DO UPDATE SET value = excluded.value"
  ).run(NAMESPACE, key, JSON.stringify(value));
}

function pruneExpired(db: SqliteAdapter): void {
  db.prepare(
    "DELETE FROM key_value WHERE namespace = ? AND CAST(json_extract(value, '$.exp') AS REAL) <= ?"
  ).run(NAMESPACE, Date.now() / 1000);
}

/** For the scheduled cleanup: a stored refresh token must go even if nobody signs in or out. */
export function pruneExpiredDashboardSessions(): void {
  const db = getDbInstance();
  pruneExpired(db);
  db.flush?.();
}

/** Read the authority directly: a settings-cache TTL must never delay sign-out. */
export function isDashboardSessionRevoked(payload: JWTPayload, token: string): boolean {
  return read(getDbInstance(), sessionKey(payload, token))?.revoked === true;
}

/**
 * Reserve the maximum expiry BEFORE signing a refreshed variant. A concurrent
 * logout either sees this reservation or prevents it; no later cookie can outlive
 * its revocation. Individual rows avoid lost array updates and capacity eviction.
 */
export function reserveDashboardSessionExpiry(jti: string, exp: number): void {
  const db = getDbInstance();
  db.immediate(() => {
    pruneExpired(db);
    const key = `jti:${jti}`;
    const current = read(db, key);
    if (current?.revoked) throw new Error("Dashboard session has ended");
    write(db, key, { ...current, exp: Math.max(exp, current?.exp ?? 0), revoked: false });
  });
  db.flush?.();
}

/** Legacy cookies without jti are revoked by the digest of the signed cookie. */
export function revokeDashboardSession(payload: JWTPayload, token: string): void {
  if (!Number.isFinite(payload.exp)) throw new Error("Dashboard session has no finite expiry");
  const db = getDbInstance();
  db.immediate(() => {
    pruneExpired(db);
    const key = sessionKey(payload, token);
    const current = read(db, key);
    write(db, key, { exp: Math.max(payload.exp!, current?.exp ?? 0), revoked: true });
  });
  // The sql.js adapter normally debounces writes. Logout acknowledgement and
  // refresh issuance require a durable write: write and rename failures
  // propagate to callers. A post-rename directory fsync failure is logged and
  // retried on the next flush/checkpoint, because the new image is already
  // published.
  db.flush?.();
}

/** The grant of a live OIDC session, or null when the session has none or has ended. */
export function readOidcSessionGrant(jti: string): OidcSessionGrant | null {
  const record = read(getDbInstance(), `jti:${jti}`);
  if (!record?.oidc || record.revoked) return null;
  return { ...record.oidc, refreshToken: decrypt(record.oidc.refreshToken) ?? null };
}

/** Last successful check time of a live OIDC session, without decrypting its refresh token. */
export function readOidcSessionCheckedAt(jti: string): number | null {
  const record = read(getDbInstance(), `jti:${jti}`);
  if (!record?.oidc || record.revoked || !Number.isFinite(record.oidc.checkedAt)) return null;
  return record.oidc.checkedAt;
}

/**
 * Bind a grant to a freshly minted session. Throws instead of storing a plaintext token. Stores
 * nothing when the mode was turned off during the sign-in: the setting is read in the write
 * transaction, so the clean-up that comes with turning it off cannot miss this grant.
 */
export function storeOidcSessionGrant(jti: string, grant: OidcSessionGrant): void {
  let modeOn = true;
  const stored = writeGrant(jti, () => {
    modeOn = isRevalidationOn(getDbInstance());
    return modeOn ? grant : null;
  });
  if (!stored && modeOn) throw new Error("Dashboard session has ended");
}

/** The stored revalidation interval, read in the caller's transaction instead of the cache. */
function storedRevalidationIntervalMs(db: SqliteAdapter): number {
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = 'settings' AND key = ?")
    .get(OIDC_REVALIDATION_SETTING) as { value: string } | undefined;
  if (!row) return 0;
  try {
    return oidcRevalidationIntervalMs({ [OIDC_REVALIDATION_SETTING]: JSON.parse(row.value) });
  } catch {
    return 0;
  }
}

function isRevalidationOn(db: SqliteAdapter): boolean {
  return storedRevalidationIntervalMs(db) > 0;
}

/**
 * Before a new revalidation interval is stored: end every OIDC session already past its old
 * deadline and delete its refresh token. Otherwise turning the mode off, or lengthening the
 * interval, would make a lapsed session valid again without a new provider check.
 */
export function revokeLapsedOidcSessions(
  db: SqliteAdapter,
  nextIntervalMs: number,
  now = Date.now()
): void {
  const intervalMs = storedRevalidationIntervalMs(db);
  if (intervalMs === 0 || intervalMs === nextIntervalMs) return;
  const rows = db
    .prepare(
      "SELECT key FROM key_value WHERE namespace = ? AND json_extract(value, '$.oidc') IS NOT NULL"
    )
    .all(NAMESPACE) as { key: string }[];
  for (const row of rows) {
    let record: Lifetime | null;
    try {
      record = read(db, row.key);
    } catch {
      continue;
    }
    const grant = record?.oidc;
    if (!record || !grant || record.revoked || !Number.isFinite(grant.checkedAt)) continue;
    if (now < grant.checkedAt + intervalMs + OIDC_REVALIDATION_GRACE_MS) continue;
    write(db, row.key, { exp: record.exp, revoked: true });
  }
}

/**
 * Change a stored grant. Returns false, and writes nothing, when the session ended or lost its
 * grant in the meantime, so a sign-out during an in-flight refresh wins.
 */
export function updateOidcSessionGrant(jti: string, patch: Partial<OidcSessionGrant>): boolean {
  return writeGrant(jti, (stored) => (stored ? { ...stored, ...patch } : null));
}

function writeGrant(
  jti: string,
  next: (stored: OidcSessionGrant | undefined) => OidcSessionGrant | null
): boolean {
  const db = getDbInstance();
  const key = `jti:${jti}`;
  let written = false;
  db.immediate(() => {
    pruneExpired(db);
    const record = read(db, key);
    const grant = record && !record.revoked ? next(record.oidc) : null;
    if (!record || !grant) return;
    const refreshToken = sealRefreshToken(grant.refreshToken, record.oidc?.refreshToken);
    write(db, key, { ...record, oidc: { ...grant, refreshToken } });
    written = true;
  });
  // A rotated token must be durable before anything can use it (see revokeDashboardSession).
  if (written) db.flush?.();
  return written;
}

/** encrypt() passes its input through without a key, on failure, and when it looks encrypted. */
function sealRefreshToken(token: string | null, stored: string | null | undefined): string {
  if (token && token === stored) return token;
  const sealed = looksEncrypted(token) ? null : encrypt(token);
  if (!sealed || !looksEncrypted(sealed)) throw new Error("OIDC refresh token was not encrypted");
  return sealed;
}

/** Forget every stored grant: the mode was turned off, or a password change ended the sessions. */
export function clearOidcSessionGrants(db: Pick<SqliteAdapter, "prepare">): void {
  db.prepare(
    "UPDATE key_value SET value = json_remove(value, '$.oidc') WHERE namespace = ? AND json_extract(value, '$.oidc') IS NOT NULL"
  ).run(NAMESPACE);
}
