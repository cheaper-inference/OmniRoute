/** Strip the scheme and path from a domain-filter entry. */
export function domainHost(entry: string): string {
  return entry
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "");
}

/** Match a domain and its subdomains. Exclusions take precedence over includes. */
export function createDomainFilter(domainFilter?: string[]): (url: string) => boolean {
  const includes: string[] = [];
  const excludes: string[] = [];
  for (const entry of domainFilter ?? []) {
    if (typeof entry !== "string") continue;
    const excluded = entry.trim().startsWith("-");
    const host = domainHost(excluded ? entry.trim().slice(1) : entry).toLowerCase();
    if (host) (excluded ? excludes : includes).push(host);
  }
  if (includes.length === 0 && excludes.length === 0) return () => true;

  return (url) => {
    const host = URL.parse(url)?.hostname.toLowerCase();
    if (!host) return includes.length === 0;

    const matchesHost = (domain: string) => host === domain || host.endsWith(`.${domain}`);
    return (includes.length === 0 || includes.some(matchesHost)) && !excludes.some(matchesHost);
  };
}
