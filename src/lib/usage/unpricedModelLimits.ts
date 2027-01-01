/**
 * Which model an API key under a dollar limit must not reach.
 *
 * Usage without a price closes the whole limit of the key, and of its team, because the total can no
 * longer be trusted (#12341). One request to one such model then stopped every other model until the
 * window ended (#14604). Refusing that model before dispatch keeps the limit exact and the key open.
 * The rule that closes the limit stays for usage that reaches it another way, such as a price that
 * was removed or an endpoint other than chat.
 */
import { budgetClosesOnUnpricedUsage } from "@/domain/costRules";
import { monthlyQuotaClosesOnUnpricedUsage } from "@/domain/keyQuota";
import { budgetRulesCloseOnUnpricedUsage } from "@/lib/budget/enforce";
import { providerReportsItsCost } from "@/lib/db/reportedCosts";
import { usageLimitClosesOnUnpricedUsage } from "./apiKeyUsageLimits";
import type { ApiKeyUsageLimitMetadata } from "./apiKeyUsageLimits";
import { calculateCostDetailed } from "./costCalculator";
import { isCreditMeteredProvider } from "./creditMeteredProviders";
import { consumesMeteredBudget } from "./meteredBudgetPolicy";
import { teamBudgetClosesOnUnpricedUsage } from "./teamUsageLimits";

/** Providers that send the cost of each request with the response: see extractExactCostUsd. */
const COST_REPORTING_PROVIDERS: ReadonlySet<string> = new Set(["openrouter", "xai"]);

function reportsItsCost(provider: string): boolean {
  return (
    COST_REPORTING_PROVIDERS.has(provider) ||
    isCreditMeteredProvider(provider) ||
    providerReportsItsCost(provider)
  );
}

/** Flat plans never draw on the three budgets; the key and team limits count them at list price. */
function someLimitClosesOnUnpricedUsage(key: ApiKeyUsageLimitMetadata, provider: string): boolean {
  return (
    usageLimitClosesOnUnpricedUsage(key) ||
    teamBudgetClosesOnUnpricedUsage(key.id) ||
    (consumesMeteredBudget(provider) &&
      (budgetClosesOnUnpricedUsage(key.id) ||
        monthlyQuotaClosesOnUnpricedUsage(key.id) ||
        budgetRulesCloseOnUnpricedUsage(key.id)))
  );
}

/** Whether one request to this model would close a dollar limit of the key. */
export async function wouldCloseDollarLimit(
  key: ApiKeyUsageLimitMetadata,
  provider: string,
  model: string
): Promise<boolean> {
  // The lookup the limits use. A lookup that failed is not a missing price.
  const { priced, failed } = await calculateCostDetailed(
    provider,
    model,
    { input: 1 },
    { provider, model }
  );
  if (priced || failed) return false;
  return someLimitClosesOnUnpricedUsage(key, provider) && !reportsItsCost(provider);
}
