import { FORMATS } from "../translator/formats.ts";
import { readAgyPromptUsage } from "./agyPromptUsage.ts";
import { cacheCreationFields, readCacheWriteUsage } from "./cacheWriteUsage.ts";
import { estimateInputTokens } from "./usageEstimation.ts";
import {
  carryUsageEvidence,
  deriveUsageEvidence,
  usableTokenCounter,
  withoutInvalidCacheCounters,
  type UsageEvidence,
} from "./usageEvidence.ts";

/** Nested `*_tokens_details` containers ({ cached_tokens, reasoning_tokens, … }). */
interface UsageTokenDetail {
  cached_tokens?: number;
  cache_creation_tokens?: number;
  cache_creation_input_tokens?: number;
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
export interface UsagePayloadLike {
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
  inputEstimate(): number;
};

export function createRequestUsageBasis(body: unknown): RequestUsageBasis {
  let bodyBytes: number | null | undefined;
  let inputEstimate: number | undefined;
  return {
    bodyBytes() {
      if (bodyBytes === undefined) bodyBytes = getSerializedBodyBytes(body);
      return bodyBytes;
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
  return inputTokens <= maximum;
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

  if (usage == null) return FORMATS.OPENAI;
  if (usage.promptTokenCount !== undefined || usage.candidatesTokenCount !== undefined) {
    return FORMATS.GEMINI;
  }
  if (
    usage.cache_read_input_tokens !== undefined ||
    usage.cache_creation_input_tokens !== undefined
  ) {
    return FORMATS.CLAUDE;
  }
  if (usage.input_tokens_details !== undefined) return FORMATS.OPENAI_RESPONSES;
  return FORMATS.OPENAI;
}

function getReportedInputTokens(usage: UsageLike, format: string): number {
  if (format === FORMATS.CLAUDE) {
    return (
      tokenNumber(usage.input_tokens) +
      tokenNumber(usage.cache_read_input_tokens) +
      tokenNumber(usage.cache_creation_input_tokens)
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
  if (result.cache_creation_input_tokens !== 0) delete result.cache_creation_input_tokens;
  delete result.cache_creation;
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
  // A protocol placeholder zero is not evidence of a measured read or write.
  if (result.usage_evidence.cacheRead.source !== "unknown") {
    result.usage_evidence.cacheRead = repairedCacheEvidence.cacheRead;
  }
  if (result.usage_evidence.cacheCreation.source !== "unknown") {
    result.usage_evidence.cacheCreation = repairedCacheEvidence.cacheCreation;
  }
}

function isUsageObject(value: unknown): value is object {
  return !!value && typeof value === "object" && !Array.isArray(value);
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
  if (!isUsageObject(usage)) return usage;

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
  if (result.total_tokens !== undefined) {
    result.total_tokens = estimatedInput + tokenNumber(result.completion_tokens);
  }
  return result;
}

function sanitizeClaudeDelta(delta: UsageLike, body: unknown, basis?: RequestUsageBasis) {
  // An output-only delta must not overwrite the measured input from message_start.
  const cleaned = withoutInvalidCacheCounters(delta);
  if (getReportedInputTokens(cleaned, FORMATS.CLAUDE) === 0) return cleaned;
  return sanitizeProviderUsageForRequest(cleaned, body, FORMATS.CLAUDE, basis) ?? cleaned;
}

function hasClaudeStartUsage(payload: UsagePayloadLike): boolean {
  return payload.type === "message_start" && Boolean(payload.message?.usage);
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
  if (!isUsageObject(payload)) return false;
  if (readAgyPromptUsage(payload)) return false;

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

  if (hasClaudeStartUsage(payload)) {
    return replaceUsage(payload.message, "usage", FORMATS.CLAUDE);
  }
  if (payload.type === "message_delta" && payload.usage) {
    const sanitized = sanitizeClaudeDelta(payload.usage, body, basis);
    if (sanitized === payload.usage) return false;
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

function reportedCacheTokens(usage: UsageLike, normalized: UsageLike): number | undefined {
  const deepseekCacheHits =
    normalized.cache_read_input_tokens === undefined &&
    usableTokenCounter(usage.prompt_cache_hit_tokens)
      ? usage.prompt_cache_hit_tokens
      : undefined;
  return (
    usage.cached_tokens ??
    usage.prompt_tokens_details?.cached_tokens ??
    usage.input_tokens_details?.cached_tokens ??
    deepseekCacheHits
  );
}

/**
 * Normalize usage object - ensure all values are valid numbers
 */
export function normalizeUsage(usage: UsageLike | null | undefined) {
  if (!isUsageObject(usage)) return null;

  const normalized: UsageLike = { ...cacheCreationFields(usage) };
  const assignNumber = (key: string, value: unknown) => {
    if (value === undefined || value === null) return;
    const numeric = Number(value);
    if (Number.isFinite(numeric) && numeric >= 0) normalized[key] = numeric;
  };

  assignNumber("prompt_tokens", usage.prompt_tokens);
  assignNumber("completion_tokens", usage.completion_tokens);
  assignNumber("total_tokens", usage.total_tokens);
  assignNumber("input_tokens", usage.input_tokens);
  assignNumber("output_tokens", usage.output_tokens);
  assignNumber("cache_read_input_tokens", usage.cache_read_input_tokens);
  assignNumber("cache_creation_input_tokens", readCacheWriteUsage(usage).total);
  const reportedCachedTokens = reportedCacheTokens(usage, normalized);
  if (reportedCachedTokens !== undefined) assignNumber("cached_tokens", reportedCachedTokens);
  if (
    usage.cache_evidence === "hit" ||
    usage.cache_evidence === "miss" ||
    usage.cache_evidence === "unreported" ||
    usage.cache_evidence === "invalid"
  ) {
    normalized.cache_evidence = usage.cache_evidence;
  }
  assignNumber("no_cache_tokens", usage.no_cache_tokens);
  assignNumber("reasoning_tokens", usage.reasoning_tokens);
  // Credits metered by a credit-metered provider (see
  // src/lib/usage/creditMeteredProviders.ts); provenance for cost_in_usd_ticks.
  assignNumber("provider_credits", usage.provider_credits);
  // xAI's exact provider-reported cost (port of decolua/9router#2453, capability A —
  // @ryanngit). Ticks → USD conversion happens in costCalculator.ts, not here.
  const exactCostTicks = usage.cost_in_usd_ticks;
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
