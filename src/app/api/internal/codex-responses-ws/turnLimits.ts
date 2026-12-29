import {
  buildStreamLedgerDetails,
  recordStreamingCost,
} from "@omniroute/open-sse/handlers/chatCore/streamingCost.ts";
import { recordStreamingBillableTokens } from "@omniroute/open-sse/handlers/chatCore/streamingUsageStats.ts";
import { computeBillableTokens } from "@omniroute/open-sse/handlers/chatCore/upstreamTimeouts.ts";
import { recordCost, recordUnpricedBudgetUsage } from "@/domain/costRules";
import { calculateCostDetailed } from "@/lib/usage/costCalculator";
import { isUnpricedMeteredCost, meteredBudgetCost } from "@/lib/usage/meteredBudgetPolicy";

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
