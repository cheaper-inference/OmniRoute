import { getAuditRequestContext } from "@/lib/compliance/index";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { passkeyRegisterOptionsSchema } from "@/shared/validation/passkeySchemas";
import { PASSKEY_MAX, getPasskeyExcludeCredentials } from "@/lib/db/passkeys";
import { confirmPasskeyPassword } from "@/lib/auth/passkeyPassword";
import {
  PASSKEY_RP_NAME,
  PASSKEY_SUPPORTED_ALGORITHMS,
  PASSKEY_USER_DISPLAY,
  PASSKEY_USER_NAME,
  issuePasskeyChallenge,
  passkeyCeremony,
  passkeyClientKey,
  passkeyUserIdBytes,
  resolvePasskeyRp,
} from "@/lib/auth/passkey";
import {
  isPasskeyError,
  passkeyError,
  passkeyJson,
  readJsonBody,
  requirePasskeySession,
  writePasskeyChallengeCookie,
} from "@/lib/auth/passkeyHttp";
import { openPasskeyAttempt, type PasskeyAttempt } from "@/server/auth/passkeyAttempt";

export const dynamic = "force-dynamic";

/**
 * POST /api/auth/passkey/register/options — management route.
 * Requires a dashboard session (even when requireLogin is false) and the
 * current password. The challenge is bound to that session's jti.
 */
export async function POST(request: Request) {
  let attempt: PasskeyAttempt | undefined;
  try {
    const session = await requirePasskeySession(request);
    if ("response" in session) return session.response;

    const userId = passkeyUserIdBytes();
    if (!userId) return passkeyError(500, "Server misconfigured: JWT_SECRET not set.");

    const body = await readJsonBody(request);
    if (isPasskeyError(body)) return body;
    const validation = validateBody(passkeyRegisterOptionsSchema, body);
    if (isValidationFailure(validation)) {
      return passkeyError(400, "Current password is required.");
    }

    const rp = resolvePasskeyRp(request);
    if (!rp) return passkeyError(400, "The request origin is not allowed for passkeys.");

    const opened = await openPasskeyAttempt(request, "auth.passkey.register.password");
    if ("blocked" in opened) return opened.blocked;
    attempt = opened.attempt;

    const denied = await confirmPasskeyPassword(request, validation.data.currentPassword, attempt);
    if (denied) return denied;

    if (getPasskeyExcludeCredentials().length >= PASSKEY_MAX) {
      return passkeyError(409, "Passkey limit reached (20).");
    }

    const options = await passkeyCeremony.generateRegistrationOptions({
      rpName: PASSKEY_RP_NAME,
      rpID: rp.rpID,
      userName: PASSKEY_USER_NAME,
      userDisplayName: PASSKEY_USER_DISPLAY,
      userID: new Uint8Array(userId),
      attestationType: "none",
      authenticatorSelection: { residentKey: "required", userVerification: "required" },
      supportedAlgorithmIDs: [...PASSKEY_SUPPORTED_ALGORITHMS],
      excludeCredentials: getPasskeyExcludeCredentials(),
    });
    const audit = getAuditRequestContext(request);
    const issued = issuePasskeyChallenge({
      kind: "register",
      challenge: options.challenge,
      origin: rp.origin,
      rpID: rp.rpID,
      clientKey: passkeyClientKey(request, audit.ipAddress || null),
      sessionJti: session.sessionJti,
    });
    if (!issued) return passkeyError(429, "Too many passkey ceremonies. Try again later.");
    await writePasskeyChallengeCookie(request, issued.id);
    return passkeyJson(options);
  } catch (error) {
    console.error(
      "[AUTH] Passkey register options failed:",
      error instanceof Error ? error.name : "unknown"
    );
    return passkeyError(500, "Internal server error");
  } finally {
    attempt?.release();
  }
}
