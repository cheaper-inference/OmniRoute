/**
 * chatCore streaming semantic-cache store (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Extracted from handleChatCore's onStreamComplete callback: after a 200 streaming response is
 * assembled, store it under its signature so a future temp=0 request can be served from cache.
 * Side-effect only (cache write + debug log), wrapped in fail-open try/catch. Behaviour is
 * byte-identical to the previous inline block — including the `_streamed` strip, the early
 * skip-on-too-large, and the `Number(...) || 0` token accounting. The early return was the last
 * statement of the callback, so returning from this helper is equivalent.
 */
import {
  generateSignature as defaultGenerateSignature,
  outputContractOf,
  signatureScopeOf,
  setCachedResponse as defaultSetCachedResponse,
  isCacheableForWrite as defaultIsCacheableForWrite,
  isTruncatedStreamBody as defaultIsTruncatedStreamBody,
  isRefusalOrUnavailableCompletion as defaultIsRefusalOrUnavailableCompletion,
  isUnreplayableChatCompletion,
  responseCarriesToolCalls,
} from "@/lib/semanticCache";
import { isSmallEnoughForSemanticCache as defaultIsSmallEnough } from "../../utils/estimateSize.ts";
import { dropAccountingDetails, type UsageLike } from "../../utils/usageTracking.ts";
import { resolveSemanticCacheConfig } from "../../config/semanticCacheConfig.ts";
import { getSemanticCacheManager } from "../../services/cache/semanticCacheManager.ts";

type LoggerLike = { debug?: (...args: unknown[]) => void } | null | undefined;

type CacheBody = {
  messages?: unknown;
  input?: unknown;
  temperature?: number;
  top_p?: number;
};

export interface StreamingSemanticCacheStoreDeps {
  isCacheableForWrite: typeof defaultIsCacheableForWrite;
  /** Optional so pre-existing callers/tests with partial deps keep working. */
  isTruncatedStreamBody?: typeof defaultIsTruncatedStreamBody;
  isRefusalOrUnavailableCompletion?: typeof defaultIsRefusalOrUnavailableCompletion;
  isSmallEnoughForSemanticCache: typeof defaultIsSmallEnough;
  generateSignature: typeof defaultGenerateSignature;
  setCachedResponse: typeof defaultSetCachedResponse;
}

const DEFAULT_DEPS: StreamingSemanticCacheStoreDeps = {
  isCacheableForWrite: defaultIsCacheableForWrite,
  isTruncatedStreamBody: defaultIsTruncatedStreamBody,
  isRefusalOrUnavailableCompletion: defaultIsRefusalOrUnavailableCompletion,
  isSmallEnoughForSemanticCache: defaultIsSmallEnough,
  generateSignature: defaultGenerateSignature,
  setCachedResponse: defaultSetCachedResponse,
};

interface StreamingCacheArgs {
  enabled: boolean;
  streamStatus: number;
  streamResponseBody: Record<string, unknown> | null | undefined;
  body: CacheBody;
  headers: unknown;
  model: string;
  provider?: string;
  apiKeyId?: string;
  streamUsage?: Record<string, unknown> | null;
  log?: LoggerLike;
  videoTranscriptSensitive?: boolean;
  /** Reversible PII vault minted tokens: a cached copy would replay unresolvable tokens. */
  piiTokensMinted?: boolean;
  /** A response masking transform ran on the client copy: the assembled body is unmasked. */
  maskingActive?: boolean;
}

function streamTokensSaved(streamUsage: Record<string, unknown> | null | undefined): number {
  const u = streamUsage as Record<string, unknown> | null;
  return (Number(u?.prompt_tokens ?? 0) || 0) + (Number(u?.completion_tokens ?? 0) || 0);
}

function writeStreamingCacheEntry(
  args: StreamingCacheArgs,
  deps: StreamingSemanticCacheStoreDeps
): void {
  try {
    // The assembled stream body is a bare `{ choices, usage }`. Store it as a complete
    // chat.completion so a later non-stream HIT serves a valid body.
    const streamed = args.streamResponseBody as Record<string, unknown>;
    const cleanBody: Record<string, unknown> = {
      id: `chatcmpl-${Date.now()}`,
      object: "chat.completion",
      created: Math.floor(Date.now() / 1000),
      model: args.model,
      ...streamed,
    };
    if (Array.isArray(streamed.choices)) {
      cleanBody.choices = streamed.choices.map((choice, index) => ({ index, ...choice }));
    }
    if (streamed.usage) {
      // A copy: the streamed summary is still used for the call log.
      const usage = { ...(streamed.usage as UsageLike) };
      dropAccountingDetails(usage);
      cleanBody.usage = usage;
    }
    delete cleanBody._streamed;
    if (!deps.isSmallEnoughForSemanticCache(cleanBody)) return;
    const sig = deps.generateSignature(
      args.model,
      args.body.messages ?? args.body.input,
      args.body.temperature,
      args.body.top_p,
      args.apiKeyId ?? undefined,
      outputContractOf(args.body),
      // #22632: provider-scoped like the manager's direct hash, so a streamed
      // temperature-0 answer cached for one provider is not replayed to another.
      {
        ...signatureScopeOf(args.headers),
        provider: args.provider,
        cacheByProvider: resolveSemanticCacheConfig().cacheByProvider,
      }
    );
    const tokensSaved = streamTokensSaved(args.streamUsage);
    deps.setCachedResponse(sig, args.model, cleanBody, tokensSaved);
    args.log?.debug?.(
      "CACHE",
      `Stored streaming response for ${args.model} (${tokensSaved} tokens)`
    );

    getSemanticCacheManager()
      .store({
        body: args.body as Record<string, unknown>,
        headers: args.headers,
        response: cleanBody,
        model: args.model,
        provider: args.provider || (cleanBody.provider as string) || "",
        apiKeyId: args.apiKeyId,
        signature: sig,
        tokensSaved,
      })
      .catch(() => {});
  } catch {
    // Cache write failed — non-critical
  }
}

function skipsForPrivacy(args: StreamingCacheArgs): boolean {
  return Boolean(
    args.provider === "muse-code" ||
    args.videoTranscriptSensitive ||
    args.piiTokensMinted ||
    args.maskingActive
  );
}

function isStorableStream(
  args: StreamingCacheArgs,
  deps: StreamingSemanticCacheStoreDeps
): boolean {
  return !(
    !args.enabled ||
    args.streamStatus !== 200 ||
    !args.streamResponseBody ||
    !deps.isCacheableForWrite(args.body, args.headers) ||
    // The stream summary keeps only a bounded text tail; it is not the whole answer.
    args.streamResponseBody._summary_text_tail === true ||
    (deps.isTruncatedStreamBody ?? defaultIsTruncatedStreamBody)(args.streamResponseBody) ||
    (deps.isRefusalOrUnavailableCompletion ?? defaultIsRefusalOrUnavailableCompletion)(
      args.streamResponseBody
    ) ||
    responseCarriesToolCalls(args.streamResponseBody) ||
    // BL-011: the summary is recorded before the empty-content verdict, so an empty stream
    // (or a tool-call stream summarised without its call) would be replayed as a 200.
    isUnreplayableChatCompletion(args.streamResponseBody)
  );
}

export function storeStreamingSemanticCacheResponse(
  args: StreamingCacheArgs,
  deps: StreamingSemanticCacheStoreDeps = DEFAULT_DEPS
): void {
  if (skipsForPrivacy(args) || !isStorableStream(args, deps)) return;
  writeStreamingCacheEntry(args, deps);
}
