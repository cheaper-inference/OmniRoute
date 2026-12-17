import { isSocks5ProxyEnabled } from "@omniroute/open-sse/utils/proxyDispatcher";
import { listProxies } from "@/lib/db/proxies";
import {
  handleProxyCreate,
  handleProxyDelete,
  handleProxyUpdate,
  resolveProxyLookupResponse,
} from "@/lib/api/proxyRegistryRouteHandlers";
import { createErrorResponseFromUnknown } from "@/lib/api/errorResponse";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import {
  isRelayAuthMissing,
  isRelayProxyType,
  redactProxySecrets,
  relayRepairMode,
} from "@/lib/db/proxies/mappers";
import {
  cloudflareDeploymentInfo,
  describeRelayNotes,
} from "@/lib/db/proxies/cloudflareDeployments";
import { getRelayProbeStats } from "@/lib/db/relayProbeStats";

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  try {
    const { searchParams } = new URL(request.url);
    const lookupResponse = await resolveProxyLookupResponse(searchParams, "whereUsed");
    if (lookupResponse) return lookupResponse;

    // Load with secrets so we can derive relay repair state (whether a relay's
    // auth is missing and whether it can be recovered in place vs needs a
    // redeploy). The secrets themselves never leave the server — we redact each
    // row before responding and only surface the derived relayInfo booleans.
    const rawProxies = await listProxies({ includeSecrets: true });
    const deployments = cloudflareDeploymentInfo();
    const items = rawProxies.items.map((p) => {
      const isRelay = isRelayProxyType(p.type);
      const relayMeta = isRelay ? describeRelayNotes(p.notes) : undefined;
      const deployment = deployments.get(p.id);
      return {
        ...redactProxySecrets(p),
        relayInfo: {
          isRelay,
          authMissing: isRelayAuthMissing(p.notes, p.type),
          repairMode: relayRepairMode(p.notes, p.type),
          ...(relayMeta ?? {}),
          ...(deployment ? { deployment } : {}),
        },
      };
    });
    const response = Response.json({
      items,
      total: rawProxies.total,
      // #5890: coarse relay health pulse for the dashboard — how many relay
      // probes have run, and how many came back alive.
      relayProbeStats: getRelayProbeStats(),
      // SOCKS5 defaults ON — see isSocks5ProxyEnabled().
      socks5Enabled: isSocks5ProxyEnabled(),
    });
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch (error) {
    return createErrorResponseFromUnknown(error, "Failed to load proxies");
  }
}

export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  return handleProxyCreate(request);
}

export async function PATCH(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  return handleProxyUpdate(request);
}

export async function DELETE(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  return handleProxyDelete(request);
}
