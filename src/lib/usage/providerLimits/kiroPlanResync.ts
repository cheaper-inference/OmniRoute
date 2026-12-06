import { maybeTriggerReactiveModelSync } from "@/lib/providerModels/reactiveModelSync";

/**
 * A Kiro plan change (KIRO PRO to KIRO FREE when the monthly credits end, or an upgrade) changes
 * the models the account serves, but its synced catalog keeps the old plan's models until the
 * next six-hour model sync, and routing keeps sending them to it (400 Invalid model ID). Read the
 * catalog again as soon as the quota poll sees a different plan. Returns true when a sync started.
 */
export function resyncKiroCatalogOnPlanChange(
  provider: unknown,
  connectionId: string,
  previousPlan: unknown,
  plan: unknown
): boolean {
  if (provider !== "kiro") return false;
  if (typeof previousPlan !== "string" || typeof plan !== "string") return false;
  const before = previousPlan.trim();
  const now = plan.trim();
  if (!before || !now || before === now) return false;
  return maybeTriggerReactiveModelSync("kiro", connectionId);
}
