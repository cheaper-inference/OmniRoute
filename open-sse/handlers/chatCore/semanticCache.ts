import {
  generateSignature,
  getCachedResponseEntry,
  isCacheableForRead,
  isUnreplayableChatCompletion,
  recordSemanticCacheHit,
  outputContractOf,
  signatureScopeOf,
} from "@/lib/semanticCache";
import { calculateCost } from "@/lib/usage/costCalculator";
import { isSemanticCacheDbEnabled } from "@/lib/db/databaseSettings";
import { finalizePendingScope, type PendingRequestScope } from "@/lib/usage/pendingRequestScope";
import { isClaudeWebToolErrorOnly } from "../../utils/claudeServerToolUse.ts";
import { synthesizeOpenAiSseFromJson } from "../../utils/jsonToSse.ts";
import { resolveSemanticCacheConfig } from "../../config/semanticCacheConfig.ts";
import { attachOmniRouteMetaHeaders } from "@/domain/omnirouteResponseMeta";
import { extractUsageFromResponse } from "../usageExtractor.ts";
import { OMNIROUTE_RESPONSE_HEADERS } from "@/shared/constants/headers";
import { getSemanticCacheManager } from "../../services/cache/semanticCacheManager.ts";
import { getActiveRequestTokenVault, PII_TOKEN_PATTERN } from "../../utils/piiTokenVault.ts";
import { FORMATS } from "../../translator/formats.ts";
import { getHeaderValueCaseInsensitive } from "./headers.ts";
import { resolveChatCoreRequestFormat } from "./requestFormat.ts";
import { echoModelInObject, echoModelInSseLine } from "../../services/responseModelEcho.ts";
import { isStoredResponseRefused } from "./postCallGuardrailContext.ts";

/**
 * A HIT is served verbatim (JSON body, or chat-completion SSE built from it). Serve it only
 * when that is the wire format this client expects; otherwise treat it as a miss. A miss
 * costs one upstream call; a wrong replay breaks the client. An empty completion, or one that
 * finished on a tool call without the call (BL-011), is never replayed, whichever path stored it.
 */
function canReplayCachedResponse(
  cached: Record<string, unknown>,
  clientFormat: string,
  stream: boolean
): boolean {
  if (isUnreplayableChatCompletion(cached)) return false;
  if (clientFormat === FORMATS.OPENAI) return Array.isArray(cached.choices);
  if (stream) return false;
  if (clientFormat === FORMATS.CLAUDE) {
    return cached.type === "message" && !isClaudeWebToolErrorOnly(cached);
  }
  if (clientFormat === FORMATS.OPENAI_RESPONSES) return cached.object === "response";
  return false;
}

/**
 * The model rewrites a live answer gets, applied to a private copy of a cached one so the stored
 * entry keeps the upstream model. JSON: the resolved model (matches X-OmniRoute-Model, #6426), then
 * the alias the client asked for when the echo is on (#1311). A replayed SSE stream only gets the
 * alias, as a live stream does.
 */
function privateCopy<T>(value: T): T {
  try {
    return structuredClone(value);
  } catch {
    return JSON.parse(JSON.stringify(value)) as T;
  }
}

function echoModelInSse(sse: string, echoModel: string | null | undefined): string {
  if (!echoModel || !sse) return sse;
  return sse
    .split("\n")
    .map((line) => echoModelInSseLine(line, echoModel))
    .join("\n");
}

export function isSemanticCacheEnabled(
  settings: Record<string, unknown>,
  apiKeyInfo?: { cacheDefaultMode?: unknown } | null
): boolean {
  // Use the same decision for lookup and both response-store paths. The database
  // toggle lives outside the general settings namespace.
  return (
    apiKeyInfo?.cacheDefaultMode !== "bypass" &&
    settings.semanticCacheEnabled !== false &&
    isSemanticCacheDbEnabled()
  );
}

export async function checkSemanticCache({
  semanticCacheEnabled,
  body,
  clientRawRequest,
  model,
  provider,
  comboStrategy,
  stream,
  reqLogger,
  effectiveServiceTier,
  pendingScope,
  startTime,
  log,
  persistAttemptLogs,
  apiKeyId,
  apiKeyInfo,
  cacheDefaultMode,
  videoTranscriptSensitive,
  echoModel,
}: {
  semanticCacheEnabled: boolean;
  // Only the fields this read path actually touches are named; everything else
  // on the request body stays `unknown` via the index signature.
  body: Record<string, unknown> & { temperature?: number; top_p?: number };
  clientRawRequest: { headers?: unknown; endpoint?: unknown } | null;
  model: string;
  provider: string;
  comboStrategy?: string | null;
  stream: boolean;
  reqLogger: { logConvertedResponse: (response: Record<string, unknown>) => void };
  effectiveServiceTier: string | null | undefined;
  pendingScope: PendingRequestScope;
  startTime: number;
  log: { debug?: (...args: unknown[]) => void } | null;
  persistAttemptLogs: (args: unknown) => void;
  apiKeyId?: string | null;
  apiKeyInfo?: unknown;
  cacheDefaultMode?: "legacy" | "bypass" | null;
  videoTranscriptSensitive?: boolean;
  /** The alias to echo back (#1311), when the client gets its own alias in the response. */
  echoModel?: string | null;
}) {
  if (provider === "muse-code" || videoTranscriptSensitive) return null;
  // Per-key bypass: skip cache lookup entirely when the API key opts out.
  if (cacheDefaultMode === "bypass") return null;
  if (semanticCacheEnabled && isCacheableForRead(body, clientRawRequest?.headers)) {
    const manager = getSemanticCacheManager();
    const managerResult = await manager.lookup({
      body,
      headers: clientRawRequest?.headers,
      model,
      provider,
      stream,
      apiKeyId: apiKeyId ?? undefined,
      cacheDefaultMode,
    });

    let cached: Record<string, unknown> | null = null;
    let originalCostUsd: number | null | undefined;
    let hitType: "exact" | "semantic" = "exact";
    let similarity: number | undefined;

    if (managerResult.hit && managerResult.entry) {
      cached = managerResult.entry.response;
      originalCostUsd = managerResult.entry.originalCostUsd;
      hitType = managerResult.type || "exact";
      similarity = managerResult.similarity;
    } else {
      // Legacy SQLite / in-memory cache check fallback. Include tool_choice/tools/
      // response_format (#12309/#12734), plus the Responses-API text.format spelling
      // (#12307), in the signature: they change model behavior and must not collide
      // with a signature computed without them.
      const signature = generateSignature(
        model,
        body.messages ?? body.input,
        body.temperature,
        body.top_p,
        apiKeyId ?? undefined,
        outputContractOf(body),
        // #22632: the manager's direct hash is provider-scoped (cacheByProvider
        // defaults to true); without the same scoping here the legacy fallback
        // served another provider's temperature-0 response for the same model id.
        {
          ...signatureScopeOf(clientRawRequest?.headers),
          provider,
          cacheByProvider: resolveSemanticCacheConfig().cacheByProvider,
        }
      );
      const legacyEntry = getCachedResponseEntry(signature);
      if (legacyEntry) {
        cached = legacyEntry.response as Record<string, unknown>;
        originalCostUsd = legacyEntry.originalCostUsd;
      }
    }

    // Stable surrogates are not a shared vault. Check both lookup paths before serving
    // or accounting for a hit, even if the cache entry predates this check.
    if (cached) {
      const vault = getActiveRequestTokenVault();
      for (const [token] of JSON.stringify(cached).matchAll(PII_TOKEN_PATTERN)) {
        if (vault?.resolve(token) === undefined) return null;
      }
    }

    if (cached) {
      const headers = clientRawRequest?.headers as Record<string, unknown> | Headers | null;
      const { clientResponseFormat } = resolveChatCoreRequestFormat({
        clientRawRequest: { endpoint: clientRawRequest?.endpoint, headers },
        body,
        provider,
        userAgent: getHeaderValueCaseInsensitive(headers, "user-agent"),
      });
      if (!canReplayCachedResponse(cached, clientResponseFormat, stream)) {
        log?.debug?.(
          "CACHE",
          `Semantic cache entry skipped: not replayable as ${clientResponseFormat} (stream=${stream})`
        );
        cached = null;
      } else if (
        await isStoredResponseRefused(cached, {
          apiKeyInfo,
          body,
          clientRawRequest,
          log,
          model,
          provider,
          responsePayloadFormat: clientResponseFormat,
          clientResponseFormat,
        })
      ) {
        cached = null;
      }
    }

    if (cached) {
      log?.debug?.("CACHE", `Semantic cache HIT (${hitType}) for ${model} (stream=${stream})`);
      // What this request is served: a private copy with this request's model rewrites.
      const served = privateCopy(cached);
      if (!stream) echoModelInObject(served, model);
      echoModelInObject(served, echoModel);
      reqLogger.logConvertedResponse(served);
      const cachedUsage =
        extractUsageFromResponse(cached, provider) ||
        (cached?.usage as Record<string, unknown> | undefined);
      // Older entries and streaming writes can lack the original cost.
      const cachedCost =
        originalCostUsd ??
        (cachedUsage
          ? await calculateCost(provider, model, cachedUsage as Record<string, number>, {
              serviceTier: effectiveServiceTier,
            })
          : 0);
      persistAttemptLogs({
        status: 200,
        tokens: cached?.usage,
        responseBody: cached,
        providerRequest: null,
        providerResponse: null,
        clientResponse: served,
        // Both hit types are served without an upstream call; attemptLogging only
        // knows "semantic" | "upstream", so a similarity hit must not fall through
        // to "upstream" (#14159). The hit type is surfaced via the response headers.
        cacheSource: "semantic",
      });
      // Finalize by exact request id (#12910): a (model, provider, connectionId)
      // tuple can match the wrong in-flight request when connectionId is null or
      // multiple requests share the same connection.
      finalizePendingScope(pendingScope, {
        status: 200,
        providerResponse: cached,
        clientResponse: served,
      });

      const cachedSse = stream
        ? echoModelInSse(
            managerResult.entry
              ? manager.synthesizeSseFromEntry(managerResult.entry)
              : synthesizeOpenAiSseFromJson(JSON.stringify(cached)),
            echoModel
          )
        : "";

      const tokensSaved = managerResult.entry
        ? (managerResult.tokensSaved ?? 0)
        : cachedUsage
          ? (Number(cachedUsage.prompt_tokens) || 0) + (Number(cachedUsage.completion_tokens) || 0)
          : 0;

      const requestSignature = generateSignature(
        model,
        body.messages ?? body.input,
        body.temperature,
        body.top_p,
        apiKeyId ?? undefined,
        outputContractOf(body),
        // Same scoping as the fallback read above: on a legacy exact hit the
        // recorded hit key must be the key the entry is actually stored under.
        {
          ...signatureScopeOf(clientRawRequest?.headers),
          provider,
          cacheByProvider: resolveSemanticCacheConfig().cacheByProvider,
        }
      );

      const targetSignature =
        managerResult.entry?.signature ||
        (hitType === "exact" ? requestSignature : managerResult.entry?.hash);

      // getCachedResponse already counted a legacy hit (hits, tokens, hit_count); counting it
      // again here doubled both. Only a hit served by the manager still needs the record.
      if (targetSignature && managerResult.entry) {
        recordSemanticCacheHit(targetSignature, tokensSaved);
      }

      const headers: Record<string, string> = {
        "Content-Type": cachedSse ? "text/event-stream" : "application/json",
        // Keep the legacy `HIT` value verbatim: consumers match it exactly
        // (tests/unit/chatcore-semantic-cache.test.ts and the chat-route suites).
        // A similarity hit is distinguished by X-OmniRoute-Cache-Similarity below.
        [OMNIROUTE_RESPONSE_HEADERS.cache]: "HIT",
        // Marker for latency measurement tools: this response served from cache
        // has synthetic (near-zero) latency, not real upstream latency.
        [OMNIROUTE_RESPONSE_HEADERS.cacheLatency]: "synthetic",
        [OMNIROUTE_RESPONSE_HEADERS.savingsTokens]: String(tokensSaved),
      };

      if (hitType === "semantic" && typeof similarity === "number") {
        headers[OMNIROUTE_RESPONSE_HEADERS.cacheSimilarity] = similarity.toFixed(4);
      }

      // A replayed SSE stream served straight from the cache bypasses the
      // central response-header path — carry the no-buffering instruction
      // explicitly so a reverse proxy streams it like a live one. JSON hits
      // do not need it.
      if (cachedSse) {
        headers["X-Accel-Buffering"] = "no";
      }

      // A cache HIT serves WITHOUT an upstream call, so the incremental cost billed to
      // the client is 0 (consumers that sum X-OmniRoute-Response-Cost must not charge for
      // hits). The original/would-have-been cost is surfaced via X-OmniRoute-Cost-Saved.
      attachOmniRouteMetaHeaders(headers, {
        provider,
        model,
        strategy: comboStrategy ?? "single",
        cacheHit: true,
        latencyMs: Date.now() - startTime,
        usage: cachedUsage,
        costUsd: 0,
        costSavedUsd: cachedCost,
      });
      return {
        success: true,
        response: new Response(cachedSse || JSON.stringify(served), {
          headers,
        }),
      };
    }
  }
  return null;
}
