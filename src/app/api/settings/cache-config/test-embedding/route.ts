import { NextResponse } from "next/server";
import { isAuthenticated } from "@/shared/utils/apiAuth";
import { createDefaultEmbeddingGenerator } from "@omniroute/open-sse/services/cache/embeddingClient.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { z } from "zod";
import { readConfigBody } from "@/app/api/settings/readConfigBody";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { resolveProviderConnectionDetails } from "@/lib/cache/semanticCacheDbBridge";
import { resolveEmbeddingCredentials } from "@omniroute/open-sse/services/cache/embeddingEndpoint";
import { checkEmbeddingDimension } from "@omniroute/open-sse/config/semanticCacheConfig";
import { getUserDatabaseSettings } from "@/lib/db/databaseSettings";
import { CACHE_SECRET_MASK } from "@/lib/db/cacheSecrets";

const testEmbeddingSchema = z.object({
  provider: z.string().trim().min(1),
  model: z.string().trim().min(1),
  baseUrl: z.string().trim().optional(),
  apiKey: z.string().trim().optional(),
  dimensions: z.number().positive().optional(),
});

export async function POST(request: Request) {
  if (!(await isAuthenticated(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = await readConfigBody(request);
  if ("error" in parsed) return parsed.error;

  const validation = validateBody(testEmbeddingSchema, parsed.body);
  if (isValidationFailure(validation)) {
    // `validateBody()` returns `{ success, error }` — there is no `.response`
    // (that shape belongs to `validatedJsonBody()`); returning `undefined` here
    // crashed the route on any invalid payload (TS2339 caught by api-typecheck).
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const { provider, model, baseUrl, apiKey } = validation.data;

  // Resolve connection details from DB if not explicitly passed
  const conn = resolveProviderConnectionDetails(provider);
  const stored = getUserDatabaseSettings().cache;
  const masked = apiKey === CACHE_SECRET_MASK;
  const source =
    masked && stored.semanticCacheEmbeddingProvider === provider
      ? {
          baseUrl: stored.semanticCacheEmbeddingBaseUrl,
          apiKey: stored.semanticCacheEmbeddingApiKey,
        }
      : conn;
  const { baseUrl: effectiveBaseUrl, apiKey: effectiveApiKey } = resolveEmbeddingCredentials(
    { baseUrl, apiKey: masked ? undefined : apiKey },
    source
  );

  try {
    const generator = createDefaultEmbeddingGenerator({
      embeddingProvider: provider,
      embeddingModel: model,
      embeddingBaseUrl: effectiveBaseUrl,
      embeddingApiKey: effectiveApiKey,
    });

    const start = Date.now();
    const result = await generator("OmniRoute semantic cache live probe test");
    const latencyMs = Date.now() - start;

    if (!result || !Array.isArray(result.embedding)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Failed to generate embedding (empty response or unsupported endpoint)",
        },
        { status: 200 }
      );
    }

    const dimensionCheck = checkEmbeddingDimension(
      result.embedding.length,
      stored.semanticCacheEmbeddingDimension
    );
    if (dimensionCheck.mismatch) {
      console.warn(
        `[semantic-cache] embedding dimension mismatch: configured ${dimensionCheck.configured} ` +
          `(${dimensionCheck.source}) but ${provider}/${model} returned ${dimensionCheck.detected}; ` +
          "keeping the configured value"
      );
    }

    return NextResponse.json({
      ok: true,
      latencyMs,
      dimensions: result.embedding.length,
      // A configured dimension that disagrees with the probe is surfaced, never enforced: the
      // vector stores silently skip mismatched lengths, which would turn the cache into a
      // permanent miss. The operator keeps their configured value until they change it.
      configuredDimensions: dimensionCheck.configured,
      dimensionSource: dimensionCheck.source,
      dimensionMismatch: dimensionCheck.mismatch,
      resolvedBaseUrl: effectiveBaseUrl,
    });
  } catch (error: unknown) {
    const message = sanitizeErrorMessage(error);
    return NextResponse.json(
      { ok: false, error: message },
      { status: 200 } // Return 200 with ok: false so the UI can display test error cleanly
    );
  }
}
