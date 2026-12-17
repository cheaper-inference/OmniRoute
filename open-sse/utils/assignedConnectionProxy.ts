import { resolveAssignedConnectionDecision } from "../services/connectionProxyFetch.ts";
import { proxyConfigToUrl } from "./proxyDispatcher.ts";
import {
  isAccountProxyLevel,
  runWithDirectFetchContext,
  runWithoutProxyContext,
  runWithProxyContext,
} from "./proxyFetch.ts";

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
  options?: { pinAccountRoute?: boolean }
): Promise<T | F> {
  if (!connectionId) return execute();

  let decision: Awaited<ReturnType<typeof resolveAssignedConnectionDecision>>;
  try {
    decision = await resolveAssignedConnectionDecision(connectionId);
    if (decision.proxy && !proxyConfigToUrl(decision.proxy)) return onUnavailable();
  } catch {
    return onUnavailable();
  }

  if (decision.directBy) return runWithDirectFetchContext(execute);
  const { proxy } = decision;
  if (!proxy) return options?.pinAccountRoute ? runWithoutProxyContext(execute) : execute();

  try {
    return await runWithProxyContext(proxy, execute, {
      accountPinned: options?.pinAccountRoute === true && isAccountProxyLevel(decision.level),
    });
  } catch (error) {
    const code = (error as { code?: string } | null)?.code;
    if (code === "PROXY_UNREACHABLE" || code === "PROXY_FAMILY_UNAVAILABLE") {
      return onUnavailable();
    }
    throw error;
  }
}
