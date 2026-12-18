/**
 * Enrolment step-up. The password is checked through the login limiter.
 * A remote caller cannot enrol a passkey while the well-known default password
 * is still in use; loopback can, so the owner can add one from the host.
 */
import {
  ensurePersistentManagementPasswordHash,
  getStoredManagementPassword,
  isKnownInsecureManagementPassword,
  isStoredManagementPasswordKnownInsecure,
} from "@/lib/auth/managementPassword";
import { passkeyError } from "@/lib/auth/passkeyHttp";
import { checkCurrentManagementPassword } from "@/server/auth/mfaRouteSupport";
import { isHostOperatorRequest } from "@/server/auth/loginPeer";
import type { PasskeyAttempt } from "@/server/auth/passkeyAttempt";

const REMOTE_DEFAULT_PASSWORD =
  "The management password is still set to the well-known default. Change it from localhost before adding a passkey remotely.";

async function remoteDefaultPasswordBlocked(request: Request, password: string): Promise<boolean> {
  if (isHostOperatorRequest(request)) return false;
  if (isKnownInsecureManagementPassword(password)) return true;
  const state = await ensurePersistentManagementPasswordHash({ source: "auth.passkey.register" });
  const hash = getStoredManagementPassword(state.settings);
  if (!hash) return false;
  return isStoredManagementPasswordKnownInsecure(hash);
}

/** Null when the password is accepted. The response is ready to return otherwise. */
export async function confirmPasskeyPassword(
  request: Request,
  password: string,
  attempt: PasskeyAttempt
): Promise<Response | null> {
  const verdict = await checkCurrentManagementPassword(password);
  if (verdict === "missing") {
    return passkeyError(403, "No password configured. Complete onboarding first.");
  }
  if (verdict === "invalid") return attempt.fail("Invalid current password.");
  if (await remoteDefaultPasswordBlocked(request, password)) {
    return passkeyError(403, REMOTE_DEFAULT_PASSWORD);
  }
  attempt.clearFailures();
  return null;
}
