/**
 * SQL predicate builders for filtering usage analytics rows by billing type
 * (`all` | `api` | `subscription`).
 *
 * All SQL lives under `src/lib/db/` (Hard Rule #5). Catalog provider ids are
 * validated against a strict safe-identifier pattern before formatting.
 */

import {
  getAlwaysSubscriptionProviderIds,
  getCatalogSubscriptionProviderIds,
  getPrepaidCreditProviderIds,
  type AnalyticsBillingFilter,
} from "@/lib/usage/subscriptionBilling";

const SAFE_PROVIDER_ID_RE = /^[a-z0-9._-]+$/;

function sqlStringList(ids: readonly string[]): string {
  const safe = ids.filter((id) => SAFE_PROVIDER_ID_RE.test(id));
  return safe.length > 0 ? safe.map((id) => `'${id}'`).join(", ") : "''";
}

const ALWAYS_SUBSCRIPTION_SQL_LIST = sqlStringList(getAlwaysSubscriptionProviderIds());
const PREPAID_CREDIT_SQL_LIST = sqlStringList(getPrepaidCreditProviderIds());
const CATALOG_SUBSCRIPTION_SQL_LIST = sqlStringList(getCatalogSubscriptionProviderIds());

function connectionsSignedInWith(...authTypes: string[]): string {
  return `(SELECT id FROM provider_connections WHERE LOWER(auth_type) IN (${sqlStringList(authTypes)}))`;
}

/**
 * Boolean SQL expression over a table containing `provider` and `connection_id`
 * columns (e.g. `usage_history` or `call_logs`) that evaluates to true when the
 * row belongs to subscription billing, in the order of `isSubscriptionBilledUsage`.
 *
 * It is never NULL: a row whose connection is missing or was deleted would
 * otherwise fail both the filter and its negation, and leave both views.
 */
export function buildRawSubscriptionPredicate(): string {
  const provider = "LOWER(COALESCE(provider, ''))";
  const connection = "COALESCE(connection_id, '')";
  return `(
    ${provider} IN (${ALWAYS_SUBSCRIPTION_SQL_LIST})
    OR (
      ${provider} NOT IN (${PREPAID_CREDIT_SQL_LIST})
      AND (
        ${connection} IN ${connectionsSignedInWith("oauth", "cookie")}
        OR (
          ${provider} IN (${CATALOG_SUBSCRIPTION_SQL_LIST})
          AND ${connection} NOT IN ${connectionsSignedInWith("apikey", "api_key")}
        )
      )
    )
  )`;
}

/**
 * Boolean SQL expression over `daily_usage_summary` (which has `provider` but
 * no `connection_id`).
 */
export function buildAggregatedSubscriptionPredicate(): string {
  return `(LOWER(COALESCE(provider, '')) IN (${CATALOG_SUBSCRIPTION_SQL_LIST}))`;
}

/**
 * Returns the raw-table WHERE condition for `billingFilter`, or `""` for `"all"`.
 */
export function buildRawBillingFilterWhere(billingFilter: AnalyticsBillingFilter): string {
  if (billingFilter === "all") return "";
  const isSubscription = buildRawSubscriptionPredicate();
  return billingFilter === "subscription" ? isSubscription : `(NOT ${isSubscription})`;
}

/**
 * Returns the `daily_usage_summary` WHERE condition for `billingFilter`, or `""` for `"all"`.
 */
export function buildAggregatedBillingFilterWhere(billingFilter: AnalyticsBillingFilter): string {
  if (billingFilter === "all") return "";
  const isSubscription = buildAggregatedSubscriptionPredicate();
  return billingFilter === "subscription" ? isSubscription : `(NOT ${isSubscription})`;
}
