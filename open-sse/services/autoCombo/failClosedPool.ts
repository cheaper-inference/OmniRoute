import type { AutoComboSpec } from "./virtualFactory";
import { buildAutoCandidateFilter } from "./suffixComposition";
import { buildFamilyCandidateFilter } from "./modelFamily";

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
 * A constrained virtual pool is final even when it has no targets. Otherwise the
 * auto strategy treats it as unconfigured and expands to the active catalog.
 * Subscription-only routing is always final, independent of the legacy fallback.
 */
export function failClosedAutoConfig(spec?: AutoComboSpec): {
  failClosedWhenEmpty?: true;
  preserveRungOrder?: true;
} {
  const constrained = resolveAutoPoolFilter(spec) !== null;
  const failClosed =
    spec?.tier === "subscription" || (constrained && !allowsUnfilteredAutoPool(spec));
  return {
    ...(failClosed ? { failClosedWhenEmpty: true as const } : {}),
    // The thrifty pool is rung-ordered; scoring must not reshuffle the rungs.
    ...(spec?.tier === "thrifty" ? { preserveRungOrder: true as const } : {}),
  };
}
