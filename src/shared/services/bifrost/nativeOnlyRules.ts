import { getBudgetRulesMode } from "@/lib/budget/enforce";
import { resolveBudgetPlan } from "@/lib/budget/resolver";
import { getApiKeyMetadata } from "@/lib/db/apiKeys";
import { getKeyQuotaLimits } from "@/lib/db/keyQuota";
import { listPlugins } from "@/lib/db/plugins";
import { getActiveBillingTeamForApiKey } from "@/lib/db/teams";
import { listTokenLimits } from "@/lib/db/tokenLimits";
import { hasActiveGlobalHook, initPreRequestRegistry } from "@/lib/middleware/registry";
import { getActiveEvents } from "@/lib/plugins/hooks";
import { getBudget } from "@/domain/costRules";
import * as log from "@/sse/utils/logger";
import { isNoLogRequested } from "@omniroute/open-sse/handlers/chatCore/headers.ts";
import { type ApiKeyMetadata, resolveEnforcedPolicyKey } from "@/shared/utils/apiKeyPolicy";

type KeyRules = ApiKeyMetadata & { proxyId?: string | null };

/** The database lists the active plugins that the first native request still has to load. */
const hasPlugin = () => getActiveEvents().length > 0 || listPlugins("active").length > 0;

function hasOperatorHook(): boolean {
  initPreRequestRegistry();
  return hasActiveGlobalHook() || hasPlugin();
}

function hasBudget(id: string): boolean {
  const budget = getBudget(id);
  return (
    !!budget &&
    [budget.dailyLimitUsd, budget.weeklyLimitUsd, budget.monthlyLimitUsd].some((usd) => usd > 0)
  );
}

function hasBudgetRule(id: string): boolean {
  if (getBudgetRulesMode() === "off") return false;
  const plan = resolveBudgetPlan(id);
  return plan.allowances.length > 0 || plan.pools.length > 0;
}

function hasTeamBudget(id: string): boolean {
  const team = getActiveBillingTeamForApiKey(id);
  return !!team?.maxBudgetUsd && !!team.budgetDuration;
}

function hasKeyQuota(id: string): boolean {
  const { rpmLimit, tpmLimit, monthlyAmountUsd } = getKeyQuotaLimits(id);
  return [rpmLimit, tpmLimit, monthlyAmountUsd].some((limit) => limit !== null);
}

/**
 * Key rules that need the account OmniRoute picks, its session table or the records it keeps.
 * An exclusive account lease always comes with `allowedConnections`. The Codex service mode of
 * a key is a choice of speed, not a limit, so it is not here.
 */
const NATIVE_ONLY_KEY_RULES: ReadonlyArray<(key: KeyRules) => boolean> = [
  (key) => !!key.allowedConnections?.length,
  (key) => !!key.preferredConnections?.length,
  (key) => !!key.allowedQuotas?.length,
  (key) => !!key.proxyId,
  (key) => key.noLog === true,
  (key) => (key.maxSessions ?? 0) > 0,
  (key) => key.usageLimitEnabled === true,
  (key) => hasBudget(key.id),
  (key) => hasBudgetRule(key.id),
  (key) => hasTeamBudget(key.id),
  (key) => hasKeyQuota(key.id),
  (key) => listTokenLimits(key.id).some((limit) => limit.enabled),
];

/**
 * Whether only the native pipeline can serve this request in full: an operator hook or plugin
 * is active, the request or its key asks for no log, or the key has a rule on accounts,
 * outbound proxy, sessions, spend or tokens.
 *
 * Rules the policy settles before the dispatch (models, endpoints, schedule, requests per
 * minute and per day) are not listed: they hold on both paths. A rejected or unknown key
 * answers false, so the policy decides. A rule that cannot be read answers true.
 */
export async function needsNativePipeline(request: Request): Promise<boolean> {
  try {
    if (hasOperatorHook() || isNoLogRequested(request.headers)) return true;
    const { apiKey, apiKeyInfo, rejection } = await resolveEnforcedPolicyKey(request);
    if (rejection || !apiKey) return false;
    const key: KeyRules | null = apiKeyInfo ?? (await getApiKeyMetadata(apiKey));
    return !!key && NATIVE_ONLY_KEY_RULES.some((applies) => applies(key));
  } catch (error) {
    log.warn("BIFROST", "Could not read the key rules; using the native pipeline.", { error });
    return true;
  }
}
