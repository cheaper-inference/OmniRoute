import { getDbInstance } from "./core";

/** How many of its latest requests are read for each model of the provider. */
const RECENT_PER_MODEL = 5;

/**
 * Whether the provider sends the cost of a request with the response, judged by the latest requests
 * of each of its models. The query walks the (provider, model, timestamp) index from one model to
 * the next, so a provider with a long history costs no more than one with a short history.
 */
export function providerReportsItsCost(provider: string): boolean {
  const row = getDbInstance()
    .prepare(
      `WITH RECURSIVE models(name) AS (
         SELECT MIN(model) FROM usage_history WHERE provider = @provider
         UNION ALL
         SELECT (SELECT MIN(model) FROM usage_history WHERE provider = @provider AND model > name)
         FROM models WHERE name IS NOT NULL
       )
       SELECT 1 FROM models WHERE name IS NOT NULL AND EXISTS (
         SELECT 1 FROM (
           SELECT success, provider_cost_usd FROM usage_history
           WHERE provider = @provider AND model = name
           ORDER BY timestamp DESC LIMIT ${RECENT_PER_MODEL}
         ) WHERE success = 1 AND provider_cost_usd IS NOT NULL
       ) LIMIT 1`
    )
    .get({ provider });
  return row !== undefined;
}
