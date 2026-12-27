import { NextResponse } from "next/server";
import { getCachedSettings } from "@/lib/db/readCache";
import { updateSettings } from "@/lib/db/settings";
import { storeOidcSessionGrant, type OidcSessionGrant } from "@/lib/db/dashboardSessions";
import { isEncryptionEnabled } from "@/lib/db/encryption";
import {
  clearOidcJwksCache,
  discoverOidcEndpoints,
  oidcAdmissionError,
  postOidcTokenRequest,
  readOidcDashboardConfig,
  verifyOidcIdToken,
} from "@/lib/auth/oidcDashboard";
import { decodeJwt } from "jose";
import { cookies } from "next/headers";
import { oidcRevalidationIntervalMs } from "@/shared/utils/oidcSession";
import { timingSafeCompare } from "@/shared/utils/timingSafeCompare";
import {
  getDashboardJwtSecret,
  mintDashboardSessionToken,
  dashboardSessionMaxAgeSeconds,
} from "@/shared/utils/dashboardSessionToken";
// Test seam (static) — allows tests to inject a cookie store and capture the minted auth_token.
// Mirrors the pattern in src/app/api/auth/login/route.ts
export const oidcCallbackInternals = {
  getCookieStore: cookies,
  clearJwksCache: clearOidcJwksCache,
};

/**
 * GET /api/auth/oidc/callback
 * Completes OIDC login for the dashboard admin gate.
 * Exchanges authorization code, validates ID token, issues the same 30-day
 * auth_token JWT as the password login (marked as an OIDC session), sets the
 * cookie, and redirects to the dashboard. With session revalidation on, the
 * refresh token is stored encrypted with the session. Password login remains
 * available as fallback.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const returnedState = url.searchParams.get("state");
  // Compute origin early so ALL redirects (including error cases) are absolute.
  // Required by Next.js 16 in some test/runtime contexts and keeps behavior consistent with success path.
  const forwardedProtoEarly = (request.headers.get("x-forwarded-proto") || "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  const reqUrlEarly = new URL(request.url);
  const schemeEarly =
    forwardedProtoEarly === "https" || reqUrlEarly.protocol === "https:" ? "https" : "http";
  const hostEarly = request.headers.get("host") || request.headers.get("Host") || reqUrlEarly.host;
  const originEarly = `${schemeEarly}://${hostEarly}`;

  if (!code || !returnedState) {
    return NextResponse.redirect(new URL("/login?oidc_error=missing_code", originEarly));
  }

  // Validate state from cookie (via seam so tests can capture)
  const cookieStore = await oidcCallbackInternals.getCookieStore();
  const storedState = cookieStore.get("oidc_state")?.value;
  // Constant-time: `!==` short-circuits on the first differing byte, so
  // rejection time correlates with matching-prefix length (GHSA-7434-6q4c-33fh).
  // The sibling OAuth callback already compares `state` this way.
  if (!storedState || !timingSafeCompare(storedState, returnedState)) {
    return NextResponse.redirect(new URL("/login?oidc_error=invalid_state", originEarly));
  }

  // Clear state cookie
  cookieStore.set("oidc_state", "", {
    httpOnly: true,
    secure: process.env.AUTH_COOKIE_SECURE === "true" || schemeEarly === "https",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  const settings = await getCachedSettings();

  const config = readOidcDashboardConfig(settings);
  if (!config) {
    return NextResponse.redirect(new URL("/login?oidc_error=not_configured", originEarly));
  }
  const redirectPath =
    typeof settings.oidcRedirectPath === "string" && settings.oidcRedirectPath.length > 0
      ? settings.oidcRedirectPath
      : "/api/auth/oidc/callback";

  // Compute absolute redirect_uri matching what we sent
  const forwardedProto = (request.headers.get("x-forwarded-proto") || "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  const reqUrl = new URL(request.url);
  const scheme = forwardedProto === "https" || reqUrl.protocol === "https:" ? "https" : "http";
  const host = request.headers.get("host") || request.headers.get("Host") || reqUrl.host;
  const origin = `${scheme}://${host}`;
  const redirectUri = `${origin}${redirectPath}`;

  const endpoints = await discoverOidcEndpoints(config);

  // PKCE: the verifier is only sent when this browser started the flow with a challenge.
  const codeVerifier = cookieStore.get("oidc_pkce_verifier")?.value;

  // Exchange code for tokens (form post)
  let tokenResp: Response;
  try {
    tokenResp = await postOidcTokenRequest(endpoints, config, {
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      ...(codeVerifier ? { code_verifier: codeVerifier } : {}),
    });
  } catch {
    return NextResponse.redirect(new URL("/login?oidc_error=token_exchange", originEarly));
  }

  if (!tokenResp.ok) {
    return NextResponse.redirect(new URL("/login?oidc_error=token_exchange", originEarly));
  }

  let tokenData: unknown;
  try {
    tokenData = await tokenResp.json();
  } catch {
    return NextResponse.redirect(new URL("/login?oidc_error=token_response", originEarly));
  }

  if (!tokenData || typeof tokenData !== "object") {
    return NextResponse.redirect(new URL("/login?oidc_error=token_response", originEarly));
  }

  const td = tokenData as Record<string, unknown>;
  const idToken = typeof td.id_token === "string" ? td.id_token : undefined;
  if (!idToken) {
    return NextResponse.redirect(new URL("/login?oidc_error=no_id_token", originEarly));
  }

  let grant: OidcSessionGrant | null = null;

  // Validate ID token
  try {
    const payload = await verifyOidcIdToken(idToken, config, endpoints);

    // The id_token must echo the nonce sent in the authorization URL. The
    // browser-bound cookie is required: an id_token replayed without the nonce
    // must not mint a session.
    const expectedNonce = cookieStore.get("oidc_nonce")?.value;
    const tokenNonce = (payload as Record<string, unknown>).nonce;
    if (
      !expectedNonce ||
      typeof tokenNonce !== "string" ||
      !timingSafeCompare(expectedNonce, tokenNonce)
    ) {
      return NextResponse.redirect(new URL("/login?oidc_error=id_token_invalid", originEarly));
    }

    const admissionError = oidcAdmissionError(payload, config);
    if (admissionError) {
      return NextResponse.redirect(new URL(`/login?oidc_error=${admissionError}`, originEarly));
    }

    if (oidcRevalidationIntervalMs(settings) > 0) {
      if (!payload.sub) throw new Error("ID token has no subject");
      // Without a refresh token the session could never be checked again, so refuse it here
      // instead of quietly opening an unchecked one.
      if (typeof td.refresh_token !== "string" || !td.refresh_token) {
        return NextResponse.redirect(new URL("/login?oidc_error=no_refresh_token", originEarly));
      }
      grant = {
        refreshToken: td.refresh_token,
        iss: String(payload.iss),
        sub: payload.sub,
        email:
          payload.email_verified === true && typeof payload.email === "string"
            ? payload.email.toLowerCase()
            : "",
        nonce: tokenNonce,
        issuer: config.issuerBase,
        clientId: config.clientId,
        checkedAt: Date.now(),
      };
    }
  } catch {
    return NextResponse.redirect(new URL("/login?oidc_error=id_token_invalid", originEarly));
  }
  // The refresh token is never stored in plaintext.
  if (grant && !isEncryptionEnabled()) {
    return NextResponse.redirect(new URL("/login?oidc_error=server_misconfigured", originEarly));
  }
  // First successful OIDC login marks setupComplete (like password bootstrap).
  try {
    await updateSettings({ setupComplete: true });
  } catch {
    // non-fatal — login can still proceed
  }
  // Mint the same dashboard session JWT as password login, marked as an OIDC session
  const secret = getDashboardJwtSecret();
  if (!secret) {
    return NextResponse.redirect(new URL("/login?oidc_error=server_misconfigured", originEarly));
  }

  const forceSecureCookie = process.env.AUTH_COOKIE_SECURE === "true";
  const forwardedProtoHeader = request.headers.get("x-forwarded-proto") || "";
  const fp = forwardedProtoHeader.split(",")[0].trim().toLowerCase();
  const isHttpsRequest = fp === "https" || reqUrl.protocol === "https:";
  const useSecureCookie = forceSecureCookie || isHttpsRequest;

  const jwt = await mintDashboardSessionToken(secret, { oidc: true });
  if (grant) {
    try {
      storeOidcSessionGrant(String(decodeJwt(jwt).jti), grant);
    } catch {
      return NextResponse.redirect(new URL("/login?oidc_error=server_misconfigured", originEarly));
    }
  }

  const store = await oidcCallbackInternals.getCookieStore();
  store.set("auth_token", jwt, {
    httpOnly: true,
    secure: useSecureCookie,
    sameSite: "lax",
    path: "/",
    // Same lifetime as the minted JWT (Seg3 hardening): 30 d unless
    // DASHBOARD_SESSION_MAX_AGE_HOURS shortens the session.
    maxAge: dashboardSessionMaxAgeSeconds(),
  });

  // Single-use PKCE material: clear it once the session is minted.
  store.set("oidc_pkce_verifier", "", {
    httpOnly: true,
    secure: useSecureCookie,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  store.set("oidc_nonce", "", {
    httpOnly: true,
    secure: useSecureCookie,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  // Success — go to dashboard
  return NextResponse.redirect(`${origin}/dashboard`);
}
