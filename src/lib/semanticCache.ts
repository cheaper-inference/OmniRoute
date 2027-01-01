/**
 * Semantic Cache — Phase 9.1
 *
 * Caches LLM responses (temperature=0) to reduce cost and latency.
 * Supports both streaming and non-streaming requests: streaming responses
 * are cached after assembly; cache hits always return JSON.
 * Two-tier: in-memory LRU (fast) + SQLite (persistent across restarts).
 *
 * Cache key = SHA-256(version + model + normalized messages + temperature + top_p
 *             + canonical response controls — see outputContractOf)
 * Bypass: X-OmniRoute-No-Cache: true
 *
 * @module lib/semanticCache
 */

import crypto from "crypto";
import { canonicalJson } from "./skills/stableJson";
import { LRUCache } from "./cacheLayer";
import { getDbInstance } from "./db/core";
import { readSemanticCacheResponse, writeSemanticCacheResponse } from "./db/semanticCache";
import { toNumber } from "@/shared/utils/numeric";
import { conversationSignatureFields } from "../../open-sse/utils/conversationSignatureFields";
import { startSemanticCachePruneJob } from "./jobs/semanticCachePruneJob";
import {
  bufferCacheHitCount,
  bufferCacheMetric,
  discardSemanticCacheMetrics,
  flushSemanticCacheMetrics,
} from "./semanticCacheMetrics";
import { isCompleteToolCallArguments } from "../../open-sse/handlers/sseParser/truncation";

// Like reasoning-cache cleanup, start from the consumer module, independent of boot path.
startSemanticCachePruneJob();

type JsonRecord = Record<string, unknown>;

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

/**
 * Current time in the same format `expires_at` and `created_at` are written in.
 *
 * `expires_at` is a TEXT column holding an ISO-8601 string ("2026-08-26T14:00:00.000Z"),
 * so it has to be compared against another ISO-8601 string. Comparing it to SQLite's
 * `datetime('now')` ("2026-08-26 14:00:00") is a lexicographic comparison that diverges
 * at index 10, where the stored value has 'T' (0x54) and `datetime('now')` has ' ' (0x20).
 * 'T' sorts after ' ', so every row whose UTC calendar date was today compared as
 * unexpired regardless of its real time-of-day TTL.
 */
function isoNow(): string {
  return new Date().toISOString();
}

/**
 * Self-heal path for `cache_metrics`. Migration 20261119144750_cache_metrics.sql creates the
 * same table and seed rows on every database; keep the two definitions identical
 * (tests/unit/db/cache-metrics-migration.test.ts compares them).
 */
export function ensureCacheMetricsTable() {
  try {
    const db = getDbInstance();
    db.prepare(
      `CREATE TABLE IF NOT EXISTS cache_metrics (
        key TEXT PRIMARY KEY,
        value INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`
    ).run();
    db.prepare(
      `INSERT OR IGNORE INTO cache_metrics (key, value) VALUES ('hits', 0), ('misses', 0), ('tokens_saved', 0)`
    ).run();
  } catch {
    // DB not available
  }
}

function incrementMetric(metric: "hits" | "misses" | "tokens_saved", amount = 1) {
  bufferCacheMetric(metric, amount);
}

function getMetricValue(metric: string): number {
  try {
    const db = getDbInstance();
    const row = db.prepare(`SELECT value FROM cache_metrics WHERE key = ?`).get(metric);
    return row ? toNumber(asRecord(row).value, 0) : 0;
  } catch {
    return 0;
  }
}

function getHeaderValue(source: unknown, name: string): string | null {
  if (!source) return null;
  const headers = source as Partial<Pick<Headers, "get">>;

  if (typeof headers.get === "function") {
    return headers.get(name);
  }

  const needle = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() !== needle) continue;
    return typeof value === "string" ? value : null;
  }

  return null;
}

// ─── Singleton ─────────────────

// One long answer must not evict every other entry from the small memory tier (the SQLite tier
// still stores it). The estimate matches LRUCache: 2 bytes per JSON character.
const DEFAULT_MAX_ENTRY_BYTES = 256 * 1024;

function getMaxEntryBytes(): number {
  const configured = parseInt(process.env.SEMANTIC_CACHE_MAX_ENTRY_BYTES || "", 10);
  return configured > 0 ? configured : DEFAULT_MAX_ENTRY_BYTES;
}

function exceedsEntryCap(payloadJson: string): boolean {
  return payloadJson.length * 2 > getMaxEntryBytes();
}

let memoryCache: LRUCache | null = null;

function getMemoryCache() {
  if (!memoryCache) {
    memoryCache = new LRUCache({
      maxSize: parseInt(process.env.SEMANTIC_CACHE_MAX_SIZE || "50", 10),
      maxBytes: parseInt(process.env.SEMANTIC_CACHE_MAX_BYTES || String(2 * 1024 * 1024), 10),
      defaultTTL: parseInt(process.env.SEMANTIC_CACHE_TTL_MS || "1800000", 10),
    });
    ensureCacheMetricsTable();
  }
  return memoryCache;
}

/**
 * In-memory LRU stats for the semantic cache.
 *
 * Exposed for `/api/cache/stats`, which used to report `getPromptCache()` — an
 * LRU that nothing writes to, so it always answered 0 hit / 0 miss. Same shape
 * as `LRUCache.getStats()`, so callers do not have to change.
 */
export function getMemoryCacheStats(): ReturnType<LRUCache["getStats"]> {
  return getMemoryCache().getStats();
}

/** Drop the in-memory LRU without touching the `semantic_cache` table. */
export function clearMemoryCache(): void {
  getMemoryCache().clear();
}

// ─── Signature Generation ─────────────────

/**
 * Behavior-changing generation constraints that MUST be folded into the cache signature
 * (#12734). Without these, a cached response produced under one `tool_choice`/`tools`/
 * `response_format` could be replayed for a later request that forbids or changes that
 * behavior (e.g. a cached `tool_calls` response served to a `tool_choice: "none"` request).
 *
 * The snake_case fields mirror the raw request body shape and are what `outputContractOf`
 * (#12307) fills in; the camelCase fields are the pre-existing (#12734) call-site shape.
 * `generateSignature` folds both spellings in so neither call style silently drops a field.
 *
 * Generation params (#15149): `reasoning`/`reasoning_effort`, `max_tokens`/
 * `max_completion_tokens`, `top_k`, `seed`, `stop`, penalties and `logit_bias` change the
 * generated output, so two temp=0 requests that disagree on them must not share an entry
 * (an effort=none request would otherwise be served an effort=max replay, or vice versa).
 * These are stored under their raw request-body key only — no camelCase mirror exists,
 * because every caller passes `outputContractOf(body)` through untouched.
 */
export const SEMANTIC_CACHE_KEY_SCHEMA = 3;

/**
 * Canonical (sorted-key) JSON serializer shared by both exact-cache hashes. Re-exported here so the
 * open-sse cache manager reuses its existing `@/lib/semanticCache` import instead of adding a new
 * open-sse -> src boundary edge.
 */
export { canonicalJson };

// Trusted route metadata travels only on the read/write snapshot. A JSON request
// cannot supply this symbol, and JSON serialization cannot forward it upstream.
const CODEX_SCOPE = Symbol("codex-answer-scope");
export function scopeCodexCache<T extends object>(body: T, scope: Record<string, unknown>) {
  return { ...body, [CODEX_SCOPE]: scope };
}

/** Who may share an entry: the caller's x-omniroute-cache-key tenant namespace. */
export interface SignatureScope {
  cacheKey?: string | null;
}

export interface SignatureConstraints extends Partial<Record<GenerationParamKey, unknown>> {
  codexRoute?: unknown;
  toolChoice?: unknown;
  tools?: unknown;
  responseFormat?: unknown;
  tool_choice?: unknown;
  response_format?: unknown;
  text_format?: unknown;
}

/**
 * Request-body fields that change what the model generates for the SAME conversation.
 * Listed verbatim as body keys (#15149); `!= null` keeps falsy-but-meaningful values
 * (seed 0, top_k 0, stop "").
 */
const GENERATION_PARAM_KEYS = [
  "previous_response_id",
  "conversation",
  "store",
  "reasoning",
  "reasoning_effort",
  "max_tokens",
  "max_completion_tokens",
  "top_k",
  "seed",
  "stop",
  "presence_penalty",
  "frequency_penalty",
  "logit_bias",
  "max_output_tokens",
  "effort",
  "thinking",
  "parallel_tool_calls",
  "functions",
  "function_call",
  "n",
  "logprobs",
  "top_logprobs",
  "text",
  "verbosity",
  "output_config",
  "generationConfig",
  "generation_config",
  "stop_sequences",
  "instructions",
  "system",
  "prediction",
  "modalities",
  "audio",
  "web_search_options",
  "search_parameters",
  "service_tier",
  // Content filter levels: the client field, and the one /v1beta carries them in.
  "safetySettings",
  "_omnirouteSafetySettings",
] as const;

type GenerationParamKey = (typeof GENERATION_PARAM_KEYS)[number];

/**
 * The parts of a request that decide what a *valid response* looks like.
 * Two calls that agree on the conversation but disagree here are not
 * interchangeable and must not share a cache entry (#12307): a request for
 * {color, wheels} must not be served a stored {value: "..."} body, and a
 * tool-calling request must not be served the body of one without tools.
 * Generation params (reasoning effort, max_tokens, …) count the same way (#15149).
 *
 * Returns null when no response controls are present. Absent/null controls retain
 * existing default semantics; explicit falsy values remain part of the identity.
 */
export function outputContractOf(body: unknown): SignatureConstraints | null {
  const record = asRecord(body);
  const text = asRecord(record.text);
  const contract: SignatureConstraints = {};
  const route = (record as { [CODEX_SCOPE]?: unknown })[CODEX_SCOPE];
  if (route) contract.codexRoute = route;
  // Both spellings are set for each field so callers built against either the
  // pre-existing (#12734) camelCase constraints shape or this snake_case one
  // (matching the raw request body) can read the field they expect.
  if (record.response_format != null) {
    contract.response_format = record.response_format;
    contract.responseFormat = record.response_format;
  }
  if (text.format != null) contract.text_format = text.format;
  if (record.tools != null) contract.tools = record.tools;
  if (record.tool_choice != null) {
    contract.tool_choice = record.tool_choice;
    contract.toolChoice = record.tool_choice;
  }
  for (const key of GENERATION_PARAM_KEYS) {
    if (record[key] != null) contract[key] = record[key];
  }
  return Object.keys(contract).length > 0 ? contract : null;
}

/**
 * Pick the #15149 generation params off a constraints object, skipping null/undefined
 * so they retain the existing absent/default semantics.
 */
function pickGenerationParams(constraints?: SignatureConstraints | null): Record<string, unknown> {
  if (!constraints) return {};
  const picked: Record<string, unknown> = {};
  for (const key of GENERATION_PARAM_KEYS) {
    if (constraints[key] != null) picked[key] = constraints[key];
  }
  return picked;
}

/**
 * Absent when the caller passes no scoping, so unscoped signatures stay byte-identical to
 * pre-#22632 ones. When scoped, the manager's rule applies: the actual provider with
 * `cacheByProvider`, "*" without it.
 */
function providerScopeOf(scoping?: { provider?: string | null; cacheByProvider?: boolean }) {
  if (!scoping) return undefined;
  return scoping.cacheByProvider ? scoping.provider || "*" : "*";
}

/**
 * Generate deterministic cache signature from request params.
 * @param {string} model
 * @param {Array} messages - Normalized messages array
 * @param {number} temperature
 * @param {number} topP
 * @param {string} [apiKeyId] - API key ID for per-key isolation (prevents cross-user cache hits)
 * @param {SignatureConstraints} [constraints] - tool_choice/tools/response_format (#12734)
 *   plus the Responses-API `text.format` spelling (#12307): these change model behavior
 *   and must not collide with a signature computed without them. Also carries the
 *   generation params (reasoning/max_tokens/top_k/seed/stop/penalties/logit_bias, #15149).
 * @param {SignatureScope & { provider?: string | null; cacheByProvider?: boolean }} [scoping] -
 *   `cacheKey` is the x-omniroute-cache-key tenant: an entry is shared only inside one tenant
 *   namespace (the dual-layer manager scopes the same way). `provider` / `cacheByProvider`, #22632:
 *   the dual-layer SemanticCacheManager keys its direct hash by provider, so a
 *   temperature-0 response cached for one provider must never be served to another
 *   provider serving the same model id. The legacy store now mirrors that scoping:
 *   with `cacheByProvider` on, the provider participates in the digest; off (or no
 *   scoping) keeps the previous behaviour byte-for-byte. Entries written without a
 *   scoped key simply no longer match a scoped read (payload shape change), which is
 *   the point — a pre-fix provider-agnostic entry would have leaked across providers.
 * @returns {string} hex signature
 */
export function generateSignature(
  model: string,
  conversation: unknown,
  temperature = 0,
  topP = 1,
  apiKeyId?: string,
  constraints?: SignatureConstraints | null,
  scoping?: SignatureScope & { provider?: string | null; cacheByProvider?: boolean }
) {
  // JSON round-trip retains JSON.stringify omission/default semantics before sorting
  // nested object keys. Versioning prevents reads of older incomplete signatures.
  const payload = canonicalJson(
    JSON.parse(
      JSON.stringify({
        schema: SEMANTIC_CACHE_KEY_SCHEMA,
        model,
        messages: normalizeConversation(conversation),
        temperature,
        top_p: topP,
        provider: providerScopeOf(scoping),
        tool_choice: constraints?.toolChoice ?? constraints?.tool_choice,
        // Preserve native tool fields and strict schemas; dropping them changes policy.
        tools: constraints?.tools,
        response_format: constraints?.responseFormat ?? constraints?.response_format,
        text_format: constraints?.text_format,
        codexRoute: constraints?.codexRoute,
        ...pickGenerationParams(constraints),
        cache_key: scoping?.cacheKey || undefined,
      })
    )
  );
  const digest = crypto.createHash("sha256").update(payload).digest("hex");
  // Per-key cache isolation (#3740) namespaces the signature with the apiKeyId as a
  // PLAINTEXT prefix instead of folding it into the digest. The apiKeyId is an internal
  // identifier used purely to namespace a deterministic cache key — not a stored
  // credential — so it must never flow into a hash (a salted/slow password hash would
  // also break the determinism the cache relies on). Keeping it out of the digest
  // preserves isolation + determinism and avoids the false-positive
  // CodeQL js/insufficient-password-hash on a cache signature.
  return apiKeyId ? `${apiKeyId}.${digest}` : digest;
}

function stringifyForSignature(value: unknown): string {
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

/**
 * Normalize conversation items for consistent hashing.
 * Supports both Chat Completions `messages[]` and Responses API `input[]`.
 */
function normalizeConversation(conversation: unknown) {
  if (typeof conversation === "string") {
    return [{ role: "user", content: conversation }];
  }
  if (!Array.isArray(conversation)) return [];

  return conversation.map((item: Record<string, unknown>) => ({
    role: typeof item?.role === "string" && item.role.trim().length > 0 ? item.role : "user",
    content: stringifyForSignature(item?.content),
    ...conversationSignatureFields(item),
  }));
}

// ─── Cache Operations ─────────────────

/**
 * Check if a cached response exists for the given signature.
 * Checks memory first, then SQLite.
 * @param {string} signature
 * @returns {object|null} Cached response or null
 */
export function getCachedResponse(signature: string) {
  const entry = getCachedResponseEntry(signature);
  return entry ? entry.response : null;
}

/** BL-011: an unreplayable completion is never served, so finding one is a miss, not a saving. */
function countsAsEmptyMiss(response: unknown): boolean {
  if (!isUnreplayableChatCompletion(response)) return false;
  incrementMetric("misses");
  return true;
}

export function getCachedResponseEntry(signature: string) {
  // 1. Check memory cache
  const memResult = getMemoryCache().get(signature);
  if (memResult && countsAsEmptyMiss(memResult.response)) return null;
  if (memResult) {
    // The caller no longer records a legacy hit on top of this one, so the stored row's
    // counter is kept here through the hit-count batch, as the SQLite branch below does.
    bufferCacheHitCount(signature);
    incrementMetric("hits");
    incrementMetric("tokens_saved", memResult.tokensSaved || 0);
    return memResult;
  }

  // 2. Check SQLite
  try {
    const row = readSemanticCacheResponse(signature, isoNow());

    if (row) {
      const responsePayload = row.response;
      if (!responsePayload) {
        incrementMetric("misses");
        return null;
      }
      const response = JSON.parse(responsePayload);
      // Before the hit accounting and the memory promotion: the read path would refuse it.
      if (countsAsEmptyMiss(response)) return null;
      const entry = {
        response,
        tokensSaved: toNumber(row.tokens_saved, 0),
        originalCostUsd: row.original_cost_usd,
      };
      // Promote to memory cache
      if (!exceedsEntryCap(responsePayload)) {
        getMemoryCache().set(signature, entry);
      }
      // Hit count and metrics are buffered (semanticCacheMetrics.ts), not written per hit.
      bufferCacheHitCount(signature);

      incrementMetric("hits");
      incrementMetric("tokens_saved", entry.tokensSaved);
      return entry;
    }
  } catch {
    // DB not available — fail open
  }

  incrementMetric("misses");
  return null;
}

/**
 * Record a semantic cache hit: buffers the entry's hit count and the global hit metrics
 * (hits and tokens_saved). Like getCachedResponse, nothing is written to SQLite per hit;
 * the deltas reach it when semanticCacheMetrics.ts flushes.
 */
export function recordSemanticCacheHit(signature: string, tokensSaved = 0): void {
  try {
    if (signature) bufferCacheHitCount(signature);
    incrementMetric("hits");
    if (tokensSaved > 0) {
      incrementMetric("tokens_saved", tokensSaved);
    }
  } catch {
    // DB not available — fail open
  }
}

/**
 * Store a response in cache.
 * @param {string} signature
 * @param {string} model
 * @param {object} response - The API response to cache
 * @param {number} tokensSaved - Estimated tokens saved
 * @param {number} [ttlMs] - TTL in ms (default: 1 hour)
 * @param {number} [originalCostUsd] - Cost reported on the original response
 */
export function setCachedResponse(
  signature: string,
  model: string,
  response: unknown,
  tokensSaved = 0,
  ttlMs = 3600000,
  originalCostUsd?: number
) {
  if (isRefusalOrUnavailableCompletion(response)) {
    return;
  }
  const ttl = parseInt(process.env.SEMANTIC_CACHE_TTL_MS || String(ttlMs), 10);

  let payloadJson: string | undefined;
  try {
    payloadJson = JSON.stringify(response);
  } catch {
    // Unserializable: memory tier only, as before.
  }

  // 1. Memory cache. An oversized answer drops any older entry for the key so it cannot go stale.
  // The tier keeps its own copy: the caller still edits the answer in place after storing it
  // (model echo for one client), and that edit must not reach the next caller.
  if (payloadJson !== undefined && exceedsEntryCap(payloadJson)) {
    getMemoryCache().delete(signature);
  } else {
    const own = payloadJson !== undefined ? JSON.parse(payloadJson) : response;
    getMemoryCache().set(signature, { response: own, tokensSaved, originalCostUsd }, ttl);
  }

  // 2. SQLite
  if (payloadJson === undefined) return;
  try {
    writeSemanticCacheResponse({
      signature,
      model,
      response: payloadJson,
      tokensSaved,
      originalCostUsd,
      createdAt: isoNow(),
      expiresAt: new Date(Date.now() + ttl).toISOString(),
    });
  } catch {
    // DB write failed — cache still in memory
  }
}

/**
 * Invalidate cache entries by model name.
 * Useful when a model is updated/changed and cached responses are stale.
 * @param {string} model - Model name to invalidate (exact match)
 * @returns {number} Number of entries removed
 */
export function invalidateByModel(model: string): number {
  getMemoryCache().clear(); // Memory cache doesn't track model; full clear
  try {
    const db = getDbInstance();
    const result = db.prepare("DELETE FROM semantic_cache WHERE model = ?").run(model);
    return result.changes || 0;
  } catch {
    return 0;
  }
}

/**
 * Invalidate a single cache entry by its signature.
 * @param {string} signature - Cache signature to invalidate
 * @returns {boolean} Whether the entry was found and removed
 */
export function invalidateBySignature(signature: string): boolean {
  getMemoryCache().delete(signature);
  try {
    const db = getDbInstance();
    const result = db.prepare("DELETE FROM semantic_cache WHERE signature = ?").run(signature);
    return (result.changes || 0) > 0;
  } catch {
    return false;
  }
}

/**
 * Invalidate entries older than a given age.
 * @param {number} maxAgeMs - Maximum age in milliseconds
 * @returns {number} Number of entries removed
 */
export function invalidateStale(maxAgeMs: number): number {
  getMemoryCache().clear();
  try {
    const db = getDbInstance();
    const cutoff = new Date(Date.now() - maxAgeMs).toISOString();
    const result = db.prepare("DELETE FROM semantic_cache WHERE created_at < ?").run(cutoff);
    return result.changes || 0;
  } catch {
    return 0;
  }
}

/**
 * Clear all cache entries. Throws when the stored entries cannot be deleted, because they would
 * be served again.
 */
export function clearCache(): number {
  getMemoryCache().clear();
  discardSemanticCacheMetrics();
  const db = getDbInstance();
  const result = db.prepare("DELETE FROM semantic_cache").run();
  db.prepare("UPDATE cache_metrics SET value = 0").run();
  return result.changes || 0;
}

export function getCacheStats() {
  flushSemanticCacheMetrics();
  const memStats = getMemoryCache().getStats();
  let dbSize = 0;
  try {
    const db = getDbInstance();
    const row = db
      .prepare("SELECT COUNT(*) as count FROM semantic_cache WHERE expires_at > ?")
      .get(isoNow());
    dbSize = toNumber(asRecord(row).count, 0);
  } catch {
    // DB not available
  }

  const hits = getMetricValue("hits");
  const misses = getMetricValue("misses");
  const tokensSaved = getMetricValue("tokens_saved");
  const total = hits + misses;

  return {
    memoryEntries: memStats.size,
    dbEntries: dbSize,
    hits,
    misses,
    hitRate: total > 0 ? ((hits / total) * 100).toFixed(1) : "0.0",
    tokensSaved,
  };
}

/**
 * Check if a cached response can be served for this request.
 * Works for both streaming and non-streaming requests (cache hit returns JSON).
 * Requires explicit numeric `temperature: 0` — omitted temperature is NOT cached
 * because the provider default may be non-deterministic (e.g. random/creative tasks).
 */
export function isCacheableForRead(body: JsonRecord, headers?: unknown) {
  if (isCacheBypassedByHeaders(headers)) return false;
  if (typeof body.temperature !== "number" || body.temperature !== 0) return false;
  // A Responses conversation grows upstream with every turn: the same body and conversation id
  // can need a different answer later, so a cached reply is never current for it.
  if (body.conversation !== undefined && body.conversation !== null) return false;
  return true;
}

/**
 * Same request controls as SemanticCacheManager.isBypassed: x-omniroute-no-cache, and
 * no-cache in Cache-Control or Pragma. A write also honors no-store (Cache-Control) and
 * x-omniroute-cache-no-store.
 */
function isCacheBypassedByHeaders(headers: unknown, forWrite = false): boolean {
  if ((getHeaderValue(headers, "x-omniroute-no-cache") || "").toLowerCase() === "true") {
    return true;
  }
  const cacheControl = (getHeaderValue(headers, "cache-control") || "").toLowerCase();
  const pragma = (getHeaderValue(headers, "pragma") || "").toLowerCase();
  if (cacheControl.includes("no-cache") || pragma.includes("no-cache")) return true;
  if (!forWrite) return false;
  const noStore = (getHeaderValue(headers, "x-omniroute-cache-no-store") || "").toLowerCase();
  return noStore === "true" || cacheControl.includes("no-store");
}

/**
 * Tenant scope of a legacy cache entry, read from the request headers. The caller adds the
 * answering provider and `cacheByProvider` (#22632) to the same object.
 */
export function signatureScopeOf(headers?: unknown): SignatureScope {
  return { cacheKey: getHeaderValue(headers, "x-omniroute-cache-key") };
}

/**
 * Check if a response should be stored in cache after completion.
 * Works for both streaming and non-streaming responses.
 * Requires explicit `temperature: 0` — omitted temperature is NOT cacheable
 * because the provider default may be non-deterministic.
 */
export function isCacheableForWrite(body: JsonRecord, headers?: unknown) {
  if (isCacheBypassedByHeaders(headers, true)) return false;
  if (body.temperature !== 0) return false;
  // Same rule as the read side: a conversation grows upstream, so a stored reply is never current.
  if (body.conversation !== undefined && body.conversation !== null) return false;
  return true;
}

/**
 * A response cut short by the output-token ceiling is a partial answer, not a
 * reusable one. Caching it under a temperature:0 signature pins the truncation
 * for every later identical request — the caller sees a mid-sentence reply that
 * no retry clears, because each retry is served the same poisoned entry.
 *
 * `length` (and its Claude-side spelling `max_tokens`) is treated as
 * truncation. A moderation block (`content_filter`, Claude-side `refusal`) is
 * refused for the same reason: upstream re-asks it, and a false-positive block
 * can clear on retry, but a cached one is served for the whole TTL. `stop`,
 * `tool_calls`, and a missing/unknown reason are complete responses and stay
 * cacheable, so this never narrows the cache beyond the bug.
 */
const TRUNCATED_FINISH_REASONS = new Set(["length", "max_tokens", "content_filter", "refusal"]);

type CompletionChoice = {
  finish_reason?: unknown;
  message?: { tool_calls?: Array<{ function?: { arguments?: unknown } }> };
};

function isTruncatedReason(reason: unknown): boolean {
  return typeof reason === "string" && TRUNCATED_FINISH_REASONS.has(reason);
}

// A cut tool call can reach this point relabelled `tool_calls` (the response
// sanitizer and the streaming accumulator set it whenever calls exist). Its
// arguments are then not a complete JSON object. Empty arguments are a no-arg call.
function hasCutToolCallArguments(choice: CompletionChoice | null | undefined): boolean {
  const toolCalls = choice?.message?.tool_calls;
  if (!Array.isArray(toolCalls)) return false;
  return toolCalls.some((call) => {
    const args = call?.function?.arguments;
    return typeof args === "string" && !isCompleteToolCallArguments(args, true);
  });
}

function isTruncatedChoice(choice: CompletionChoice | null | undefined): boolean {
  return isTruncatedReason(choice?.finish_reason) || hasCutToolCallArguments(choice);
}

export function isTruncatedCompletion(response: unknown): boolean {
  if (!response || typeof response !== "object") return false;
  const r = response as {
    choices?: Array<CompletionChoice>;
    stop_reason?: unknown;
    status?: unknown;
  };
  if (Array.isArray(r.choices) && r.choices.some(isTruncatedChoice)) return true;
  // Responses-format replies report a cut turn as `status: "incomplete"`.
  if (r.status === "incomplete") return true;
  // Claude-format responses carry the reason at the top level instead.
  return isTruncatedReason(r.stop_reason);
}

/**
 * True when a response carries client-visible tool calls: OpenAI `tool_calls` / `function_call`,
 * Claude `tool_use`, Responses `function_call` / `custom_tool_call` items, Gemini `functionCall`.
 * Replaying one from the exact-match cache hands back a stale argument list and skips the tool
 * round trip, so such a response is never stored.
 */
export function responseCarriesToolCalls(response: unknown): boolean {
  const r = asRecord(response);
  const list = (value: unknown): JsonRecord[] => (Array.isArray(value) ? value.map(asRecord) : []);
  const fromChoices = list(r.choices).some((choice) => {
    const message = asRecord(choice.message ?? choice.delta);
    return (
      (Array.isArray(message.tool_calls) && message.tool_calls.length > 0) ||
      !!message.function_call
    );
  });
  const fromBlocks = list(r.content).some((block) => block.type === "tool_use");
  const fromOutput = list(r.output).some(
    (item) =>
      item.type === "function_call" ||
      item.type === "custom_tool_call" ||
      item.type === "tool_search_call"
  );
  const fromCandidates = list(r.candidates).some((candidate) =>
    list(asRecord(candidate.content).parts).some((part) => !!part.functionCall)
  );
  return fromChoices || fromBlocks || fromOutput || fromCandidates;
}

/**
 * Streaming variant: the assembled SSE body is scanned for a truncating
 * finish_reason. Parsing is intentionally tolerant — an unparseable chunk is
 * treated as "not known to be truncated" so a malformed frame never silently
 * disables caching.
 */
export function isTruncatedStreamBody(streamBody: unknown): boolean {
  // chatCore hands the streaming store the *assembled* body (an object with
  // `choices[].finish_reason`), not raw SSE text — so the object shape must be
  // checked too or the streaming guard is a no-op in production (#14159).
  if (streamBody && typeof streamBody === "object") return isTruncatedCompletion(streamBody);
  if (typeof streamBody !== "string" || streamBody.length === 0) return false;
  for (const line of streamBody.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("data:")) continue;
    const payload = trimmed.slice(5).trim();
    if (!payload || payload === "[DONE]") continue;
    try {
      if (isTruncatedCompletion(JSON.parse(payload))) return true;
    } catch {
      // Non-JSON frame — ignore.
    }
  }
  return false;
}

type JsonObject = Record<string, unknown>;

function asJsonObject(value: unknown): JsonObject | null {
  return value && typeof value === "object" ? (value as JsonObject) : null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.length > 0;
}

function isBlankValue(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0;
  return typeof value === "object" && Object.keys(value).length === 0;
}

/** A choice whose `text` and every message field but `role` carry nothing. */
function isBlankChoice(choice: unknown): boolean {
  const c = asJsonObject(choice);
  if (!c || !isBlankValue(c.text)) return false;
  if (c.message === null || c.message === undefined) return true;
  const message = asJsonObject(c.message);
  if (!message) return false;
  return Object.entries(message).every(([key, value]) => key === "role" || isBlankValue(value));
}

/**
 * A chat completion with nothing to give back: every choice has no text, no reasoning and no
 * tool call (any message field besides `role` with a value counts as content). A stream summary
 * is recorded even when the stream ended empty, because the empty-content verdict comes after
 * it, and a CLOVA tool-call stream summarised `finish_reason: "tool_calls"` without the call.
 * Bodies without `choices` (Claude `content`, Responses `output`) are never empty here.
 */
export function isEmptyChatCompletion(response: unknown): boolean {
  const r = asJsonObject(response);
  if (!r || !Array.isArray(r.choices) || r.choices.length === 0) return false;
  return r.choices.every(isBlankChoice);
}

/** A choice that finished on a tool call but carries no call: its summary lost the call. */
function lostItsToolCall(choice: unknown): boolean {
  const c = asJsonObject(choice);
  if (!c || (c.finish_reason !== "tool_calls" && c.finish_reason !== "function_call")) return false;
  const message = asJsonObject(c.message) ?? {};
  return isBlankValue(message.tool_calls) && isBlankValue(message.function_call);
}

/**
 * A chat completion the cache must neither store nor serve: an empty one, or one with a choice
 * that finished on a tool call without the call. A CLOVA stream that writes text before its
 * tool call is summarised with the text alone, so a replay would hand back the text and skip
 * the call.
 */
export function isUnreplayableChatCompletion(response: unknown): boolean {
  if (isEmptyChatCompletion(response)) return true;
  const r = asJsonObject(response);
  return !!r && Array.isArray(r.choices) && r.choices.some(lostItsToolCall);
}

/** Push the non-empty `text` of every object part in a content array. */
function collectPartTexts(content: unknown, parts: string[]): void {
  if (!Array.isArray(content)) return;
  for (const item of content) {
    const text = asJsonObject(item)?.text;
    if (isNonEmptyString(text)) parts.push(text);
  }
}

/** Chat Completions choice: `choices[].text` plus `choices[].message.content` (string or parts). */
function collectChoiceTexts(choice: unknown, parts: string[]): void {
  const c = asJsonObject(choice);
  if (!c) return;
  if (isNonEmptyString(c.text)) parts.push(c.text);
  const msg = asJsonObject(c.message);
  if (!msg) return;
  if (isNonEmptyString(msg.content)) parts.push(msg.content);
  else collectPartTexts(msg.content, parts);
}

function joinedOrNull(parts: string[]): string | null {
  return parts.length > 0 ? parts.join(" ") : null;
}

/**
 * Extract assistant completion text across OpenAI, Claude, and Responses payload formats.
 */
export function extractCompletionText(response: unknown): string {
  const r = asJsonObject(response);
  if (!r) return "";

  // 1. OpenAI Chat Completions: choices[].message.content or choices[].text
  const chatParts: string[] = [];
  if (Array.isArray(r.choices)) {
    for (const choice of r.choices) collectChoiceTexts(choice, chatParts);
  }

  // 2. Claude format: content[].text
  const claudeParts: string[] = [];
  collectPartTexts(r.content, claudeParts);

  // 3. Responses API format: output[].content[].text
  const responsesParts: string[] = [];
  if (Array.isArray(r.output)) {
    for (const item of r.output) collectPartTexts(asJsonObject(item)?.content, responsesParts);
  }

  return joinedOrNull(chatParts) ?? joinedOrNull(claudeParts) ?? joinedOrNull(responsesParts) ?? "";
}

export const UPSTREAM_REFUSAL_OR_UNAVAILABLE_PATTERNS = [
  /\bthis version of (?:antigravity|kiro|gemini|cursor|codex|copilot|[a-z0-9_-]+) is no longer supported\b/i,
  /\bno longer supported\b[\s\S]{0,100}?\b(?:update|version|latest|ide|client)\b/i,
  /\b(?:update|version|latest|ide|client)[\s\S]{0,100}?\bno longer supported\b/i,
  /\bplease update (?:to the latest version|your (?:ide|client|extension|version))\b/i,
  /\bhas reached (?:its |the )?end.?of.?life\b/i,
  /\bmodel[\s\S]{0,40}?\b(?:deprecated|retired|discontinued|decommissioned|no longer (?:available|supported))\b/i,
  /\b(?:deprecated|retired|discontinued|decommissioned|no longer (?:available|supported))[\s\S]{0,40}?\bmodel\b/i,
];

function hasRefusalText(value: JsonObject | null): boolean {
  const refusal = value?.refusal;
  return typeof refusal === "string" && refusal.trim().length > 0;
}

/** Chat Completions refusal: `content_filter` finish or a `refusal` on the choice or its message. */
function isRefusalChoice(choice: unknown): boolean {
  const c = asJsonObject(choice);
  if (!c) return false;
  return (
    c.finish_reason === "content_filter" ||
    hasRefusalText(c) ||
    hasRefusalText(asJsonObject(c.message))
  );
}

/** Responses API refusal: an `output[].content[]` part typed `refusal` (its text sits in `refusal`). */
function isRefusalOutputItem(item: unknown): boolean {
  const content = asJsonObject(item)?.content;
  if (!Array.isArray(content)) return false;
  return content.some((part) => {
    const p = asJsonObject(part);
    return p?.type === "refusal" || hasRefusalText(p);
  });
}

/**
 * Returns true if the response is an upstream refusal, content filter block, or
 * permanent obsolescence notice returned with HTTP 200 (#19619). Such responses must
 * never be stored in semantic cache, preventing stale refusals from being served.
 */
export function isRefusalOrUnavailableCompletion(response: unknown): boolean {
  const r = asJsonObject(response);
  if (!r) return false;

  // Explicit refusals: OpenAI choice/content filter, Responses refusal part, Claude stop reason.
  if (Array.isArray(r.choices) && r.choices.some(isRefusalChoice)) return true;
  if (Array.isArray(r.output) && r.output.some(isRefusalOutputItem)) return true;
  if (r.stop_reason === "refusal") return true;

  const text = extractCompletionText(r);
  return (
    text !== "" && UPSTREAM_REFUSAL_OR_UNAVAILABLE_PATTERNS.some((pattern) => pattern.test(text))
  );
}
