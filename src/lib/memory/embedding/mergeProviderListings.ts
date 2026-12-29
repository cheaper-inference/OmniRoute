import type { EmbeddingProviderListing } from "./types";

/**
 * Merge curated listings (first) with derived/local listings (appended in
 * order). Curated entries win on id collisions.
 */
export function mergeProviderListings(
  curated: EmbeddingProviderListing[],
  extra: EmbeddingProviderListing[]
): EmbeddingProviderListing[] {
  const seen = new Set(curated.map((p) => p.provider));
  const merged = [...curated];
  for (const p of extra) {
    if (!seen.has(p.provider)) {
      seen.add(p.provider);
      merged.push(p);
    }
  }
  return merged;
}
