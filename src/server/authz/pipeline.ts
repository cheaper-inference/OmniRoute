import { NextResponse, type NextRequest } from "next/server";
import { getCachedBodySizeSettings } from "../../lib/db/readCache";
import { isDraining } from "../../lib/gracefulShutdown";
import { checkBodySize, getBodySizeLimit } from "../../shared/middleware/bodySizeGuard";
import { resolveIncomingCorrelationId } from "../../shared/utils/correlationPreserve";
import {
  verifyDashboardSessionToken,
  mintDashboardSessionToken,
  DASHBOARD_SESSION_COOKIE,
  getDashboardJwtSecret,
  dashboardSessionMaxAgeSeconds,
  DASHBOARD_SESSION_DEFAULT_MAX_AGE_SECONDS,
} from "@/shared/utils/dashboardSessionToken";
import { DASHBOARD_ACTIVITY_COOKIE, OIDC_SESSION_CLAIM } from "@/shared/utils/oidcSession";
import { revalidateOidcSessionIfDue } from "@/lib/auth/oidcSessionRevalidation";
import { generateRequestId } from "../../shared/utils/requestId";
import {
  buildAnthropicErrorBody,
  isAnthropicMessagesPath,
} from "../../shared/utils/anthropicErrorEnvelope";
import { applyCorsHeaders } from "../cors/origins";
import {
  buildMcpInvalidOriginBody,
  isMcpOriginGuardedPath,
  validateMcpRequestOrigin,
} from "../origin/mcpOrigin";
import { validateBrowserMutationOrigin } from "../origin/publicOrigin";
import { classifyRoute } from "./classify";
import { validateDashboardCsrfToken } from "./csrf";
import { isLoopbackRequest, isPrivateLanRequest, isUnvouchedOwnCall } from "./peerContext";
import {
  classifyStampedPeerLocality,
  resolveStampedPeer,
  resolveStampedViaProxy,
} from "./peerStamp";
import { checkRequestIP } from "@omniroute/open-sse/services/ipFilter.ts";
import { clientApiPolicy } from "./policies/clientApi";
import { getPresentedApiKeyStatus } from "@/lib/db/apiKeys";
import { extractApiKeyCandidates } from "@/sse/services/clientApiKeyResolver";
import { managementPolicy } from "./policies/management";
import { publicPolicy } from "./policies/public";
import {
  AUTHZ_HEADER_AUTH_ID,
  AUTHZ_HEADER_AUTH_KIND,
  AUTHZ_HEADER_AUTH_LABEL,
  AUTHZ_HEADER_AUTH_SCOPES,
  AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS,
  AUTHZ_HEADER_PEER_LOCALITY,
  AUTHZ_HEADER_REQUEST_ID,
  AUTHZ_HEADER_ROUTE_CLASS,
  AUTHZ_HEADER_TRUSTED_PEER_IP,
  AUTHZ_TRUSTED_HEADERS,
  CLI_TOKEN_HEADER,
  PEER_IP_HEADER,
  VIA_PROXY_HEADER,
  CLIENT_IP_HEADER,
  OWN_PROCESS_HEADER,
  AUTHZ_HEADER_OWN_PROCESS_CALL,
  AUTHZ_HEADER_TRUSTED_CLIENT_IP,
} from "./headers";
import { isLocalOnlyPath } from "./routeGuard";
import type { AuthSubject, RouteClass, RouteClassification } from "./types";
import type { AuthOutcome, RoutePolicy } from "./context";

export interface AuthzPipelineOptions {
  enforce?: boolean;
}

const POLICIES: Record<RouteClass, RoutePolicy> = {
  PUBLIC: publicPolicy,
  CLIENT_API: clientApiPolicy,
  MANAGEMENT: managementPolicy,
};

function stampSubject(headers: Headers, subject: AuthSubject): void {
  headers.set(AUTHZ_HEADER_AUTH_KIND, subject.kind);
  headers.set(AUTHZ_HEADER_AUTH_ID, subject.id);
  if (subject.label) headers.set(AUTHZ_HEADER_AUTH_LABEL, subject.label);
  if (subject.scopes && subject.scopes.length > 0) {
    headers.set(AUTHZ_HEADER_AUTH_SCOPES, subject.scopes.join(","));
  }
}

function rejectionResponse(
  outcome: Extract<AuthOutcome, { allow: false }>,
  classification: RouteClassification,
  requestId: string
): NextResponse {
  // Claude Code only shows a /v1/messages 401 in Anthropic's error envelope;
  // the correlation id stays on the x-request-id header.
  const anthropicAuthError =
    outcome.status === 401 &&
    classification.routeClass === "CLIENT_API" &&
    isAnthropicMessagesPath(classification.normalizedPath);
  const response = NextResponse.json(
    anthropicAuthError
      ? buildAnthropicErrorBody("authentication_error", outcome.message)
      : {
          error: {
            code: outcome.code,
            message: outcome.message,
            correlation_id: requestId,
          },
        },
    { status: outcome.status }
  );
  response.headers.set(AUTHZ_HEADER_REQUEST_ID, requestId);
  response.headers.set(AUTHZ_HEADER_ROUTE_CLASS, classification.routeClass);
  return response;
}

function isDashboardPath(pathname: string): boolean {
  return (
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    pathname === "/home" ||
    pathname.startsWith("/home/")
  );
}

function isManagementDashboardRoute(
  classification: RouteClassification,
  pathname: string
): boolean {
  return classification.routeClass === "MANAGEMENT" && isDashboardPath(pathname);
}

function getCookieValue(request: NextRequest, name: string): string | null {
  const fromCookies = request.cookies.get(name)?.value;
  if (fromCookies) return fromCookies;

  const cookieHeader = request.headers.get("cookie") || request.headers.get("Cookie");
  if (!cookieHeader) return null;

  for (const segment of cookieHeader.split(";")) {
    const [rawKey, ...rawValue] = segment.split("=");
    if (!rawKey || rawValue.length === 0) continue;
    if (rawKey.trim() === name) return rawValue.join("=").trim() || null;
  }

  return null;
}

function shouldUseSecureCookie(request: NextRequest): boolean {
  if (process.env.AUTH_COOKIE_SECURE === "true") return true;
  const forwardedProto = (request.headers.get("x-forwarded-proto") || "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  return forwardedProto === "https" || request.nextUrl.protocol === "https:";
}

// Module-level (not per-call): throttles the stale-cookie warning below to once per
// process instead of once per request, avoiding log-flooding from a background dashboard
// tab or foreign token riding along on every request (see #13684 LEDGER-12).
let staleDashboardJwtWarningEmitted = false;

async function refreshDashboardSessionIfNeeded(
  response: NextResponse,
  request: NextRequest
): Promise<void> {
  const secret = getDashboardJwtSecret();
  if (!secret) return;

  const token = getCookieValue(request, DASHBOARD_SESSION_COOKIE);
  if (!token) return;

  try {
    const payload = await verifyDashboardSessionToken(token, secret);
    if (!payload) {
      // Not a dashboard session (foreign/expired/claim-less token): drop it so a
      // Cursor CLI token can never ride along as the cookie (#13298).
      response.cookies.delete(DASHBOARD_SESSION_COOKIE);
      if (!staleDashboardJwtWarningEmitted) {
        staleDashboardJwtWarningEmitted = true;
        console.warn("[Authz] Dropped stale dashboard session cookie during auto-refresh");
      }
      return;
    }
    const exp = typeof payload.exp === "number" ? payload.exp : null;
    if (!exp) return;
    // DASHBOARD_SESSION_MAX_AGE_HOURS shortens the session: an absolute cap, so no sliding refresh.
    if (dashboardSessionMaxAgeSeconds() < DASHBOARD_SESSION_DEFAULT_MAX_AGE_SECONDS) return;

    const now = Math.floor(Date.now() / 1000);
    const refreshWindowSeconds = 7 * 24 * 60 * 60;
    if (exp - now >= refreshWindowSeconds) return;

    // Refresh the same session, not a new independently revocable login. Keep iat
    // so a concurrent password-change cutoff still rejects every refreshed copy.
    // Legacy cookies acquire an identity through a fresh sign-in, not silent renewal.
    if (typeof payload.jti !== "string" || !payload.jti || typeof payload.iat !== "number") return;
    // Carry the passkey binding over: deleting the passkey must still end a refreshed session.
    const freshToken = await mintDashboardSessionToken(secret, {
      jti: payload.jti,
      iat: payload.iat,
      passkeyId: payload.passkeyId,
      oidc: payload[OIDC_SESSION_CLAIM],
    });

    response.cookies.set(DASHBOARD_SESSION_COOKIE, freshToken, {
      httpOnly: true,
      secure: shouldUseSecureCookie(request),
      sameSite: "lax",
      path: "/",
    });
  } catch {
    console.warn("[Authz] Dashboard session renewal unavailable; retry or sign in again");
  }
}

function dashboardLoginRedirect(request: NextRequest, requestId: string): NextResponse {
  const response = NextResponse.redirect(new URL(`${request.nextUrl.basePath}/login`, request.url));
  response.cookies.delete(DASHBOARD_SESSION_COOKIE);
  stampRouteResponse(response, requestId, "MANAGEMENT");
  applyCorsHeaders(response, request);
  return response;
}

function drainingResponse(requestId: string): NextResponse {
  const response = NextResponse.json(
    {
      error: {
        code: "SERVICE_UNAVAILABLE",
        message: "Server is shutting down",
        correlation_id: requestId,
      },
    },
    { status: 503 }
  );
  response.headers.set(AUTHZ_HEADER_REQUEST_ID, requestId);
  response.headers.set("Retry-After", "5");
  return response;
}

function invalidOriginResponse(requestId: string): NextResponse {
  const response = NextResponse.json(
    {
      error: {
        code: "INVALID_ORIGIN",
        message:
          "Invalid request origin. Same-origin dashboard writes must include a valid dashboard CSRF token. " +
          "Refresh the dashboard and retry, or set OMNIROUTE_PUBLIC_BASE_URL for non-dashboard browser integrations.",
        correlation_id: requestId,
      },
    },
    { status: 403 }
  );
  response.headers.set(AUTHZ_HEADER_REQUEST_ID, requestId);
  return response;
}

function mcpInvalidOriginResponse(requestId: string): NextResponse {
  const response = NextResponse.json(buildMcpInvalidOriginBody(requestId), { status: 403 });
  response.headers.set(AUTHZ_HEADER_REQUEST_ID, requestId);
  return response;
}

function isUnsafeMutationMethod(method: string): boolean {
  return !["GET", "HEAD", "OPTIONS"].includes(method.toUpperCase());
}

function stampRouteResponse(
  response: Response,
  requestId: string,
  routeClass: RouteClass
): Response {
  response.headers.set(AUTHZ_HEADER_REQUEST_ID, requestId);
  response.headers.set(AUTHZ_HEADER_ROUTE_CLASS, routeClass);
  return response;
}

async function getBodySizeSettings(): Promise<Record<string, unknown> | undefined> {
  try {
    return await getCachedBodySizeSettings();
  } catch (error) {
    console.warn(
      "[Authz] Failed to load request body limit settings:",
      error instanceof Error ? error.message : error
    );
    return undefined;
  }
}

/**
 * Paths whose bodies are capped before any handler parses them: every `/api/*` route (the `/v1`
 * aliases normalize into it) plus the `/a2a` JSON-RPC endpoint, which keeps its own path (#19832).
 */
function isBodySizeGuardedPath(pathname: string): boolean {
  return pathname.startsWith("/api/") || pathname === "/a2a" || pathname.startsWith("/a2a/");
}

export async function runAuthzPipeline(
  request: NextRequest,
  options: AuthzPipelineOptions = {}
): Promise<Response> {
  const { pathname } = request.nextUrl;
  const method = request.method;

  const requestId = generateRequestId();

  if (pathname === "/") {
    // Zed's native-app sign-in redirects the browser to the loopback ROOT
    // (http://127.0.0.1:<port>/?user_id=...&access_token=...), ignoring any
    // path. When the dashboard's own loopback port is reused as native_app_port
    // (see src/lib/oauth/providers/zed-hosted.ts), that redirect lands HERE. The
    // root page (src/app/page.tsx) is meant to forward the payload to the
    // /callback relay, but this middleware runs first and the redirect below
    // only built `basePath + "/dashboard"` — dropping the query string and
    // silently losing the zed-hosted / native_app_signin result. Detect the
    // native callback and forward it straight to /callback preserving the
    // params, mirroring page.tsx.
    const { searchParams, search } = request.nextUrl;
    const hasNativeCallback = searchParams.get("user_id") && searchParams.get("access_token");
    const response = NextResponse.redirect(
      new URL(
        hasNativeCallback
          ? `${request.nextUrl.basePath}/callback${search}`
          : `${request.nextUrl.basePath}/dashboard`,
        request.url
      )
    );
    return stampRouteResponse(response, requestId, "MANAGEMENT");
  }

  const classification = classifyRoute(pathname, method);
  const guardedPathname = classification.normalizedPath;
  const managementDashboardRoute = isManagementDashboardRoute(classification, pathname);

  // Relax the CORS origin fallback ONLY for the token-authenticated API
  // surface (CLIENT_API: /v1/*, /v1beta/*, codex/responses aliases) and
  // read-only PUBLIC endpoints. These authenticate via Authorization /
  // x-api-key headers that browsers never auto-attach, so echoing the caller's
  // Origin (or `*`) there carries no credentialed-session / CSRF risk — it just
  // lets browser/Electron clients (issue #5242) read responses they are already
  // entitled to. MANAGEMENT (cookie-authed dashboard) and non-read-only PUBLIC
  // routes (e.g. /api/cloud/, which sets Allow-Credentials in its own handler)
  // stay exactly fail-closed.
  const corsRelaxOrigin =
    classification.routeClass === "CLIENT_API" ||
    (classification.routeClass === "PUBLIC" && classification.reason === "public_readonly_prefix");

  if (guardedPathname.startsWith("/api/") && isDraining()) {
    const response = drainingResponse(requestId);
    stampRouteResponse(response, requestId, classification.routeClass);
    applyCorsHeaders(response, request, corsRelaxOrigin);
    return response;
  }

  if (isBodySizeGuardedPath(guardedPathname) && method !== "GET" && method !== "OPTIONS") {
    const bodySizeSettings = await getBodySizeSettings();
    const bodySizeRejection = checkBodySize(
      request,
      getBodySizeLimit(guardedPathname, bodySizeSettings)
    );
    if (bodySizeRejection) {
      stampRouteResponse(bodySizeRejection, requestId, classification.routeClass);
      applyCorsHeaders(bodySizeRejection, request, corsRelaxOrigin);
      return bodySizeRejection;
    }
  }

  const requestHeaders = new Headers(request.headers);
  for (const trusted of AUTHZ_TRUSTED_HEADERS) {
    requestHeaders.delete(trusted);
  }
  // The trusted peer-IP + via-proxy stamps are read by the policy from the
  // ORIGINAL request (above); strip them from the forwarded headers so the
  // per-process token never reaches route handlers or upstream providers.
  requestHeaders.delete(PEER_IP_HEADER);
  requestHeaders.delete(VIA_PROXY_HEADER);
  requestHeaders.delete(CLIENT_IP_HEADER);
  requestHeaders.delete(OWN_PROCESS_HEADER);

  requestHeaders.set(AUTHZ_HEADER_ROUTE_CLASS, classification.routeClass);
  // Client API handlers can use the supplied X-Request-Id as an idempotency key.
  const clientRequestId =
    classification.routeClass === "CLIENT_API"
      ? resolveIncomingCorrelationId(requestHeaders.get(AUTHZ_HEADER_REQUEST_ID))
      : null;
  requestHeaders.set(AUTHZ_HEADER_REQUEST_ID, clientRequestId ?? requestId);
  // Stamp a trusted, non-secret locality verdict derived from the real stamped
  // peer IP AND the via-proxy marker. Route handlers (e.g. cliTokenAuth) read
  // this instead of re-deriving locality from the spoofable Host header. The
  // client-supplied values (if any) were already removed by the
  // AUTHZ_TRUSTED_HEADERS strip above. When the via-proxy marker is set, a
  // loopback socket is the proxy hop, not the end-user — verdict is downgraded
  // to "remote" so the LOCAL_ONLY gate is not bypassed by a request arriving
  // through an external reverse proxy (nginx / Caddy / Cloudflare Tunnel).
  // See peerStamp.ts and the upstream da667836 reference for the full rationale.
  const peerLocality = classifyStampedPeerLocality(
    request.headers.get(PEER_IP_HEADER),
    request.headers.get(VIA_PROXY_HEADER),
    process.env.OMNIROUTE_PEER_STAMP_TOKEN
  );
  // A call of this process to itself without the internal mark is not local (peerContext.ts).
  // The IP filter below keeps judging the socket peer.
  const unvouchedOwnCall = isUnvouchedOwnCall({ request, classification });
  requestHeaders.set(AUTHZ_HEADER_PEER_LOCALITY, unvouchedOwnCall ? "remote" : peerLocality);
  if (isUnvouchedOwnCall({ request })) requestHeaders.set(AUTHZ_HEADER_OWN_PROCESS_CALL, "1");
  // Stamp the resolved, non-spoofable peer IP for route handlers that need
  // the real client IP (e.g. login rate-limit key). Only set when the stamp
  // token is configured and the HMAC signature validates; absent otherwise.
  const trustedPeerIp = resolveStampedPeer(
    request.headers.get(PEER_IP_HEADER),
    process.env.OMNIROUTE_PEER_STAMP_TOKEN
  );
  if (trustedPeerIp) {
    requestHeaders.set(AUTHZ_HEADER_TRUSTED_PEER_IP, trustedPeerIp);
  }
  // The server stamps the client address to judge (the peer, or what a trusted proxy
  // reported for it). Forward it too, so route handlers that key a per-client control on
  // "who is calling" (e.g. the relay throttle) read the same resolution as the IP filter
  // below — a direct caller cannot move it with X-Forwarded-For, and clients behind one
  // reverse proxy are still told apart. Requests without that stamp get no header.
  const stampedClientIp = resolveStampedPeer(
    request.headers.get(CLIENT_IP_HEADER),
    process.env.OMNIROUTE_PEER_STAMP_TOKEN
  );
  if (stampedClientIp) {
    requestHeaders.set(AUTHZ_HEADER_TRUSTED_CLIENT_IP, stampedClientIp);
  }
  // Local CLI-token auth is decided centrally above. Preserve that trusted
  // decision for route-level requireManagementAuth without forwarding the
  // machine token itself: custom client auth headers are stripped before the
  // route runs, so the route consumes only the stamped auth subject.
  requestHeaders.delete(CLI_TOKEN_HEADER);

  if (method === "OPTIONS") {
    const preflight = new NextResponse(null, { status: 204 });
    preflight.headers.set(AUTHZ_HEADER_REQUEST_ID, requestId);
    preflight.headers.set(AUTHZ_HEADER_ROUTE_CLASS, classification.routeClass);
    applyCorsHeaders(preflight, request, corsRelaxOrigin);
    return preflight;
  }

  if (!options.enforce) {
    // Server-owned credentials are refused even when client auth is advisory.
    if (classification.routeClass === "CLIENT_API") {
      const path = classification.normalizedPath;
      const allowUrl = path !== "/a2a" && !path.startsWith("/a2a/");
      for (const credential of extractApiKeyCandidates(request, { allowUrl })) {
        if ((await getPresentedApiKeyStatus(credential)) !== "system") continue;
        const response = rejectionResponse(
          { allow: false, status: 401, code: "AUTH_002", message: "Invalid API key" },
          classification,
          requestId
        );
        applyCorsHeaders(response, request, corsRelaxOrigin);
        return response;
      }
    }

    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.headers.set(AUTHZ_HEADER_REQUEST_ID, requestId);
    response.headers.set(AUTHZ_HEADER_ROUTE_CLASS, classification.routeClass);
    applyCorsHeaders(response, request, corsRelaxOrigin);
    return response;
  }

  // IP filter (#6131): enforce the operator's IP blacklist/whitelist on the
  // external surface. Loopback is exempt so the local operator can never lock
  // themselves out of the dashboard (they can always fix the list from
  // localhost). checkIP is a no-op when the filter is disabled.
  //
  // D1 (#9033): on a direct connection the proxy runtime has no socket, so
  // checkRequestIP reads only forwarding headers + undefined request.ip and
  // falls to "unknown", never blocking the blacklisted client. Resolve the
  // trusted peer IP from the authenticated stamp and pass it to checkRequestIP,
  // but only when NOT behind a reverse proxy (the via-proxy marker means the
  // peer IP is the proxy hop, e.g. 127.0.0.1, and the real client is in XFF).
  if (peerLocality !== "loopback") {
    const trustedPeerIp = resolveStampedPeer(
      request.headers.get(PEER_IP_HEADER),
      process.env.OMNIROUTE_PEER_STAMP_TOKEN
    );
    const viaProxy = resolveStampedViaProxy(
      request.headers.get(VIA_PROXY_HEADER),
      process.env.OMNIROUTE_PEER_STAMP_TOKEN
    );
    // The stamped client address (resolved above) is judged; requests without that stamp
    // keep the earlier rule.
    const ipVerdict = checkRequestIP(request, stampedClientIp ?? (viaProxy ? null : trustedPeerIp));
    if (!ipVerdict.allowed) {
      const blocked = NextResponse.json(
        { error: ipVerdict.reason || "Access denied" },
        { status: 403 }
      );
      stampRouteResponse(blocked, requestId, classification.routeClass);
      applyCorsHeaders(blocked, request, corsRelaxOrigin);
      return blocked;
    }
  }

  // Ask the identity provider before the policy judges the session cookie. Only a page load or a
  // request made while someone uses the dashboard counts: a refresh may extend the provider's
  // session, so polling from an idle tab must not trigger one.
  const dashboardPageRequest =
    isDashboardPath(guardedPathname) && !isLocalOnlyPath(guardedPathname, method);
  if (
    dashboardPageRequest ||
    (classification.routeClass !== "PUBLIC" && getCookieValue(request, DASHBOARD_ACTIVITY_COOKIE))
  ) {
    await revalidateOidcSessionIfDue(getCookieValue(request, DASHBOARD_SESSION_COOKIE));
  }

  const policy = POLICIES[classification.routeClass];
  const context = { request, classification, requestId };
  const outcome = await policy.evaluate(context);

  if (!outcome.allow) {
    if (managementDashboardRoute) {
      return dashboardLoginRedirect(request, requestId);
    }

    const rejection = rejectionResponse(outcome, classification, requestId);
    // Rejections keep the presence-based relax: their bodies are fixed error
    // envelopes (no data), and browser/Electron clients with a revoked or
    // mistyped key must still be able to read the 401 instead of an opaque
    // CORS failure (#5242).
    applyCorsHeaders(rejection, request, corsRelaxOrigin);
    return rejection;
  }

  // MCP Streamable HTTP spec: Origin MUST be validated on every connection, for
  // every caller — API key, CLI token, dashboard session or anonymous loopback
  // (requireLogin=false). Runs here, not in the route handlers, because only the
  // original request still carries the token-stamped peer headers the trusted
  // proxy / direct-LAN origin candidates are derived from. A dashboard session
  // that proves same-origin with its CSRF token keeps the fallback it already has
  // for mutations below (tunnel-served dashboards without a configured base URL).
  if (isMcpOriginGuardedPath(guardedPathname)) {
    const mcpOriginVerdict = validateMcpRequestOrigin(request);
    const csrfOriginFallback =
      !mcpOriginVerdict.ok &&
      outcome.subject.kind === "dashboard_session" &&
      validateDashboardCsrfToken(request);
    if (!mcpOriginVerdict.ok && !csrfOriginFallback) {
      const rejection = mcpInvalidOriginResponse(requestId);
      rejection.headers.set(AUTHZ_HEADER_ROUTE_CLASS, classification.routeClass);
      applyCorsHeaders(rejection, request);
      return rejection;
    }
  }

  // Browser-origin check for management mutations. Dashboard sessions have run it since
  // the CSRF hardening; anonymous callers (requireLogin=false) run it too, because nothing
  // else stops a web page the operator visits from driving the management API: a
  // cross-site page posting to the loopback port, or a DNS-rebinding page whose Host and
  // Origin both carry the attacker's domain. Callers that send no Origin (CLI, curl) are
  // unaffected. Only a session can prove same-origin with a CSRF token, so the fallback
  // stays session-only.
  //
  // /api/mcp/* is the exception for anonymous callers: the MCP Origin guard above already
  // judged their Origin (it refuses DNS rebinding and non-localhost origins, and admits
  // localhost on any port for local tools such as the MCP Inspector, per the MCP
  // transport spec). Applying the dashboard rule on top would break that contract.
  const anonymousMcpRequest =
    outcome.subject.kind === "anonymous" && isMcpOriginGuardedPath(guardedPathname);
  if (
    classification.routeClass === "MANAGEMENT" &&
    (outcome.subject.kind === "dashboard_session" ||
      (outcome.subject.kind === "anonymous" && !anonymousMcpRequest)) &&
    isUnsafeMutationMethod(method)
  ) {
    const originVerdict = validateBrowserMutationOrigin(request);
    const csrfOriginFallback =
      outcome.subject.kind === "dashboard_session" &&
      originVerdict.reason === "invalid-origin" &&
      validateDashboardCsrfToken(request);
    if (!originVerdict.ok && !csrfOriginFallback) {
      const rejection = invalidOriginResponse(requestId);
      rejection.headers.set(AUTHZ_HEADER_ROUTE_CLASS, classification.routeClass);
      applyCorsHeaders(rejection, request);
      return rejection;
    }
  }

  // The dashboard prefix also contains LOCAL_ONLY embedded-service proxy handlers
  // that never render the layout. Keep the layout verdict out of those requests.
  if (dashboardPageRequest) {
    // Match the LOCAL_ONLY policy while the original request's trusted stamps are available.
    const isLocal = isLoopbackRequest(context) || isPrivateLanRequest(context);
    requestHeaders.set(AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS, isLocal ? "local" : "remote");
  }
  stampSubject(requestHeaders, outcome.subject);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set(AUTHZ_HEADER_REQUEST_ID, requestId);
  response.headers.set(AUTHZ_HEADER_ROUTE_CLASS, classification.routeClass);
  // Only relax CORS for a CLIENT_API request whose credential actually
  // validated. requestCarriesTokenOrPreflight() looks at header presence, and on
  // a keyless install (REQUIRE_API_KEY=false) clientApiPolicy serves an
  // unvalidated credential as anonymous; an anonymous response keeps the
  // fail-closed origin policy.
  const relaxForValidatedCredential =
    corsRelaxOrigin &&
    (classification.routeClass !== "CLIENT_API" || outcome.subject.kind !== "anonymous");
  applyCorsHeaders(response, request, relaxForValidatedCredential);
  if (corsRelaxOrigin && !relaxForValidatedCredential) {
    // The anonymous response still negotiates content-encoding: keep the
    // `Vary: Accept-Encoding` that applyCorsHeaders() stamps on this surface (#6737).
    response.headers.append("Vary", "Accept-Encoding");
  }
  if (managementDashboardRoute) {
    await refreshDashboardSessionIfNeeded(response, request);
  }
  return response;
}
