import { resolveAllowedOrigin } from "@/server/cors/origins";

import { isLocalhostOrigin } from "./mcpOrigin";
import { getPublicOriginCandidates, normalizeOrigin } from "./publicOrigin";

/**
 * Browser check for keyless client API requests (`/v1/*` served as anonymous).
 *
 * With `REQUIRE_API_KEY=false` (the default), a request without a valid credential is
 * served anonymously, and OmniRoute calls upstream providers with the operator's own
 * connections. CLI clients and SDKs never send an `Origin` header, but a browser adds one
 * to every cross-origin POST, including `no-cors` ones that skip the preflight. Without
 * this check, any web page open in the operator's browser could make the local proxy
 * spend those connections; it cannot read the answer (anonymous responses keep the
 * fail-closed CORS policy), but the upstream call is made and billed.
 *
 * An anonymous request is allowed when:
 *   - it carries no `Origin` and is not a cross-site fetch (`Sec-Fetch-Site`), which is
 *     every CLI client, SDK and server-side caller;
 *   - its `Origin` is allowed by the operator's CORS settings (`resolveAllowedOrigin`:
 *     `CORS_ALLOWED_ORIGINS`, legacy `CORS_ORIGIN`, the runtime `corsOrigins` setting, or
 *     `CORS_ALLOW_ALL=true`, which is the explicit opt-out). Checked first, so a listed
 *     non-http(s) origin such as a browser extension's is honoured;
 *   - its `Origin` is a localhost origin on any port, so browser tools on the operator's
 *     own machine keep working (the same rule as the MCP Origin guard);
 *   - its `Origin` is OmniRoute's own public origin (`getPublicOriginCandidates`, which
 *     admits a Host only when it is a loopback/LAN IP literal reached from a loopback/LAN
 *     peer, so a DNS-rebinding page matches nothing).
 *
 * Anything else, including `Origin: null` and non-http(s) origins, is rejected. Requests
 * that present a valid API key or a dashboard session never reach this check.
 *
 * Must run where the token-stamped peer headers are still present (the authz pipeline):
 * the trusted-proxy and direct-LAN origin candidates are derived from them.
 */
export function isAnonymousClientOriginAllowed(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) {
    return request.headers.get("sec-fetch-site")?.toLowerCase() !== "cross-site";
  }

  if (resolveAllowedOrigin(origin) !== null) return true;

  let normalizedOrigin: string;
  try {
    normalizedOrigin = normalizeOrigin(origin);
  } catch {
    return false;
  }

  if (isLocalhostOrigin(normalizedOrigin)) return true;

  return getPublicOriginCandidates(request).some(
    (candidate) => candidate.origin === normalizedOrigin
  );
}
