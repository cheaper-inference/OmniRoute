import { createHash } from "node:crypto";

import { isRelayType, proxyConfigToUrl } from "../utils/proxyDispatcher.ts";
import { detectIpLiteralFamily } from "../utils/proxyFamily.ts";
import { resolveConnectionProxyDecision } from "./connectionProxyFetch.ts";

export type AgyProxyDecision = Awaited<ReturnType<typeof resolveConnectionProxyDecision>>;
const PROXY_KEYS = [
  "http_proxy",
  "https_proxy",
  "all_proxy",
  "HTTP_PROXY",
  "HTTPS_PROXY",
  "ALL_PROXY",
];

/** Include inherited routes and bypasses, but never put a proxy URL in a worker or cache key. */
export function agyProxyFingerprint(
  extraEnv: Record<string, string | undefined> = {},
  parent: NodeJS.ProcessEnv = process.env
): string {
  const values = [...PROXY_KEYS, "NO_PROXY", "no_proxy"].map((key) => extraEnv[key] ?? parent[key]);
  return createHash("sha256").update(JSON.stringify(values)).digest("hex");
}

function cliProxyUrl(proxy: unknown): string {
  if (proxy && typeof proxy === "object" && !Array.isArray(proxy)) {
    const record = proxy as Record<string, unknown>;
    // Legacy ACP rows used protocol or scheme instead of type.
    const type = String(record.type ?? record.protocol ?? record.scheme ?? "http")
      .replace(/:$/, "")
      .toLowerCase();
    if (isRelayType(type)) throw new Error("agy cannot send relay headers");
    proxy = { ...record, type };
  }
  const url = proxyConfigToUrl(proxy);
  if (!url) throw new Error("Invalid agy proxy");
  // A CLI cannot enforce the dispatcher's family directive on a hostname.
  const parsed = new URL(url);
  const family = parsed.searchParams.get("family");
  if (!family) return url;
  if (detectIpLiteralFamily(parsed.hostname) !== (family === "ipv6" ? 6 : 4)) {
    throw new Error("Unsupported agy proxy address family");
  }
  return url.slice(0, url.indexOf("?"));
}

function proxyEnv(url: string): Record<string, string> {
  // A host's NO_PROXY must not bypass a pinned route.
  return { ...Object.fromEntries(PROXY_KEYS.map((key) => [key, url])), NO_PROXY: "", no_proxy: "" };
}

function proxyDecisionEnv(decision: AgyProxyDecision): Record<string, string> | null {
  if (!decision) throw new Error("Proxy lookup failed");
  if (decision.directBy) return proxyEnv("");
  if (decision.proxy != null) return proxyEnv(cliProxyUrl(decision.proxy));
  return null;
}

/** An empty string masks both spellings inherited from the host on an explicit direct route. */
export async function connectionProxyEnv(
  connectionId?: string,
  decision?: AgyProxyDecision,
  scope: "attempt" | "account" = "attempt"
): Promise<Record<string, string>> {
  try {
    // Only chat runs inside a route already selected for this attempt.
    if (scope === "account" && decision === undefined && connectionId) {
      decision = await resolveConnectionProxyDecision(connectionId);
    }
    if (decision === undefined) {
      const { getActiveProxyContext, isDirectFetchContext, isUnassignedFetchContext } =
        await import("../utils/proxyFetch.ts");
      const proxy = getActiveProxyContext();
      if (isDirectFetchContext()) return proxyEnv("");
      if (proxy != null) return proxyEnv(cliProxyUrl(proxy));
      if (!connectionId || isUnassignedFetchContext()) return {};
      decision = await resolveConnectionProxyDecision(connectionId);
    }
    const env = proxyDecisionEnv(decision);
    if (env) return env;
    if (connectionId) {
      const { hasBlockingConnectionProxy } = await import("./browserPool.ts");
      if (await hasBlockingConnectionProxy(connectionId)) throw new Error("Inactive proxy");
    }
    return {};
  } catch {
    const { ASSIGNED_PROXY_UNAVAILABLE } = await import("../utils/assignedConnectionProxy.ts");
    const { AgyTurnError } = await import("./agyCliProtocol.ts");
    throw new AgyTurnError(
      ASSIGNED_PROXY_UNAVAILABLE.error,
      ASSIGNED_PROXY_UNAVAILABLE.status,
      true
    );
  }
}
