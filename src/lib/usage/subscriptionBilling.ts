/**
 * Billing-type classification for usage analytics cost filtering.
 *
 * Separates subscription / OAuth coding-plan traffic (e.g. OpenAI Codex OAuth,
 * Claude Code OAuth, GitHub Copilot, Cursor, Kimi Coding, web-cookie sessions,
 * and other flat-rate subscription plans) from metered API-rate traffic.
 *
 * Distinct from {@link module:lib/usage/flatRateProviders}: `isFlatRateProvider`
 * governs metered-budget enforcement and deliberately excludes `codex`/`cx`
 * because Codex tracks Fast-tier token multipliers. Here, users inspecting
 * their actual API cash spend on the Usage Analytics page need to exclude
 * subscription-backed OAuth/cookie/coding-plan usage — including Codex OAuth
 * — while keeping direct metered API calls (including API-key connections on
 * dual-auth providers).
 *
 * @module lib/usage/subscriptionBilling
 */

import { z } from "zod";
import { OAUTH_PROVIDERS } from "@/shared/constants/providers/oauth";
import { WEB_COOKIE_PROVIDERS } from "@/shared/constants/providers/web-cookie";
import { FLAT_RATE_SUBSCRIPTION_PROVIDER_IDS } from "./flatRateProviders";

export const BILLING_FILTER_VALUES = ["all", "api", "subscription"] as const;
export type AnalyticsBillingFilter = (typeof BILLING_FILTER_VALUES)[number];

export const analyticsBillingFilterSchema = z.enum(BILLING_FILTER_VALUES).default("all");

/** Normalized OAuth provider ids and aliases from the provider catalog. */
const OAUTH_PROVIDER_KEYS: ReadonlySet<string> = new Set(
  Object.values(OAUTH_PROVIDERS)
    .flatMap((provider: { id?: string; alias?: string }) => [provider.id, provider.alias])
    .filter((key): key is string => typeof key === "string" && key.trim().length > 0)
    .map((key) => key.trim().toLowerCase())
);

/**
 * Additional subscription-backed providers outside `OAUTH_PROVIDERS` and
 * `isFlatRateProvider` (e.g. local CLI app-server passthroughs backed by a
 * consumer ChatGPT/coding subscription).
 */
const EXTRA_SUBSCRIPTION_PROVIDER_IDS: ReadonlySet<string> = new Set([
  "codex-app-server",
  "codex-cloud",
  "codex-search",
]);

/**
 * Plans that stay a subscription however the connection signs in: the flat-rate set, every
 * web session, and ClinePass, whose fixed monthly plan also took an API key. ClinePass and Cline
 * are retired, and stay in these two sets so that past usage keeps its billing type.
 */
const ALWAYS_SUBSCRIPTION_PROVIDER_IDS: ReadonlySet<string> = new Set([
  ...FLAT_RATE_SUBSCRIPTION_PROVIDER_IDS,
  ...Object.keys(WEB_COOKIE_PROVIDERS).map((key) => key.toLowerCase()),
  "clinepass",
  "cp",
]);

/**
 * Accounts that pay for each call from prepaid credits. Signing in and pasting an API key
 * spend that same balance, so neither one is a subscription.
 */
const PREPAID_CREDIT_PROVIDER_IDS: ReadonlySet<string> = new Set(["cline", "cl", "kilocode", "kc"]);

/**
 * Determine whether a usage row belongs to subscription billing rather than
 * metered API-rate billing.
 *
 * Precedence:
 * 1. Plans in `ALWAYS_SUBSCRIPTION_PROVIDER_IDS` are subscription-billed, even
 *    when they use an API key.
 * 2. Accounts in `PREPAID_CREDIT_PROVIDER_IDS` are metered, even when they sign
 *    in with OAuth.
 * 3. When a live `provider_connections.auth_type` is known for the row:
 *    - `"oauth"` or `"cookie"` -> subscription-billed;
 *    - `"apikey"` -> metered API-rate billed (e.g. a Codex API-key connection).
 * 4. Otherwise (deleted connections, legacy rows, or archived rollups without a
 *    connection_id), fall back to the provider catalog (`OAUTH_PROVIDERS` plus
 *    subscription CLI bridges).
 *
 * `billingFilterSql` applies the same order in SQL.
 */
export function isSubscriptionBilledUsage(
  providerId: string | null | undefined,
  connectionAuthType?: string | null
): boolean {
  const normalizedProvider = typeof providerId === "string" ? providerId.trim().toLowerCase() : "";
  const normalizedAuth =
    typeof connectionAuthType === "string" ? connectionAuthType.trim().toLowerCase() : "";

  if (ALWAYS_SUBSCRIPTION_PROVIDER_IDS.has(normalizedProvider)) return true;
  if (PREPAID_CREDIT_PROVIDER_IDS.has(normalizedProvider)) return false;

  if (normalizedAuth === "oauth" || normalizedAuth === "cookie") {
    return true;
  }
  if (normalizedAuth === "apikey" || normalizedAuth === "api_key") {
    return false;
  }

  return (
    EXTRA_SUBSCRIPTION_PROVIDER_IDS.has(normalizedProvider) ||
    OAUTH_PROVIDER_KEYS.has(normalizedProvider)
  );
}

/**
 * Provider ids/aliases that are always subscription-billed (even if connected
 * via API key, e.g. coding plans and web-cookie sessions).
 */
export function getAlwaysSubscriptionProviderIds(): string[] {
  return Array.from(ALWAYS_SUBSCRIPTION_PROVIDER_IDS).sort();
}

/** Provider ids/aliases that are metered whatever the connection's `auth_type` is. */
export function getPrepaidCreditProviderIds(): string[] {
  return Array.from(PREPAID_CREDIT_PROVIDER_IDS).sort();
}

/**
 * Provider ids/aliases that default to subscription billing when no live
 * connection `auth_type` is present (OAuth catalog providers + CLI bridges).
 */
export function getCatalogSubscriptionProviderIds(): string[] {
  const ids = new Set<string>(ALWAYS_SUBSCRIPTION_PROVIDER_IDS);
  for (const key of OAUTH_PROVIDER_KEYS) {
    if (isSubscriptionBilledUsage(key)) ids.add(key);
  }
  for (const key of EXTRA_SUBSCRIPTION_PROVIDER_IDS) {
    ids.add(key);
  }
  return Array.from(ids).sort();
}

export function matchesBillingFilter(
  billingFilter: AnalyticsBillingFilter,
  providerId: string | null | undefined,
  connectionAuthType?: string | null
): boolean {
  if (billingFilter === "all") return true;
  const isSubscription = isSubscriptionBilledUsage(providerId, connectionAuthType);
  return billingFilter === "subscription" ? isSubscription : !isSubscription;
}
