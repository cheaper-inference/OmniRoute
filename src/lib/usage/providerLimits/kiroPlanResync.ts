import { maybeTriggerReactiveModelSync } from "@/lib/providerModels/reactiveModelSync";

/** Connections whose plan changed while the reactive sync was cooling down or busy. */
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
 * sync is cooling down or busy stays pending, and the next poll of that connection tries again.
 * Returns true when a sync started.
 */
export function resyncKiroCatalogOnPlanChange(
  provider: unknown,
  connectionId: string,
  previousPlan: unknown,
  plan: unknown
): boolean {
  if (provider !== "kiro" || !connectionId) return false;
  if (!isPlanChange(previousPlan, plan) && !pendingPlanResync.has(connectionId)) return false;
  const started = maybeTriggerReactiveModelSync("kiro", connectionId);
  if (started) pendingPlanResync.delete(connectionId);
  else pendingPlanResync.add(connectionId);
  return started;
}

/** Test helper: forget the pending plan changes. */
export function __resetKiroPlanResyncForTests(): void {
  pendingPlanResync.clear();
}
