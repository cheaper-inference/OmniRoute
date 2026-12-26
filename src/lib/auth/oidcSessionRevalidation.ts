/**
 * Periodic check of an OIDC dashboard session with the identity provider (opt-in, #23821).
 *
 * The check is a standard refresh token grant. This module only makes the check and stores its
 * outcome; `verifyDashboardSessionToken` reads that outcome, so every consumer of the session
 * cookie follows it. The authz pipeline decides when a request may trigger a check.
 */
import { errors, type JWTPayload } from "jose";
import { opaqueTokenFingerprint } from "@omniroute/open-sse/utils/opaqueTokenFingerprint.ts";
import { logAuditEvent } from "@/lib/compliance/index";
import {
  readOidcSessionGrant,
  revokeDashboardSession,
  updateOidcSessionGrant,
  type OidcSessionGrant,
} from "@/lib/db/dashboardSessions";
import { getCachedSettings } from "@/lib/db/readCache";
import { readSignedDashboardSessionToken } from "@/shared/utils/dashboardSessionToken";
import {
  OIDC_SESSION_CLAIM,
  oidcRevalidationIntervalMs,
  oidcSessionDeadlineAt,
} from "@/shared/utils/oidcSession";
import {
  discoverOidcEndpoints,
  oidcAdmissionError,
  oidcSubjectAdmissionError,
  postOidcTokenRequest,
  readOidcDashboardConfig,
  verifyOidcIdToken,
  type OidcDashboardConfig,
  type OidcEndpoints,
} from "./oidcDashboard";

/** Pause between attempts while the provider gives no usable answer. */
const RETRY_MS = 60_000;

type CheckResult =
  | { outcome: "valid" }
  /** The provider, or the admission policy, no longer accepts the user. */
  | { outcome: "ended"; reason: string }
  /** No decision about the user: the session lives on until the grace period is over. */
  | { outcome: "unavailable"; reason: string };

/** Key-set problems say nothing about the user, unlike a bad signature or claim. */
const JWKS_ERROR_CODES = new Set([
  "ERR_JOSE_GENERIC",
  "ERR_JWKS_INVALID",
  "ERR_JWKS_MULTIPLE_MATCHING_KEYS",
  "ERR_JWKS_NO_MATCHING_KEY",
  "ERR_JWKS_TIMEOUT",
]);

/** Checks in progress, by session id. Parallel requests share one, so a token is sent once. */
const inFlight = new Map<string, Promise<void>>();

/** Check the session behind `token` if its interval has passed. Never throws. */
export async function revalidateOidcSessionIfDue(token: string | null | undefined): Promise<void> {
  if (!token) return;
  try {
    const settings = (await getCachedSettings()) as Record<string, unknown>;
    const intervalMs = oidcRevalidationIntervalMs(settings);
    if (intervalMs === 0) return;
    const session = await readSignedDashboardSessionToken(token);
    if (!session?.jti || session[OIDC_SESSION_CLAIM] !== true) return;

    const { jti } = session;
    // Nothing is awaited between the lookup and the set, so two requests cannot both start one.
    let check = inFlight.get(jti);
    if (!check) {
      check = checkSession(session, jti, token, settings, intervalMs).finally(() =>
        inFlight.delete(jti)
      );
      inFlight.set(jti, check);
    }
    await check;
  } catch (error) {
    // The stored check time did not move, so the session still ends when the grace period does.
    console.error(
      "[auth] OIDC session check failed:",
      error instanceof Error ? error.name : typeof error
    );
  }
}

async function checkSession(
  session: JWTPayload,
  jti: string,
  token: string,
  settings: Record<string, unknown>,
  intervalMs: number
): Promise<void> {
  const grant = readOidcSessionGrant(jti);
  if (!grant) return;
  const dueAt = grant.checkedAt + intervalMs;
  const graceEndsAt = oidcSessionDeadlineAt(grant.checkedAt, intervalMs, grant.deadlineAt);
  const startedAt = Date.now();
  // retryAt means the last attempt failed. That deadline is final even if the interval is raised,
  // and retries stay on the retry schedule until a check succeeds or the deadline passes.
  if (grant.retryAt !== undefined) {
    if (startedAt >= graceEndsAt) {
      return endSession(session, jti, token, unavailableEndReason(grant.retryReason));
    }
    if (startedAt < grant.retryAt) return;
  } else if (startedAt < dueAt) {
    return;
  }

  const result = await askProvider(jti, grant, readOidcDashboardConfig(settings));
  const now = Date.now();
  if (result.outcome === "valid") {
    updateOidcSessionGrant(jti, {
      checkedAt: now,
      retryAt: undefined,
      retryReason: undefined,
      deadlineAt: undefined,
    });
  } else if (result.outcome === "ended") {
    endSession(session, jti, token, result.reason);
  } else if (now >= graceEndsAt) {
    endSession(session, jti, token, unavailableEndReason(result.reason));
  } else if (
    updateOidcSessionGrant(jti, {
      retryAt: now + RETRY_MS,
      retryReason: result.reason,
      deadlineAt: graceEndsAt,
    })
  ) {
    console.warn(`[auth] OIDC session check got no decision (${result.reason}); will retry`);
  }
}

function unavailableEndReason(reason?: string): string {
  return reason === "oidc_not_configured" ? "oidc_not_configured" : "provider_unavailable";
}

function endSession(session: JWTPayload, jti: string, token: string, reason: string): void {
  revokeDashboardSession(session, token);
  logAuditEvent({
    action: "auth.oidc.session_ended",
    actor: "system",
    target: "dashboard-auth",
    resourceType: "auth_session",
    status: "success",
    metadata: { reason, sessionFingerprint: opaqueTokenFingerprint(jti) },
  });
}

async function askProvider(
  jti: string,
  grant: OidcSessionGrant,
  config: OidcDashboardConfig | null
): Promise<CheckResult> {
  if (!config) return { outcome: "unavailable", reason: "oidc_not_configured" };
  // Never hand one provider's token to another one.
  if (config.issuerBase !== grant.issuer || config.clientId !== grant.clientId) {
    return { outcome: "ended", reason: "provider_changed" };
  }
  if (!grant.refreshToken) return { outcome: "unavailable", reason: "refresh_token_unreadable" };

  const endpoints = await discoverOidcEndpoints(config);
  const answer = await requestRefresh(grant.refreshToken, config, endpoints);
  if (answer.outcome !== "granted") return answer;
  const { body } = answer;

  // The provider may already have retired the old token: save the new one before anything else.
  // False means the session ended while we waited, and that decision stands.
  const rotated = body.refresh_token;
  if (typeof rotated === "string" && rotated && rotated !== grant.refreshToken) {
    if (!updateOidcSessionGrant(jti, { refreshToken: rotated })) return { outcome: "valid" };
  }

  // A provider may omit the ID token here (OpenID Connect Core 12.2). The grant is known to be
  // good, so roles cannot be checked again, but the subject/email allowlist still applies to the
  // identity saved from the first ID token.
  if (body.id_token === undefined || body.id_token === null) {
    const subjectError = oidcSubjectAdmissionError(grant.sub, grant.email ?? "", config);
    return subjectError ? { outcome: "ended", reason: subjectError } : { outcome: "valid" };
  }
  return checkRefreshedIdToken(String(body.id_token), grant, config, endpoints);
}

/** Send the refresh token grant. Only a usable success answer is `granted`. */
async function requestRefresh(
  refreshToken: string,
  config: OidcDashboardConfig,
  endpoints: OidcEndpoints
): Promise<CheckResult | { outcome: "granted"; body: Record<string, unknown> }> {
  let response: Response;
  let body: Record<string, unknown>;
  try {
    response = await postOidcTokenRequest(endpoints, config, {
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    });
    const parsed: unknown = await response.json();
    body = parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
  } catch {
    return { outcome: "unavailable", reason: "token_endpoint_no_answer" };
  }
  if (!response.ok) {
    // Only invalid_grant is about this user. Any other error, invalid_client for example, is a
    // configuration or provider problem and must not sign everybody out at once.
    return response.status < 500 && body.error === "invalid_grant"
      ? { outcome: "ended", reason: "invalid_grant" }
      : { outcome: "unavailable", reason: `token_endpoint_http_${response.status}` };
  }
  if (typeof body.access_token !== "string" || !body.access_token) {
    return { outcome: "unavailable", reason: "token_response_invalid" };
  }
  return { outcome: "granted", body };
}

async function checkRefreshedIdToken(
  idToken: string,
  grant: OidcSessionGrant,
  config: OidcDashboardConfig,
  endpoints: OidcEndpoints
): Promise<CheckResult> {
  let payload: JWTPayload;
  try {
    payload = await verifyOidcIdToken(idToken, config, endpoints, ["exp", "iat"]);
  } catch (error) {
    return error instanceof errors.JOSEError && !JWKS_ERROR_CODES.has(error.code)
      ? { outcome: "ended", reason: "id_token_invalid" }
      : { outcome: "unavailable", reason: "jwks_unavailable" };
  }
  // Core 12.2: same issuer and subject. The nonce is normally absent; if present it must match.
  if (
    payload.iss !== grant.iss ||
    payload.sub !== grant.sub ||
    (payload.nonce !== undefined && payload.nonce !== grant.nonce)
  ) {
    return { outcome: "ended", reason: "identity_mismatch" };
  }
  const admissionError = oidcAdmissionError(payload, config);
  return admissionError ? { outcome: "ended", reason: admissionError } : { outcome: "valid" };
}
