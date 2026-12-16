import {
  deriveUsageEvidence,
  usableTokenCounter,
} from "@omniroute/open-sse/utils/usageEvidence.ts";
import { extractUsage } from "@omniroute/open-sse/utils/usageTracking.ts";
import { readCacheWriteUsage } from "@omniroute/open-sse/utils/cacheWriteUsage.ts";
import type {
  ActivityCacheRead,
  ActivityUsage,
} from "@omniroute/open-sse/services/orchestrationActivityTypes.ts";
import {
  getLoggedInputTokens,
  getLoggedOutputTokens,
  getPromptCacheReadTokensOrNull,
  getReasoningTokensOrNull,
} from "@/lib/usage/tokenAccounting";

function readCacheEvidence(cacheRead: number | null, invalid: boolean): ActivityCacheRead {
  if (cacheRead !== null) return cacheRead > 0 ? "positive" : "zero";
  return invalid ? "invalid" : "unreported";
}

export function readActivityUsage(value: unknown): {
  usage: ActivityUsage | null;
  cacheReadEvidence: ActivityCacheRead;
} {
  const supplied = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  const nativeGemini = usableTokenCounter(supplied.promptTokenCount);
  const raw = nativeGemini ? (extractUsage({ usageMetadata: supplied }) ?? supplied) : supplied;
  const evidence = deriveUsageEvidence(raw);
  const cacheRead =
    evidence.cacheRead.source === "reported" ? getPromptCacheReadTokensOrNull(raw) : null;
  const usage: ActivityUsage = {
    inputTokens: evidence.input.source === "reported" ? getLoggedInputTokens(raw) : null,
    outputTokens: evidence.output.source === "reported" ? getLoggedOutputTokens(raw) : null,
    cacheReadTokens: cacheRead,
    cacheWriteTokens:
      evidence.cacheCreation.source === "reported" ? readCacheWriteUsage(raw).total : null,
    reasoningTokens:
      raw.estimated === true || (nativeGemini && !usableTokenCounter(supplied.thoughtsTokenCount))
        ? null
        : getReasoningTokensOrNull(raw),
  };
  return {
    usage: Object.values(usage).some(usableTokenCounter) ? usage : null,
    cacheReadEvidence: readCacheEvidence(cacheRead, raw.cache_evidence === "invalid"),
  };
}
