import type { OperatorCredentialKind } from "@/lib/api/operatorCredential";
import {
  beginMfaAttempt,
  checkCurrentManagementPassword,
  mfaErrorResponse,
  recordMfaFailure,
} from "@/server/auth/mfaRouteSupport";
import { CURRENT_PASSWORD_HEADER } from "@/shared/constants/currentPasswordHeader";

function readCurrentPassword(request: Request): string {
  const value = request.headers.get(CURRENT_PASSWORD_HEADER) || "";
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/**
 * Ask a dashboard session for the current password before an action that replaces the login
 * settings. The local CLI and an instance with login disabled are not asked, and neither is a
 * session on an instance without a password. Wrong passwords count toward the login lockout.
 *
 * @returns the response to send, or null to go ahead
 */
export async function requireCurrentPassword(
  request: Request,
  operator: OperatorCredentialKind,
  auditAction: string
): Promise<Response | null> {
  if (operator !== "dashboard_session") return null;

  const started = await beginMfaAttempt(request, auditAction);
  if (started.blocked) return started.blocked;
  try {
    const password = readCurrentPassword(request);
    const check = await checkCurrentManagementPassword(password);
    if (check !== "invalid") return null;
    if (!password) {
      return mfaErrorResponse(403, "The current password is required for this action", {
        code: "PASSWORD_REQUIRED",
      });
    }
    return recordMfaFailure(started.attempt, {
      action: `${auditAction}.failed`,
      reason: "invalid_password",
      message: "Invalid current password",
    });
  } finally {
    started.attempt.release();
  }
}
