import { logAuditEvent } from "@/lib/compliance/index";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { passkeyLoginVerifySchema } from "@/shared/validation/passkeySchemas";
import { isMfaRequiredForRequest } from "@/server/auth/dashboardMfa";
import {
  mfaPendingCookieOptions,
  sessionCookieOptions,
  shouldUseSecureAuthCookie,
} from "@/server/auth/mfaRouteSupport";
import { getPasskeyById, updatePasskeyUsage } from "@/lib/db/passkeys";
import { getPasskeyLoginState } from "@/lib/auth/passkeyMode";
import { passkeyCeremony } from "@/lib/auth/passkey";
import {
  passkeyError,
  passkeyJson,
  passkeyRouteInternals,
  readJsonBody,
  isPasskeyError,
  consumePasskeyCeremony,
  type ConsumedPasskeyChallenge,
} from "@/lib/auth/passkeyHttp";
import { openPasskeyAttempt, type PasskeyAttempt } from "@/server/auth/passkeyAttempt";
import {
  DASHBOARD_SESSION_COOKIE,
  MFA_PENDING_COOKIE,
  getDashboardJwtSecret,
  mintDashboardSessionToken,
  mintMfaPendingToken,
} from "@/shared/utils/dashboardSessionToken";

export const dynamic = "force-dynamic";

const NOT_VERIFIED = "The passkey could not be verified.";

/**
 * POST /api/auth/passkey/login/verify — public, exact path.
 * The challenge cookie is consumed before the assertion is checked. A miss,
 * expiry, or replay is 400 and does not count toward the login limiter.
 */
export async function POST(request: Request) {
  let attempt: PasskeyAttempt | undefined;
  try {
    const secret = getDashboardJwtSecret();
    if (!secret) return passkeyError(500, "Server misconfigured: JWT_SECRET not set.");

    const body = await readJsonBody(request);
    if (isPasskeyError(body)) return body;
    const validation = validateBody(passkeyLoginVerifySchema, body);
    if (isValidationFailure(validation)) {
      return passkeyError(400, "Invalid passkey assertion.");
    }

    const ceremony = await consumePasskeyCeremony(request, "login");
    if ("response" in ceremony) return ceremony.response;
    const { challenge } = ceremony;

    const state = await getPasskeyLoginState();
    if (!state.available) return passkeyError(404, "Passkey sign-in is not available.");

    const opened = await openPasskeyAttempt(request, "auth.passkey.login.failed");
    if ("blocked" in opened) return opened.blocked;
    attempt = opened.attempt;

    const stored = getPasskeyById(validation.data.id);
    if (!stored || stored.rpId !== challenge.rpID) return attempt.fail(NOT_VERIFIED);
    const newCounter = await verifyAssertion(validation.data, stored, challenge);
    if (newCounter === null || !updatePasskeyUsage(stored.id, newCounter)) {
      return attempt.fail(NOT_VERIFIED);
    }
    return await issuePasskeySession(request, secret, stored, attempt);
  } catch (error) {
    console.error(
      "[AUTH] Passkey login verify failed:",
      error instanceof Error ? error.name : "unknown"
    );
    return passkeyError(500, "Internal server error");
  } finally {
    attempt?.release();
  }
}

type StoredPasskey = NonNullable<ReturnType<typeof getPasskeyById>>;
/** The authenticator's new counter when the assertion verifies for this challenge, else null. */
async function verifyAssertion(
  data: ReturnType<typeof passkeyLoginVerifySchema.parse>,
  stored: StoredPasskey,
  challenge: ConsumedPasskeyChallenge
): Promise<number | null> {
  const { id, rawId, type, response, clientExtensionResults, authenticatorAttachment } = data;
  try {
    const verified = await passkeyCeremony.verifyAuthenticationResponse({
      response: { id, rawId, type, response, clientExtensionResults, authenticatorAttachment },
      expectedChallenge: challenge.challenge,
      expectedOrigin: challenge.origin,
      expectedRPID: challenge.rpID,
      requireUserVerification: true,
      credential: {
        id: stored.id,
        publicKey: new Uint8Array(stored.publicKey),
        counter: stored.counter,
        transports: stored.transports,
      },
    });
    const info = verified.authenticationInfo;
    const matches = info.origin === challenge.origin && info.rpID === challenge.rpID;
    return verified.verified && matches ? info.newCounter : null;
  } catch (error) {
    console.error(
      "[AUTH] Passkey assertion rejected:",
      error instanceof Error ? error.name : "unknown"
    );
    return null;
  }
}

/** Second factor still applies: a passkey login with MFA on gets the pending cookie, not a session. */
async function issuePasskeySession(
  request: Request,
  secret: Uint8Array,
  stored: StoredPasskey,
  attempt: PasskeyAttempt
): Promise<Response> {
  const secure = shouldUseSecureAuthCookie(request);
  const cookieStore = await passkeyRouteInternals.getCookieStore();
  if (isMfaRequiredForRequest(request)) {
    const pending = await mintMfaPendingToken(secret, { passkeyId: stored.id });
    cookieStore.set(MFA_PENDING_COOKIE, pending, mfaPendingCookieOptions(secure));
    logAuditEvent({
      action: "auth.passkey.login.mfa_required",
      actor: "anonymous",
      target: "dashboard-auth",
      resourceType: "auth_session",
      status: "pending",
      metadata: { passkeyId: stored.id },
    });
    return passkeyJson({ success: false, mfaRequired: true });
  }

  attempt.clearFailures();
  const token = await mintDashboardSessionToken(secret, { passkeyId: stored.id });
  cookieStore.set(DASHBOARD_SESSION_COOKIE, token, sessionCookieOptions(secure));
  logAuditEvent({
    action: "auth.passkey.login.success",
    actor: "admin",
    target: "dashboard-auth",
    resourceType: "auth_session",
    status: "success",
    metadata: { passkeyId: stored.id, rpId: stored.rpId },
  });
  return passkeyJson({ success: true });
}
