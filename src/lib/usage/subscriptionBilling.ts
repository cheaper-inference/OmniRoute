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
import { supportsDualAuthProvider } from "@/shared/constants/providers";
import { FLAT_RATE_SUBSCRIPTION_PROVIDER_IDS, isFlatRateProvider } from "./flatRateProviders";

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
 * Determine whether a usage row belongs to subscription billing rather than
 * metered API-rate billing.
 *
 * Precedence:
 * 1. Explicit flat-rate subscription / coding-plan / web-cookie providers
 *    (`isFlatRateProvider`) are always subscription-billed (even when an API
 *    key is used for a flat-rate plan such as `kimi-coding-apikey` or
 *    `opencode-go`).
 * 2. When a live `provider_connections.auth_type` is known for the row:
 *    - `"oauth"` or `"cookie"` -> subscription-billed;
 *    - `"apikey"` -> metered API-rate billed (handles dual-auth providers like
 *      Cline / Kilo Code / RenderHour / Codex API-key connections cleanly).
 * 3. Otherwise (deleted connections, legacy rows, or archived rollups without a
 *    connection_id), fall back to the provider catalog (`OAUTH_PROVIDERS` plus
 *    subscription CLI bridges, excluding dual-auth providers only when the
 *    auth type is explicitly `"apikey"`).
 */
export function isSubscriptionBilledUsage(
  providerId: string | null | undefined,
  connectionAuthType?: string | null
): boolean {
  const normalizedProvider = typeof providerId === "string" ? providerId.trim().toLowerCase() : "";
  const normalizedAuth =
    typeof connectionAuthType === "string" ? connectionAuthType.trim().toLowerCase() : "";

  if (normalizedProvider && isFlatRateProvider(normalizedProvider)) {
    return true;
  }

  if (normalizedAuth === "oauth" || normalizedAuth === "cookie") {
    return true;
  }
  if (normalizedAuth === "apikey" || normalizedAuth === "api_key") {
    return false;
  }

  if (!normalizedProvider) return false;
  if (EXTRA_SUBSCRIPTION_PROVIDER_IDS.has(normalizedProvider)) return true;
  if (OAUTH_PROVIDER_KEYS.has(normalizedProvider)) {
    // Dual-auth providers without a live connection row default to subscription
    // only when they carry an explicit OAuth catalog entry (e.g. codex, claude,
    // github, cursor, antigravity, etc.); direct API-only providers stay metered.
    return !supportsDualAuthProvider(normalizedProvider) || normalizedProvider in OAUTH_PROVIDERS;
  }

  return false;
}

/**
 * Explicit flat-rate / coding-plan provider ids that must be classified as
 * subscription-billed regardless of `provider_connections.auth_type` (some
 * coding plans accept an API key). Kept aligned with `isFlatRateProvider`.
 */
const ALWAYS_SUBSCRIPTION_PROVIDER_IDS: ReadonlySet<string> = new Set([
  ...FLAT_RATE_SUBSCRIPTION_PROVIDER_IDS,
  ...Object.keys(WEB_COOKIE_PROVIDERS).map((key) => key.toLowerCase()),
]);

/**
 * Provider ids/aliases that are always subscription-billed (even if connected
 * via API key, e.g. coding plans and web-cookie sessions).
 */
export function getAlwaysSubscriptionProviderIds(): string[] {
  return Array.from(ALWAYS_SUBSCRIPTION_PROVIDER_IDS).sort();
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
