/**
 * chatCore compression cache-stats hook (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Extracted from handleChatCore's request-setup compression path: when a prompt was compressed,
 * record the caching-context cache-stats receipt (estimated cache hit + tokens saved). Best-effort,
 * fire-and-forget — the inner work is an un-awaited IIFE that swallows its own errors and never
 * affects the request.
 */

import { FORMATS } from "../../translator/formats.ts";
import {
  providerHonorsOpenAIFormatCacheControl,
  type ConnectionCacheOverride,
  type GeminiPromptCacheMode,
} from "../../utils/cacheControlPolicy.ts";

type LoggerLike = { debug?: (...args: unknown[]) => void } | null | undefined;

export const COMPRESSION_CACHE_AUTOMATIC_PREFIX_ESTIMATE_FLAG =
  "COMPRESSION_CACHE_AUTOMATIC_PREFIX_ESTIMATE";

/** Default-off flag read at the decision point; any resolution error keeps the old behavior. */
function automaticPrefixEstimateEnabled(reader?: (key: string) => boolean): boolean {
  try {
    return reader?.(COMPRESSION_CACHE_AUTOMATIC_PREFIX_ESTIMATE_FLAG) === true;
  } catch {
    return false;
  }
}

export function recordCompressionCacheStats(args: {
  compressionInputBody: unknown;
  provider: string | null | undefined;
  targetFormat: string | null | undefined;
  effectiveModel: string | null | undefined;
  mode: string;
  stats: { originalTokens: number; compressedTokens: number };
  geminiPromptCacheMode?: GeminiPromptCacheMode | null;
  connectionCacheOverride?: ConnectionCacheOverride | null;
  isFeatureFlagEnabled?: (key: string) => boolean;
  log?: LoggerLike;
}): void {
  void (async () => {
    try {
      const { detectCachingContext } = await import("../../services/compression/cachingAware.ts");
      const { recordCacheStats } = await import("@/lib/db/compressionCacheStats");
      const cacheContext = detectCachingContext(args.compressionInputBody, {
        provider: args.provider,
        targetFormat: args.targetFormat,
        model: args.effectiveModel,
        geminiPromptCacheMode: args.geminiPromptCacheMode,
        connectionCacheOverride: args.connectionCacheOverride ?? null,
      });
      const tokensSavedCompression = Math.max(
        0,
        args.stats.originalTokens - args.stats.compressedTokens
      );
      // The input is pre-translation. Automatic-prefix routes can strip explicit markers.
      const hasSupportedExplicitMarker =
        cacheContext.hasCacheControl &&
        cacheContext.isCachingProvider &&
        args.connectionCacheOverride?.cacheControlPassthrough !== "strip" &&
        (cacheContext.targetFormat === FORMATS.CLAUDE ||
          (cacheContext.targetFormat === FORMATS.OPENAI &&
            providerHonorsOpenAIFormatCacheControl(
              cacheContext.provider,
              args.connectionCacheOverride,
              args.effectiveModel
            )));
      recordCacheStats({
        provider: cacheContext.provider ?? args.provider ?? "unknown",
        model: args.effectiveModel ?? "",
        compressionMode: args.mode,
        cacheControlPresent: cacheContext.hasCacheControl,
        // The flag adds automatic-prefix eligibility independently of client markers.
        estimatedCacheHit:
          hasSupportedExplicitMarker ||
          (cacheContext.usesAutomaticPrefixCaching &&
            automaticPrefixEstimateEnabled(args.isFeatureFlagEnabled)),
        tokensSavedCompression,
        tokensSavedCaching: 0,
        netSavings: tokensSavedCompression,
      });
    } catch (err) {
      args.log?.debug?.(
        "COMPRESSION",
        "Compression cache stats write skipped: " +
          (err instanceof Error ? err.message : String(err))
      );
    }
  })();
}
