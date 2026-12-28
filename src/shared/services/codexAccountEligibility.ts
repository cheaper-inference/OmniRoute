import {
  getCodexVersionTriple,
  peekCodexClientVersion,
} from "@omniroute/open-sse/config/codexClient.ts";
import { getCodexPlanType } from "@omniroute/open-sse/services/codexPlanEligibility.ts";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import { isSyncedAtFresh } from "@/lib/db/models/syncedCatalogFreshness";
import { classifyCodexDiscoveryModel } from "./codexDiscoveryPolicy";

export type CodexOffer = {
  id: string;
  supportedInApi?: boolean;
  minimalClientVersion?: string;
  catalogOrigin?: string;
  discoverySource?: string;
  availableInPlans?: readonly string[];
  visibility?: string;
};
type Account = {
  syncedModelsAt: unknown;
  providerSpecificData: unknown;
  authType?: unknown;
  isActive?: unknown;
  testStatus?: unknown;
  rateLimitedUntil?: unknown;
};
const unavailable = new Set([
  "banned",
  "expired",
  "credits_exhausted",
  "disabled",
  "invalid",
  "error",
]);
const versionPattern = /^\d{1,9}\.\d{1,9}\.\d{1,9}$/;

export function codexPlanRestricted(plans: readonly string[] | undefined, data: unknown) {
  if (!plans) return false;
  const plan = getCodexPlanType(data);
  return (
    !plan ||
    plan === "unknown" ||
    !plans.some((planType) => getCodexPlanType({ planType }) === plan)
  );
}

function accountBlocked(account: Account) {
  return (
    account.isActive === false ||
    (account.authType !== undefined && account.authType !== "oauth") ||
    unavailable.has(String(account.testStatus)) ||
    Date.parse(String(account.rateLimitedUntil)) > Date.now()
  );
}

/**
 * One live offer, on the account that supplied it. Upstream visibility affects the
 * picker only. Explicit use still requires entitlement and a compatible connector.
 * Media operations require separate evidence after this check.
 */
export function codexAccountEligibility(
  offer: CodexOffer | undefined,
  account: Account,
  version = peekCodexClientVersion()
) {
  if (accountBlocked(account)) return "account-unavailable";
  const synced = account.syncedModelsAt;
  if (typeof synced !== "string" || !isSyncedAtFresh(synced) || Date.parse(synced) > Date.now())
    return "stale-discovery";
  if (!offer) return "missing-model";
  if (offer.discoverySource !== "live" || offer.catalogOrigin === "registry")
    return "account-unverified";
  if (codexPlanRestricted(offer.availableInPlans, account.providerSpecificData))
    return "plan-restricted";
  if (isModelExcludedByConnection(offer.id, account.providerSpecificData)) return "model-excluded";
  const clientVersion = getCodexVersionTriple(version);
  if (!clientVersion) return "invalid-client-version";
  if (offer.minimalClientVersion !== undefined && !versionPattern.test(offer.minimalClientVersion))
    return "invalid-minimal-client-version";
  const result = classifyCodexDiscoveryModel(offer, {
    source: "live",
    mode: "safe",
    implementedClientVersion: clientVersion,
  });
  return result.status === "active" ? "available" : result.reason;
}
