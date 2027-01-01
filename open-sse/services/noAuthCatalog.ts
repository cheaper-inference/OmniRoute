import { NOAUTH_PROVIDERS } from "@/shared/constants/providers/noauth";

export type NoAuthCatalogEntry = (typeof NOAUTH_PROVIDERS)[keyof typeof NOAUTH_PROVIDERS];

/** Apply the common keyless eligibility rules before the caller's routing policy. */
export function selectNoAuthProviderIds(accepts: (entry: NoAuthCatalogEntry) => boolean): string[] {
  const ids: string[] = [];
  for (const entry of Object.values(NOAUTH_PROVIDERS)) {
    if (!entry || typeof entry !== "object" || entry.noAuth !== true) continue;
    if (typeof entry.id === "string" && entry.id.length > 0 && accepts(entry)) ids.push(entry.id);
  }
  return ids;
}

/** Browser readiness applies to every browser transport in the catalog. */
export function getBrowserBackedProviderIds(): Set<string> {
  return new Set(
    Object.values(NOAUTH_PROVIDERS).flatMap((provider) =>
      "browserBacked" in provider && provider.browserBacked ? [provider.id] : []
    )
  );
}
