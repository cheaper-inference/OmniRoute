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
  type AnalyticsBillingFilter,
} from "@/lib/usage/subscriptionBilling";

const SAFE_PROVIDER_ID_RE = /^[a-z0-9._-]+$/;

function sqlStringList(ids: readonly string[]): string {
  const safe = ids.filter((id) => SAFE_PROVIDER_ID_RE.test(id));
  return safe.length > 0 ? safe.map((id) => `'${id}'`).join(", ") : "''";
}

const ALWAYS_SUBSCRIPTION_SQL_LIST = sqlStringList(getAlwaysSubscriptionProviderIds());
const CATALOG_SUBSCRIPTION_SQL_LIST = sqlStringList(getCatalogSubscriptionProviderIds());

/**
 * Boolean SQL expression over a table containing `provider` and `connection_id`
 * columns (e.g. `usage_history` or `call_logs`) that evaluates to true when the
 * row belongs to subscription billing (flat-rate coding plans, web-cookie
 * sessions, OAuth connections, or OAuth catalog providers when the connection
 * row is no longer present).
 */
export function buildRawSubscriptionPredicate(tablePrefix?: string): string {
  const prefix = tablePrefix ? `${tablePrefix}.` : "";
  const providerExpr = `LOWER(COALESCE(${prefix}provider, ''))`;
  const connIdExpr = `${prefix}connection_id`;
  const connAuthSubquery = `(SELECT LOWER(COALESCE(pc.auth_type, '')) FROM provider_connections pc WHERE pc.id = ${connIdExpr} LIMIT 1)`;
  return `(
    ${providerExpr} IN (${ALWAYS_SUBSCRIPTION_SQL_LIST})
    OR ${connAuthSubquery} IN ('oauth', 'cookie')
    OR (
      (${connAuthSubquery} IS NULL OR ${connAuthSubquery} NOT IN ('apikey', 'api_key'))
      AND ${providerExpr} IN (${CATALOG_SUBSCRIPTION_SQL_LIST})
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
export function buildRawBillingFilterWhere(
  billingFilter: AnalyticsBillingFilter,
  tablePrefix?: string
): string {
  if (billingFilter === "all") return "";
  const isSubscription = buildRawSubscriptionPredicate(tablePrefix);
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
