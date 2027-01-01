/**
 * Cache Control Policy
 *
 * Determines when to preserve client-side prompt caching headers (cache_control)
 * vs. applying OmniRoute's own caching strategy.
 *
 * Client-side caching (e.g., Claude Code) is preserved when:
 * 1. Client is Claude Code or similar caching-aware client, or sent explicit markers that the
 *    destination honors (see clientSentHonoredCacheControl)
 * 2. Provider supports prompt caching (Anthropic, etc.)
 *
 * Combo membership / routing strategy no longer gates preservation: rewriting a
 * caching-aware client's markers produced per-request breakpoint positions that
 * thrashed the provider prompt cache, while preserving them is never worse
 * (see shouldPreserveCacheControl).
 */

import type { RoutingStrategyValue } from "../../src/shared/constants/routingStrategies";
import { getVertexModelTransport, normalizeVertexModelId } from "../config/vertexModels.ts";
import { isRegisteredFeatureFlagEnabled } from "./registeredFeatureFlag.ts";

const OPENROUTER_QWEN_CACHE_FLAG = "OPENROUTER_QWEN_CACHE_MARKERS_ENABLED";

/**
 * Cache control preservation modes
 */
export type CacheControlMode = "auto" | "always" | "never";
export type GeminiPromptCacheMode = "off" | "implicit";

/** Gemini implicit cache protection is an operator opt-in. */
export function normalizeGeminiPromptCacheMode(value: unknown): GeminiPromptCacheMode {
  return value === "implicit" ? "implicit" : "off";
}

/**
 * Cache control settings from the database
 */
export interface CacheControlSettings {
  alwaysPreserveClientCache?: CacheControlMode;
}

/**
 * Cache metrics for tracking effectiveness
 */
export interface CacheControlMetrics {
  // Totals
  totalRequests: number;
  requestsWithCacheControl: number;

  // Token counts
  totalInputTokens: number;
  totalCachedTokens: number;
  totalCacheCreationTokens: number;

  // Savings
  tokensSaved: number;
  estimatedCostSaved: number;

  // Breakdowns
  byProvider: Record<
    string,
    {
      requests: number;
      inputTokens: number;
      cachedTokens: number;
      cacheCreationTokens: number;
    }
  >;
  byStrategy: Record<
    string,
    {
      requests: number;
      inputTokens: number;
      cachedTokens: number;
      cacheCreationTokens: number;
    }
  >;

  lastUpdated: string;
}

/**
 * Routing strategies that are deterministic (same request → same provider)
 */
const DETERMINISTIC_STRATEGIES: Set<RoutingStrategyValue> = new Set(["priority", "cost-optimized"]);

/**
 * Providers that support prompt caching
 */
const CACHING_PROVIDERS = new Set([
  "claude",
  "anthropic",
  "zai",
  "deepseek",
  // Kimi Code's OpenAI protocol requires prompt_cache_key for Coding Plan
  // cache affinity. The OAuth card and hidden API-key compatibility ID share
  // the same upstream API.
  "kimi-coding",
  "kimi-coding-apikey",
  // #3088 — Xiaomi MiMo honors OpenAI-format cache_control breakpoints. Without
  // this entry, shouldPreserveCacheControl() returns false for Claude Code
  // clients and filterToOpenAIFormat() strips cache_control, so Xiaomi never
  // sees the cache hints and every request is a cache miss.
  "xiaomi-mimo",
  // #3955 — OpenAI / Codex / Azure-OpenAI use AUTOMATIC prefix caching: the longest
  // matching prefix of a request is cached upstream WITHOUT any explicit cache_control
  // markers. They must count as caching providers so the cache-aware compression guard
  // preserves the cacheable prefix (system prompt / earliest messages) instead of
  // rewriting it and forcing a cache miss. This also activates the intended
  // `prompt_cache_key` cache-routing hint for OpenAI in chatCore.
  "openai",
  "codex",
  "chatgpt",
  "azure",
  // `azure` is only the alias; the Azure OpenAI provider id (and its model prefix) is `azure-openai`.
  "azure-openai",
  // Mistral caches the longest matching prefix automatically (64-token blocks, cached
  // tokens billed at 10%) and `prompt_cache_key` raises the hit chance. It rejects
  // explicit cache_control markers, so it stays out of OPENAI_FORMAT_CACHE_CONTROL_PROVIDERS.
  "mistral",
  // #2069 — DashScope's OpenAI-compatible endpoints (Alibaba Model Studio and
  // Qwen Cloud pay-as-you-go, upstream "alicode"/"alicode-intl") natively honor
  // `cache_control: {type:"ephemeral"}` breakpoints. Without these entries
  // shouldPreserveCacheControl() returns false for Claude Code clients and the
  // OpenAI-format translator strips cache_control, so DashScope never sees the
  // hints and every request is a cache miss.
  "alibaba",
  "alibaba-cn",
  "qwen-cloud",
  // Bedrock Converse caches only at explicit `cachePoint` blocks, which the Bedrock
  // executor builds from the client's cache_control markers.
  "bedrock",
]);

/**
 * Providers that honor EXPLICIT `cache_control` breakpoints carried inside an
 * OpenAI-format request body (i.e. the markers must be passed THROUGH the
 * Claude→OpenAI translation instead of stripped).
 *
 * This is a strict subset of CACHING_PROVIDERS and deliberately excludes
 * `openai` / `codex` / `azure`: those use AUTOMATIC prefix caching (#3955) and
 * do NOT accept explicit `cache_control` fields in the request — forwarding the
 * markers there is meaningless at best and a 400 "unknown field" at worst, and
 * it broke the chatCore "strips cache markers for non-Claude providers" test.
 * Claude-format providers re-inject markers via prepareClaudeRequest, so they
 * are not listed here either.
 */
const OPENAI_FORMAT_CACHE_CONTROL_PROVIDERS = new Set([
  // #2069 — DashScope OpenAI-compatible endpoints accept ephemeral breakpoints.
  "alibaba",
  "alibaba-cn",
  "qwen-cloud",
  // #3088 — Xiaomi MiMo honors OpenAI-format cache_control breakpoints.
  "xiaomi-mimo",
  // The Bedrock executor turns these markers into Converse `cachePoint` blocks.
  "bedrock",
]);

/** Providers whose cache is populated from the longest matching prefix without
 * an explicit `cache_control` breakpoint. This is deliberately narrower than
 * CACHING_PROVIDERS, which also includes explicit-breakpoint providers. */
const AUTOMATIC_PREFIX_CACHING_PROVIDERS = new Set([
  "openai",
  "codex",
  "chatgpt",
  "azure",
  "azure-openai",
  "mistral",
  "deepseek",
]);

// #18787: these provider lanes contain both caching and non-caching upstream models.
// Enable the implicit-cache guard only for a verified model, or a per-connection
// explicit automatic-cache override; otherwise avoid suppressing useful compression.
// `opencode` is the routing alias; chatCore sees its `opencode-zen` registry id.
const OPENCODE_LANES = new Set(["opencode", "opencode-zen", "opencode-go"]);
// `deepseek-flash` is the Go registry's alias of DeepSeek V4.1 Flash.
const OPENCODE_PREFIX_CACHED_MODEL = /^deepseek-(?:v4\.1-)?flash(?:[-:.][a-z0-9]+)*$/;

export function isOpenCodeLane(provider: string | null | undefined): boolean {
  return !!provider && OPENCODE_LANES.has(provider.toLowerCase());
}

/** Restrict OpenCode's cache-aligned lane to models verified to use automatic prefixes. */
function isOpenCodeCacheableModel(provider: string, model?: string | null): boolean {
  if (!isOpenCodeLane(provider) || !model) return false;
  const modelId = model.toLowerCase().split("/").filter(Boolean).at(-1) ?? "";
  return OPENCODE_PREFIX_CACHED_MODEL.test(modelId);
}

/**
 * Per-connection override for cache behavior, resolved from the connection's
 * `provider_specific_data.cache` JSON sub-object (see `resolveConnectionCacheOverride`).
 * Lets an operator opt a custom/openai-compatible connection into prompt-cache
 * behavior that the hardcoded provider-name sets above can never match (#6880).
 */
export interface ConnectionCacheOverride {
  supportsPromptCaching?: boolean;
  cacheControlPassthrough?: "strip" | "openai-format" | "claude-format";
}

/**
 * Extract and validate a `ConnectionCacheOverride` from a connection's
 * `providerSpecificData` bag. Returns `null` when absent/malformed so every
 * call site can safely pass the result straight through.
 */
export function resolveConnectionCacheOverride(
  providerSpecificData: unknown
): ConnectionCacheOverride | null {
  if (!providerSpecificData || typeof providerSpecificData !== "object") return null;
  const cache = (providerSpecificData as Record<string, unknown>).cache;
  if (!cache || typeof cache !== "object" || Array.isArray(cache)) return null;
  const record = cache as Record<string, unknown>;
  const result: ConnectionCacheOverride = {};
  if (typeof record.supportsPromptCaching === "boolean") {
    result.supportsPromptCaching = record.supportsPromptCaching;
  }
  if (
    record.cacheControlPassthrough === "strip" ||
    record.cacheControlPassthrough === "openai-format" ||
    record.cacheControlPassthrough === "claude-format"
  ) {
    result.cacheControlPassthrough = record.cacheControlPassthrough;
  }
  return Object.keys(result).length > 0 ? result : null;
}

/**
 * OpenRouter serves every vendor's models under one provider id, so the model family decides.
 * Only `anthropic/*` documents Anthropic-style `cache_control` breakpoints on its OpenAI-style
 * chat endpoint (4 explicit breakpoints at most). Every other family stays stripped: strict
 * upstreams behind OpenRouter reject unknown part fields (#16384), and google/* or qwen/* have
 * no capture of their own yet.
 */
function isOpenRouterAnthropicModel(providerId: string, model?: string | null): boolean {
  if (providerId !== "openrouter" || !model) return false;
  const id = model.toLowerCase();
  // Opt-in: qwen/* on OpenRouter caches only up to explicit breakpoints on the system prompt and tail.
  return (
    id.startsWith("anthropic/") ||
    (id.startsWith("qwen/") && isRegisteredFeatureFlagEnabled(OPENROUTER_QWEN_CACHE_FLAG))
  );
}

/**
 * Whether `cache_control` markers should be PASSED THROUGH the OpenAI-format
 * translation for this provider (vs. stripped). Used to gate the request-side
 * passthrough so generic / implicit-cache OpenAI providers keep getting cleaned.
 */
export function providerHonorsOpenAIFormatCacheControl(
  provider: string | null | undefined,
  connectionCacheOverride?: ConnectionCacheOverride | null,
  model?: string | null
): boolean {
  if (connectionCacheOverride?.cacheControlPassthrough === "openai-format") return true;
  if (connectionCacheOverride?.cacheControlPassthrough === "strip") return false;
  if (!provider) return false;
  const providerId = provider.toLowerCase();
  return (
    OPENAI_FORMAT_CACHE_CONTROL_PROVIDERS.has(providerId) ||
    isOpenRouterAnthropicModel(providerId, model)
  );
}

/** Whether the resolved upstream protocol supports a client `cache_control` marker. */
export function destinationHonorsCacheControl(
  provider: string | null | undefined,
  targetFormat?: string | null,
  connectionCacheOverride?: ConnectionCacheOverride | null,
  model?: string | null
): boolean {
  if (connectionCacheOverride?.cacheControlPassthrough === "strip") return false;
  return (
    isClaudeTargetFormat(targetFormat) ||
    (targetFormat?.toLowerCase() === "openai" &&
      providerHonorsOpenAIFormatCacheControl(provider, connectionCacheOverride, model))
  );
}

/**
 * Providers that accept OpenAI's explicit prompt-caching field
 * `prompt_cache_breakpoint` on content parts (GPT-5.6+ explicit mode). Kept
 * separate from OPENAI_FORMAT_CACHE_CONTROL_PROVIDERS: that set is about
 * Anthropic-style `cache_control`, which openai/openrouter must not receive,
 * and strict OpenAI-compatible upstreams reject unknown part fields (#16384).
 */
const OPENAI_PROMPT_CACHE_BREAKPOINT_PROVIDERS = new Set(["openai", "openrouter"]);

/**
 * Whether `prompt_cache_breakpoint` on content parts is forwarded to `provider`
 * on the OpenAI-format passthrough. Not gated on caching-aware client detection:
 * a client that sends the field opted into explicit caching on purpose.
 */
export function providerAcceptsPromptCacheBreakpoint(provider: string | null | undefined): boolean {
  if (!provider) return false;
  return OPENAI_PROMPT_CACHE_BREAKPOINT_PROVIDERS.has(provider.toLowerCase());
}

/**
 * Detect if the client is Claude Code or another caching-aware client
 */
export function isClaudeCodeClient(userAgent: string | null | undefined): boolean {
  if (!userAgent) return false;
  const ua = userAgent.toLowerCase();

  // Claude Code user agents
  if (ua.includes("claude-code") || ua.includes("claude_code")) return true;
  if (ua.includes("claude-cli/")) return true;
  if (ua.includes("sdk-cli")) return true;
  if (ua.includes("anthropic") && ua.includes("cli")) return true;

  return false;
}

/** Recognize the Claude protocol regardless of casing. */
function isClaudeTargetFormat(targetFormat?: string | null): boolean {
  return targetFormat?.toLowerCase() === "claude";
}

function hasGeminiModelSegment(model?: string | null): boolean {
  return (
    typeof model === "string" &&
    model
      .toLowerCase()
      .split("/")
      .some((segment) => segment.startsWith("gemini-"))
  );
}

/** Identify the Gemini model family on Antigravity's mixed-model lane. */
export function isAntigravityGeminiCacheTarget(
  provider: string | null | undefined,
  model?: string | null
): boolean {
  const providerId = provider?.toLowerCase();
  return (providerId === "antigravity" || providerId === "agy") && hasGeminiModelSegment(model);
}

/** Identify the Gemini lanes covered by the implicit cache setting. */
export function isImplicitGeminiCacheTarget(
  provider: string | null | undefined,
  model?: string | null,
  targetFormat?: string | null
): boolean {
  const providerId = provider?.toLowerCase();
  if (providerId === "gemini") {
    return hasGeminiModelSegment(model) || (!model && targetFormat?.toLowerCase() === "gemini");
  }
  if (providerId === "vertex" || providerId === "vertex-partner") {
    return (
      typeof model === "string" &&
      !isClaudeTargetFormat(targetFormat) &&
      /^gemini-/i.test(normalizeVertexModelId(model)) &&
      getVertexModelTransport(model) === "gemini"
    );
  }
  return isAntigravityGeminiCacheTarget(providerId, model);
}

/**
 * Check if a provider supports prompt caching
 * Supports caching if:
 * 1. Provider is in the known caching providers list, OR
 * 2. Provider uses Claude protocol (detected via targetFormat)
 */
export function providerSupportsCaching(
  provider: string | null | undefined,
  targetFormat?: string | null,
  connectionCacheOverride?: ConnectionCacheOverride | null,
  model?: string | null,
  geminiPromptCacheMode?: GeminiPromptCacheMode | null
): boolean {
  if (!provider) return false;
  const providerId = provider.toLowerCase();
  const isAntigravity = providerId === "antigravity" || providerId === "agy";
  // Keep Antigravity's legacy capability limited to its Gemini models.
  if (isAntigravity && !hasGeminiModelSegment(model)) return false;

  const supportsPromptCaching = connectionCacheOverride?.supportsPromptCaching;
  if (typeof supportsPromptCaching === "boolean") return supportsPromptCaching;
  if (isAntigravity) return true;
  if (
    normalizeGeminiPromptCacheMode(geminiPromptCacheMode) === "implicit" &&
    isImplicitGeminiCacheTarget(providerId, model, targetFormat)
  ) {
    return true;
  }
  // Vertex's Anthropic Claude path has its own explicit cache policy.
  if (providerId === "vertex" || providerId === "vertex-partner") {
    return isClaudeTargetFormat(targetFormat);
  }
  if (isOpenCodeCacheableModel(providerId, model)) return true;
  if (isOpenRouterAnthropicModel(providerId, model)) return true;
  if (CACHING_PROVIDERS.has(providerId)) return true;
  // All Claude-protocol providers support prompt caching.
  return isClaudeTargetFormat(targetFormat);
}

export function allowsAutomaticPrefixCaching(override?: ConnectionCacheOverride | null): boolean {
  const passthrough = override?.cacheControlPassthrough;
  return (
    override?.supportsPromptCaching !== false &&
    passthrough !== "openai-format" &&
    passthrough !== "claude-format"
  );
}

/** Whether a marker-free request can still participate in the provider cache.
 * A custom connection must declare marker stripping to opt into this stronger
 * semantic; `supportsPromptCaching` alone does not say how caching is requested. */
export function providerUsesAutomaticPrefixCaching(
  provider: string | null | undefined,
  connectionCacheOverride?: ConnectionCacheOverride | null,
  model?: string | null,
  geminiPromptCacheMode?: GeminiPromptCacheMode | null,
  targetFormat?: string | null
): boolean {
  if (!allowsAutomaticPrefixCaching(connectionCacheOverride)) return false;
  if (
    normalizeGeminiPromptCacheMode(geminiPromptCacheMode) === "implicit" &&
    isImplicitGeminiCacheTarget(provider, model, targetFormat)
  ) {
    return true;
  }
  if (
    connectionCacheOverride?.supportsPromptCaching === true &&
    connectionCacheOverride.cacheControlPassthrough === "strip"
  ) {
    return true;
  }
  if (!provider) return false;
  const providerId = provider.toLowerCase();
  if (isOpenCodeLane(providerId)) {
    // OpenCode uses implicit prefixes unless a marker passthrough format was selected.
    return (
      connectionCacheOverride?.supportsPromptCaching === true ||
      isOpenCodeCacheableModel(providerId, model)
    );
  }
  return AUTOMATIC_PREFIX_CACHING_PROVIDERS.has(providerId);
}

/**
 * Check if a routing strategy is deterministic
 */
export function isDeterministicStrategy(
  strategy: RoutingStrategyValue | null | undefined
): boolean {
  if (!strategy) return false;
  return DETERMINISTIC_STRATEGIES.has(strategy);
}

/**
 * Providers whose upstream is a native Claude Messages endpoint behind an OpenAI-style front
 * door (KEA-6323). OpenAI SDK clients reach them too, so a `cache_control` marker the client
 * sent explicitly is honored even when the client is not Claude Code.
 */
const EXPLICIT_CLIENT_MARKER_PROVIDERS = new Set(["digitalocean"]);

function blocksCarryCacheControl(blocks: unknown): boolean {
  return (
    Array.isArray(blocks) &&
    blocks.some(
      (block) =>
        !!block &&
        typeof block === "object" &&
        (block as { cache_control?: unknown }).cache_control != null
    )
  );
}

// KEA-10332: Claude Code sends cache_control on every turn, so the "markers were stripped"
// warning fires once per provider/model per window, not once per request (bounded, process-local).
const CACHE_CONTROL_DROP_WARN_WINDOW_MS = 10 * 60 * 1000;
const CACHE_CONTROL_DROP_WARN_MAX_KEYS = 500;
const cacheControlDropWarnedAt = new Map<string, number>();

/** True when the caller should log the drop warning for this provider/model key now. */
export function claimCacheControlDropWarning(key: string, now = Date.now()): boolean {
  const last = cacheControlDropWarnedAt.get(key);
  if (last !== undefined && now - last < CACHE_CONTROL_DROP_WARN_WINDOW_MS) return false;
  cacheControlDropWarnedAt.delete(key);
  if (cacheControlDropWarnedAt.size >= CACHE_CONTROL_DROP_WARN_MAX_KEYS) {
    const oldest = cacheControlDropWarnedAt.keys().next().value;
    if (oldest !== undefined) cacheControlDropWarnedAt.delete(oldest);
  }
  cacheControlDropWarnedAt.set(key, now);
  return true;
}

/** Test hook: forget which provider/model keys already warned. */
export function resetCacheControlDropWarnings(): void {
  cacheControlDropWarnedAt.clear();
}

/** Count markers on request blocks, skipping payloads such as tool schemas and arguments. */
export function countCacheControlMarkers(body: unknown): number {
  if (!body || typeof body !== "object") return 0;

  const { system, tools, messages, input } = body as Record<string, unknown>;
  return [system, tools, messages, input].reduce<number>(
    (sum, section) => sum + countMarkersInBlocks(section),
    0
  );
}

function countMarkersInBlocks(blocks: unknown): number {
  if (!Array.isArray(blocks)) return 0;
  return blocks.reduce<number>((sum, block) => sum + countMarkersInBlock(block), 0);
}

function countMarkersInBlock(block: unknown): number {
  if (!block || typeof block !== "object") return 0;
  const own = Object.hasOwn(block, "cache_control") ? 1 : 0;
  return own + countMarkersInBlocks((block as { content?: unknown }).content);
}

/**
 * True when the request body carries at least one marker and this destination honors it: a
 * provider listed above, or an OpenAI-format upstream that accepts `cache_control` (#24555).
 */
export function clientSentHonoredCacheControl(
  provider: string | null | undefined,
  body: unknown,
  targetFormat?: string | null,
  connectionCacheOverride?: ConnectionCacheOverride | null,
  model?: string | null
): boolean {
  if (!provider) return false;
  const honorsClientMarkers =
    EXPLICIT_CLIENT_MARKER_PROVIDERS.has(provider.toLowerCase()) ||
    (targetFormat?.toLowerCase() === "openai" &&
      providerHonorsOpenAIFormatCacheControl(provider, connectionCacheOverride, model));
  if (!honorsClientMarkers) return false;
  const { system, messages, tools } = (body ?? {}) as Record<string, unknown>;
  return (
    blocksCarryCacheControl(system) ||
    blocksCarryCacheControl(tools) ||
    (Array.isArray(messages) &&
      messages.some((message) =>
        blocksCarryCacheControl((message as { content?: unknown })?.content)
      ))
  );
}

/**
 * Determine if client-side cache_control headers should be preserved
 *
 * Auto mode preserves for every caching-aware client talking to a
 * caching-capable provider — regardless of combo membership or routing
 * strategy. The old gate (combos only preserved on "deterministic"
 * strategies) forced OmniRoute to strip the client's markers and re-derive
 * breakpoints per request; the re-derived positions are not stable
 * turn-over-turn, which thrashed the provider prompt cache (observed in
 * production as ~200k cache_write tokens per turn on quota-share combos).
 * Preserving the client's markers is never worse than rewriting them: on a
 * stable target the client's breakpoints advance deterministically, and on a
 * target switch both approaches miss equally.
 *
 * @param userAgent - User-Agent header from the request
 * @param isCombo - Whether this is a combo model (kept for callers/telemetry;
 *   no longer gates preservation)
 * @param comboStrategy - The combo's routing strategy (kept for
 *   callers/telemetry; no longer gates preservation)
 * @param targetProvider - The target provider for the request
 * @param settings - Cache control settings from database (optional)
 * @param clientSentCacheControl - The client sent explicit markers to a provider that honors them
 *   (see clientSentHonoredCacheControl); stands in for the Claude Code client check
 * @returns true if cache_control should be preserved, false if OmniRoute should manage it
 */
export function shouldPreserveCacheControl({
  userAgent,
  targetProvider,
  targetFormat,
  targetModel,
  settings,
  connectionCacheOverride,
  clientSentCacheControl = false,
}: {
  userAgent: string | null | undefined;
  isCombo: boolean;
  comboStrategy?: RoutingStrategyValue | null;
  targetProvider: string | null | undefined;
  targetFormat?: string | null;
  targetModel?: string | null;
  settings?: CacheControlSettings;
  connectionCacheOverride?: ConnectionCacheOverride | null;
  clientSentCacheControl?: boolean;
}): boolean {
  // User override takes precedence
  if (settings?.alwaysPreserveClientCache === "always") {
    return true;
  }
  if (settings?.alwaysPreserveClientCache === "never") {
    return false;
  }

  // Auto mode: must be a caching-aware client…
  if (!isClaudeCodeClient(userAgent) && !clientSentCacheControl) {
    return false;
  }

  // …talking to a provider that supports prompt caching.
  return providerSupportsCaching(
    targetProvider,
    targetFormat,
    connectionCacheOverride,
    targetModel
  );
}

/**
 * Track cache control metrics for a request
 */
export function trackCacheMetrics({
  preserved,
  provider,
  strategy,
  metrics,
  inputTokens,
  cachedTokens,
  cacheCreationTokens,
}: {
  preserved: boolean;
  provider: string;
  strategy: string | null | undefined;
  metrics: CacheControlMetrics;
  inputTokens?: number;
  cachedTokens?: number;
  cacheCreationTokens?: number;
}): CacheControlMetrics {
  const now = new Date().toISOString();

  // Initialize metrics if empty
  if (!metrics) {
    metrics = {
      totalRequests: 0,
      requestsWithCacheControl: 0,
      totalInputTokens: 0,
      totalCachedTokens: 0,
      totalCacheCreationTokens: 0,
      tokensSaved: 0,
      estimatedCostSaved: 0,
      byProvider: {},
      byStrategy: {},
      lastUpdated: now,
    };
  }

  // Increment total requests
  metrics.totalRequests++;

  // Track token counts
  const input = inputTokens || 0;
  const cached = cachedTokens || 0;
  const creation = cacheCreationTokens || 0;

  metrics.totalInputTokens += input;
  metrics.totalCachedTokens += cached;
  metrics.totalCacheCreationTokens += creation;

  // Calculate tokens saved (cached tokens are reused, not charged)
  if (cached > 0) {
    metrics.tokensSaved += cached;
  }

  // Only track requests where cache_control was preserved
  if (preserved) {
    metrics.requestsWithCacheControl++;

    // Initialize provider tracking
    if (!metrics.byProvider[provider]) {
      metrics.byProvider[provider] = {
        requests: 0,
        inputTokens: 0,
        cachedTokens: 0,
        cacheCreationTokens: 0,
      };
    }
    metrics.byProvider[provider].requests++;
    metrics.byProvider[provider].inputTokens += input;
    metrics.byProvider[provider].cachedTokens += cached;
    metrics.byProvider[provider].cacheCreationTokens += creation;

    // Initialize strategy tracking
    if (strategy && !metrics.byStrategy[strategy]) {
      metrics.byStrategy[strategy] = {
        requests: 0,
        inputTokens: 0,
        cachedTokens: 0,
        cacheCreationTokens: 0,
      };
    }
    if (strategy) {
      metrics.byStrategy[strategy].requests++;
      metrics.byStrategy[strategy].inputTokens += input;
      metrics.byStrategy[strategy].cachedTokens += cached;
      metrics.byStrategy[strategy].cacheCreationTokens += creation;
    }
  }

  metrics.lastUpdated = now;
  return metrics;
}

/**
 * Record cache token usage and update metrics
 */
export function updateCacheTokenMetrics({
  metrics,
  provider,
  strategy,
  inputTokens,
  cachedTokens,
  cacheCreationTokens,
  costSaved,
}: {
  metrics: CacheControlMetrics;
  provider: string;
  strategy: string | null | undefined;
  inputTokens: number;
  cachedTokens: number;
  cacheCreationTokens: number;
  costSaved?: number;
}): CacheControlMetrics {
  metrics.totalCachedTokens += cachedTokens;
  metrics.totalCacheCreationTokens += cacheCreationTokens;
  metrics.totalInputTokens += inputTokens;

  // Cached tokens are reused (saved), creation tokens are new cache writes
  metrics.tokensSaved += cachedTokens;
  if (costSaved !== undefined) {
    metrics.estimatedCostSaved += costSaved;
  }

  // Update provider tracking
  if (metrics.byProvider[provider]) {
    metrics.byProvider[provider].cachedTokens += cachedTokens;
    metrics.byProvider[provider].cacheCreationTokens += cacheCreationTokens;
    metrics.byProvider[provider].inputTokens += inputTokens;
  }

  // Update strategy tracking
  if (strategy && metrics.byStrategy[strategy]) {
    metrics.byStrategy[strategy].cachedTokens += cachedTokens;
    metrics.byStrategy[strategy].cacheCreationTokens += cacheCreationTokens;
    metrics.byStrategy[strategy].inputTokens += inputTokens;
  }

  metrics.lastUpdated = new Date().toISOString();
  return metrics;
}
