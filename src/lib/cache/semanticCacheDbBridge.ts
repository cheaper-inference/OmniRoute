import { getUserDatabaseSettings } from "@/lib/db/databaseSettings";
import { getDbInstance } from "@/lib/db/core";
import { decryptConnectionFields } from "@/lib/db/encryption";
import { registerSemanticCacheConfigResolver } from "@omniroute/open-sse/config/semanticCacheConfig.ts";
import { resolveEmbeddingCredentials } from "@omniroute/open-sse/services/cache/embeddingEndpoint";

let registered = false;

function parseConnectionBaseUrl(rawSpecificData: unknown): string | undefined {
  if (!rawSpecificData) return undefined;
  try {
    const parsed =
      typeof rawSpecificData === "string" ? JSON.parse(rawSpecificData) : rawSpecificData;
    return typeof parsed?.baseUrl === "string" && parsed.baseUrl.trim()
      ? parsed.baseUrl.trim()
      : undefined;
  } catch {
    return undefined;
  }
}

export function resolveProviderConnectionDetails(provider: string): {
  baseUrl?: string;
  apiKey?: string;
} {
  if (!provider) return {};
  try {
    const db = getDbInstance();
    const row = db
      .prepare(
        "SELECT * FROM provider_connections WHERE provider = ? AND is_active != 0 ORDER BY priority ASC, id ASC LIMIT 1"
      )
      .get(provider) as Record<string, unknown> | undefined;

    let baseUrl: string | undefined;
    let apiKey: string | undefined;

    if (row) {
      const decrypted = decryptConnectionFields(row);
      baseUrl = parseConnectionBaseUrl(decrypted.provider_specific_data);
      const rawKey = decrypted.api_key || decrypted.apiKey;
      apiKey = typeof rawKey === "string" && rawKey.trim() ? rawKey.trim() : undefined;
    }

    if (!baseUrl) {
      const nodeRow = db
        .prepare(
          "SELECT base_url FROM provider_nodes WHERE id = ? OR prefix = ? ORDER BY CASE WHEN id = ? THEN 0 ELSE 1 END LIMIT 1"
        )
        .get(provider, provider, provider) as { base_url?: unknown } | undefined;
      if (typeof nodeRow?.base_url === "string" && nodeRow.base_url.trim()) {
        baseUrl = nodeRow.base_url.trim();
      }
    }

    return { baseUrl, apiKey };
  } catch {
    return {};
  }
}

export function ensureSemanticCacheDbBridge(): void {
  if (registered) return;
  registered = true;
  registerSemanticCacheConfigResolver(() => {
    try {
      // Configuration reads must not run full DB statistics or integrity checks.
      const s = getUserDatabaseSettings().cache;
      if (!s) return null;

      const conn = s.semanticCacheEmbeddingProvider
        ? resolveProviderConnectionDetails(s.semanticCacheEmbeddingProvider)
        : {};

      const { baseUrl: embeddingBaseUrl, apiKey: embeddingApiKey } = resolveEmbeddingCredentials(
        { baseUrl: s.semanticCacheEmbeddingBaseUrl, apiKey: s.semanticCacheEmbeddingApiKey },
        conn
      );

      return {
        // The vector layer is opt-in (#14159): it only runs when the operator turned
        // on BOTH the master semantic-cache toggle and the vector-layer toggle. With
        // it off, chatCore behaves exactly like the legacy SQLite exact-match cache.
        enabled: s.semanticCacheEnabled !== false && s.semanticCacheVectorEnabled === true,
        backend: s.semanticCacheBackend,
        similarityThreshold: s.semanticCacheThreshold,
        ttlMs: s.semanticCacheTTL,
        maxEntries: s.semanticCacheMaxSize,
        embeddingProvider: s.semanticCacheEmbeddingProvider,
        embeddingModel: s.semanticCacheEmbeddingModel,
        embeddingDimension: s.semanticCacheEmbeddingDimension,
        embeddingBaseUrl,
        embeddingApiKey,
        redisUrl: s.semanticCacheRedisUrl,
        redisPrefix: s.semanticCacheRedisPrefix,
        requireZeroTemperature: s.semanticCacheRequireZeroTemp,
      };
    } catch {
      return null;
    }
  });
}
