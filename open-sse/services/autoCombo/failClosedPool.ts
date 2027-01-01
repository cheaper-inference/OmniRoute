import { defaultLogger as log } from "@omniroute/open-sse/utils/logger";
import type { AutoComboSpec } from "./virtualFactory";
import { filterModelExposureCandidates } from "./modelExposureFilter";
import { buildFamilyCandidateFilter } from "./modelFamily";
import { filterPaidOnlyCandidates } from "./paidModelFilter";
import { filterTosAvoidCandidates, type StrictZeroCostCandidate } from "./strictZeroCostFilter";
import { buildAutoCandidateFilter } from "./suffixComposition";

/** What a route keeps of its pool: its category and tier, or its model family and tier. */
export function resolveAutoPoolFilter(spec?: AutoComboSpec) {
  if (!spec) return null;
  if (!spec.family) return buildAutoCandidateFilter(spec.category, spec.tier);
  const isInFamily = buildFamilyCandidateFilter(spec.family);
  const isInTier = buildAutoCandidateFilter(undefined, spec.tier);
  if (!isInTier) return isInFamily;
  return (candidate: Parameters<typeof isInTier>[0]) =>
    isInFamily(candidate) && isInTier(candidate);
}

/** The legacy fallback applies only to category/tier filters, never model families. */
export function allowsUnfilteredAutoPool(spec?: AutoComboSpec): boolean {
  if (spec?.family) return false;
  const flag = process.env.OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL;
  return flag === "true" || flag === "1";
}

/** True when the route must be refused: nobody serves it, and nobody else may take its place. */
export function isEmptyClosedRoute(
  route: { models?: unknown[]; autoConfig?: { failClosedWhenEmpty?: boolean } } | null | undefined
): boolean {
  return route?.autoConfig?.failClosedWhenEmpty === true && !route.models?.length;
}

/**
 * True when the operator's settings decide who may serve an `auto/*` route. The active catalog
 * reads none of them, so it must not fill the pool they left empty.
 *
 * A setting counts only when it skips a model that catalog would bring back. The strict policy
 * always counts, because the readings that decide whom it skips change by the minute. So does a
 * catalog that cannot be read: nobody knows whom the settings would skip.
 */
export async function settingsCloseAutoPool(
  settings: Record<string, unknown>,
  readCatalog: () => Promise<StrictZeroCostCandidate[]>
): Promise<boolean> {
  if (settings.freeAccessPolicy === "strict") return true;
  let catalog: StrictZeroCostCandidate[];
  try {
    catalog = await readCatalog();
  } catch (err) {
    log.warn("AUTO", "Could not read the active catalog; the empty route stays closed", {
      err: err instanceof Error ? err.message : String(err),
    });
    return true;
  }
  let allowed = filterPaidOnlyCandidates(catalog, settings.hidePaidModels === true);
  allowed = filterModelExposureCandidates(allowed, settings);
  allowed = filterTosAvoidCandidates(allowed, settings.excludeTosAvoid === true);
  return allowed.length < catalog.length;
}

/**
 * A constrained virtual pool is final even when it has no targets. Otherwise the
 * auto strategy treats it as unconfigured and expands to the active catalog.
 * Subscription-only routing is always final, independent of the legacy fallback, and so is a
 * pool the operator closed, by a setting or by excluding accounts for the key.
 */
export function failClosedAutoConfig(
  spec?: AutoComboSpec,
  closedByOperator = false
): {
  failClosedWhenEmpty?: true;
  preserveRungOrder?: true;
} {
  const constrained = resolveAutoPoolFilter(spec) !== null;
  const failClosed =
    closedByOperator ||
    spec?.tier === "subscription" ||
    (constrained && !allowsUnfilteredAutoPool(spec));
  return {
    ...(failClosed ? { failClosedWhenEmpty: true as const } : {}),
    // The thrifty pool is rung-ordered; scoring must not reshuffle the rungs.
    ...(spec?.tier === "thrifty" ? { preserveRungOrder: true as const } : {}),
  };
}
