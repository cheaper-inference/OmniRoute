/**
 * #23295: the accounting that lets a quota-weighted pool be certified as quota-exhausted.
 *
 * Every account that enters a pool must leave as a live target, a recorded exclusion, an
 * out-of-scope account or a quota drop. These pure helpers hold the pieces of that count
 * the stateful orderers in ./quotaStrategies.ts share: what a pool read did not show,
 * which statuses mean quota, how an OPEN pool's accounts combine, and the final
 * `quota_cutoff` record.
 *
 * Pure leaf: this module never imports from the combo barrel or from quotaStrategies.ts.
 */

import { parseModel } from "../model.ts";
import type { PreDispatchExclusion } from "./pinRecovery.ts";
import type { ResolvedComboTarget } from "./types.ts";

/**
 * What a successful-looking pool read did not show. `loadFailures` holds providers whose
 * pool could not be read; `omitted` holds, per provider, active accounts a routing
 * preference left out (not inactive, banned or deleted). Both are absences with a non-quota
 * reason, so they keep an empty pool from being certified as quota-exhausted.
 */
export type PoolGaps = { loadFailures: Set<string>; omitted: Map<string, string[]> };

export function createPoolGaps(): PoolGaps {
  return { loadFailures: new Set(), omitted: new Map() };
}

export function recordPoolOmissions(
  poolGaps: PoolGaps | undefined,
  provider: string,
  active: Array<Record<string, unknown>>,
  kept: Array<Record<string, unknown>>
): void {
  if (!poolGaps || kept.length === active.length) return;
  const keptSet = new Set(kept);
  const omitted = active
    .filter((connection) => !keptSet.has(connection) && typeof connection.id === "string")
    .map((connection) => connection.id as string);
  poolGaps.omitted.set(provider, omitted);
}

/** A pinned account missing from the read pool is unexplained when the read was incomplete. */
export function isUnexplainedAbsence(
  poolGaps: PoolGaps,
  provider: string,
  connectionId: string
): boolean {
  return (
    poolGaps.loadFailures.has(provider) ||
    (poolGaps.omitted.get(provider) ?? []).includes(connectionId)
  );
}

/** Accounts a preference omitted from an unpinned step's pool: they never entered it. */
export function unpinnedOmissions(
  target: ResolvedComboTarget,
  poolGaps: PoolGaps,
  provider: string
): string[] {
  const pinned =
    !!target.connectionId ||
    (Array.isArray(target.allowedConnectionIds) && target.allowedConnectionIds.length > 0);
  return pinned ? [] : (poolGaps.omitted.get(provider) ?? []);
}

/** Terminal statuses that are not about quota: they never count as quota exhaustion. */
const NON_QUOTA_TERMINAL_STATUSES = new Set(["banned", "deactivated", "expired"]);

/** A cooldown-parked account counts as quota-spent only for a quota reason. */
export function isQuotaParked(status: string, quotaExhausted: boolean): boolean {
  if (NON_QUOTA_TERMINAL_STATUSES.has(status)) return false;
  return quotaExhausted || status === "credits_exhausted";
}

/**
 * What an account behind an OPEN breaker means for the pool: `eligible` (real, permitted,
 * non-terminal, with quota or usable paid credits), `spent` (no quota left), `blocked`
 * (missing or terminal for a non-quota reason) or `out_of_scope` (another step or key).
 */
export type OpenPoolVerdict = "eligible" | "spent" | "blocked" | "out_of_scope";

/**
 * A pool is eligible if any account is; otherwise blocked beats spent, so doubt stops.
 * A pool whose every account belongs to another step or key stays out of scope; an empty
 * index (nothing read) is blocked.
 */
export function combineOpenPoolVerdicts(verdicts: OpenPoolVerdict[]): OpenPoolVerdict {
  if (verdicts.includes("eligible")) return "eligible";
  if (verdicts.includes("blocked")) return "blocked";
  if (verdicts.includes("spent")) return "spent";
  return verdicts.length > 0 ? "out_of_scope" : "blocked";
}

/**
 * #23108: an empty quota-weighted selection means every scored target has a spent
 * window and no paid credits. Record each as `quota_cutoff` so the host can tell a
 * quota-exhausted pool from an empty one, then return the empty selection.
 * #23295: only when every account that entered the pool is accounted for. If any left
 * unexplained, nothing is recorded, so the pool is never certified as quota-exhausted.
 */
export function excludeSpentQuotaTargets(
  spentTargets: ResolvedComboTarget[],
  unexplainedDrops: number,
  exclusions: PreDispatchExclusion[] | undefined
): ResolvedComboTarget[] {
  if (unexplainedDrops > 0) return [];
  for (const target of spentTargets) {
    exclusions?.push({
      provider: target.provider,
      model: parseModel(target.modelStr).model || target.modelStr,
      reason: "quota_cutoff",
      retryAfterMs: null,
    });
  }
  return [];
}
