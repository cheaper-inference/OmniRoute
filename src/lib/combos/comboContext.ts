/**
 * Combo context-length computation.
 *
 * Computes the effective context_window for a combo from canonical model
 * metadata, which already applies persisted overrides and source precedence.
 *
 * Only models that are registered in at least one data source (provider registry,
 * static specs, or synced capabilities) contribute to the result — matching the
 * catalog's `minKnownNumber` semantics that excludes unsourced models.
 */

import { resolveNestedComboTargets } from "@omniroute/open-sse/services/combo";
import { getCanonicalModelMetadata } from "@/lib/modelMetadataRegistry";
import { getSourcedTokenLimit } from "@omniroute/open-sse/services/contextManager";
import { buildAliasMaps, getComboTargetModelId } from "@/app/api/v1/models/catalogProviderMaps";
import type { AliasMaps } from "@/app/api/v1/models/catalogProviderMaps";
import {
  hasRoutableComboConnection,
  selectComboLimitPool,
  type ComboCatalogTarget,
  type ComboTargetCatalogMetadata,
} from "@/app/api/v1/models/catalogHelpers";
import { isNoAuthProviderBlocked, isNoAuthProviderKey } from "@/shared/utils/noAuthProviders";
import { PROVIDER_ID_TO_ALIAS } from "@/shared/constants/models";

/* ─── helpers ───────────────────────────────────────────────── */

function isPositiveFiniteNumber(v: unknown): v is number {
  return typeof v === "number" && Number.isFinite(v) && v > 0;
}

/** Minimum of known (positively finite) values; undefined when none. */
function minKnownNumber(values: Array<number | undefined>): number | undefined {
  const known = values.filter(isPositiveFiniteNumber);
  return known.length > 0 ? Math.min(...known) : undefined;
}

/* ─── public API ────────────────────────────────────────────── */

/**
 * Per-request resolution state for combo context computation.
 *
 * Created once per list request and passed to every
 * `computeComboContextLength()` call: the alias tables are built a single
 * time and each resolved model's window is remembered for the request.
 * The state is dropped at the end of the request, so a model synced between
 * two calls is always seen fresh. Only successful resolutions are kept;
 * unknown targets are recomputed on every call.
 */
export type ComboContextResolution = {
  getAliasMaps: () => AliasMaps;
  resolvedWindows: Map<string, number>;
};

/**
 * Seats that must not bound a combo's window, so `/api/combos` reports the
 * same number as `/v1/models`: the catalog drops hidden members
 * (`getVisibleComboTargets`) and skips seats with no route when it takes the
 * minimum (`selectComboLimitPool`).
 */
export type ComboContextExclusions = {
  /** True for a member the operator hid (same visibility snapshot as combo dispatch). */
  isHidden?: (target: ComboCatalogTarget) => boolean;
  /** Routable provider connections (DB rows + env API-key stubs); a seat whose provider has none is never routed to. */
  connections?: ReadonlyArray<{ id?: string; provider?: string }>;
  /** `blockedProviders` setting: a blocked no-auth provider has no route either. */
  blockedProviders?: ReadonlyArray<string> | ReadonlySet<string>;
};

export function createComboContextResolution(
  buildMaps: () => AliasMaps = buildAliasMaps
): ComboContextResolution {
  let cached: AliasMaps | undefined;
  return {
    getAliasMaps: () => (cached ??= buildMaps()),
    resolvedWindows: new Map(),
  };
}

/**
 * Compute the effective context-length for a combo.
 *
 * Resolution order:
 * 1. Explicit `context_length` on the combo record itself.
 * 2. Minimum of member-model effective context windows from canonical metadata,
 *    only counting members that exist in at least one known data source
 *    (matching the catalog behavior).
 *
 * Returns `undefined` when no known context window can be determined.
 *
 * When `resolution` is given, its alias tables are reused and each resolved
 * model's window is remembered for the life of the object. Without it the
 * tables are built for the single call, exactly as before.
 *
 * When `exclusions` is given, hidden members are dropped outright and a seat
 * with no route is kept out of the minimum, mirroring the catalog's two
 * stages (`getVisibleComboTargets`, then `selectComboLimitPool`, which falls
 * back to its whole input when no seat is routable). Without it every member
 * counts, exactly as before.
 */
export function computeComboContextLength(
  combo: {
    models?: unknown[];
    context_length?: number;
    name?: string;
  },
  allCombos: Array<{ models?: unknown[]; name?: string }>,
  resolution?: ComboContextResolution,
  exclusions?: ComboContextExclusions
): number | undefined {
  // 1. Explicit context_length wins (user can override with a manual value).
  if (isPositiveFiniteNumber(combo.context_length)) {
    return combo.context_length;
  }

  // 2. Resolve nested combo-refs into a flat list of (provider, model) targets.
  const targets = resolveNestedComboTargets(
    combo as Parameters<typeof resolveNestedComboTargets>[0],
    allCombos as Parameters<typeof resolveNestedComboTargets>[1]
  );

  if (!Array.isArray(targets) || targets.length === 0) return undefined;

  // 3. Per-target catalog metadata from canonical model metadata, matching the
  //    catalog's `getComboTargetCatalogMetadata`: the window (when known) and
  //    the `routable` flag `selectComboLimitPool` filters on.
  const metadata: ComboTargetCatalogMetadata[] = [];
  const aliasMaps = resolution ? resolution.getAliasMaps() : buildAliasMaps();
  // Routability is only checked when connections are supplied; a hidden-only
  // exclusion must not turn every other seat into "no connection".
  const connections = exclusions?.connections;
  const blockedProviders = exclusions?.blockedProviders;

  for (const target of targets) {
    // 3a. A hidden member never counts (catalog: getVisibleComboTargets).
    if (exclusions?.isHidden?.(target as ComboCatalogTarget) === true) continue;

    // 3b. Strip the provider/alias prefix off `modelStr` BEFORE the canonical
    //     lookup. resolveNestedComboTargets() returns modelStr in "provider/model"
    //     form (e.g. "glm/glm-5.2"), but getCanonicalModelMetadata()'s alias
    //     lookup is keyed by the BARE registry id — passing the qualified string
    //     straight through only matched the ~47 models with a curated
    //     "provider/model" MODEL_SPECS alias, silently excluding the other
    //     ~1,650 registry-only models from the min() calc below. Reusing the
    //     catalog's own getComboTargetModelId() (catalogProviderMaps.ts) keeps
    //     this resolution in lockstep with getComboTargetCatalogMetadata().
    const resolvedTarget = getComboTargetModelId(aliasMaps, target);
    if (!resolvedTarget) continue;

    // 3c. Source check — only count models that exist in at least one
    //     known data source (provider registry, static spec, synced capability).
    //     This matches the catalog's filter that excludes unregistered models
    //     from combo calculations.
    const canonicalMeta = getCanonicalModelMetadata({
      provider: resolvedTarget.providerId,
      model: resolvedTarget.modelId,
    });
    if (!canonicalMeta) continue;

    const source = canonicalMeta.metadata?.source;
    if (!source?.providerRegistry && !source?.staticSpec && !source?.syncedCapability) {
      continue;
    }

    const providerId = canonicalMeta.provider || resolvedTarget.providerId;
    const modelId = canonicalMeta.model || resolvedTarget.modelId;

    const cacheKey = `${providerId}\0${modelId}`;
    const targetCtx =
      resolution?.resolvedWindows.get(cacheKey) ??
      getSourcedTokenLimit(providerId, modelId, canonicalMeta.limits.contextWindow);

    if (isPositiveFiniteNumber(targetCtx)) {
      resolution?.resolvedWindows.set(cacheKey, targetCtx);
    }

    // 3d. Routability, mirroring the catalog's `routable` flag: a no-auth
    //     provider has no DB row and is routable unless `blockedProviders`
    //     disables it; every other provider needs one of its own active
    //     connections (matched by id or alias) to be reachable.
    let routable = true;
    if (connections !== undefined) {
      const providerAlias = aliasMaps.providerIdToAlias[providerId] || PROVIDER_ID_TO_ALIAS[providerId];
      const providerKeys = new Set(
        [providerId, providerAlias, resolvedTarget.providerId].filter((key): key is string =>
          Boolean(key)
        )
      );
      const providerConnections = connections.filter(
        (connection) =>
          providerKeys.has(connection.provider ?? "") ||
          providerKeys.has(
            aliasMaps.providerIdToAlias[connection.provider ?? ""] ?? connection.provider ?? ""
          )
      );
      routable = isNoAuthProviderKey(providerId, providerAlias, resolvedTarget.providerId)
        ? !isNoAuthProviderBlocked(blockedProviders, providerId, providerAlias, resolvedTarget.providerId)
        : hasRoutableComboConnection(target as ComboCatalogTarget, providerConnections);
    }

    metadata.push({
      ...(isPositiveFiniteNumber(targetCtx) ? { contextLength: targetCtx } : {}),
      capabilities: {},
      routable,
    });
  }

  // 4. Minimum over the seats allowed to bound the window (#4627: skip
  //    unroutable seats; when none is routable the pool is every seat).
  return minKnownNumber(selectComboLimitPool(metadata).map((entry) => entry.contextLength));
}
