import type { AutoComboSpec } from "./virtualFactory";
import { hasAnyExposureListEntries } from "./modelExposureFilter";
import { buildFamilyCandidateFilter } from "./modelFamily";
import { SYNTHETIC_NOAUTH_CONNECTION_ID } from "./resilienceCandidateFilter";
import { filterTosAvoidCandidates, type StrictZeroCostCandidate } from "./strictZeroCostFilter";
import { buildAutoCandidateFilter } from "./suffixComposition";

export function resolveAutoPoolFilter(spec?: AutoComboSpec) {
  if (spec?.family) return buildFamilyCandidateFilter(spec.family);
  return spec ? buildAutoCandidateFilter(spec.category, spec.tier) : null;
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
 * A setting counts as soon as it is on, even if it removed nobody: the account it keeps out may
 * already be out for another reason, such as a pause. The ToS one is on by default, so it counts
 * only when it skips an account somebody connected.
 */
export function settingsCloseAutoPool(
  settings: Record<string, unknown>,
  connected: readonly StrictZeroCostCandidate[]
): boolean {
  if (settings.hidePaidModels === true || settings.freeAccessPolicy === "strict") return true;
  if (hasAnyExposureListEntries(settings)) return true;
  if (settings.excludeTosAvoid !== true) return false;
  const accounts = connected.filter(
    ({ connectionId }) => connectionId !== SYNTHETIC_NOAUTH_CONNECTION_ID
  );
  return filterTosAvoidCandidates(accounts, true).length < accounts.length;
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
