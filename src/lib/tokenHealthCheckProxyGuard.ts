import { DIRECT_PROXY_CONTEXT } from "@omniroute/open-sse/utils/proxyFetchTransport.ts";
import { isAccountProxyLevel, pinRefreshRoute } from "@omniroute/open-sse/utils/proxyFetch.ts";
import { proxyConfigToUrl } from "@omniroute/open-sse/utils/proxyDispatcher.ts";
import { resolveProxyForConnection } from "@/lib/db/settings";
import { hasBlockingProxyAssignment } from "@/lib/db/proxies";

const DEDICATED_PROVIDERS = new Set<string | undefined>(["google-ai-ultra-hermes", "agy-acp"]);

function validRefreshRoute(proxy: unknown): boolean {
  if (proxy == null) return true;
  try {
    return Boolean(proxyConfigToUrl(proxy));
  } catch {
    return false;
  }
}

/**
 * #13470: fail-closed guard for the token-health-check sweep, mirroring the #6246
 * contract the interactive chat/executor path enforces via
 * `safeResolveProxy`/`hasBlockingProxyAssignment` (src/sse/handlers/chatHelpers.ts).
 * Before this guard, the sweep called `resolveProxyForConnection` directly and a
 * connection whose assigned proxy pool had gone fully dead resolved silently to
 * direct/env-proxy egress — leaking the refresh-token exchange on the real IP.
 * Callers must skip (log + return) rather than throw: this sweeps many connections
 * per tick and one blocked connection must not abort the rest.
 */
export async function resolveGuardedProxyConfig(
  connectionId: string,
  provider?: string
): Promise<{ proxyConfig: unknown; blocked: boolean }> {
  const dedicated = DEDICATED_PROVIDERS.has(provider);
  let resolved: Awaited<ReturnType<typeof resolveProxyForConnection>>;
  try {
    resolved = await resolveProxyForConnection(connectionId);
  } catch (error) {
    if (dedicated) return { proxyConfig: null, blocked: true };
    throw error;
  }
  const proxyConfig = resolved?.proxy ?? null;
  if (dedicated) {
    if (!resolved) return { proxyConfig: null, blocked: true };
    if ("directBy" in resolved && resolved.directBy) {
      return { proxyConfig: DIRECT_PROXY_CONTEXT, blocked: false };
    }
    if (!validRefreshRoute(proxyConfig)) return { proxyConfig: null, blocked: true };
  }
  if (!proxyConfig && hasBlockingProxyAssignment(connectionId, provider)) {
    return { proxyConfig: null, blocked: true };
  }
  if (provider === "google-ai-ultra-hermes" && proxyConfig && isAccountProxyLevel(resolved.level)) {
    return { proxyConfig: pinRefreshRoute(proxyConfig), blocked: false };
  }
  return { proxyConfig, blocked: false };
}
