/**
 * A password change ends every dashboard session issued before it. The browser that made the change
 * stays signed in: read its session BEFORE the write (the cutoff ends it too), then swap its cookie
 * for one issued after the cutoff.
 */
import type { NextResponse } from "next/server";
import { sessionCookieOptions, shouldUseSecureAuthCookie } from "@/server/auth/mfaRouteSupport";
import {
  DASHBOARD_SESSION_COOKIE,
  getDashboardJwtSecret,
  mintDashboardSessionToken,
  verifyDashboardSessionToken,
} from "@/shared/utils/dashboardSessionToken";
import { OIDC_SESSION_CLAIM, oidcRevalidationIntervalMs } from "@/shared/utils/oidcSession";

type CallerSession = Awaited<ReturnType<typeof verifyDashboardSessionToken>>;

function readCookie(request: Request, name: string): string | null {
  for (const part of (request.headers.get("cookie") || "").split(";")) {
    const separator = part.indexOf("=");
    if (separator > 0 && part.slice(0, separator).trim() === name) {
      return part.slice(separator + 1).trim() || null;
    }
  }
  return null;
}

export function readCallerSession(request: Request): Promise<CallerSession> {
  return verifyDashboardSessionToken(readCookie(request, DASHBOARD_SESSION_COOKIE));
}

/**
 * An OIDC session under revalidation is the exception: the change deleted its refresh token, so a
 * new cookie could not be checked and this browser signs in through the provider again.
 *
 * @param session - what `readCallerSession` returned before the write
 * @param settings - the settings after the write
 */
export async function renewCallerSession(
  request: Request,
  response: NextResponse,
  session: CallerSession,
  settings: Record<string, unknown>
): Promise<void> {
  const secret = getDashboardJwtSecret();
  if (!session || !secret) return;
  const oidc = session[OIDC_SESSION_CLAIM];
  if (oidc === true && oidcRevalidationIntervalMs(settings) > 0) return;
  response.cookies.set(
    DASHBOARD_SESSION_COOKIE,
    await mintDashboardSessionToken(secret, { oidc, passkeyId: session.passkeyId }),
    sessionCookieOptions(shouldUseSecureAuthCookie(request))
  );
}
