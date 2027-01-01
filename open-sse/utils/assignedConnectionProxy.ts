import { resolveAssignedConnectionProxy } from "../services/connectionProxyFetch.ts";
import { proxyConfigToUrl } from "./proxyDispatcher.ts";
import { runWithProxyContext } from "./proxyFetch.ts";

export const ASSIGNED_PROXY_UNAVAILABLE = {
  success: false,
  status: 503,
  error: "The assigned proxy is unavailable",
} as const;

/**
 * Bind only the selected connection's attempt. Use the registry's existing
 * precedence and rotation, and fail closed if an assignment cannot be used.
 */
export async function runWithAssignedConnectionProxy<T, F>(
  connectionId: string | null | undefined,
  execute: () => Promise<T>,
  onUnavailable: () => F,
  apiKeyId?: string
): Promise<T | F> {
  if (!connectionId) return execute();

  let proxy: unknown;
  try {
    proxy = await resolveAssignedConnectionProxy(connectionId, apiKeyId);
    if (proxy && !proxyConfigToUrl(proxy)) return onUnavailable();
  } catch {
    return onUnavailable();
  }

  if (!proxy) return execute();

  try {
    return await runWithProxyContext(proxy, execute);
  } catch (error) {
    const code = (error as { code?: string } | null)?.code;
    if (code === "PROXY_UNREACHABLE" || code === "PROXY_FAMILY_UNAVAILABLE") {
      return onUnavailable();
    }
    throw error;
  }
}
