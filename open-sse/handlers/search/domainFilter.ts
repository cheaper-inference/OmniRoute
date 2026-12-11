import { urlHostname } from "../../utils/urlHost.ts";

export const domainHost = urlHostname;

/** Match a domain and its subdomains. Exclusions take precedence over includes. */
export function createDomainFilter(domainFilter?: string[]): (url: string) => boolean {
  const includes: (string | null)[] = [];
  const excludes: (string | null)[] = [];
  for (const entry of domainFilter ?? []) {
    if (typeof entry !== "string") continue;
    const trimmed = entry.trim();
    const excluded = trimmed.startsWith("-");
    const domain = excluded ? trimmed.slice(1).trim() : trimmed;
    // A malformed include must still restrict results, even when it matches no host.
    if (domain) (excluded ? excludes : includes).push(domainHost(domain));
  }
  if (includes.length === 0 && excludes.length === 0) return () => true;

  return (url) => {
    const host = URL.parse(url)?.hostname.toLowerCase();
    if (!host) return includes.length === 0;

    const matchesHost = (domain: string | null) =>
      domain !== null && (host === domain || host.endsWith(`.${domain}`));
    return (includes.length === 0 || includes.some(matchesHost)) && !excludes.some(matchesHost);
  };
}
