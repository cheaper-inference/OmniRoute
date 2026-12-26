import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance/index";
import { getCachedSettings } from "@/lib/db/settings";
import { cookies } from "next/headers";
import {
  ensurePersistentManagementPasswordHash,
  getStoredManagementPassword,
  isKnownInsecureManagementPassword,
  isStoredManagementPasswordKnownInsecure,
  verifyManagementPassword,
} from "@/lib/auth/managementPassword";
import { isNextBuildPhase } from "@/lib/buildPhase";
import { isOidcPasswordLoginDisabled } from "@/lib/auth/oidcPasswordGate";
import { getPasskeyLoginState } from "@/lib/auth/passkeyMode";
import { loginSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import {
  beginLoginAttempt,
  clearLoginAttempts,
  endLoginAttempt,
  recordLoginFailure,
} from "@/server/auth/loginGuard";
import { AUTHZ_HEADER_TRUSTED_PEER_IP } from "@/server/authz/headers";
import {
  MFA_PENDING_COOKIE,
  getDashboardJwtSecret,
  mintDashboardSessionToken,
  mintMfaPendingToken,
  dashboardSessionMaxAgeSeconds,
} from "@/shared/utils/dashboardSessionToken";
import { isMfaRequiredForRequest } from "@/server/auth/dashboardMfa";
import { mfaPendingCookieOptions } from "@/server/auth/mfaRouteSupport";
import {
  getLoginLockoutKey,
  getLoginSourceScope,
  isHostOperatorRequest,
} from "@/server/auth/loginPeer";
import { getRequestPeerLocality } from "@/shared/utils/apiAuth";

/**
 * Whether the module-level missing-JWT_SECRET warning should fire. It is
 * suppressed while `next build` imports this route to collect page data, where
 * the secret is legitimately absent (the operator supplies it at container
 * start) and the FATAL wording is misleading rather than actionable (#16320).
 * The POST handler still fails closed when the secret is missing at runtime.
 */
function shouldWarnMissingJwtSecret(): boolean {
  return !process.env.JWT_SECRET && !isNextBuildPhase();
}

// SECURITY: No hardcoded fallback — JWT_SECRET must be configured.
if (shouldWarnMissingJwtSecret()) {
  console.error("[SECURITY] FATAL: JWT_SECRET is not set. Login authentication is disabled.");
}

// Test seam for cookie store injection without affecting runtime behavior.
export const authRouteInternals = {
  getCookieStore: cookies,
  /** True when the module-level missing-JWT_SECRET warning should fire (#16320). */
  shouldWarnMissingJwtSecret,
};

export async function POST(request: NextRequest) {
  const auditContext = getAuditRequestContext(request);
  // Slot reserved by the guard while the password is verified; released on every exit.
  let heldSlotKey: string | null | undefined;
  let holdsSlot = false;

  try {
    // Fail-fast if JWT_SECRET is not configured
    if (!process.env.JWT_SECRET) {
      logAuditEvent({
        action: "auth.login.misconfigured",
        actor: "system",
        target: "dashboard-auth",
        resourceType: "auth_session",
        status: "failed",
        ipAddress: auditContext.ipAddress || undefined,
        requestId: auditContext.requestId,
        metadata: { reason: "missing_jwt_secret" },
      });
      return NextResponse.json(
        { error: "Server misconfigured: JWT_SECRET not set. Contact administrator." },
        { status: 500 }
      );
    }

    let rawBody;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        {
          error: {
            message: "Invalid request",
            details: [{ field: "body", message: "Invalid JSON body" }],
          },
        },
        { status: 400 }
      );
    }

    // Zod validation
    const validation = validateBody(loginSchema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const password = typeof validation.data.password === "string" ? validation.data.password : "";
    if (!password) {
      return NextResponse.json({ error: "Invalid password payload" }, { status: 400 });
    }
    const settings = await getCachedSettings();
    const trustedPeerIp = process.env.OMNIROUTE_PEER_STAMP_TOKEN
      ? request.headers.get(AUTHZ_HEADER_TRUSTED_PEER_IP)
      : null;
    const clientIp = trustedPeerIp || auditContext.ipAddress || null;
    const lockoutKey = getLoginLockoutKey(request, auditContext.ipAddress);

    if (isOidcPasswordLoginDisabled(settings)) {
      logAuditEvent({
        action: "auth.login.password_disabled_by_oidc",
        actor: "anonymous",
        target: "dashboard-auth",
        resourceType: "auth_session",
        status: "failed",
        ipAddress: clientIp || undefined,
        requestId: auditContext.requestId,
        metadata: { reason: "password_login_disabled_when_oidc_active" },
      });
      return NextResponse.json(
        { error: "Password login is disabled when OIDC is active. Please sign in with OIDC." },
        { status: 403 }
      );
    }

    const bruteForceEnabled = settings.bruteForceProtection !== false;

    const guardCheck = beginLoginAttempt(lockoutKey, { enabled: bruteForceEnabled });
    if (!guardCheck.allowed) {
      logAuditEvent({
        action: "auth.login.locked",
        actor: "anonymous",
        target: "dashboard-auth",
        resourceType: "auth_session",
        status: "failed",
        ipAddress: clientIp || undefined,
        requestId: auditContext.requestId,
        metadata: { retryAfterSeconds: guardCheck.retryAfterSeconds || 0 },
      });
      return NextResponse.json(
        { error: "Too many failed attempts. Try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(guardCheck.retryAfterSeconds || 60) },
        }
      );
    }

    holdsSlot = true;
    heldSlotKey = lockoutKey;

    // Passkey-only: refuse a remote password before any bcrypt or hash migration.
    // Loopback stays open so the owner can recover from the host. A stored "only"
    // with no remote passkey is already downgraded to "on" inside getPasskeyLoginState.
    // This is a policy refusal, not a bad password, so it does not count as a failure.
    const passkeyState = await getPasskeyLoginState();
    if (passkeyState.effectiveMode === "only" && !isHostOperatorRequest(request)) {
      logAuditEvent({
        action: "auth.login.password_disabled_by_passkey",
        actor: "anonymous",
        target: "dashboard-auth",
        resourceType: "auth_session",
        status: "failed",
        ipAddress: clientIp || undefined,
        requestId: auditContext.requestId,
        metadata: { reason: "passkey_only_remote", peerLocality: getRequestPeerLocality(request) },
      });
      return NextResponse.json(
        { error: "Password login is disabled. Sign in with a passkey.", passkeyOnly: true },
        { status: 403, headers: { "Cache-Control": "no-store" } }
      );
    }

    const passwordState = await ensurePersistentManagementPasswordHash({
      settings,
      source: "auth.login",
    });
    const storedHash = getStoredManagementPassword(passwordState.settings);

    if (!storedHash) {
      logAuditEvent({
        action: "auth.login.setup_required",
        actor: "anonymous",
        target: "dashboard-auth",
        resourceType: "auth_session",
        status: "failed",
        ipAddress: auditContext.ipAddress || undefined,
        requestId: auditContext.requestId,
        metadata: { reason: "missing_persisted_password" },
      });
      return NextResponse.json(
        { error: "No password configured. Complete onboarding first.", needsSetup: true },
        { status: 403 }
      );
    }

    const isValid = await verifyManagementPassword(password, storedHash);

    // #8336: tag the origin scope so the audit view can distinguish a mistyped
    // password from the host itself / the LAN (loopback / private) from a
    // genuinely external attempt, instead of every failure reading as intrusion.
    const sourceScope = getLoginSourceScope(request, auditContext.ipAddress);

    // #13679 (PR D, item #5): the well-known INITIAL_PASSWORD placeholder shipped
    // in .env.example / contrib/podman/omniroute.container / docker deploy
    // manifests is a public, guessable credential. Anyone who knows it (i.e.
    // everyone) can otherwise sign in from anywhere the dashboard is reachable.
    // `ensurePersistentManagementPasswordHash()` already warns loudly on boot,
    // but that is a log line, not a control — refuse the login here instead
    // whenever it matches AND the request is not loopback, forcing the operator
    // to rotate the password from a trusted local console first. Locality comes
    // from the socket peer the authz pipeline stamped, not from forwarding
    // headers: a remote caller can send `X-Forwarded-For: 127.0.0.1` at will.
    // The match is decided on the STORED hash as well as the submitted string: bcrypt
    // accepts inputs other than the placeholder itself, and those must be refused too.
    if (
      isValid &&
      !isHostOperatorRequest(request) &&
      (isKnownInsecureManagementPassword(password) ||
        (await isStoredManagementPasswordKnownInsecure(storedHash)))
    ) {
      logAuditEvent({
        action: "auth.login.insecure_default_blocked",
        actor: "anonymous",
        target: "dashboard-auth",
        resourceType: "auth_session",
        status: "failed",
        ipAddress: auditContext.ipAddress || undefined,
        requestId: auditContext.requestId,
        metadata: {
          reason: "well_known_default_password_non_loopback",
          sourceScope,
          peerLocality: getRequestPeerLocality(request),
        },
      });
      return NextResponse.json(
        {
          error:
            "The management password is still set to the well-known default. " +
            "Log in from localhost and change it before signing in remotely.",
        },
        { status: 403 }
      );
    }

    if (isValid) {
      const forceSecureCookie = process.env.AUTH_COOKIE_SECURE === "true";
      const forwardedProtoHeader = request.headers.get("x-forwarded-proto") || "";
      const forwardedProto = forwardedProtoHeader.split(",")[0].trim().toLowerCase();
      const isHttpsRequest = forwardedProto === "https" || request.nextUrl?.protocol === "https:";
      const useSecureCookie = forceSecureCookie || isHttpsRequest;

      // Opt-in TOTP: the password is only the first factor. Hand back a short-lived pending
      // token (no session claim) that /api/auth/mfa/verify trades for the session. The
      // failure counter is deliberately NOT cleared here — the login is not complete, and
      // resetting it would hand a fresh lockout budget to whoever brute-forces the code.
      if (isMfaRequiredForRequest(request)) {
        const pendingToken = await mintMfaPendingToken(getDashboardJwtSecret()!);
        const pendingCookieStore = await authRouteInternals.getCookieStore();
        pendingCookieStore.set(
          MFA_PENDING_COOKIE,
          pendingToken,
          mfaPendingCookieOptions(useSecureCookie)
        );
        logAuditEvent({
          action: "auth.login.mfa_required",
          actor: "anonymous",
          target: "dashboard-auth",
          resourceType: "auth_session",
          status: "pending",
          ipAddress: auditContext.ipAddress || undefined,
          requestId: auditContext.requestId,
          metadata: { sourceScope },
        });
        return NextResponse.json({ success: false, mfaRequired: true });
      }

      const token = await mintDashboardSessionToken(getDashboardJwtSecret()!);

      const cookieStore = await authRouteInternals.getCookieStore();
      cookieStore.set("auth_token", token, {
        httpOnly: true,
        secure: useSecureCookie,
        sameSite: "lax",
        path: "/",
        // Bound the cookie lifetime to the JWT's expiry so the browser drops it
        // on the same schedule the token stops being valid (Seg3 hardening).
        // Both read dashboardSessionMaxAgeSeconds: 30 d unless
        // DASHBOARD_SESSION_MAX_AGE_HOURS shortens the session.
        maxAge: dashboardSessionMaxAgeSeconds(),
      });

      logAuditEvent({
        action: "auth.login.success",
        actor: "admin",
        target: "dashboard-auth",
        resourceType: "auth_session",
        status: "success",
        ipAddress: auditContext.ipAddress || undefined,
        requestId: auditContext.requestId,
        metadata: {
          hasStoredPassword: Boolean(storedHash),
          passwordMigrated: passwordState.migrated,
          secureCookie: useSecureCookie,
        },
      });

      clearLoginAttempts(lockoutKey);
      return NextResponse.json({ success: true });
    }

    const failureDecision = recordLoginFailure(lockoutKey, { enabled: bruteForceEnabled });

    logAuditEvent({
      action: "auth.login.failed",
      actor: "anonymous",
      target: "dashboard-auth",
      resourceType: "auth_session",
      status: "failed",
      ipAddress: auditContext.ipAddress || undefined,
      requestId: auditContext.requestId,
      metadata: {
        reason: "invalid_password",
        lockedOut: failureDecision.allowed === false,
        sourceScope,
        internalOrigin: sourceScope === "loopback" || sourceScope === "private",
      },
    });

    if (!failureDecision.allowed) {
      return NextResponse.json(
        { error: "Too many failed attempts. Try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(failureDecision.retryAfterSeconds || 60) },
        }
      );
    }

    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  } catch (error) {
    console.error("[AUTH] Login failed:", error);
    logAuditEvent({
      action: "auth.login.error",
      actor: "system",
      target: "dashboard-auth",
      resourceType: "auth_session",
      status: "failed",
      ipAddress: auditContext.ipAddress || undefined,
      requestId: auditContext.requestId,
      metadata: {
        message: error instanceof Error ? error.message : "unknown_error",
      },
    });
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  } finally {
    if (holdsSlot) endLoginAttempt(heldSlotKey);
  }
}
