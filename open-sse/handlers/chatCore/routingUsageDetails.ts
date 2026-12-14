/**
 * Token details of a routing event. Each value is null when the provider does not report it,
 * so a missing counter is never exported as zero.
 */

import {
  getPromptCacheCreationTokensOrNull,
  getPromptCacheReadTokensOrNull,
  getReasoningTokensOrNull,
} from "@/lib/usage/tokenAccounting";

export function routingUsageDetails(usage: unknown) {
  return {
    cacheReadTokens: getPromptCacheReadTokensOrNull(usage),
    cacheWriteTokens: getPromptCacheCreationTokensOrNull(usage),
    reasoningTokens: getReasoningTokensOrNull(usage),
  };
}
