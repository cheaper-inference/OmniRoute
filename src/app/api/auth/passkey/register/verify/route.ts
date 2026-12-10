import { logAuditEvent } from "@/lib/compliance/index";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { passkeyRegisterVerifySchema } from "@/shared/validation/passkeySchemas";
import { createPasskey, getPasskeyById } from "@/lib/db/passkeys";
import { confirmPasskeyPassword } from "@/lib/auth/passkeyPassword";
import {
  PASSKEY_SUPPORTED_ALGORITHMS,
  passkeyCeremony,
  sanitizePasskeyName,
  sanitizeTransports,
} from "@/lib/auth/passkey";
import {
  isPasskeyError,
  passkeyError,
  passkeyJson,
  readJsonBody,
  requirePasskeySession,
  consumePasskeyCeremony,
  type ConsumedPasskeyChallenge,
} from "@/lib/auth/passkeyHttp";
import { openPasskeyAttempt, type PasskeyAttempt } from "@/server/auth/passkeyAttempt";

export const dynamic = "force-dynamic";

const NOT_VERIFIED = "The passkey could not be verified.";

/**
 * POST /api/auth/passkey/register/verify — management route.
 * Consumes the session-bound challenge before checking the password again,
 * then stores the credential. The public key never goes back to the client.
 */
export async function POST(request: Request) {
  let attempt: PasskeyAttempt | undefined;
  try {
    const session = await requirePasskeySession(request);
    if ("response" in session) return session.response;

    const body = await readJsonBody(request);
    if (isPasskeyError(body)) return body;
    const validation = validateBody(passkeyRegisterVerifySchema, body);
    if (isValidationFailure(validation)) {
      return passkeyError(400, "Invalid passkey registration.");
    }

    const ceremony = await consumePasskeyCeremony(request, "register", session.sessionJti);
    if ("response" in ceremony) return ceremony.response;
    const { challenge } = ceremony;

    const opened = await openPasskeyAttempt(request, "auth.passkey.register.failed");
    if ("blocked" in opened) return opened.blocked;
    attempt = opened.attempt;

    const denied = await confirmPasskeyPassword(request, validation.data.currentPassword, attempt);
    if (denied) return denied;

    const info = await verifyAttestation(validation.data, challenge);
    if (!info) return attempt.fail(NOT_VERIFIED);
    return storeRegisteredPasskey(validation.data, info, challenge, attempt);
  } catch (error) {
    console.error(
      "[AUTH] Passkey register verify failed:",
      error instanceof Error ? error.name : "unknown"
    );
    return passkeyError(500, "Internal server error");
  } finally {
    attempt?.release();
  }
}

type RegisterBody = ReturnType<typeof passkeyRegisterVerifySchema.parse>;
type RegistrationInfo = NonNullable<
  Awaited<ReturnType<typeof passkeyCeremony.verifyRegistrationResponse>>["registrationInfo"]
>;

/** Registration info when the attestation verifies for this challenge and carries a key, else null. */
async function verifyAttestation(
  data: RegisterBody,
  challenge: ConsumedPasskeyChallenge
): Promise<RegistrationInfo | null> {
  try {
    const verified = await passkeyCeremony.verifyRegistrationResponse({
      response: {
        id: data.id,
        rawId: data.rawId,
        type: data.type,
        response: data.response,
        clientExtensionResults: data.clientExtensionResults,
        authenticatorAttachment: data.authenticatorAttachment,
      },
      expectedChallenge: challenge.challenge,
      expectedOrigin: challenge.origin,
      expectedRPID: challenge.rpID,
      requireUserVerification: true,
      supportedAlgorithmIDs: [...PASSKEY_SUPPORTED_ALGORITHMS],
    });
    const info = verified.registrationInfo;
    if (!verified.verified || !info) return null;
    const rpMatches = !info.rpID || info.rpID === challenge.rpID;
    const hasKey = info.credential.publicKey.byteLength > 0;
    return info.origin === challenge.origin && rpMatches && hasKey ? info : null;
  } catch (error) {
    console.error(
      "[AUTH] Passkey registration rejected:",
      error instanceof Error ? error.name : "unknown"
    );
    return null;
  }
}

function storeRegisteredPasskey(
  data: RegisterBody,
  info: RegistrationInfo,
  challenge: ConsumedPasskeyChallenge,
  attempt: PasskeyAttempt
): Response {
  const credential = info.credential;
  const created = createPasskey({
    id: credential.id,
    name: sanitizePasskeyName(data.name),
    publicKey: credential.publicKey,
    counter: credential.counter,
    transports: sanitizeTransports(credential.transports ?? data.response.transports),
    rpId: challenge.rpID,
    deviceType: info.credentialDeviceType === "multiDevice" ? "multiDevice" : "singleDevice",
    backedUp: info.credentialBackedUp === true,
  });
  if (created === "limit") return passkeyError(409, "Passkey limit reached (20).");
  if (created === "exists") return passkeyError(409, "This passkey is already registered.");
  if (created !== "ok") return attempt.fail(NOT_VERIFIED);

  const stored = getPasskeyById(credential.id);
  logAuditEvent({
    action: "auth.passkey.register.success",
    actor: "admin",
    target: "dashboard-auth",
    resourceType: "auth_session",
    status: "success",
    metadata: { passkeyId: credential.id, rpId: challenge.rpID },
  });
  return passkeyJson({ passkey: stored ? publicView(stored) : { id: credential.id } });
}

function publicView(passkey: NonNullable<ReturnType<typeof getPasskeyById>>): {
  id: string;
  name: string;
  rpId: string;
  deviceType: string;
  backedUp: boolean;
  createdAt: string;
  lastUsedAt: string | null;
} {
  return {
    id: passkey.id,
    name: passkey.name,
    rpId: passkey.rpId,
    deviceType: passkey.deviceType,
    backedUp: passkey.backedUp,
    createdAt: passkey.createdAt,
    lastUsedAt: passkey.lastUsedAt,
  };
}
