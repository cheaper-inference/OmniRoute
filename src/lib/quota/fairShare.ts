/**
 * fairShare.ts — Work-conserving fair-share algorithm for quota allocation.
 *
 * Implements a multi-dimension, 3-policy (hard/soft/burst) fair-share decision
 * engine. Two modes:
 *   - Generous: globalUsedPercent < saturationThreshold → allow borrowing from
 *     unallocated pool while global capacity remains.
 *   - Strict:   globalUsedPercent >= saturationThreshold → enforce fatias estritas
 *     (hard policy blocks at fair_share, soft penalises, burst still allows
 *     if there is global headroom).
 *
 * Cap absoluto is always enforced regardless of mode or policy.
 *
 * A dimension that carries borrowAvailable belongs to a pool in consent mode. It always
 * uses the strict rules, and a hard key stops at its share plus what other keys lend.
 *
 * Part of: Group B — Quota Sharing Engine (plan 22, frente F6).
 */

import type { QuotaUnit, QuotaWindow, Policy } from "./dimensions";

// ---------------------------------------------------------------------------
// Input / output types
// ---------------------------------------------------------------------------

export interface FairShareDimension {
  key: {
    poolId: string;
    unit: QuotaUnit;
    window: QuotaWindow;
  };
  limit: number; // global pool limit for this dimension
  consumedTotal: number; // total consumed by ALL keys so far
  globalUsedPercent: number; // 0..1 signal from saturationSignals
  /** Defined only in a consent pool: what this key may use above its share right now. */
  borrowAvailable?: number;
}

export interface FairShareAllocation {
  weight: number; // 0..100 — this key's share percentage
  capValue?: number; // absolute cap (optional)
  capUnit?: QuotaUnit; // unit of capValue
  policy: Policy; // hard | soft | burst
}

export interface FairShareInput {
  dimensions: FairShareDimension[];
  allocation: FairShareAllocation;
  /** consumedByThisKey[dimensionKeyString] = amount consumed by this key. */
  consumedByThisKey: Record<string, number>;
  /** capConsumedByThisKey[dimensionKeyString] = amount the absolute cap is checked against. Defaults to consumedByThisKey. */
  capConsumedByThisKey?: Record<string, number>;
  saturationThreshold: number; // default 0.5
}

/** The dimension a share refusal came from, and the ceiling the key reached there. */
export interface BlockedDimension {
  unit: QuotaUnit;
  window: QuotaWindow;
  consumed: number;
  ceiling: number;
}

export interface FairShareDecision {
  kind: "allow" | "block";
  reason: "ok" | "fair-share" | "cap-absolute" | "global-saturated";
  penalized?: boolean;
  /** The dimension and ceiling of a share refusal. Not set for an absolute cap. */
  blocked?: BlockedDimension;
}

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------

function dimensionKeyString(key: FairShareDimension["key"]): string {
  return `${key.poolId}:${key.unit}:${key.window}`;
}

function blockAt(
  reason: "fair-share" | "global-saturated",
  dim: FairShareDimension,
  consumed: number,
  ceiling: number
): FairShareDecision {
  return {
    kind: "block",
    reason,
    blocked: { unit: dim.key.unit, window: dim.key.window, consumed, ceiling },
  };
}

const KNOWN_POLICIES: ReadonlySet<Policy> = new Set<Policy>(["hard", "soft", "burst"]);

/**
 * Fail-safe policy normalization. Any value outside the known
 * `hard | soft | burst` set (e.g. a corrupted DB row that reached this engine
 * through an unchecked `row.policy as Policy` cast) is treated as the most
 * restrictive policy, `hard`. This closes a fail-OPEN hole: an unknown policy
 * used to fall through every `switch` case and return a silent `allow`.
 */
function normalizePolicy(policy: Policy): Policy {
  return KNOWN_POLICIES.has(policy) ? policy : "hard";
}

// ---------------------------------------------------------------------------
// Core algorithm
// ---------------------------------------------------------------------------

function checkHardLimit(
  dim: FairShareDimension,
  consumed: number,
  fairShare: number,
  saturationThreshold: number
): FairShareDecision | null {
  // Consent pools always use the strict ceiling, even when nothing is lent.
  const isStrict =
    dim.borrowAvailable !== undefined || dim.globalUsedPercent >= saturationThreshold;
  const ceiling = isStrict ? fairShare + (dim.borrowAvailable ?? 0) : dim.limit;
  return consumed >= ceiling
    ? blockAt(isStrict ? "fair-share" : "global-saturated", dim, consumed, ceiling)
    : null;
}

/**
 * Decide whether to allow/block/penalise a request for one API key across
 * all dimensions of a quota pool.
 */
export function decideFairShare(input: FairShareInput): FairShareDecision {
  const { dimensions, allocation, consumedByThisKey, saturationThreshold } = input;

  // Empty plan → always allow
  if (dimensions.length === 0) {
    return { kind: "allow", reason: "ok" };
  }

  // Fail-safe: an unknown/corrupted policy is treated as `hard` (most
  // restrictive) so it can never silently bypass fair-share enforcement.
  const effectivePolicy = normalizePolicy(allocation.policy);

  let anyPenalized = false;

  for (const dim of dimensions) {
    const dKey = dimensionKeyString(dim.key);
    const consumed = consumedByThisKey[dKey] ?? 0;
    const fairShare = (allocation.weight / 100) * dim.limit;

    // ── Absolute cap (never crossed, always) ───────────────────────────────
    if (
      allocation.capValue !== undefined &&
      allocation.capUnit === dim.key.unit &&
      (input.capConsumedByThisKey?.[dKey] ?? consumed) >= allocation.capValue
    ) {
      return { kind: "block", reason: "cap-absolute" };
    }

    // Global saturation blocks every policy, including burst.
    if (dim.consumedTotal >= dim.limit) {
      return blockAt("global-saturated", dim, dim.consumedTotal, dim.limit);
    }

    if (effectivePolicy === "hard") {
      const block = checkHardLimit(dim, consumed, fairShare, saturationThreshold);
      if (block) return block;
    } else if (effectivePolicy === "soft" && consumed >= fairShare) {
      anyPenalized = true;
    }
  }

  // All dimensions passed → allow
  return {
    kind: "allow",
    reason: "ok",
    penalized: anyPenalized || undefined,
  };
}
