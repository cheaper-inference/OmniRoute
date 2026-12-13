import { resolveCompressionSettings } from "@omniroute/open-sse/handlers/chatCore/compressionSettings.ts";
import type { CompressionExclusions } from "@omniroute/open-sse/services/compression/exclusions.ts";

type CompressionKeyInfo = {
  compressionEnabled?: boolean;
  compressionEngines?: unknown;
} | null;

/**
 * #10225 — resolve whether this request's combo preflight should DEFER its hard
 * context-overflow rejection so chatCore's compression runs first.
 *
 * Mirrors handleChatCore's own enablement determination (chatCore.ts): defer only
 * when the global compression switch is ON and the API key has not opted out
 * (`apiKeyInfo.compressionEnabled !== false`). Per-target applicability (server-side
 * exclusions) is checked inside getKnownContextOverflow via the returned exclusions.
 * Fail closed (defer=false) on any lookup error — the existing hard preflight stays.
 */
async function resolveComboContextOverflowDeferral(
  logger: { warn?: (...args: unknown[]) => void } | null | undefined,
  apiKeyInfo: CompressionKeyInfo | undefined
): Promise<{ defer: boolean; exclusions: CompressionExclusions | undefined }> {
  try {
    const compression = await resolveCompressionSettings(logger);
    return {
      defer: compression.enabled && apiKeyInfo?.compressionEnabled !== false,
      exclusions: compression.settings?.exclusions,
    };
  } catch {
    return { defer: false, exclusions: undefined };
  }
}

/**
 * Compression options handleComboChat receives: the #10225 deferral, the server-side
 * exclusions, and whether combo-level fallback compression must stay off because the
 * key disabled compression or picked its own engines.
 */
export async function resolveComboCompressionOptions(
  logger: { warn?: (...args: unknown[]) => void } | null | undefined,
  apiKeyInfo: CompressionKeyInfo | undefined
) {
  const { defer, exclusions } = await resolveComboContextOverflowDeferral(logger, apiKeyInfo);
  return {
    deferContextOverflowWhenCompressible: defer,
    compressionExclusions: exclusions,
    disableFallbackCompression:
      apiKeyInfo?.compressionEnabled === false || apiKeyInfo?.compressionEngines != null,
  };
}
