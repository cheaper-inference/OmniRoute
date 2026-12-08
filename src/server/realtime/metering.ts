import type { RealtimeUsage } from "@omniroute/open-sse/services/realtime/adapter.ts";
import { recordTokenUsage } from "@omniroute/open-sse/services/tokenLimitCounter.ts";
import { recordCost, recordUnpricedBudgetUsage } from "@/domain/costRules";
import { recordKeyQuotaUsage } from "@/domain/keyQuota";
import { saveRequestUsage } from "@/lib/usage/usageHistory";
import {
  REALTIME_COST_SERVICE_TIER,
  REALTIME_TOKEN_BILLING_UNIT,
} from "@/shared/constants/realtimeBilling";
import { estimateRealtimeCost } from "./usageCost";

export { hasRealtimePricing } from "./usageCost";

interface RealtimeAccounting {
  provider: string;
  model: string;
  connectionId: string;
  keyInfo: { id: string; name?: string };
  usage?: RealtimeUsage;
  requestId?: string;
}

/** Record each admitted response once, after the session deduplicates terminal events. */
export async function recordRealtimeUsage(input: RealtimeAccounting): Promise<void> {
  const { provider, model, connectionId, keyInfo, usage } = input;
  const requestId = input.requestId ?? usage?.responseId;
  const now = Date.now();
  const timestamp = new Date(now).toISOString();
  const success = Boolean(usage && (!usage.status || usage.status === "completed"));
  const tokens = usage
    ? {
        input_tokens: usage.inputTokens,
        output_tokens: usage.outputTokens,
        total_tokens: usage.totalTokens,
        input_tokens_details: {
          cached_tokens: usage.cachedInputTokens,
          text_tokens: usage.inputTextTokens,
          audio_tokens: usage.inputAudioTokens,
          image_tokens: usage.inputImageTokens,
          cached_tokens_details: {
            text_tokens: usage.cachedInputTextTokens,
            audio_tokens: usage.cachedInputAudioTokens,
            image_tokens: usage.cachedInputImageTokens,
          },
        },
        output_tokens_details: {
          text_tokens: usage.outputTextTokens,
          audio_tokens: usage.outputAudioTokens,
        },
      }
    : undefined;
  const cost = usage ? estimateRealtimeCost(provider, model, usage) : null;
  if (usage) {
    const billable = usage.inputTokens + usage.outputTokens;
    recordKeyQuotaUsage(keyInfo.id, billable, { countRequest: false, now: () => now });
    recordTokenUsage(keyInfo.id, provider, model, billable, now);
  }
  if (cost === null) {
    recordUnpricedBudgetUsage(keyInfo.id, { provider, model });
  } else if (cost.amountUsd > 0) {
    recordCost(keyInfo.id, cost.amountUsd, {
      provider,
      model,
      tokens,
      serviceTier: REALTIME_COST_SERVICE_TIER,
      timestamp,
      requestId,
      success,
      unitPrices: { input: cost.unitPriceInput, output: cost.unitPriceOutput },
    });
  }
  await saveRequestUsage(
    {
      provider,
      model,
      tokens,
      status: success ? "200" : (usage?.status ?? "usage_unavailable"),
      success,
      timestamp,
      calculatedCostUsd: cost?.amountUsd ?? null,
      billingUnit: REALTIME_TOKEN_BILLING_UNIT,
      billingQuantity: usage?.totalTokens,
      connectionId,
      apiKeyId: keyInfo.id,
      apiKeyName: keyInfo.name,
      endpoint: "/v1/realtime",
    },
    // Distinct upstream responses may have identical counts in the same second.
    { deduplicate: false }
  );
}
