/**
 * Token Usage Tracking - Extract, normalize, estimate and log token usage
 */

import { appendRequestLog } from "@/lib/usageDb";
import {
  applyCacheWriteAlias,
  cacheCreationFields,
  readCacheWriteUsage,
} from "./cacheWriteUsage.ts";
import {
  getLoggedInputTokens,
  getLoggedOutputTokens,
  getNoCacheTokens,
  getPromptCacheCreationTokensOrNull,
  getPromptCacheReadTokensOrNull,
  getReasoningTokensOrNull,
} from "@/lib/usage/tokenAccounting";
import { FORMATS } from "../translator/formats.ts";
import { positiveReportedTotal } from "./reportedCounter.ts";
import { claudeCompactionInputTokens } from "./claudeCompactionUsage.ts";
import { pickCacheCreationTokens } from "./pickCacheCreationTokens.ts";
import { sharedSymbol } from "@/shared/utils/processSingleton";

import {
  carryUsageEvidence,
  deriveUsageEvidence,
  hasEstimatedUsageEvidence,
  usableTokenCounter,
  withoutInvalidCacheCounters,
  type UsageEvidence,
} from "./usageEvidence.ts";
import { estimateInputTokens, estimateOutputTokens } from "./usageEstimation.ts";
export { estimateInputTokens, estimateOutputTokens } from "./usageEstimation.ts";
export { pickCacheCreationTokens };

/** Nested `*_tokens_details` containers ({ cached_tokens, reasoning_tokens, … }). */
interface UsageTokenDetail {
  cached_tokens?: number;
  cache_creation_tokens?: number;
  cache_write_tokens?: number;
  reasoning_tokens?: number;
  thinking_tokens?: number;
  [field: string]: unknown;
}

/**
 * Loosely-shaped usage object accepted from any provider wire format.
 * Declared fields cover the numeric counters this module reads/writes;
 * everything else passes through untouched via the index signature.
 */
export interface UsageLike {
  usage_evidence?: UsageEvidence;
  estimated?: boolean;
  input_tokens?: number;
  output_tokens?: number;
  prompt_tokens?: number;
  completion_tokens?: number;
  total_tokens?: number;
  cached_tokens?: number;
  no_cache_tokens?: number;
  reasoning_tokens?: number;
  cost_in_usd_ticks?: number;
  provider_credits?: number;
  /** Internal normalized provider-billed USD cost (from OpenRouter's `usage.cost`). */
  cost_usd?: number;
  cache_read_input_tokens?: number;
  cache_creation_input_tokens?: number;
  /** DigitalOcean Chat Completions alias for cache creation. */
  cache_created_input_tokens?: number;
  /** OpenRouter / Devin Desktop / codex-chatgpt-web alias for cache creation. */
  cache_write_tokens?: number;
  prompt_cache_hit_tokens?: number;
  prompt_cache_miss_tokens?: number;
  promptTokenCount?: number;
  candidatesTokenCount?: number;
  totalTokenCount?: number;
  cachedContentTokenCount?: number;
  /** Internal Gemini cache evidence; removed by filterUsageForFormat. */
  cache_evidence?: "hit" | "miss" | "unreported" | "invalid";
  thoughtsTokenCount?: number;
  context_budget_input_tokens?: number;
  context_budget_prompt_tokens?: number;
  context_budget_total_tokens?: number;
  prompt_tokens_details?: UsageTokenDetail;
  input_tokens_details?: UsageTokenDetail;
  completion_tokens_details?: UsageTokenDetail;
  output_tokens_details?: UsageTokenDetail;
  [field: string]: unknown;
}

/** SSE/JSON chunk shapes this module inspects for embedded usage containers. */
interface UsagePayloadLike {
  type?: string;
  done?: boolean;
  prompt_eval_count?: number;
  eval_count?: number;
  usage?: UsageLike;
  usageMetadata?: UsageLike;
  message?: { usage?: UsageLike; [field: string]: unknown };
  response?: { usage?: UsageLike; usageMetadata?: UsageLike; [field: string]: unknown };
  [field: string]: unknown;
}

// ANSI color codes
export const COLORS = {
  reset: "\x1b[0m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  cyan: "\x1b[36m",
};

/**
 * Safety buffer added to reported token usage to prevent clients from hitting
 * context window limits. Accounts for overhead from system prompts,
 * tool definitions, and format translation that may not be reflected in raw usage.
 *
 * Configurable via:
 *   - Settings API / Dashboard: `usageTokenBuffer` (persisted in DB)
 *   - Environment variable: `USAGE_TOKEN_BUFFER`
 *   - Defaults to 2000 if neither is set
 *
 * Set to 0 to disable the buffer entirely (raw provider token counts).
 */
const DEFAULT_BUFFER_TOKENS = 2000;

let _cachedBuffer: number | null = null;
let _cacheTimestamp = 0;
const CACHE_TTL_MS = 30_000; // Re-read from DB/env every 30s

function getBufferTokens(): number {
  const now = Date.now();
  const isExpired = _cachedBuffer !== null && now - _cacheTimestamp >= CACHE_TTL_MS;

  if (_cachedBuffer !== null && !isExpired) {
    return _cachedBuffer;
  }

  // Priority: env var > cached DB value > default
  const envVal = process.env.USAGE_TOKEN_BUFFER;
  if (envVal !== undefined) {
    const parsed = parseInt(envVal, 10);
    if (!isNaN(parsed) && parsed >= 0) {
      _cachedBuffer = parsed;
      _cacheTimestamp = now;
      return parsed;
    }
  }

  // Return cached value or default; kick off async DB read to update cache.
  // On first call (_cachedBuffer is null), use the default.
  // On TTL expiry (_cachedBuffer is stale), continue returning the stale value
  // while refreshing asynchronously — prevents blocking the hot path.
  if (_cachedBuffer === null || isExpired) {
    if (_cachedBuffer === null) {
      _cachedBuffer = DEFAULT_BUFFER_TOKENS;
    }
    _cacheTimestamp = now;
    _loadBufferFromDb();
  }
  return _cachedBuffer;
}

async function _loadBufferFromDb(): Promise<void> {
  try {
    const { getCachedSettings } = await import("@/lib/db/readCache");
    const settings = await getCachedSettings();
    const val = settings.usageTokenBuffer;
    if (typeof val === "number" && val >= 0) {
      _cachedBuffer = val;
      _cacheTimestamp = Date.now();
    }
  } catch {
    // DB not ready yet or settings unavailable — keep current value
  }
}

/** Force-refresh the buffer from settings (e.g. after a settings update). */
export function invalidateBufferTokensCache(): void {
  _cachedBuffer = null;
  _cacheTimestamp = 0;
}

/**
 * Directly set the cached buffer value — called by runtimeSettings after a
 * settings save so the new value is available synchronously on the next request
 * (no race window between invalidation and the async DB re-read).
 */
export function setBufferTokensCache(value: number): void {
  _cachedBuffer = value;
  _cacheTimestamp = Date.now();
}

// Get HH:MM:SS timestamp
function getTimeString() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
}

/**
 * Compute the context-window safety margin for a usage object, WITHOUT touching the
 * client-visible/metering fields (prompt_tokens/input_tokens/total_tokens).
 *
 * #8331: the buffer used to be added directly into those fields, so a real 69-token
 * request was reported to the client as 2069 while call_logs/the raw upstream body kept
 * the true 69 — a metering/billing discrepancy. The safety margin this function computes
 * is intentionally scoped to context-fit/CLI-headroom use only (see module docstring
 * above); it is surfaced here as separate `context_budget_*` fields so it never gets
 * confused with reported token accounting again. `filterUsageForFormat()` does not
 * allow-list these fields, so they are stripped before any response reaches a client.
 * @param {object} usage - Usage object (supported format)
 * @returns {object} Usage with context_budget_* fields added (metering fields unchanged)
 */
export function addBufferToUsage(usage: UsageLike | null | undefined) {
  if (!usage || typeof usage !== "object") return usage;

  // Heuristic estimates (web/cookie providers with no upstream metering) should
  // not get the safety buffer — otherwise a 6-token "hi"/"PONG" becomes a flat
  // ~2000 for every request and looks like fake metering.
  if ((usage as { estimated?: unknown }).estimated === true) {
    return usage;
  }

  const buffer = getBufferTokens();
  if (buffer === 0) return usage;

  const result = { ...usage };

  // Claude format
  if (result.input_tokens !== undefined) {
    result.context_budget_input_tokens = result.input_tokens + buffer;
  }

  // OpenAI format
  if (result.prompt_tokens !== undefined) {
    result.context_budget_prompt_tokens = result.prompt_tokens + buffer;
  }

  // Keep real total_tokens intact and calculate separate context-budget headroom.
  if (result.total_tokens !== undefined) {
    result.context_budget_total_tokens = result.total_tokens + buffer;
  } else if (result.prompt_tokens !== undefined && result.completion_tokens !== undefined) {
    // Calculate a real total if the provider omitted it.
    result.total_tokens = result.prompt_tokens + result.completion_tokens;
    result.context_budget_total_tokens = result.total_tokens + buffer;
  }

  return result;
}

/** Keep `cache_creation_in_prompt` when a rebuilt usage with the same prompt total replaces `from`. */
export function carryCacheCreationMarker<T>(from: unknown, to: T): T {
  if (!from || typeof from !== "object" || !to || typeof to !== "object") return to;
  const source = from as Record<string, unknown>;
  const target = to as Record<string, unknown>;
  const promptTotal = (usage: Record<string, unknown>) => usage.prompt_tokens ?? usage.input_tokens;
  if (promptTotal(source) === undefined || promptTotal(source) !== promptTotal(target)) return to;
  for (const key of ["prompt_tokens_details", "input_tokens_details"]) {
    const sourceDetails = source[key] as Record<string, unknown> | undefined;
    const flag = sourceDetails?.cache_creation_in_prompt;
    if (typeof flag !== "boolean") continue;
    const targetDetails = target[key];
    target[key] = {
      ...(targetDetails && typeof targetDetails === "object" ? targetDetails : {}),
      cache_creation_in_prompt: flag,
    };
  }
  return to;
}

/**
 * Provider-reported USD cost of a request, when the upstream supplied one.
 * OpenRouter (and compatible resellers) send `usage.cost` as a bare USD number;
 * a `{ total }` object is tolerated too, and an already-normalized `cost_usd`
 * wins. Returns undefined for anything that is not a finite number >= 0.
 */
export function pickReportedCostUsd(usage: UsageLike | null | undefined): number | undefined {
  if (!usage || typeof usage !== "object") return undefined;
  const raw = usage.cost;
  const candidates = [
    usage.cost_usd,
    raw,
    raw && typeof raw === "object" ? (raw as { total?: unknown }).total : undefined,
  ];
  for (const value of candidates) {
    if (typeof value === "number" && Number.isFinite(value) && value >= 0) return value;
  }
  return undefined;
}

export function filterUsageForFormat(usage: UsageLike | null | undefined, targetFormat: string) {
  if (!usage || typeof usage !== "object") return usage;

  // Cross-map between Claude-style and OpenAI-style field names before filtering.
  // Some providers return input_tokens/output_tokens even when using OpenAI format.
  const convertedUsage = { ...usage };
  if (usage.cache_created_input_tokens !== undefined) {
    convertedUsage.cache_creation_input_tokens ??= readCacheWriteUsage(usage).total ?? undefined;
  }
  if (targetFormat === FORMATS.CLAUDE || targetFormat === FORMATS.OPENAI_RESPONSES) {
    // OpenAI → Claude: prompt_tokens → input_tokens
    if (convertedUsage.prompt_tokens !== undefined && convertedUsage.input_tokens === undefined) {
      convertedUsage.input_tokens = convertedUsage.prompt_tokens;
    }
    if (
      convertedUsage.completion_tokens !== undefined &&
      convertedUsage.output_tokens === undefined
    ) {
      convertedUsage.output_tokens = convertedUsage.completion_tokens;
    }
  } else {
    // Claude → OpenAI: input_tokens → prompt_tokens
    if (convertedUsage.input_tokens !== undefined && convertedUsage.prompt_tokens === undefined) {
      convertedUsage.prompt_tokens = convertedUsage.input_tokens;
    }
    if (
      convertedUsage.output_tokens !== undefined &&
      convertedUsage.completion_tokens === undefined
    ) {
      convertedUsage.completion_tokens = convertedUsage.output_tokens;
    }
    // Ensure total_tokens is set
    if (
      convertedUsage.total_tokens === undefined &&
      convertedUsage.prompt_tokens !== undefined &&
      convertedUsage.completion_tokens !== undefined
    ) {
      convertedUsage.total_tokens = convertedUsage.prompt_tokens + convertedUsage.completion_tokens;
    }
    // Rebuild prompt_tokens_details.cached_tokens from flat cached_tokens / cache_read_input_tokens (#8171)
    const flatCached = convertedUsage.cached_tokens ?? convertedUsage.cache_read_input_tokens;
    if (flatCached !== undefined && !convertedUsage.prompt_tokens_details?.cached_tokens) {
      convertedUsage.prompt_tokens_details = {
        ...convertedUsage.prompt_tokens_details,
        cached_tokens: flatCached,
      };
    }
  }

  // Normalized Claude prompt totals include cache; native input counts exclude it.
  if (
    targetFormat === FORMATS.CLAUDE &&
    usage.prompt_tokens !== undefined &&
    usage.prompt_tokens_details?.cache_creation_in_prompt === true
  ) {
    const cacheRead = getPromptCacheReadTokensOrNull(usage);
    if (cacheRead === null) delete convertedUsage.cache_read_input_tokens;
    else convertedUsage.cache_read_input_tokens = cacheRead;
    convertedUsage.input_tokens = Math.max(
      0,
      usage.prompt_tokens - (cacheRead ?? 0) - (getPromptCacheCreationTokensOrNull(usage) ?? 0)
    );
  }
  // Helper to pick only defined fields from usage
  const pickFields = (fields: string[]) => {
    const filtered: Record<string, unknown> = {};
    for (const field of fields) {
      if (convertedUsage[field] !== undefined) {
        filtered[field] = convertedUsage[field];
      }
    }
    return filtered;
  };

  // Define allowed fields for each format
  const formatFields: Record<string, string[]> = {
    [FORMATS.CLAUDE]: [
      "input_tokens",
      "output_tokens",
      "output_tokens_details",
      "cache_read_input_tokens",
      "cache_creation_input_tokens",
      "cache_creation",
      "estimated",
      "tokens_per_second",
    ],
    [FORMATS.GEMINI]: [
      "promptTokenCount",
      "candidatesTokenCount",
      "totalTokenCount",
      "cachedContentTokenCount",
      "thoughtsTokenCount",
      "estimated",
      "tokens_per_second",
    ],
    [FORMATS.OPENAI_RESPONSES]: [
      "input_tokens",
      "output_tokens",
      "total_tokens",
      "input_tokens_details",
      "output_tokens_details",
      "cache_creation",
      "estimated",
      "cost_in_usd_ticks",
      "provider_credits",
      "server_side_tool_usage_details",
      "server_side_tool_usage",
      "tokens_per_second",
    ],
    // OpenAI format (default for OPENAI, CODEX, KIRO, etc.)
    default: [
      "prompt_tokens",
      "completion_tokens",
      "total_tokens",
      "cached_tokens",
      "reasoning_tokens",
      "prompt_tokens_details",
      "completion_tokens_details",
      "prompt_cache_hit_tokens",
      "prompt_cache_miss_tokens",
      "cache_read_input_tokens",
      "cache_creation_input_tokens",
      "cache_creation",
      "estimated",
      "cost_in_usd_ticks",
      "provider_credits",
      "tokens_per_second",
      // Provider-billed USD cost (OpenRouter), only when the upstream sent one.
      "cost",
    ],
  };

  // Get fields for target format
  let fields = formatFields[targetFormat];

  // Use same fields for similar formats
  if (targetFormat === FORMATS.ANTIGRAVITY) {
    fields = formatFields[FORMATS.GEMINI];
  } else if (targetFormat === FORMATS.OPENAI_RESPONSE) {
    fields = formatFields[FORMATS.OPENAI_RESPONSES];
  } else if (!fields) {
    fields = formatFields.default;
  }

  if (fields === formatFields.default) {
    // The usage of a stream is rebuilt here, so the opt-in alias is added to the rebuilt details.
    const details = applyCacheWriteAlias(
      { ...convertedUsage.prompt_tokens_details },
      convertedUsage.cache_creation_input_tokens || undefined
    );
    if (details.cache_write_tokens !== undefined) convertedUsage.prompt_tokens_details = details;

    // Re-emit the provider-billed cost as a bare USD number (OpenRouter's own shape),
    // also when only the normalized `cost_usd` survived extraction. Never estimated.
    const reportedCostUsd = pickReportedCostUsd(convertedUsage);
    if (reportedCostUsd === undefined) delete convertedUsage.cost;
    else convertedUsage.cost = reportedCostUsd;
  }

  return carryUsageEvidence(usage, pickFields([...fields, "usage_evidence"]));
}

// Provider usage is normally authoritative, but compatibility gateways can return
// stale/cumulative cache counters. A token cannot encode less than one UTF-8 byte,
// so a stateless request's input count must remain related to the complete wire
// body. The 2x multiplier plus fixed allowance deliberately tolerates provider
// templates, tokenization differences, and format translation while still catching
// catastrophic values such as 336k tokens for a 115 KB request.
const INPUT_USAGE_BYTE_MULTIPLIER = 2;
const INPUT_USAGE_FIXED_ALLOWANCE = 8192;

const REMOTE_CONTEXT_REFERENCE_KEYS = new Set([
  "previous_response_id",
  "previousResponseId",
  "conversation_id",
  "conversationId",
  "thread_id",
  "threadId",
  "parent_message_id",
  "parentMessageId",
  "cached_content",
  "cachedContent",
  "file_id",
  "fileId",
  "image_url",
  "imageUrl",
  "audio_url",
  "audioUrl",
  "video_url",
  "videoUrl",
]);

function hasValue(value: unknown): boolean {
  if (value === null || value === undefined || value === false) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return true;
}

/** Hosted search or fetch tools and url sources add input the request body does not hold. */
function bringsRemoteContext(value: unknown, depth = 0): boolean {
  if (!value || typeof value !== "object" || depth > 8) return false;
  if (Array.isArray(value)) return value.some((item) => bringsRemoteContext(item, depth + 1));

  const { type, source } = value as { type?: unknown; source?: { type?: unknown } | null };
  if (typeof type === "string" && /^web_(search|fetch)/.test(type)) return true;
  if ((type === "image" || type === "document") && source?.type === "url") return true;
  return Object.values(value).some((nested) => bringsRemoteContext(nested, depth + 1));
}

function hasRemoteContextReference(value: unknown, depth = 0): boolean {
  if (!value || typeof value !== "object" || depth > 8) return false;

  if (Array.isArray(value)) {
    return value.some((item) => hasRemoteContextReference(item, depth + 1));
  }

  for (const [key, nested] of Object.entries(value)) {
    if (REMOTE_CONTEXT_REFERENCE_KEYS.has(key) && hasValue(nested)) {
      return true;
    }
    if (hasRemoteContextReference(nested, depth + 1)) {
      return true;
    }
  }
  return false;
}

// #20086: bodyBytes() serializes the whole request body; cache per body object so
// repeated basis creation (sanitizeProviderUsageForRequest default param, etc.)
// does not re-JSON.stringify on every chunk that carries usage.
const serializedBodyBytesCache = new WeakMap<object, number | null>();

function getSerializedBodyBytes(body: unknown): number | null {
  if (!body || typeof body !== "object") return null;
  const cached = serializedBodyBytesCache.get(body);
  if (cached !== undefined) return cached;
  if (hasRemoteContextReference(body)) {
    serializedBodyBytesCache.set(body, null);
    return null;
  }
  try {
    const serialized = JSON.stringify(body);
    if (!serialized) {
      serializedBodyBytesCache.set(body, null);
      return null;
    }
    const bytes = Buffer.byteLength(serialized, "utf8");
    serializedBodyBytesCache.set(body, bytes);
    return bytes;
  } catch {
    serializedBodyBytesCache.set(body, null);
    return null;
  }
}

function tokenNumber(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

/**
 * The request-side numbers the usage guard compares against. Both depend only on the
 * request body, so a stream builds one per request and reuses it for every event
 * (#20086): a provider that attaches usage to every chunk used to have the whole body
 * serialized, and for a reported 0 also re-tokenized, once per chunk.
 */
export type RequestUsageBasis = {
  bodyBytes(): number | null;
  remoteContext(): boolean;
  inputEstimate(): number;
};

export function createRequestUsageBasis(body: unknown): RequestUsageBasis {
  let bodyBytes: number | null | undefined;
  let remoteContext: boolean | undefined;
  let inputEstimate: number | undefined;
  return {
    bodyBytes() {
      if (bodyBytes === undefined) bodyBytes = getSerializedBodyBytes(body);
      return bodyBytes;
    },
    remoteContext() {
      if (remoteContext === undefined) remoteContext = bringsRemoteContext(body);
      return remoteContext;
    },
    inputEstimate() {
      if (inputEstimate === undefined) inputEstimate = estimateInputTokens(body);
      return inputEstimate;
    },
  };
}

function isInputTokenCountPlausibleForBasis(
  inputTokens: unknown,
  basis: RequestUsageBasis
): boolean {
  if (typeof inputTokens !== "number" || !Number.isFinite(inputTokens) || inputTokens < 0) {
    return false;
  }

  // The bound is bytes * 2 + 8192, so anything up to the fixed allowance is plausible for every
  // body: skip stringifying a multi-megabyte request just to confirm a small count.
  if (inputTokens <= INPUT_USAGE_FIXED_ALLOWANCE) return true;
  const bodyBytes = basis.bodyBytes();
  if (bodyBytes === null) return true;
  const maximum = bodyBytes * INPUT_USAGE_BYTE_MULTIPLIER + INPUT_USAGE_FIXED_ALLOWANCE;
  // Only the upper bound is waived: a reported 0 is still repaired (#10705).
  return inputTokens <= maximum || basis.remoteContext();
}

/**
 * Return true when a provider-reported input count is plausible for this request.
 * `null`/unserializable bodies and server-side context references fail open.
 */
export function isInputTokenCountPlausible(inputTokens: unknown, body: unknown): boolean {
  return isInputTokenCountPlausibleForBasis(inputTokens, createRequestUsageBasis(body));
}

function resolveUsageFormat(usage: UsageLike | null | undefined, targetFormat: string | null) {
  if (targetFormat === FORMATS.CLAUDE) return FORMATS.CLAUDE;
  if (targetFormat === FORMATS.GEMINI || targetFormat === FORMATS.ANTIGRAVITY) {
    return FORMATS.GEMINI;
  }
  if (targetFormat === FORMATS.OPENAI_RESPONSES || targetFormat === FORMATS.OPENAI_RESPONSE) {
    return FORMATS.OPENAI_RESPONSES;
  }
  if (targetFormat === FORMATS.OPENAI) return FORMATS.OPENAI;

  if (usage?.promptTokenCount !== undefined || usage?.candidatesTokenCount !== undefined) {
    return FORMATS.GEMINI;
  }
  if (
    usage?.cache_read_input_tokens !== undefined ||
    usage?.cache_creation_input_tokens !== undefined
  ) {
    return FORMATS.CLAUDE;
  }
  if (usage?.input_tokens_details !== undefined) return FORMATS.OPENAI_RESPONSES;
  return FORMATS.OPENAI;
}

function getReportedInputTokens(usage: UsageLike, format: string): number {
  if (format === FORMATS.CLAUDE) {
    // A compaction's input is reported only in usage.iterations, with zeros at the top level.
    return (
      tokenNumber(usage.input_tokens) +
      tokenNumber(usage.cache_read_input_tokens) +
      tokenNumber(usage.cache_creation_input_tokens) +
      claudeCompactionInputTokens(usage)
    );
  }
  if (format === FORMATS.GEMINI) {
    return tokenNumber(usage.promptTokenCount);
  }
  if (format === FORMATS.OPENAI_RESPONSES) {
    return tokenNumber(usage.input_tokens ?? usage.prompt_tokens);
  }
  return tokenNumber(usage.prompt_tokens ?? usage.input_tokens);
}

function clearCachedTokenDetail<T extends UsageTokenDetail | null | undefined>(value: T): T {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;
  const result = { ...value };
  if (result.cached_tokens !== 0) delete result.cached_tokens;
  if (result.cache_creation_tokens !== 0) delete result.cache_creation_tokens;
  if (result.cache_write_tokens !== 0) delete result.cache_write_tokens;
  return result;
}

function plausibleReportedInput(input: number, basis: RequestUsageBasis): boolean {
  if (input > 0) return isInputTokenCountPlausibleForBasis(input, basis);
  if (input !== 0) return false;
  const bytes = basis.bodyBytes();
  return bytes === null || bytes === 0;
}

function clearCacheCountsAfterInputRepair(
  result: UsageLike & { usage_evidence: UsageEvidence }
): void {
  for (const key of [
    "cached_tokens",
    "cache_read_input_tokens",
    "cache_creation_input_tokens",
    "cache_created_input_tokens",
    "cache_write_tokens",
    "cachedContentTokenCount",
  ]) {
    if (result[key] !== 0) delete result[key];
  }
  delete result.cache_creation;
  delete result.cache_creation_tier_status;
  result.prompt_tokens_details = clearCachedTokenDetail(result.prompt_tokens_details);
  result.input_tokens_details = clearCachedTokenDetail(result.input_tokens_details);
  const repairedCacheEvidence = deriveUsageEvidence({ ...result, usage_evidence: undefined });
  // A preserved placeholder zero still needs measured cache-read evidence.
  if (result.usage_evidence.cacheRead.source !== "unknown") {
    result.usage_evidence.cacheRead = repairedCacheEvidence.cacheRead;
  }
  result.usage_evidence.cacheCreation = repairedCacheEvidence.cacheCreation;
}

/**
 * Replace only physically implausible provider input/cache usage with the local
 * request estimate. Valid usage is returned by reference and remains untouched.
 */
export function sanitizeProviderUsageForRequest(
  usage: UsageLike | null | undefined,
  body: unknown,
  targetFormat: string | null = null,
  basis: RequestUsageBasis = createRequestUsageBasis(body)
) {
  if (!usage || typeof usage !== "object" || Array.isArray(usage)) return usage;

  usage = withoutInvalidCacheCounters(usage);
  const format = resolveUsageFormat(usage, targetFormat);
  const reportedInput = getReportedInputTokens(usage, format);
  if (plausibleReportedInput(reportedInput, basis)) return usage;

  const estimatedInput = Math.max(1, basis.inputEstimate());
  const result: UsageLike & { usage_evidence: UsageEvidence } = {
    ...usage,
    estimated: true,
    usage_evidence: deriveUsageEvidence(usage),
  };
  result.usage_evidence.input = { source: "estimated", method: "request_body_heuristic" };
  clearCacheCountsAfterInputRepair(result);

  if (format === FORMATS.CLAUDE) {
    result.input_tokens = estimatedInput;
    return result;
  }

  if (format === FORMATS.GEMINI) {
    const output =
      tokenNumber(result.candidatesTokenCount) + tokenNumber(result.thoughtsTokenCount);
    result.promptTokenCount = estimatedInput;
    if (result.totalTokenCount !== undefined) {
      result.totalTokenCount = estimatedInput + output;
    }
    return result;
  }

  if (format === FORMATS.OPENAI_RESPONSES) {
    result.input_tokens = estimatedInput;
    if (result.total_tokens !== undefined) {
      result.total_tokens = estimatedInput + tokenNumber(result.output_tokens);
    }
    return result;
  }

  result.prompt_tokens = estimatedInput;
  result.prompt_tokens_details = clearCachedTokenDetail(result.prompt_tokens_details);
  if (result.total_tokens !== undefined) {
    result.total_tokens = estimatedInput + tokenNumber(result.completion_tokens);
  }
  return result;
}

/**
 * Sanitize the usage container used by native provider responses/SSE events.
 * Returns true only when the payload was changed and must be re-serialized.
 * Streams pass one `basis` per request so per-chunk usage does not redo the body work.
 */
export function sanitizeUsagePayloadForRequest(
  payload: UsagePayloadLike | null | undefined,
  body: unknown,
  targetFormat: string | null = null,
  basis?: RequestUsageBasis
): boolean {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return false;

  const replaceUsage = (
    owner: Record<string, unknown> | null | undefined,
    key: string,
    format: string | null
  ) => {
    if (!owner || typeof owner !== "object" || !owner[key]) return false;
    const sanitized = sanitizeProviderUsageForRequest(owner[key] as UsageLike, body, format, basis);
    if (sanitized === owner[key]) return false;
    owner[key] = sanitized;
    return true;
  };

  if (payload.type === "message_start" && payload.message?.usage) {
    return replaceUsage(payload.message, "usage", FORMATS.CLAUDE);
  }
  if (payload.type === "message_delta" && payload.usage) {
    // message_delta is output-only by spec. #10705 0-input repair would
    // overwrite a valid message_start input count with an estimate.
    const delta = payload.usage;
    const cleaned = withoutInvalidCacheCounters(delta);
    const sanitized =
      getReportedInputTokens(cleaned, FORMATS.CLAUDE) === 0
        ? cleaned
        : (sanitizeProviderUsageForRequest(cleaned, body, FORMATS.CLAUDE, basis) ?? cleaned);
    if (sanitized === delta) return false;
    payload.usage = sanitized;
    return true;
  }
  if (payload.response?.usage) {
    return replaceUsage(payload.response, "usage", FORMATS.OPENAI_RESPONSES);
  }
  if (payload.response?.usageMetadata) {
    return replaceUsage(payload.response, "usageMetadata", FORMATS.GEMINI);
  }
  if (payload.usageMetadata) {
    return replaceUsage(payload, "usageMetadata", FORMATS.GEMINI);
  }
  if (payload.usage) {
    const format = payload.type === "message" ? FORMATS.CLAUDE : targetFormat;
    return replaceUsage(payload, "usage", format);
  }
  return false;
}

/**
 * Normalize usage object - ensure all values are valid numbers
 */
export function normalizeUsage(usage: UsageLike | null | undefined) {
  if (!usage || typeof usage !== "object" || Array.isArray(usage)) return null;

  const normalized: UsageLike = { ...cacheCreationFields(usage) };
  const assignNumber = (key: string, value: unknown) => {
    if (value === undefined || value === null) return;
    const numeric = Number(value);
    if (Number.isFinite(numeric) && numeric >= 0) normalized[key] = numeric;
  };

  assignNumber("prompt_tokens", usage?.prompt_tokens);
  assignNumber("completion_tokens", usage?.completion_tokens);
  assignNumber("total_tokens", usage?.total_tokens);
  assignNumber("input_tokens", usage?.input_tokens);
  assignNumber("output_tokens", usage?.output_tokens);
  assignNumber("cache_read_input_tokens", usage?.cache_read_input_tokens);
  assignNumber("cache_creation_input_tokens", readCacheWriteUsage(usage).total);
  const deepseekCacheHits =
    normalized.cache_read_input_tokens === undefined &&
    usableTokenCounter(usage.prompt_cache_hit_tokens)
      ? usage.prompt_cache_hit_tokens
      : undefined;
  const reportedCachedTokens =
    usage?.cached_tokens ??
    usage?.prompt_tokens_details?.cached_tokens ??
    usage?.input_tokens_details?.cached_tokens ??
    deepseekCacheHits;
  if (reportedCachedTokens !== undefined) assignNumber("cached_tokens", reportedCachedTokens);
  if (
    usage?.cache_evidence === "hit" ||
    usage?.cache_evidence === "miss" ||
    usage?.cache_evidence === "unreported" ||
    usage?.cache_evidence === "invalid"
  ) {
    (normalized as UsageLike).cache_evidence = usage.cache_evidence;
  }
  assignNumber("no_cache_tokens", usage?.no_cache_tokens);
  assignNumber("reasoning_tokens", usage?.reasoning_tokens);
  // Credits metered by a credit-metered provider (see
  // src/lib/usage/creditMeteredProviders.ts); provenance for cost_in_usd_ticks.
  assignNumber("provider_credits", usage?.provider_credits);
  // xAI's exact provider-reported cost (port of decolua/9router#2453, capability A —
  // @ryanngit). Ticks → USD conversion happens in costCalculator.ts, not here.
  const exactCostTicks = usage?.cost_in_usd_ticks;
  if (
    typeof exactCostTicks === "number" &&
    Number.isFinite(exactCostTicks) &&
    exactCostTicks >= 0
  ) {
    normalized.cost_in_usd_ticks = exactCostTicks;
  }
  // OpenRouter's provider-billed USD cost (`usage.cost`), kept under a distinct
  // name so it is never conflated with xAI ticks; costCalculator prefers it over
  // the token × pricing estimate.
  const reportedCostUsd = pickReportedCostUsd(usage);
  if (reportedCostUsd !== undefined) normalized.cost_usd = reportedCostUsd;

  if (Object.keys(normalized).length === 0) return null;
  return carryUsageEvidence(usage, normalized);
}

// Legacy marker retained beside serializable field evidence.
const ESTIMATED_USAGE_MARKER = sharedSymbol("usage.estimated");

export function carryEstimatedUsageMarker<T>(source: unknown, rebuilt: T): T {
  carryUsageEvidence(source, rebuilt);
  const estimated =
    !!source && typeof source === "object" && (source as UsageLike).estimated === true;
  if (estimated && rebuilt && typeof rebuilt === "object") {
    Object.defineProperty(rebuilt, ESTIMATED_USAGE_MARKER, { value: true, enumerable: false });
  }
  return rebuilt;
}

/**
 * True when token usage was estimated locally instead of reported by the provider: either
 * the usage still carries `estimated: true` (OmniRoute's own estimateUsage fallback) or
 * extraction kept the internal marker. Observability only — billing does not read it.
 */
export function isEstimatedUsage(usage: unknown): boolean {
  if (!usage || typeof usage !== "object") return false;
  if ((usage as UsageLike).estimated === true || hasEstimatedUsageEvidence(usage)) return true;
  return Reflect.get(usage, ESTIMATED_USAGE_MARKER) === true;
}

/**
 * Check if usage has valid token data
 * Valid = has at least one token field with value > 0
 * Invalid = empty object {}, null, undefined, no token fields, or all zeros
 */
export function hasValidUsage(usage: UsageLike | null | undefined) {
  if (!usage || typeof usage !== "object") return false;

  // A credit measurement with its exact cost is billable usage even when the
  // provider reported no tokens and no visible text.
  if (
    typeof usage.provider_credits === "number" &&
    Number.isFinite(usage.provider_credits) &&
    usage.provider_credits >= 0 &&
    typeof usage.cost_in_usd_ticks === "number" &&
    Number.isFinite(usage.cost_in_usd_ticks) &&
    usage.cost_in_usd_ticks >= 0
  ) {
    return true;
  }

  // Check for known token fields with value > 0
  const tokenFields = [
    "prompt_tokens",
    "completion_tokens",
    "total_tokens", // OpenAI
    "input_tokens",
    "output_tokens", // Claude
    "promptTokenCount",
    "candidatesTokenCount", // Gemini
    "totalTokenCount", // Gemini (was missing — caused !hasValid to misfire on {totalTokenCount:15})
  ];

  for (const field of tokenFields) {
    if (typeof usage[field] === "number" && Number.isFinite(usage[field]) && usage[field] > 0) {
      return true;
    }
  }

  return false;
}

/** True when present but every token field zero/absent — web relays emit `{prompt_tokens:0, ...}`. */
export function isEmptyUsage(usage: unknown): boolean {
  if (!usage || typeof usage !== "object" || Array.isArray(usage)) return true;
  const u = usage as Record<string, unknown>;
  for (const k of [
    "prompt_tokens",
    "completion_tokens",
    "total_tokens",
    "input_tokens",
    "output_tokens",
    "promptTokenCount",
    "candidatesTokenCount",
    "totalTokenCount",
  ]) {
    const v = u[k];
    if (typeof v === "number" && Number.isFinite(v)) {
      if (v > 0) return false;
    }
  }
  return true;
}

/**
 * Extract usage from supported formats (Claude, OpenAI, Gemini, Responses API)
 * Fast-path: return early for chunks without any usage-related fields.
 * Most streaming chunks (content deltas) have no usage — avoids property checks.
 */
export function extractUsage(chunk: UsagePayloadLike | null | undefined) {
  if (!chunk || typeof chunk !== "object") return null;

  // Fast-path: check for any usage-like fields before doing full extraction
  // Most chunks are content deltas with no usage — return null immediately.
  const c = chunk as Record<string, unknown>;
  const response = c.response as Record<string, unknown> | undefined;
  const message = c.message as Record<string, unknown> | undefined;
  if (
    !c.type &&
    c.usage === undefined &&
    c.usageMetadata === undefined &&
    response?.usage === undefined &&
    response?.usageMetadata === undefined &&
    message?.usage === undefined &&
    c.done !== true
  ) {
    return null;
  }

  // Claude/Antigravity streaming: message_start event carries INPUT tokens
  // FIX #74: This event was not handled — input_tokens were being dropped
  // Structure: { type: "message_start", message: { usage: { input_tokens: N, output_tokens: 0 } } }
  //
  // Note: Claude's input_tokens is only the non-cached portion.
  // Sum cache tokens into prompt_tokens for a correct total (consistent with
  // extractUsageFromResponse in usageExtractor.ts for non-streaming).
  if (chunk.type === "message_start" && chunk.message?.usage) {
    const u = chunk.message.usage;
    const inputTokens = u.input_tokens || u.prompt_tokens || 0;
    const cacheRead = u.cache_read_input_tokens || 0;
    const cacheCreation = readCacheWriteUsage(u).total ?? 0;
    if (inputTokens > 0 || cacheRead > 0 || cacheCreation > 0) {
      return carryUsageEvidence(
        u,
        normalizeUsage({
          ...cacheCreationFields(u),
          prompt_tokens: inputTokens + cacheRead + cacheCreation,
          completion_tokens: u.output_tokens || u.completion_tokens || 0,
          input_tokens: inputTokens + cacheRead + cacheCreation,
          output_tokens: u.output_tokens || u.completion_tokens || 0,
          cache_read_input_tokens: u.cache_read_input_tokens,
          cache_creation_input_tokens: u.cache_creation_input_tokens,
        })
      );
    }
  }

  // Claude format (message_delta event) — typically carries OUTPUT tokens
  if (chunk.type === "message_delta" && chunk.usage && typeof chunk.usage === "object") {
    const deltaInput = chunk.usage.input_tokens || 0;
    const deltaCacheRead = chunk.usage.cache_read_input_tokens || 0;
    const deltaCacheCreation = chunk.usage.cache_creation_input_tokens || 0;
    return carryUsageEvidence(
      chunk.usage,
      normalizeUsage({
        ...cacheCreationFields(chunk.usage),
        prompt_tokens: deltaInput + deltaCacheRead + deltaCacheCreation,
        completion_tokens: chunk.usage.output_tokens || 0,
        input_tokens: deltaInput + deltaCacheRead + deltaCacheCreation,
        output_tokens: chunk.usage.output_tokens || 0,
        cache_read_input_tokens: chunk.usage.cache_read_input_tokens,
        cache_creation_input_tokens: chunk.usage.cache_creation_input_tokens,
        reasoning_tokens: chunk.usage.output_tokens_details?.thinking_tokens,
      })
    );
  }

  // OpenAI Responses API format (response.completed or response.done)
  if (
    (chunk.type === "response.completed" || chunk.type === "response.done") &&
    chunk.response?.usage &&
    typeof chunk.response.usage === "object"
  ) {
    const usage = chunk.response.usage;
    return carryUsageEvidence(
      usage,
      normalizeUsage({
        ...cacheCreationFields(usage),
        provider_credits: usage.provider_credits,
        cost_in_usd_ticks: usage.cost_in_usd_ticks,
        total_tokens: positiveReportedTotal(usage.total_tokens),
        prompt_tokens: usage.input_tokens || usage.prompt_tokens || 0,
        completion_tokens: usage.output_tokens || usage.completion_tokens || 0,
        cached_tokens:
          usage.input_tokens_details?.cached_tokens ??
          usage.prompt_tokens_details?.cached_tokens ??
          usage.cache_read_input_tokens,
        cache_creation_input_tokens: pickCacheCreationTokens(usage),
        reasoning_tokens:
          usage.output_tokens_details?.reasoning_tokens ??
          usage.completion_tokens_details?.reasoning_tokens ??
          usage.reasoning_tokens,
      })
    );
  }

  // OpenAI format
  if (
    chunk.usage &&
    typeof chunk.usage === "object" &&
    (chunk.usage.prompt_tokens !== undefined || chunk.usage.input_tokens !== undefined)
  ) {
    const normalized = normalizeUsage({
      ...cacheCreationFields(chunk.usage),
      prompt_tokens: chunk.usage.prompt_tokens ?? chunk.usage.input_tokens ?? 0,
      completion_tokens: chunk.usage.completion_tokens ?? chunk.usage.output_tokens ?? 0,
      total_tokens: isEstimatedUsage(chunk.usage) ? undefined : chunk.usage.total_tokens,
      cached_tokens:
        chunk.usage.prompt_tokens_details?.cached_tokens ??
        chunk.usage.input_tokens_details?.cached_tokens ??
        chunk.usage.cached_tokens,
      cache_read_input_tokens: chunk.usage.cache_read_input_tokens,
      prompt_cache_hit_tokens: chunk.usage.prompt_cache_hit_tokens,
      cache_creation_input_tokens: pickCacheCreationTokens(chunk.usage),
      no_cache_tokens: chunk.usage.no_cache_tokens,
      reasoning_tokens:
        chunk.usage.completion_tokens_details?.reasoning_tokens ??
        chunk.usage.output_tokens_details?.reasoning_tokens ??
        chunk.usage.reasoning_tokens,
      // xAI's exact provider-reported cost (port of decolua/9router#2453, capability A).
      cost_in_usd_ticks: chunk.usage.cost_in_usd_ticks,
      provider_credits: chunk.usage.provider_credits,
      // OpenRouter's provider-billed USD cost (bare number in `usage.cost`).
      cost_usd: pickReportedCostUsd(chunk.usage),
    });
    // normalizeUsage() flattens the details; a Chat client reads the write count there.
    const cacheWrite = chunk.usage.prompt_tokens_details?.cache_write_tokens;
    if (normalized && usableTokenCounter(cacheWrite)) {
      normalized.prompt_tokens_details = { cache_write_tokens: cacheWrite };
    }
    return carryEstimatedUsageMarker(chunk.usage, normalized);
  }

  // Gemini format (Antigravity)
  // Antigravity wraps usageMetadata inside a `response` envelope:
  // { response: { usageMetadata: {...} } } — fall back to it so AG-shaped
  // chunks do not silently drop token usage.
  const usageMeta = chunk.usageMetadata || chunk.response?.usageMetadata;
  if (usageMeta && typeof usageMeta === "object") {
    // Gemini reports thoughts outside candidates. Fold them into completion so
    // every provider keeps reasoning as a subset of completion tokens.
    const thoughts = usageMeta.thoughtsTokenCount || 0;
    const promptTokens = usageMeta.promptTokenCount || 0;
    const reportedCachedTokens = usageMeta.cachedContentTokenCount;
    const cachedTokens =
      typeof reportedCachedTokens === "number" &&
      Number.isFinite(reportedCachedTokens) &&
      reportedCachedTokens >= 0 &&
      reportedCachedTokens <= promptTokens
        ? reportedCachedTokens
        : undefined;
    return carryUsageEvidence(
      usageMeta,
      normalizeUsage({
        prompt_tokens: promptTokens,
        completion_tokens: (usageMeta.candidatesTokenCount || 0) + thoughts,
        total_tokens: usageMeta.totalTokenCount,
        ...(cachedTokens !== undefined ? { cached_tokens: cachedTokens } : {}),
        cache_evidence: !Object.prototype.hasOwnProperty.call(usageMeta, "cachedContentTokenCount")
          ? "unreported"
          : cachedTokens === undefined
            ? "invalid"
            : cachedTokens > 0
              ? "hit"
              : "miss",
        // Gemini omits the counter when it has none to report: keep it unreported, not zero.
        ...(usageMeta.thoughtsTokenCount == null ? {} : { reasoning_tokens: thoughts }),
      })
    );
  }

  // Ollama NDJSON format (raw from provider, before translation)
  // Ollama sends: { "model": "...", "done": true, "prompt_eval_count": N, "eval_count": M }
  // and, on newer servers, "prompt_eval_cached_count": C (cache reads, a subset of N).
  if (chunk.done === true && typeof chunk.prompt_eval_count === "number") {
    const promptEvalCount = chunk.prompt_eval_count || 0;
    const evalCount = chunk.eval_count || 0;
    const cachedCount = chunk.prompt_eval_cached_count;
    return carryUsageEvidence(
      {
        input_tokens: chunk.prompt_eval_count,
        output_tokens: chunk.eval_count,
        cached_tokens: chunk.prompt_eval_cached_count,
      },
      normalizeUsage({
        prompt_tokens: promptEvalCount,
        completion_tokens: evalCount,
        total_tokens: promptEvalCount + evalCount,
        ...(typeof cachedCount === "number" ? { cached_tokens: cachedCount } : {}),
      })
    );
  }

  return null;
}

/**
 * Format usage object based on target format
 * @param {number} inputTokens - Input/prompt tokens
 * @param {number} outputTokens - Output/completion tokens
 * @param {string} targetFormat - Target format from FORMATS
 */
export function formatUsage(inputTokens: number, outputTokens: number, targetFormat: string) {
  // Claude format uses input_tokens/output_tokens
  if (targetFormat === FORMATS.CLAUDE) {
    return addBufferToUsage({
      input_tokens: inputTokens,
      output_tokens: outputTokens,
      estimated: true,
      usage_evidence: {
        input: { source: "estimated", method: "request_body_heuristic" },
        output: { source: "estimated", method: "observed_characters" },
        cacheRead: { source: "unknown" },
        cacheCreation: { source: "unknown" },
      },
    });
  }

  // Default: OpenAI format (works for openai, gemini, responses, etc.)
  return addBufferToUsage({
    prompt_tokens: inputTokens,
    completion_tokens: outputTokens,
    total_tokens: inputTokens + outputTokens,
    estimated: true,
    usage_evidence: {
      input: { source: "estimated", method: "request_body_heuristic" },
      output: { source: "estimated", method: "observed_characters" },
      cacheRead: { source: "unknown" },
      cacheCreation: { source: "unknown" },
    },
  });
}

/**
 * Estimate full usage when provider doesn't return it
 * @param {object} body - Request body for input token estimation
 * @param {number} contentLength - Content length for output token estimation
 * @param {string} targetFormat - Target format from FORMATS constant
 */
export function estimateUsage(
  body: unknown,
  contentLength: number | null | undefined,
  targetFormat: string = FORMATS.OPENAI
) {
  return formatUsage(estimateInputTokens(body), estimateOutputTokens(contentLength), targetFormat);
}

/**
 * Token details of a routing event. Each value is null when the provider does not report it,
 * so a missing counter is never exported as zero.
 */
export function routingUsageDetails(usage: unknown) {
  return {
    cacheReadTokens: getPromptCacheReadTokensOrNull(usage),
    cacheWriteTokens: getPromptCacheCreationTokensOrNull(usage),
    reasoningTokens: getReasoningTokensOrNull(usage),
  };
}

/**
 * Log usage with cache info (green color)
 */
export function logUsage(
  provider: string | null | undefined,
  usage: UsageLike | null | undefined,
  model: string | null = null,
  connectionId: string | null = null,
  apiKeyInfo = null
) {
  if (!usage || typeof usage !== "object") return;

  const p = provider?.toUpperCase() || "UNKNOWN";

  // Support both formats:
  // - OpenAI: prompt_tokens, completion_tokens
  // - Claude: input_tokens, output_tokens
  const evidence = deriveUsageEvidence(usage);
  const inTokens = getLoggedInputTokens(usage);
  const outTokens = getLoggedOutputTokens(usage);
  void apiKeyInfo;
  const normalizedConnectionId = typeof connectionId === "string" ? connectionId : undefined;
  const accountPrefix = normalizedConnectionId
    ? normalizedConnectionId.slice(0, 8) + "..."
    : "unknown";

  let msg = `[${getTimeString()}] 📊 ${COLORS.green}[USAGE] ${p} | in=${evidence.input.source === "estimated" ? "~" : ""}${inTokens} | out=${evidence.output.source === "estimated" ? "~" : ""}${outTokens} | account=${accountPrefix}`;

  // Add estimated flag if present
  if (usage.estimated) {
    msg += ` ${COLORS.yellow}(estimated)${COLORS.green}`;
  }

  // Add cache info if present (unified from different formats)
  const cacheRead = getPromptCacheReadTokensOrNull(usage);
  msg += ` | cache_read=${cacheRead ?? "unknown"}`;

  const cacheCreation = getPromptCacheCreationTokensOrNull(usage);
  msg += ` | cache_create=${cacheCreation ?? "unknown"}`;

  // Non-cached (fresh) input tokens — informational only, already included in
  // prompt_tokens (Command Code reports inputTokenDetails.noCacheTokens).
  const noCache = getNoCacheTokens(usage);
  if (noCache) msg += ` | no_cache=${noCache}`;

  const reasoning = usage.reasoning_tokens;
  if (reasoning) msg += ` | reasoning=${reasoning}`;

  console.log(msg + COLORS.reset);

  // Streaming requests persist usage once in chatCore's completion callback.
  // This diagnostic request-log append is separate from durable token accounting.
  const tokens = {
    input: inTokens,
    output: outTokens,
    cacheRead,
    cacheCreation,
    usage_evidence: evidence,
    reasoning: reasoning || 0,
  };
  appendRequestLog({
    model: typeof model === "string" ? model : undefined,
    provider: typeof provider === "string" ? provider : undefined,
    connectionId: normalizedConnectionId,
    tokens,
    status: "200 OK",
  }).catch(() => {});
}
