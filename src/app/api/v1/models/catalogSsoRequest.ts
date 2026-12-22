import { getSsoShadowSecret } from "@/lib/db/ssoIdentities";
import { AUTHZ_HEADER_AUTH_ID, AUTHZ_HEADER_AUTH_KIND } from "@/server/authz/headers";
import { enforceClientApiRouteAuth } from "@/shared/utils/clientApiRouteAuth";
import { rebuildRequestFromPublicFields } from "@/shared/utils/rebuildRequest";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";

export async function resolveCatalogSsoRequest(request: Request): Promise<Request | Response> {
  if (request.headers.get(AUTHZ_HEADER_AUTH_KIND) !== "sso_user") return request;
  // Recheck the bearer and stamped identity before using the shadow key. The
  // raw OIDC JWT has no API-key metadata and would expose an unfiltered list.
  const authRejection = await enforceClientApiRouteAuth(request);
  if (authRejection) return authRejection;
  const oid = request.headers.get(AUTHZ_HEADER_AUTH_ID)?.trim();
  const shadowSecret = oid ? getSsoShadowSecret(oid) : null;
  if (!shadowSecret) return errorResponse(401, "Invalid API key");
  const headers = new Headers(request.headers);
  headers.set("authorization", `Bearer ${shadowSecret}`);
  headers.delete("x-api-key");
  headers.delete(AUTHZ_HEADER_AUTH_KIND);
  headers.delete(AUTHZ_HEADER_AUTH_ID);
  return rebuildRequestFromPublicFields(request, { headers });
}
