import { isModelFreeBadge, type FreeBadgeCandidate } from "@/shared/utils/freeModels";

/**
 * Free-row decision for the provider page's model list (#22041).
 *
 * The page's Free filter, its "Free first" sort and the Free badge must agree
 * with the badge rule the dashboard shows everywhere else
 * (`CompatibleModelsSection`). That is a DISPLAY decision, not a routing one:
 * `isFreeModel()` reads only the shipped free-tier catalog
 * (`FREE_MODEL_BUDGETS`), so every model of a reseller provider without a
 * documented free tier (kilocode, aggregators) counts as paid even when its id
 * carries the OpenRouter-style `:free` suffix or its synced row says
 * `isFree: true`. `isFreeModel()` stays the decider for imports, `auto/*`
 * eligibility and the `/v1/models` catalog.
 *
 * `strict` mirrors the `FREE_BADGE_REQUIRES_PROVIDER_FREE_TIER` feature flag:
 * off (default) keeps the historical rule, on drops the `:free` heuristic for
 * registered providers without a documented free tier.
 */
export function isModelFreeForProviderPage(
  providerId: string,
  model: { id: string; name?: string | null; isFree?: unknown },
  strict: boolean
): boolean {
  const candidate: FreeBadgeCandidate = {
    id: model.id,
    name: model.name,
    isFree: model.isFree,
  };
  return isModelFreeBadge(providerId, candidate, { strict });
}
