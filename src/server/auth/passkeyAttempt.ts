/**
 * Passkey ceremonies share the dashboard login brute-force guard.
 * A failed assertion or a wrong enrolment password counts. A missing challenge,
 * a policy refusal, and a passkey-only 403 do not.
 */
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance/index";
import { getCachedSettings } from "@/lib/db/settings";
import {
  beginLoginAttempt,
  clearLoginAttempts,
  endLoginAttempt,
  recordLoginFailure,
} from "@/server/auth/loginGuard";
import { getLoginLockoutKey } from "@/server/auth/loginPeer";
import { passkeyError } from "@/lib/auth/passkeyHttp";

const LOCKED_MESSAGE = "Too many failed attempts. Try again later.";

export interface PasskeyAttempt {
  lockoutKey: string | null;
  release(): void;
  /** Count this attempt and answer 401, or 429 once the peer is locked out. */
  fail(message: string): Response;
  clearFailures(): void;
}

function lockedResponse(retryAfterSeconds: number | undefined): Response {
  const retryAfter = retryAfterSeconds || 60;
  return passkeyError(429, LOCKED_MESSAGE, {}, { "Retry-After": String(retryAfter) }, retryAfter);
}

export async function openPasskeyAttempt(
  request: Request,
  auditAction: string
): Promise<{ attempt: PasskeyAttempt } | { blocked: Response }> {
  const audit = getAuditRequestContext(request);
  const settings = await getCachedSettings();
  const bruteForceEnabled = settings.bruteForceProtection !== false;
  const lockoutKey = getLoginLockoutKey(request, audit.ipAddress || null);
  const decision = beginLoginAttempt(lockoutKey, { enabled: bruteForceEnabled });
  if (!decision.allowed) {
    logAuditEvent({
      action: `${auditAction}.locked`,
      actor: "anonymous",
      target: "dashboard-auth",
      resourceType: "auth_session",
      status: "failed",
      ipAddress: audit.ipAddress || undefined,
      requestId: audit.requestId,
      metadata: { retryAfterSeconds: decision.retryAfterSeconds || 0 },
    });
    return { blocked: lockedResponse(decision.retryAfterSeconds) };
  }

  let released = false;
  return {
    attempt: {
      lockoutKey,
      release() {
        if (released) return;
        released = true;
        endLoginAttempt(lockoutKey);
      },
      fail(message: string) {
        const failure = recordLoginFailure(lockoutKey, { enabled: bruteForceEnabled });
        logAuditEvent({
          action: auditAction,
          actor: "anonymous",
          target: "dashboard-auth",
          resourceType: "auth_session",
          status: "failed",
          ipAddress: audit.ipAddress || undefined,
          requestId: audit.requestId,
          metadata: { lockedOut: failure.allowed === false },
        });
        if (!failure.allowed) return lockedResponse(failure.retryAfterSeconds);
        return passkeyError(401, message);
      },
      clearFailures() {
        clearLoginAttempts(lockoutKey);
      },
    },
  };
}
