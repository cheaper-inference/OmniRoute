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
import { redactProxySecrets } from "@/lib/db/proxies/mappers";
import { cloudflareDeploymentInfo } from "@/lib/db/proxies/cloudflareDeployments";
import { describeRelay } from "@/lib/db/proxies/relayNotes";
import { getRelayProbeStats } from "@/lib/db/relayProbeStats";

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  try {
    const { searchParams } = new URL(request.url);
    const lookupResponse = await resolveProxyLookupResponse(searchParams, "whereUsed");
    if (lookupResponse) return lookupResponse;

    // Keep both the credential and its encrypted representation server-side.
    const rawProxies = await listProxies({ includeSecrets: true });
    const deployments = cloudflareDeploymentInfo();
    const items = rawProxies.items.map((p) => ({
      ...redactProxySecrets(p),
      relayInfo: { ...describeRelay(p), ...(deployments.has(p.id) ? { deployment: deployments.get(p.id) } : {}) },
    }));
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
