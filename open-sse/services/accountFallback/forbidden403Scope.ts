import { getProviderCategory, getRegistryEntry } from "../../config/providerRegistry.ts";

// Which providers an unrecognised 403 bans. Shared by classifyProviderError (the
// 403 → FORBIDDEN fall-through, which parks the connection as "banned") and the
// credit-text gate in creditsExhaustedForStatus.ts, so the two cannot drift.

/** An API-key provider: an unknown provider id counts as one (getProviderCategory). */
export function isApiKeyCategoryProvider(provider: string | null | undefined): boolean {
  return !!provider && getProviderCategory(provider) === "apikey";
}

/**
 * Whether classifyProviderError sends an otherwise unrecognised 403 from this provider
 * to FORBIDDEN. API-key providers get null (a recoverable auth error), and so do
 * no-credential ("authType: none") providers, which have no account to revoke.
 */
export function isUnrecognized403Terminal(provider: string | null | undefined): boolean {
  if (isApiKeyCategoryProvider(provider)) return false;
  return !(provider && getRegistryEntry(provider)?.authType === "none");
}
