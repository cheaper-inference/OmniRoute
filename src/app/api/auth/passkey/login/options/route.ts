import { getDashboardJwtSecret } from "@/shared/utils/dashboardSessionToken";
import { getAuditRequestContext } from "@/lib/compliance/index";
import { getPasskeyLoginState } from "@/lib/auth/passkeyMode";
import {
  issuePasskeyChallenge,
  passkeyCeremony,
  passkeyClientKey,
  resolvePasskeyRp,
} from "@/lib/auth/passkey";
import {
  isPasskeyError,
  passkeyError,
  passkeyJson,
  readJsonBody,
  writePasskeyChallengeCookie,
} from "@/lib/auth/passkeyHttp";
import { openPasskeyAttempt, type PasskeyAttempt } from "@/server/auth/passkeyAttempt";

export const dynamic = "force-dynamic";

/**
 * POST /api/auth/passkey/login/options — public, exact path.
 * Discoverable credentials only: `allowCredentials` is empty so the response
 * does not list credential ids. 404 when passkey sign-in is not in effect.
 */
export async function POST(request: Request) {
  let attempt: PasskeyAttempt | undefined;
  try {
    if (!getDashboardJwtSecret()) {
      return passkeyError(500, "Server misconfigured: JWT_SECRET not set.");
    }
    const body = await readJsonBody(request);
    if (isPasskeyError(body)) return body;

    const rp = resolvePasskeyRp(request);
    if (!rp) return passkeyError(400, "The request origin is not allowed for passkeys.");

    const state = await getPasskeyLoginState();
    if (!state.available) return passkeyError(404, "Passkey sign-in is not available.");

    const opened = await openPasskeyAttempt(request, "auth.passkey.login.options");
    if ("blocked" in opened) return opened.blocked;
    attempt = opened.attempt;

    const options = await passkeyCeremony.generateAuthenticationOptions({
      rpID: rp.rpID,
      allowCredentials: [],
      userVerification: "required",
    });
    const audit = getAuditRequestContext(request);
    const issued = issuePasskeyChallenge({
      kind: "login",
      challenge: options.challenge,
      origin: rp.origin,
      rpID: rp.rpID,
      clientKey: passkeyClientKey(request, audit.ipAddress || null),
    });
    if (!issued) return passkeyError(429, "Too many passkey ceremonies. Try again later.");
    await writePasskeyChallengeCookie(request, issued.id);
    return passkeyJson({ ...options, allowCredentials: [] });
  } catch (error) {
    console.error(
      "[AUTH] Passkey login options failed:",
      error instanceof Error ? error.name : "unknown"
    );
    return passkeyError(500, "Internal server error");
  } finally {
    attempt?.release();
  }
}
