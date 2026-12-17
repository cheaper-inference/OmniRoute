import { mergeCacheCreationFields, readCacheWriteUsage } from "../../utils/cacheWriteUsage.ts";
import { isTopLevelCacheWriteOnly } from "../../utils/pickCacheCreationTokens.ts";
import type { UsageLike } from "../../utils/usageTracking.ts";
import { readChatCacheReadCounter } from "./chatCacheRead.ts";

// First numeric value among `candidates`, else 0. Used to read usage fields
// that upstreams report under either Chat Completions or Responses naming.
function firstNumber(...candidates: unknown[]): number {
  for (const value of candidates) {
    if (typeof value === "number") return value;
  }
  return 0;
}

// Normalize an upstream usage block to prompt/output/cache counters, accepting
// both OpenAI chat-completions naming (prompt_tokens / completion_tokens /
// prompt_tokens_details) and Responses naming (input_tokens / output_tokens /
// input_tokens_details): several OpenAI-compatible upstreams report the latter,
// and the rest of the pipeline (stream.ts usage aggregation, usageTracking.ts,
// openai-responses.ts) already reads both.
function readUsageCounters(usage: UsageLike) {
  const promptDetails = usage.prompt_tokens_details;
  const inputDetails = usage.input_tokens_details;
  return {
    promptTokens: firstNumber(usage.prompt_tokens, usage.input_tokens),
    outputTokens: firstNumber(usage.completion_tokens, usage.output_tokens),
    reportedCacheReadTokens: readChatCacheReadCounter(usage),
    reportedCacheCreation: isTopLevelCacheWriteOnly(usage)
      ? null
      : readCacheWriteUsage(usage).total,
    writeInPrompt:
      (promptDetails?.cache_creation_in_prompt ?? inputDetails?.cache_creation_in_prompt) !== false,
    reasoningTokens: firstNumber(
      usage.completion_tokens_details?.reasoning_tokens ??
        usage.output_tokens_details?.reasoning_tokens ??
        usage.reasoning_tokens
    ),
  };
}

function resolveCacheRead(
  promptTokens: number,
  reportedCacheReadTokens: number | undefined,
  clampCacheRead: boolean
): number {
  const raw = Math.max(0, reportedCacheReadTokens ?? 0);
  return clampCacheRead ? Math.min(promptTokens, raw) : raw;
}

function resolveCacheCreation(
  remainingPrompt: number,
  reportedCacheCreation: number | null,
  writeInPrompt: boolean
): { tokens: number | null; clipped: boolean } {
  if (writeInPrompt && reportedCacheCreation !== null) {
    const tokens = Math.min(remainingPrompt, reportedCacheCreation);
    return { tokens, clipped: tokens !== reportedCacheCreation };
  }
  return { tokens: reportedCacheCreation, clipped: false };
}

function resolveRetainedCreation(
  cacheCreationTokens: number | null,
  previous?: UsageLike
): number | null {
  if (cacheCreationTokens !== null) return cacheCreationTokens;
  const prior = previous?.cache_creation_input_tokens;
  return typeof prior === "number" && prior > 0 ? prior : null;
}

export function projectChatToClaudeUsage(
  usage: UsageLike,
  previous?: UsageLike,
  options: { clampCacheRead?: boolean } = {}
): UsageLike {
  const {
    promptTokens,
    outputTokens,
    reportedCacheReadTokens,
    reportedCacheCreation,
    writeInPrompt,
    reasoningTokens,
  } = readUsageCounters(usage);

  const cacheReadTokens = resolveCacheRead(
    promptTokens,
    reportedCacheReadTokens,
    options.clampCacheRead !== false
  );
  const remainingPrompt = Math.max(0, promptTokens - cacheReadTokens);
  const creationFields = mergeCacheCreationFields(previous, usage);
  const { tokens: cacheCreationTokens, clipped } = resolveCacheCreation(
    remainingPrompt,
    reportedCacheCreation,
    writeInPrompt
  );
  if (clipped) {
    delete creationFields.cache_creation;
    delete creationFields.cache_creation_input_tokens;
  }

  const effectiveCreation = resolveRetainedCreation(cacheCreationTokens, previous);
  const deductedCreation = writeInPrompt ? (cacheCreationTokens ?? 0) : 0;
  const result: UsageLike = {
    ...creationFields,
    input_tokens: Math.max(0, remainingPrompt - deductedCreation),
    output_tokens: outputTokens,
  };

  if (reportedCacheReadTokens === 0 || cacheReadTokens > 0) {
    result.cache_read_input_tokens = cacheReadTokens;
  }
  if (effectiveCreation !== null && (!clipped || effectiveCreation > 0)) {
    result.cache_creation_input_tokens = effectiveCreation;
  }
  if (reasoningTokens > 0) {
    result.reasoning_tokens = reasoningTokens;
  }
  return result;
}
