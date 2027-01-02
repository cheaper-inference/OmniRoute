import {
  bareHostname,
  defaultDnsLookup,
  resolveHostnameAddresses,
  type DnsLookup,
  type DnsLookupResult,
} from "./dnsPinnedFetch";
import { isCloudMetadataHost, isPrivateHost } from "./outboundUrlGuard";

/**
 * Host guard for routes that connect to a proxy or relay host the caller names
 * (POST /api/proxy-fallback/test, POST /api/settings/proxy/test).
 *
 * - "public-only": refuse loopback, private, link-local and metadata hosts.
 * - "block-metadata": refuse only cloud-metadata / link-local hosts (a LAN proxy stays allowed).
 *
 * The name is judged, and so is every address it resolves to now: a public-looking name that
 * resolves to a private address is refused like the address itself. The answer is not pinned,
 * so a record that changes between this check and the connection (DNS rebinding) is not
 * covered here. A name that does not resolve is not refused: the connection uses the same
 * resolver and fails on its own.
 */
export type ProxyHostGuardMode = "public-only" | "block-metadata";

export async function isBlockedProxyHost(
  hostname: string,
  guard: ProxyHostGuardMode,
  lookup: DnsLookup = defaultDnsLookup
): Promise<boolean> {
  const bare = bareHostname(String(hostname ?? "").trim());
  if (!bare) return true;
  const blocked = guard === "public-only" ? isPrivateHost : isCloudMetadataHost;
  if (blocked(bare)) return true;

  let addresses: DnsLookupResult[];
  try {
    addresses = await resolveHostnameAddresses(bare, lookup);
  } catch {
    return false;
  }
  return addresses.some(({ address }) => blocked(address));
}
