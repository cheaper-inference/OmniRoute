/**
 * Context-window reconcile bridge. syncedAverageModelPersistence schedules a
 * post-sync reconcile; contextWindowResolver reads synced models via
 * db/models (which imports persistence). Registering the runner here lets
 * persistence dispatch without importing the resolver.
 */
export type ContextWindowReconcileFn = (opts?: { providers?: string[] }) => Promise<unknown>;

let reconcileFn: ContextWindowReconcileFn | null = null;

export function registerContextWindowReconcile(fn: ContextWindowReconcileFn): void {
  reconcileFn = fn;
}

export function getContextWindowReconcile(): ContextWindowReconcileFn | null {
  return reconcileFn;
}
