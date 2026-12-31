import {
  buildStreamLedgerDetails,
  recordStreamingCost,
} from "@omniroute/open-sse/handlers/chatCore/streamingCost.ts";
import { recordStreamingBillableTokens } from "@omniroute/open-sse/handlers/chatCore/streamingUsageStats.ts";
import { computeBillableTokens } from "@omniroute/open-sse/handlers/chatCore/upstreamTimeouts.ts";
import { checkTokenLimits } from "@omniroute/open-sse/services/tokenLimitCounter.ts";
import { logger } from "@omniroute/open-sse/utils/logger.ts";
import { recordCost, recordUnpricedBudgetUsage } from "@/domain/costRules";
import { calculateCostDetailed } from "@/lib/usage/costCalculator";
import { isUnpricedMeteredCost, meteredBudgetCost } from "@/lib/usage/meteredBudgetPolicy";

const log = logger("RESPONSES_WS_LIMITS");

type Turn = {
  apiKeyId: string | null;
  provider: string;
  model: string;
  usage: Record<string, unknown>;
  status: number;
  timestamp: string;
  serviceTier: string | null;
};

/**
 * The refusal text when a token limit of the key is spent for the provider and model that will
 * serve the turn. The policy check before it only knows the name the client asked for. A failed
 * read lets the turn go, like the HTTP path.
 */
export function turnTokenLimitRefusal(
  apiKeyId: string | null | undefined,
  provider: string,
  model: string
): string | null {
  if (!apiKeyId) return null;
  try {
    const breach = checkTokenLimits(apiKeyId, provider, model);
    if (!breach) return null;
    const { scopeType, scopeValue, tokensUsed, limitValue } = breach;
    const scope = scopeType === "global" ? "account" : `${scopeType} "${scopeValue}"`;
    return `Token limit exceeded for ${scope}: ${tokensUsed}/${limitValue} tokens used in the current window. Please try again later.`;
  } catch (err) {
    log.warn("Token-limit check failed; allowing the turn", { err });
    return null;
  }
}

/**
 * Count one WebSocket turn on the key's budget, token limits and quota, with the recorders of the
 * HTTP path. A turn that ends early counts too when the provider reported its usage.
 */
export function bookResponsesWsTurn(turn: Turn): void {
  const { apiKeyId, provider, model, status } = turn;
  if (!apiKeyId || computeBillableTokens(turn.usage) <= 0) return;
  recordStreamingBillableTokens(turn.usage, {
    apiKeyInfo: { id: apiKeyId },
    provider,
    model,
    streamStatus: status,
    startTime: Date.parse(turn.timestamp),
    billFailedModelUsage: true,
  });
  const serviceTier = turn.serviceTier ?? undefined;
  recordStreamingCost({
    apiKeyId,
    provider,
    model,
    streamUsage: turn.usage as Record<string, number | undefined>,
    serviceTier,
    calculateCost: calculateCostDetailed,
    recordCost: (id, cost, details) => {
      const budgetCost = meteredBudgetCost(provider, cost);
      if (budgetCost > 0) recordCost(id, budgetCost, details);
    },
    recordUnpricedCost: (id, cost) => {
      if (isUnpricedMeteredCost(provider, cost)) {
        recordUnpricedBudgetUsage(id, { provider, model });
      }
    },
    ledger: buildStreamLedgerDetails(serviceTier, status < 400, null),
  });
}
