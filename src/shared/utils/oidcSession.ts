/**
 * Dependency-free rules for OIDC session revalidation, shared by the session verifier,
 * the settings store, the authz pipeline and the dashboard client.
 */

/** Minutes between identity provider checks of an OIDC dashboard session; 0 turns them off. */
export const OIDC_REVALIDATION_SETTING = "oidcSessionRevalidationMinutes";
export const OIDC_REVALIDATION_MAX_MINUTES = 24 * 60;

/**
 * OIDC sessions issued before this second (unix seconds) are no longer valid, whether
 * revalidation is currently on or off. Set when revalidation is turned on from 0.
 */
export const OIDC_SESSIONS_VALID_AFTER_SETTING = "oidcSessionsValidAfter";

/** How long an overdue check may stay unanswered before the session stops being accepted. */
export const OIDC_REVALIDATION_GRACE_MS = 10 * 60_000;

/** Session JWT claim set by the OIDC callback; password and passkey sessions do not have it. */
export const OIDC_SESSION_CLAIM = "oidc";

/**
 * Short-lived cookie the dashboard sets on pointer or keyboard input. Background polling does not
 * renew it, so the server can tell a person from an open tab. It is a hint, not a credential.
 */
export const DASHBOARD_ACTIVITY_COOKIE = "omniroute_active";
export const DASHBOARD_ACTIVITY_SECONDS = 60;

/** The configured check interval in milliseconds, or 0 when the mode is off. */
export function oidcRevalidationIntervalMs(settings: Record<string, unknown>): number {
  const minutes = settings[OIDC_REVALIDATION_SETTING];
  if (typeof minutes !== "number" || !Number.isFinite(minutes) || minutes <= 0) return 0;
  return Math.min(minutes, OIDC_REVALIDATION_MAX_MINUTES) * 60_000;
}

/**
 * Final deadline for a live OIDC session (unix milliseconds). Once a failed check pins
 * `deadlineAt`, raising the interval cannot extend it; shortening the interval can tighten it.
 */
export function oidcSessionDeadlineAt(
  checkedAt: number,
  intervalMs: number,
  deadlineAt?: number
): number {
  const computed = checkedAt + intervalMs + OIDC_REVALIDATION_GRACE_MS;
  return typeof deadlineAt === "number" && Number.isFinite(deadlineAt)
    ? Math.min(deadlineAt, computed)
    : computed;
}
