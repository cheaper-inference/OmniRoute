import { AUTHZ_HEADER_PEER_LOCALITY } from "@/server/authz/headers";
import { isRequireApiKeyEnabled } from "@/shared/utils/featureFlags";

/**
 * True when `REQUIRE_API_KEY=false` and the authz pipeline stamped the request as coming from
 * a direct loopback peer (no reverse-proxy hop, see `classifyStampedPeerLocality`). Such a
 * caller keeps keyless `/v1` resource mutations and its shared anonymous owner (#22363);
 * LAN, tunnel and proxied callers need an API key or a dashboard session (#21012).
 */
export function isKeylessLoopbackCaller(request?: Request | null): boolean {
  if (isRequireApiKeyEnabled()) return false;
  return request?.headers?.get(AUTHZ_HEADER_PEER_LOCALITY) === "loopback";
}
