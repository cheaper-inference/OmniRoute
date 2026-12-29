import { getRegistryEntry } from "./providerRegistry.ts";

/** Second-level names under which a country code sells domains, so the site has three labels. */
const SHARED_SECOND_LEVEL = new Set(["ac", "co", "com", "edu", "gov", "net", "org"]);

/**
 * `api.example.com` and `console.example.com` are one site, `example.com`. An IP address or a name
 * without a dot is a site of its own, port included.
 */
function siteOf(address: unknown): string | null {
  if (typeof address !== "string") return null;
  let url: URL;
  try {
    url = new URL(address.trim());
  } catch {
    return null;
  }
  const labels = url.hostname.split(".");
  if (labels.length === 1 || /^[\d.]+$/.test(url.hostname)) return url.host || null;
  const [secondLevel, topLevel] = labels.slice(-2);
  const size = topLevel.length === 2 && SHARED_SECOND_LEVEL.has(secondLevel) ? 3 : 2;
  return labels.slice(-size).join(".");
}

/** Whether `address` is on one of the sites that the provider's registry entry names. */
export function isProviderSite(provider: string, address: string): boolean {
  const entry = getRegistryEntry(provider);
  const site = siteOf(address);
  if (!entry || !site) return false;
  return [
    entry.baseUrl,
    ...(entry.baseUrls ?? []),
    entry.responsesBaseUrl,
    entry.messagesUrl,
    entry.modelsUrl,
    entry.testKeyModelsUrl,
    ...(entry.alternateFormats ?? []).map((format) => format.baseUrl),
  ].some((own) => siteOf(own) === site);
}
