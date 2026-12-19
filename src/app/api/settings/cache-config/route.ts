import { NextRequest, NextResponse } from "next/server";
import {
  clearPersistedCacheSetting,
  getPersistedCacheSetting,
  getUserDatabaseSettings,
  updateDatabaseSettings,
  type UserDatabaseSettings,
} from "@/lib/db/databaseSettings";
import { backupDbFileAwaited } from "@/lib/db/backup";
import { getSettings, updateSettings } from "@/lib/db/settings";
import { isAuthenticated } from "@/shared/utils/apiAuth";
import { ensureSemanticCacheDbBridge } from "@/lib/cache/semanticCacheDbBridge";
import { resetSemanticCacheManager } from "@omniroute/open-sse/services/cache/semanticCacheManager";
import { getEmbeddingOptions } from "./embeddingOptions";
import { z } from "zod";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { redactCacheSecrets, CacheCredentialEndpointError } from "@/lib/db/cacheSecrets";
import { validateEmbeddingEndpoint } from "@omniroute/open-sse/services/cache/embeddingEndpoint";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { resolveSemanticCacheEmbeddingDimension } from "@omniroute/open-sse/config/semanticCacheConfig";

ensureSemanticCacheDbBridge();

const cacheConfigUpdateSchema = z.object({
  semanticCacheEnabled: z.boolean().optional(),
  semanticCacheMaxSize: z.number().positive().optional(),
  semanticCacheTTL: z.number().positive().optional(),
  semanticCacheVectorEnabled: z.boolean().optional(),
  semanticCacheBackend: z.enum(["memory", "redis"]).optional(),
  semanticCacheThreshold: z.number().min(0).max(1).optional(),
  semanticCacheEmbeddingProvider: z.string().trim().optional(),
  semanticCacheEmbeddingModel: z.string().trim().optional(),
  // A vector length is a positive whole number. Rejecting fractions/non-positive values here
  // keeps `embeddingDimension` comparable to a real vector length (the test-embedding probe
  // reports `embedding.length`); 65,536 is far above any current embedding model.
  semanticCacheEmbeddingDimension: z.number().int().positive().max(65_536).nullable().optional(),
  semanticCacheEmbeddingBaseUrl: z.string().trim().nullable().optional(),
  semanticCacheEmbeddingApiKey: z.string().trim().nullable().optional(),
  semanticCacheRedisUrl: z.string().trim().nullable().optional(),
  semanticCacheRedisPrefix: z.string().trim().optional(),
  semanticCacheRequireZeroTemp: z.boolean().optional(),
  promptCacheEnabled: z.boolean().optional(),
  promptCacheStrategy: z.enum(["auto", "system-only", "manual"]).optional(),
  alwaysPreserveClientCache: z.enum(["auto", "always", "never"]).optional(),
  idempotencyWindowMs: z.number().positive().optional(),
  modelCatalogCacheTtlMs: z.number().positive().optional(),
});

const CACHE_CONFIG_KEYS = [
  "semanticCacheEnabled",
  "semanticCacheMaxSize",
  "semanticCacheTTL",
  "semanticCacheVectorEnabled",
  "semanticCacheBackend",
  "semanticCacheThreshold",
  "semanticCacheEmbeddingProvider",
  "semanticCacheEmbeddingModel",
  "semanticCacheEmbeddingDimension",
  "semanticCacheEmbeddingBaseUrl",
  "semanticCacheEmbeddingApiKey",
  "semanticCacheRedisUrl",
  "semanticCacheRedisPrefix",
  "semanticCacheRequireZeroTemp",
  "promptCacheEnabled",
  "promptCacheStrategy",
  "alwaysPreserveClientCache",
  "idempotencyWindowMs",
  "modelCatalogCacheTtlMs",
] as const;

const DEFAULTS = {
  semanticCacheEnabled: true,
  semanticCacheMaxSize: 1000,
  semanticCacheTTL: 1800000,
  semanticCacheVectorEnabled: false,
  semanticCacheBackend: "memory",
  semanticCacheThreshold: 0.8,
  semanticCacheEmbeddingProvider: "lemonade",
  semanticCacheEmbeddingModel: "harrier-oss-v1-0.6b",
  semanticCacheEmbeddingDimension: 1024,
  semanticCacheEmbeddingBaseUrl: "",
  semanticCacheEmbeddingApiKey: "",
  semanticCacheRedisUrl: "",
  semanticCacheRedisPrefix: "omniroute:semcache:",
  semanticCacheRequireZeroTemp: true,
  promptCacheEnabled: true,
  promptCacheStrategy: "auto",
  alwaysPreserveClientCache: "auto",
  idempotencyWindowMs: 5000,
  // Mirrors DEFAULT_DATABASE_SETTINGS.cache.modelCatalogCacheTtlMs so the value this
  // endpoint reports matches the one the catalog actually uses.
  modelCatalogCacheTtlMs: 60_000,
};

// Runtime isSemanticCacheEnabled() requires both flat settings and
// databaseSettings.cache.semanticCacheEnabled to be enabled (#20399).
function isRuntimeSemanticCacheEnabled(
  cache: Partial<UserDatabaseSettings["cache"]>,
  flatSettings: { semanticCacheEnabled?: unknown }
): boolean {
  const dbEnabled =
    ((cache as Record<string, unknown>).semanticCacheEnabled ?? DEFAULTS.semanticCacheEnabled) !==
    false;
  return dbEnabled && flatSettings.semanticCacheEnabled !== false;
}

export async function GET(request: NextRequest) {
  if (!(await isAuthenticated(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const dbSettings = getUserDatabaseSettings();
    const cache: Partial<UserDatabaseSettings["cache"]> = dbSettings.cache ?? {};
    // idempotencyWindowMs is not part of the databaseSettings "cache" section —
    // it lives in the flat general settings (src/lib/db/settings.ts), which is
    // where src/lib/idempotencyLayer.ts actually reads it from.
    const [flatSettings, embeddingOptions] = await Promise.all([
      getSettings(),
      getEmbeddingOptions(),
    ]);
    const config: Record<string, unknown> = {};
    for (const key of CACHE_CONFIG_KEYS) {
      if (key === "idempotencyWindowMs" || key === "alwaysPreserveClientCache") {
        // These live in the flat general settings (src/lib/db/settings.ts):
        // idempotencyLayer and getCacheControlSettings() both read from there,
        // so reporting the databaseSettings "cache" copy would show a value the
        // runtime never uses.
        config[key] = flatSettings[key] ?? DEFAULTS[key];
      } else if (key === "semanticCacheEnabled") {
        config[key] = isRuntimeSemanticCacheEnabled(cache, flatSettings);
      } else {
        config[key] = (cache as Record<string, unknown>)[key] ?? DEFAULTS[key];
      }
    }
    config.embeddingOptions = embeddingOptions;

    // The runtime resolves the embedding dimension env-first (semanticCacheConfig.ts), so
    // echoing the raw merged DB value alone could show a dimension the runtime never uses
    // (env 768 vs settings 1024). Report the effective value plus its source, and the persisted
    // value separately. The environment value is reported only — never written to the database.
    const effectiveDimension = resolveSemanticCacheEmbeddingDimension(
      cache.semanticCacheEmbeddingDimension
    );
    const persistedDimension = getPersistedCacheSetting("semanticCacheEmbeddingDimension");
    config.semanticCacheEmbeddingDimension = effectiveDimension.dimension;
    config.semanticCacheEmbeddingDimensionSource =
      effectiveDimension.source === "env"
        ? "env"
        : effectiveDimension.source === "db" && typeof persistedDimension === "number"
          ? "db"
          : "default";
    config.semanticCacheEmbeddingDimensionConfigured =
      typeof persistedDimension === "number" ? persistedDimension : null;

    return NextResponse.json(redactCacheSecrets(config));
  } catch (error) {
    return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  if (!(await isAuthenticated(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const validation = validateBody(cacheConfigUpdateSchema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const updates: Partial<UserDatabaseSettings["cache"]> = {};
    const body = validation.data;
    if (body.semanticCacheEmbeddingBaseUrl) {
      try {
        validateEmbeddingEndpoint(body.semanticCacheEmbeddingBaseUrl);
      } catch {
        return NextResponse.json(
          { error: "Embedding endpoint is invalid or blocked" },
          { status: 400 }
        );
      }
    }

    if (body.semanticCacheEnabled !== undefined) {
      updates.semanticCacheEnabled = body.semanticCacheEnabled;
    }
    if (body.semanticCacheMaxSize !== undefined) {
      updates.semanticCacheMaxSize = body.semanticCacheMaxSize;
    }
    if (body.semanticCacheTTL !== undefined) {
      updates.semanticCacheTTL = body.semanticCacheTTL;
    }
    if (body.semanticCacheVectorEnabled !== undefined) {
      updates.semanticCacheVectorEnabled = body.semanticCacheVectorEnabled;
    }
    if (body.semanticCacheBackend !== undefined) {
      updates.semanticCacheBackend = body.semanticCacheBackend;
    }
    if (body.semanticCacheThreshold !== undefined) {
      updates.semanticCacheThreshold = body.semanticCacheThreshold;
    }
    if (body.semanticCacheEmbeddingProvider !== undefined) {
      updates.semanticCacheEmbeddingProvider = body.semanticCacheEmbeddingProvider;
    }
    if (body.semanticCacheEmbeddingModel !== undefined) {
      updates.semanticCacheEmbeddingModel = body.semanticCacheEmbeddingModel;
    }
    const clearEmbeddingDimension = body.semanticCacheEmbeddingDimension === null;
    if (body.semanticCacheEmbeddingDimension !== undefined && !clearEmbeddingDimension) {
      updates.semanticCacheEmbeddingDimension = body.semanticCacheEmbeddingDimension;
    }
    if (body.semanticCacheEmbeddingBaseUrl !== undefined) {
      updates.semanticCacheEmbeddingBaseUrl = body.semanticCacheEmbeddingBaseUrl ?? undefined;
    }
    if (body.semanticCacheEmbeddingApiKey !== undefined) {
      updates.semanticCacheEmbeddingApiKey = body.semanticCacheEmbeddingApiKey ?? "";
    }
    if (body.semanticCacheRedisUrl !== undefined) {
      updates.semanticCacheRedisUrl = body.semanticCacheRedisUrl ?? "";
    }
    if (body.semanticCacheRedisPrefix !== undefined) {
      updates.semanticCacheRedisPrefix = body.semanticCacheRedisPrefix;
    }
    if (body.semanticCacheRequireZeroTemp !== undefined) {
      updates.semanticCacheRequireZeroTemp = body.semanticCacheRequireZeroTemp;
    }
    if (body.promptCacheEnabled !== undefined) {
      updates.promptCacheEnabled = body.promptCacheEnabled;
    }
    if (body.promptCacheStrategy !== undefined) {
      updates.promptCacheStrategy = body.promptCacheStrategy;
    }
    if (body.modelCatalogCacheTtlMs !== undefined) {
      updates.modelCatalogCacheTtlMs = body.modelCatalogCacheTtlMs;
    }

    // updateDatabaseSettings() calls invalidateDbCache("settings") internally,
    // which bumps the model-catalog cache version so in-flight responses pick
    // up the fresh TTL — no separate version bump needed here.
    if (Object.keys(updates).length > 0 || clearEmbeddingDimension) {
      // Snapshot the state BEFORE the write and wait for it. A failed routine snapshot is logged
      // and does not block the write.
      await backupDbFileAwaited("pre-write").catch((error: unknown) => {
        console.error(
          "[DB] Pre-write backup failed:",
          error instanceof Error ? error.message : error
        );
      });
      if (Object.keys(updates).length > 0) {
        updateDatabaseSettings({ cache: updates });
      }
      if (clearEmbeddingDimension) {
        clearPersistedCacheSetting("semanticCacheEmbeddingDimension");
      }
      // Drop the in-memory semantic cache manager so the next request rebuilds it
      // from the freshly-persisted databaseSettings (dual-layer cache work).
      resetSemanticCacheManager();
    }

    // idempotencyWindowMs and alwaysPreserveClientCache are read from the flat
    // general settings by the runtime (see GET) — persisting them only into the
    // databaseSettings "cache" section would be a silent no-op for the runtime.
    // semanticCacheEnabled is already mirrored to flat settings inside
    // updateDatabaseSettings()'s transaction (#20399).
    const flatUpdates: Record<string, unknown> = {};
    if (body.idempotencyWindowMs !== undefined) {
      flatUpdates.idempotencyWindowMs = body.idempotencyWindowMs;
    }
    if (body.alwaysPreserveClientCache !== undefined) {
      flatUpdates.alwaysPreserveClientCache = body.alwaysPreserveClientCache;
    }
    if (Object.keys(flatUpdates).length > 0) {
      await updateSettings(flatUpdates);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof CacheCredentialEndpointError) {
      return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 400 });
    }
    return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 500 });
  }
}
