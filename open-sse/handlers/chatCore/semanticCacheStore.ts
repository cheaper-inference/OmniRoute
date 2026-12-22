/**
 * chatCore semantic-cache store (Quality Gate v2 / Fase 9 — chatCore god-file decomposition,
 * #3501).
 *
 * Extracted from handleChatCore's non-streaming success path (Phase 9.1): when semantic caching is
 * enabled and the request/response are cacheable, store the translated response under its signature
 * so a later temp=0 request can be served from cache. Side-effect only (cache write + debug log);
 * no early-return, no outer-variable reassignment. Behaviour is byte-identical to the previous
 * inline block, including the `prompt + completion || 0` token-saved precedence.
 */
import { isDeterministicPiiModeActive } from "../../../open-sse/utils/piiTokenVault.ts";
import {
  generateSignature as defaultGenerateSignature,
  outputContractOf,
  signatureScopeOf,
  setCachedResponse as defaultSetCachedResponse,
  isCacheableForWrite as defaultIsCacheableForWrite,
  isTruncatedCompletion as defaultIsTruncatedCompletion,
  isRefusalOrUnavailableCompletion as defaultIsRefusalOrUnavailableCompletion,
  responseCarriesToolCalls,
} from "@/lib/semanticCache";
import { isClaudeWebToolErrorOnly } from "../../utils/claudeServerToolUse.ts";
import { isSmallEnoughForSemanticCache as defaultIsSmallEnough } from "../../utils/estimateSize.ts";
import { resolveSemanticCacheConfig } from "../../config/semanticCacheConfig.ts";
import { getSemanticCacheManager } from "../../services/cache/semanticCacheManager.ts";

type LoggerLike = { debug?: (...args: unknown[]) => void } | null | undefined;

type CacheBody = {
  messages?: unknown;
  input?: unknown;
  temperature?: number;
  top_p?: number;
};

type UsageLike = { prompt_tokens?: number; completion_tokens?: number } | null | undefined;

export interface SemanticCacheStoreDeps {
  isCacheableForWrite: typeof defaultIsCacheableForWrite;
  /** Optional so pre-existing callers/tests with partial deps keep working. */
  isTruncatedCompletion?: typeof defaultIsTruncatedCompletion;
  isRefusalOrUnavailableCompletion?: typeof defaultIsRefusalOrUnavailableCompletion;
  isSmallEnoughForSemanticCache: typeof defaultIsSmallEnough;
  generateSignature: typeof defaultGenerateSignature;
  setCachedResponse: typeof defaultSetCachedResponse;
}

const DEFAULT_DEPS: SemanticCacheStoreDeps = {
  isCacheableForWrite: defaultIsCacheableForWrite,
  isTruncatedCompletion: defaultIsTruncatedCompletion,
  isRefusalOrUnavailableCompletion: defaultIsRefusalOrUnavailableCompletion,
  isSmallEnoughForSemanticCache: defaultIsSmallEnough,
  generateSignature: defaultGenerateSignature,
  setCachedResponse: defaultSetCachedResponse,
};

/**
 * Copy of the request body that the cache write keys on. handleChatCore edits `body` afterwards
 * (sanitizing renames token fields, fills empty tool schemas, strips empty names), so an alias made
 * the write key differ from the read key and the entry was never found again. Those edits replace
 * top-level keys and never write into a nested value, so a top-level copy is enough.
 */
export function snapshotBodyForCacheWrite<T>(body: T): T {
  return body && typeof body === "object" && !Array.isArray(body) ? { ...body } : body;
}

/**
 * Private copy of an answer for the cache manager. The caller echoes the requested model into the
 * answer after the store, also inside a nested `response`, so this copy is deep. A value that
 * cannot be cloned is used as it is.
 */
function copyAnswerForCache<T>(answer: T): T {
  try {
    return structuredClone(answer);
  } catch {
    return answer;
  }
}

export function storeSemanticCacheResponse(
  args: {
    enabled: boolean;
    body: CacheBody;
    headers: unknown;
    translatedResponse: unknown;
    model: string;
    provider?: string;
    apiKeyId?: string;
    usage?: UsageLike;
    originalCostUsd?: number;
    log?: LoggerLike;
    videoTranscriptSensitive?: boolean;
    /** Reversible PII vault minted tokens: a cached copy would replay unresolvable tokens. */
    piiTokensMinted?: boolean;
  },
  deps: SemanticCacheStoreDeps = DEFAULT_DEPS
): void {
  if (
    args.provider === "muse-code" ||
    args.videoTranscriptSensitive ||
    (args.piiTokensMinted && !isDeterministicPiiModeActive()) ||
    !args.enabled ||
    !deps.isCacheableForWrite(args.body, args.headers) ||
    (deps.isTruncatedCompletion ?? defaultIsTruncatedCompletion)(args.translatedResponse) ||
    (deps.isRefusalOrUnavailableCompletion ?? defaultIsRefusalOrUnavailableCompletion)(
      args.translatedResponse
    ) ||
    responseCarriesToolCalls(args.translatedResponse) ||
    isClaudeWebToolErrorOnly(args.translatedResponse) ||
    !deps.isSmallEnoughForSemanticCache(args.translatedResponse)
  ) {
    return;
  }
  const signature = deps.generateSignature(
    args.model,
    args.body.messages ?? args.body.input,
    args.body.temperature,
    args.body.top_p,
    args.apiKeyId ?? undefined,
    outputContractOf(args.body),
    // #22632: match the manager's provider scoping, or a response cached for one
    // provider is served to another one serving the same model id.
    {
      ...signatureScopeOf(args.headers),
      provider: args.provider,
      cacheByProvider: resolveSemanticCacheConfig().cacheByProvider,
    }
  );
  const tokensSaved = args.usage?.prompt_tokens + args.usage?.completion_tokens || 0;
  deps.setCachedResponse(
    signature,
    args.model,
    args.translatedResponse,
    tokensSaved,
    undefined,
    args.originalCostUsd
  );
  args.log?.debug?.("CACHE", `Stored response for ${args.model} (${tokensSaved} tokens)`);

  if (args.translatedResponse && typeof args.translatedResponse === "object") {
    getSemanticCacheManager()
      .store({
        body: args.body as Record<string, unknown>,
        headers: args.headers,
        // The manager keeps what it gets, and the caller echoes the model into the answer after
        // this store; a copy keeps that edit out of the cached entry.
        response: copyAnswerForCache(args.translatedResponse) as Record<string, unknown>,
        model: args.model,
        provider:
          args.provider ||
          ((args.translatedResponse as Record<string, unknown>).provider as string) ||
          "",
        apiKeyId: args.apiKeyId,
        signature,
        tokensSaved,
        originalCostUsd: args.originalCostUsd,
      })
      .catch(() => {});
  }
}
