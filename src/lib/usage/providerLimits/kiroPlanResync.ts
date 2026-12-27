import {
  awaitReactiveModelSync,
  maybeTriggerReactiveModelSync,
} from "@/lib/providerModels/reactiveModelSync";

/** Connections whose plan change has not been confirmed synced yet. */
const pendingPlanResync = new Set<string>();

function isPlanChange(previousPlan: unknown, plan: unknown): boolean {
  if (typeof previousPlan !== "string" || typeof plan !== "string") return false;
  const before = previousPlan.trim();
  const now = plan.trim();
  return Boolean(before && now && before !== now);
}

/**
 * A Kiro plan change (KIRO PRO to KIRO FREE when the monthly credits end, or an upgrade) changes
 * the models the account serves, but its synced catalog keeps the old plan's models until the
 * next six-hour model sync, and routing keeps sending them to it (400 Invalid model ID). Read the
 * catalog again as soon as the quota poll sees a different plan. A change seen while the reactive
 * sync is cooling down, busy or failing stays pending, and the next poll of that connection tries
 * again. Returns true when a sync started.
 */
export function resyncKiroCatalogOnPlanChange(
  provider: unknown,
  connectionId: string,
  previousPlan: unknown,
  plan: unknown
): boolean {
  if (provider !== "kiro" || !connectionId) return false;
  if (!isPlanChange(previousPlan, plan) && !pendingPlanResync.has(connectionId)) return false;
  // Stay pending until the catalog read actually succeeds: a sync that starts and then fails
  // (Kiro unavailable, expired token) must be retried by a later poll instead of being dropped
  // until the six-hour cycle.
  pendingPlanResync.add(connectionId);
  const started = maybeTriggerReactiveModelSync("kiro", connectionId);
  if (!started) return false;
  // A catalog read can take longer than the reactive sync's 5 s default; give it a minute before
  // treating the attempt as failed, so a slow but successful read is not repeated.
  void awaitReactiveModelSync("kiro", connectionId, 60_000).then((synced) => {
    if (synced) pendingPlanResync.delete(connectionId);
  });
  return true;
}

/** Test helper: forget the pending plan changes. */
export function __resetKiroPlanResyncForTests(): void {
  pendingPlanResync.clear();
}
