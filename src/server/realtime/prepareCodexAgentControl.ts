import { isIP } from "node:net";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { isSelfLoopBearer } from "@/lib/db/apiKeys/selfLoopKey";
import { isLaunchSessionToken } from "@/lib/db/launchSessions";
import {
  AUTHZ_HEADER_PEER_LOCALITY,
  AUTHZ_HEADER_TRUSTED_CLIENT_IP,
  CLIENT_IP_HEADER,
  PEER_IP_HEADER,
  VIA_PROXY_HEADER,
} from "@/server/authz/headers";
import { classifyStampedPeerLocality, resolveStampedPeer } from "@/server/authz/peerStamp";
import { getCodexAgentHub } from "./codexAgentHub";
import { authorizeCodexLiveControl } from "./codexLivePolicy";

declare global {
  var __omniroutePrepareCodexAgentControl: typeof prepareCodexAgentControl | undefined;
  var __omnirouteCloseCodexAgentCalls: (() => Promise<void>) | undefined;
}

function trustedControlRequest(request: Request, key: string): Request | null {
  const token = process.env.OMNIROUTE_PEER_STAMP_TOKEN;
  const peer = request.headers.get(PEER_IP_HEADER);
  const viaProxy = request.headers.get(VIA_PROXY_HEADER);
  const stampedPeer = resolveStampedPeer(peer, token);
  const clientIp = resolveStampedPeer(request.headers.get(CLIENT_IP_HEADER), token);
  if (!stampedPeer || !isIP(stampedPeer) || !clientIp || !isIP(clientIp)) return null;

  return new Request(request.url, {
    headers: {
      authorization: `Bearer ${key}`,
      [AUTHZ_HEADER_PEER_LOCALITY]: classifyStampedPeerLocality(peer, viaProxy, token),
      [AUTHZ_HEADER_TRUSTED_CLIENT_IP]: clientIp,
    },
    signal: request.signal,
  });
}

export async function prepareCodexAgentControl(request: Request, handle: string) {
  const key = request.headers.get("authorization")?.match(/^Bearer ([^,\s]+)$/i)?.[1];
  if (!key || isSelfLoopBearer(key) || isLaunchSessionToken(key)) {
    return errorResponse(401, "Control requires a Bearer API key");
  }
  const policyRequest = trustedControlRequest(request, key);
  if (!policyRequest) return errorResponse(403, "Could not verify the controller's IP address");

  const call = getCodexAgentHub().authenticate(handle, key);
  if (!call) return errorResponse(404, "Control call not found");
  const rejection = await authorizeCodexLiveControl(policyRequest, call.grant);
  if (rejection) return rejection;

  return {
    attachController: (transport: Parameters<typeof call.attachController>[0]) =>
      call.attachController(transport),
    async check() {
      try {
        if (!(await authorizeCodexLiveControl(policyRequest, call.grant))) return true;
      } catch {
        // If the authorization service becomes unavailable, fail closed for this call.
      }
      if (!request.signal.aborted) call.end("policy_denied");
      return false;
    },
  };
}

export function closeCodexAgentCalls() {
  getCodexAgentHub().closeAll();
}
