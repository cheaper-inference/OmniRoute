import { parseAndValidateNonMetadataUrl } from "@/shared/network/outboundUrlGuard";
import { LOCAL_PROVIDERS } from "@/shared/constants/providers/local";

/** Explicit connection URLs win; registered local defaults need no duplicate configuration. */
export function resolveLocalProviderBaseUrl(
  provider: string,
  configuredBaseUrl: unknown
): string | null {
  if (typeof configuredBaseUrl === "string" && configuredBaseUrl.trim()) {
    return configuredBaseUrl;
  }
  if (!Object.prototype.hasOwnProperty.call(LOCAL_PROVIDERS, provider)) return null;
  return LOCAL_PROVIDERS[provider as keyof typeof LOCAL_PROVIDERS].localDefault;
}

/** Check the actual node destination against the account's endpoint or API root. */
export function matchesProviderNodeEndpoint(
  connectionBaseUrl: unknown,
  nodeEndpoint: string,
  endpointPath: string
): boolean {
  if (typeof connectionBaseUrl !== "string" || !connectionBaseUrl.trim()) return false;
  try {
    const nodeUrl = parseAndValidateNonMetadataUrl(nodeEndpoint);
    const connectionUrl = parseAndValidateNonMetadataUrl(connectionBaseUrl);
    const connectionPath = connectionUrl.pathname.replace(/\/+$/, "");
    connectionUrl.pathname = connectionPath;
    if (connectionUrl.href === nodeUrl.href) return true;
    connectionUrl.pathname = `${connectionPath}${endpointPath}`;
    return connectionUrl.href === nodeUrl.href;
  } catch {
    return false;
  }
}
