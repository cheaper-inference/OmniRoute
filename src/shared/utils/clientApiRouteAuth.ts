/**
 * Route-level authentication guard for CLIENT_API (`/api/v1/*`) handlers.
 *
 * Defence-in-depth companion to `clientApiPolicy`
 * (src/server/authz/policies/clientApi.ts), which already fronts these routes
 * through `src/proxy.ts`. The handler-level check must never be *stricter*
 * than the middleware, otherwise callers the pipeline admits get a 401 from
 * the route instead:
 *
 *  - a presented key must be valid, but is only rejected while
 *    `REQUIRE_API_KEY=true`; with enforcement off a stale CLI key degrades to
 *    anonymous instead of failing the whole request (#2257);
 *  - a cookie-authenticated dashboard session is accepted in place of a key —
 *    the dashboard Media page and Playground call these routes with a session
 *    only (same fix as the preset auth mismatch in
 *    `src/app/api/playground/presets/route.ts`);
 *  - anonymous traffic stays allowed while `REQUIRE_API_KEY=false`.
 *
 * @module shared/utils/clientApiRouteAuth
 */

import { NextResponse } from "next/server";
import { buildErrorBody, errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { extractApiKeyCandidates, resolveClientApiKey } from "@/sse/services/clientApiKeyResolver";
import { validateApiKey } from "@/lib/db/apiKeys";
import { getSsoShadowSecret } from "@/lib/db/ssoIdentities";
import { clientApiPolicy } from "@/server/authz/policies/clientApi";
import { classifyRoute } from "@/server/authz/classify";
import { AUTHZ_HEADER_AUTH_ID, AUTHZ_HEADER_AUTH_KIND } from "@/server/authz/headers";
import { isRequireApiKeyEnabled } from "@/shared/utils/featureFlags";
import { isDashboardSessionAuthenticated } from "@/shared/utils/apiAuth";
import { isKeylessLoopbackCaller } from "@/shared/utils/keylessLoopback";
import { CORS_HEADERS, credentialRejectionHeaders } from "@/shared/utils/cors";
import {
  anthropicErrorResponse,
  isAnthropicMessagesPath,
} from "@/shared/utils/anthropicErrorEnvelope";

/** 401 in the caller's protocol shape: Anthropic envelope on /v1/messages, OpenAI elsewhere. */
function unauthorizedResponse(request: Request, message: string): Response {
  let pathname = "";
  try {
    pathname = new URL(request.url).pathname;
  } catch {
    // Unparseable URL: fall back to the OpenAI-compatible shape.
  }
  return isAnthropicMessagesPath(pathname)
    ? anthropicErrorResponse(HTTP_STATUS.UNAUTHORIZED, "authentication_error", message)
    : errorResponse(HTTP_STATUS.UNAUTHORIZED, message);
}

/**
 * Re-authenticate a request the pipeline forwarded as an SSO subject.
 *
 * A client can forge the pipeline's subject headers if a path bypasses the
 * proxy matcher. Re-evaluate the bearer, then require its verified identity
 * to equal the forwarded subject before honoring its shadow key policy.
 */
async function reauthenticateSsoSubject(request: Request): Promise<Response | null> {
  const oid = request.headers.get(AUTHZ_HEADER_AUTH_ID)?.trim();
  const classification = classifyRoute(new URL(request.url).pathname, request.method);
  const outcome = await clientApiPolicy.evaluate({
    request,
    classification,
    requestId: request.headers.get("x-request-id") ?? "route-sso-reauth",
  });
  if (!outcome.allow || outcome.subject.kind !== "sso_user" || outcome.subject.id !== oid) {
    return unauthorizedResponse(request, "Invalid API key");
  }
  // A revocation between middleware and route verification must not be
  // masked by validateApiKey's short-lived positive cache.
  const secret = oid ? getSsoShadowSecret(oid) : null;
  return secret && (await validateApiKey(secret, { bypassCache: true }))
    ? null
    : unauthorizedResponse(request, "Invalid API key");
}

/**
 * Authenticate a client-API request at the route level.
 *
 * @param request - The incoming request.
 * @returns A rejection `Response` the handler must return, or `null` when the
 *          request may proceed to policy enforcement.
 */
export async function enforceClientApiRouteAuth(request: Request): Promise<Response | null> {
  if (request.headers.get(AUTHZ_HEADER_AUTH_KIND) === "sso_user") {
    return reauthenticateSsoSubject(request);
  }

  // Any presented credential that validates is accepted — a stale Bearer next
  // to a valid x-api-key must not 401 here when `clientApiPolicy` admitted it.
  const { apiKey: apiKeyRaw, valid, rejection } = await resolveClientApiKey(request);

  if (valid || rejection) return rejection ?? null;
  if (apiKeyRaw) {
    return isRequireApiKeyEnabled() ? unauthorizedResponse(request, "Invalid API key") : null;
  }

  if (await isDashboardSessionAuthenticated(request)) return null;

  return isRequireApiKeyEnabled() ? unauthorizedResponse(request, "Authentication required") : null;
}

/**
 * Authenticate a state-mutating client-API request at the route level (#21012).
 *
 * Unlike {@link enforceClientApiRouteAuth}, state mutations NEVER admit
 * anonymous callers or degrade an invalid key to anonymous under
 * `REQUIRE_API_KEY=false`:
 *   - a valid API key (Bearer, `x-api-key`, `x-goog-api-key`) → allowed;
 *   - an SSO subject (`sso_user`) whose bearer re-verifies to the forwarded
 *     identity and whose shadow key is active → allowed (same check as
 *     {@link enforceClientApiRouteAuth});
 *   - an invalid/unresolvable presented key → 401 "Invalid API key" (even
 *     alongside a dashboard session cookie), preserving the #5242 Origin echo;
 *   - an authenticated dashboard session without a key → allowed;
 *   - a keyless direct-loopback caller under `REQUIRE_API_KEY=false` → allowed (#22363);
 *   - anything else → 401 "Authentication required".
 */
export async function enforceClientApiMutationAuth(request: Request): Promise<Response | null> {
  if (request.headers.get(AUTHZ_HEADER_AUTH_KIND) === "sso_user") {
    return reauthenticateSsoSubject(request);
  }

  const { valid, rejection } = await resolveClientApiKey(request);
  if (valid || rejection) return rejection ?? null;

  if (extractApiKeyCandidates(request).length > 0) {
    return NextResponse.json(buildErrorBody(HTTP_STATUS.UNAUTHORIZED, "Invalid API key"), {
      status: HTTP_STATUS.UNAUTHORIZED,
      headers: credentialRejectionHeaders(request),
    });
  }

  if (await isDashboardSessionAuthenticated(request)) return null;
  // #22363: a keyless direct-loopback caller keeps resource mutations under REQUIRE_API_KEY=false.
  if (isKeylessLoopbackCaller(request)) return null;

  return NextResponse.json(buildErrorBody(HTTP_STATUS.UNAUTHORIZED, "Authentication required"), {
    status: HTTP_STATUS.UNAUTHORIZED,
    headers: CORS_HEADERS,
  });
}
