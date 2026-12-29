import { RERANK_PROVIDERS } from "@omniroute/open-sse/config/rerankRegistry.ts";
import type { EmbeddingProviderListing } from "./types";

type RerankProviderConfig = (typeof RERANK_PROVIDERS)[keyof typeof RERANK_PROVIDERS];

/**
 * Build a rerank provider listing entry for one curated registry config.
 */
export function buildRerankProviderListing(
  providerId: string,
  config: RerankProviderConfig,
  hasKey: boolean
): EmbeddingProviderListing {
  return {
    provider: providerId,
    hasKey,
    models: config.models.map((m) => ({
      id: `${providerId}/${m.id}`,
      name: m.name,
      dimensions: null,
    })),
  };
}

export { mergeProviderListings as mergeRerankProviderListings } from "./mergeProviderListings";
