import type { AutoComboSpec } from "./virtualFactory";
import { filterModelExposureCandidates } from "./modelExposureFilter";
import { buildFamilyCandidateFilter } from "./modelFamily";
import { filterPaidOnlyCandidates } from "./paidModelFilter";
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
 * A setting counts only when it skips a model of a connected account, paused or not: an account can
 * be out for both reasons. The strict policy always counts, because the readings that decide whom it
 * skips change by the minute.
 */
export function settingsCloseAutoPool(
  settings: Record<string, unknown>,
  connected: readonly StrictZeroCostCandidate[]
): boolean {
  if (settings.freeAccessPolicy === "strict") return true;
  const accounts = connected.filter(
    ({ connectionId }) => connectionId !== SYNTHETIC_NOAUTH_CONNECTION_ID
  );
  let allowed = filterPaidOnlyCandidates(accounts, settings.hidePaidModels === true);
  allowed = filterModelExposureCandidates(allowed, settings);
  allowed = filterTosAvoidCandidates(allowed, settings.excludeTosAvoid === true);
  return allowed.length < accounts.length;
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
